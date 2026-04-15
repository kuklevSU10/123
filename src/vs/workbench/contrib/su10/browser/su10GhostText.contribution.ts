/*---------------------------------------------------------------------------------------------
 * SU10 Platform — Ghost Text Provider (Gemini)
 * Provides AI inline completions for .estimate, .txt, .csv, .md files
 *--------------------------------------------------------------------------------------------*/

import { Disposable } from '../../../../base/common/lifecycle.js';
import { IWorkbenchContribution, registerWorkbenchContribution2, WorkbenchPhase } from '../../../common/contributions.js';
import { ILanguageFeaturesService } from '../../../../editor/common/services/languageFeatures.js';
import { ITextModel } from '../../../../editor/common/model.js';
import { Position } from '../../../../editor/common/core/position.js';
import { CancellationToken } from '../../../../base/common/cancellation.js';
import { ILifecycleService, LifecyclePhase } from '../../../services/lifecycle/common/lifecycle.js';
import { IProductService } from '../../../../platform/product/common/productService.js';
import type { InlineCompletionsProvider, InlineCompletions, InlineCompletion, InlineCompletionContext, InlineCompletionsDisposeReason } from '../../../../editor/common/languages.js';

interface ISU10Product {
	readonly su10GeminiApiKey?: string;
}

const ACTIVE_EXTENSIONS = new Set(['.estimate', '.txt', '.csv', '.md', '.json']);
const MIN_TRIGGER_LENGTH = 12;
const DEBOUNCE_MS = 700;

class SU10GhostTextProvider implements InlineCompletionsProvider {

	readonly groupId = 'su10-ghost-text';

	private _lastRequestTime = 0;
	private _pendingAbort: AbortController | null = null;

	constructor(private readonly apiKey: string) { }

	async provideInlineCompletions(
		model: ITextModel,
		position: Position,
		_context: InlineCompletionContext,
		token: CancellationToken,
	): Promise<InlineCompletions | undefined> {

		// Check extension
		const path = model.uri.path;
		const dotIdx = path.lastIndexOf('.');
		const ext = dotIdx >= 0 ? path.slice(dotIdx) : '';
		if (!ACTIVE_EXTENSIONS.has(ext)) { return undefined; }

		// Get text prefix on current line
		const lineContent = model.getLineContent(position.lineNumber);
		const prefix = lineContent.slice(0, position.column - 1);
		if (prefix.trim().length < MIN_TRIGGER_LENGTH) { return undefined; }

		// Debounce
		const now = Date.now();
		if (now - this._lastRequestTime < DEBOUNCE_MS) { return undefined; }
		this._lastRequestTime = now;

		// Cancel previous request
		this._pendingAbort?.abort();
		this._pendingAbort = new AbortController();

		// Get surrounding context
		const startLine = Math.max(1, position.lineNumber - 4);
		const surroundingText = model.getValueInRange({
			startLineNumber: startLine,
			startColumn: 1,
			endLineNumber: position.lineNumber,
			endColumn: position.column,
		});

		if (!this.apiKey || this.apiKey === 'YOUR_GEMINI_API_KEY_HERE') {
			return undefined;
		}

		try {
			const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${this.apiKey}`;
			const resp = await fetch(url, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					contents: [{
						parts: [{
							text: `Продолжи строительный документ или смету. Верни ТОЛЬКО продолжение (не более 60 слов), без пояснений.\n\nТекст:\n${surroundingText}`
						}]
					}],
					generationConfig: {
						temperature: 0.15,
						maxOutputTokens: 80,
						stopSequences: ['\n\n'],
					},
				}),
				signal: this._pendingAbort.signal,
			});

			if (token.isCancellationRequested) { return undefined; }

			const data = await resp.json() as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> };
			const completion = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? '';
			if (!completion) { return undefined; }

			const item: InlineCompletion = {
				insertText: completion,
				range: {
					startLineNumber: position.lineNumber,
					startColumn: position.column,
					endLineNumber: position.lineNumber,
					endColumn: position.column,
				},
			};

			return {
				items: [item],
				enableForwardStability: true,
			} as InlineCompletions;

		} catch {
			return undefined;
		}
	}

	disposeInlineCompletions(_completions: InlineCompletions, _reason: InlineCompletionsDisposeReason): void { /* nothing to free */ }
	handleItemDidShow(): void { /* no-op */ }
	handlePartialAccept(): void { /* no-op */ }
}

export class SU10GhostTextContribution extends Disposable implements IWorkbenchContribution {

	static readonly ID = 'su10.ghostTextContribution';

	constructor(
		@ILanguageFeaturesService private readonly languageFeaturesService: ILanguageFeaturesService,
		@IProductService private readonly productService: IProductService,
		@ILifecycleService lifecycleService: ILifecycleService,
	) {
		super();
		lifecycleService.when(LifecyclePhase.Restored).then(() => this._setup());
	}

	private _setup(): void {
		const apiKey = (this.productService as ISU10Product).su10GeminiApiKey
			?? (globalThis as { __SU10_GEMINI_KEY__?: string }).__SU10_GEMINI_KEY__
			?? '';

		if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY_HERE') {
			return; // ghost text disabled without key
		}

		this._store.add(
			this.languageFeaturesService.inlineCompletionsProvider.register(
				{ pattern: '**' },
				new SU10GhostTextProvider(apiKey)
			)
		);
	}
}

registerWorkbenchContribution2(
	SU10GhostTextContribution.ID,
	SU10GhostTextContribution,
	WorkbenchPhase.AfterRestored
);
