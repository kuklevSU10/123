/*---------------------------------------------------------------------------------------------
 * SU10 Platform — Department Editor Pane
 * Self-contained editor pane for all SU10 department views and AI chat.
 *--------------------------------------------------------------------------------------------*/

import { $, addDisposableListener, EventType } from '../../../../base/browser/dom.js';
import { CancellationToken } from '../../../../base/common/cancellation.js';
import { Dimension } from '../../../../base/browser/dom.js';
import { ICommandService } from '../../../../platform/commands/common/commands.js';
import { IStorageService } from '../../../../platform/storage/common/storage.js';
import { ITelemetryService } from '../../../../platform/telemetry/common/telemetry.js';
import { EditorPane } from '../../../browser/parts/editor/editorPane.js';
import { IEditorOpenContext } from '../../../common/editor.js';
import { IEditorOptions } from '../../../../platform/editor/common/editor.js';
import { IEditorGroup } from '../../../services/editor/common/editorGroupsService.js';
import { IEditorService } from '../../../services/editor/common/editorService.js';
import { IWorkbenchThemeService } from '../../../services/themes/common/workbenchThemeService.js';
import { IProductService } from '../../../../platform/product/common/productService.js';
import { SU10DepartmentInput, DepartmentId, DEPARTMENT_NAMES } from './su10DepartmentInput.js';
import { getDepartmentContent } from './su10DepartmentContent.js';

export const SU10_DEPARTMENT_PANE_ID = 'su10.departmentPane';

interface ISU10Product {
	readonly su10GeminiApiKey?: string;
}

export class SU10DepartmentPane extends EditorPane {

	static readonly ID = SU10_DEPARTMENT_PANE_ID;

	private _container!: HTMLElement;
	private _currentDept?: DepartmentId;

	// AI chat state
	private _chatContext = '';
	private _isSending = false;

	constructor(
		group: IEditorGroup,
		@ITelemetryService telemetryService: ITelemetryService,
		@IWorkbenchThemeService themeService: IWorkbenchThemeService,
		@IStorageService storageService: IStorageService,
		@ICommandService private readonly commandService: ICommandService,
		@IEditorService private readonly editorService: IEditorService,
		@IProductService private readonly productService: IProductService,
	) {
		super(SU10DepartmentPane.ID, group, telemetryService, themeService, storageService);
	}

	protected override createEditor(parent: HTMLElement): void {
		this._container = $('div.su10-dept-pane-root');
		this._container.style.cssText = 'width:100%;height:100%;overflow:hidden;display:flex;flex-direction:column;';
		parent.appendChild(this._container);
	}

	override async setInput(
		input: SU10DepartmentInput,
		options: IEditorOptions | undefined,
		context: IEditorOpenContext,
		token: CancellationToken,
	): Promise<void> {
		await super.setInput(input, options, context, token);
		if (token.isCancellationRequested) { return; }

		this._currentDept = input.department;
		this._container.innerHTML = getDepartmentContent(input.department);

		if (input.department === 'ai-chat') {
			this._initAiChat();
		} else {
			this._bindDeptEvents();
		}
	}

	private _bindDeptEvents(): void {
		// Search filter
		const searchInput = this._container.querySelector<HTMLInputElement>('.su10-search');
		if (searchInput) {
			this._register(addDisposableListener(searchInput, EventType.INPUT, () => {
				const query = searchInput.value.toLowerCase();
				this._container.querySelectorAll<HTMLTableRowElement>('tbody tr').forEach(row => {
					row.style.display = row.textContent?.toLowerCase().includes(query) ? '' : 'none';
				});
				this._container.querySelectorAll<HTMLElement>('.su10-card').forEach(card => {
					card.style.display = card.textContent?.toLowerCase().includes(query) ? '' : 'none';
				});
			}));
		}

		// Action buttons - log action for now; replace with real logic
		this._container.querySelectorAll<HTMLButtonElement>('[data-action]').forEach(btn => {
			this._register(addDisposableListener(btn, EventType.CLICK, () => {
				const action = btn.dataset['action'];
				this.commandService.executeCommand('su10.handleAction', action, this._currentDept);
			}));
		});

		// Table row click → could open detail view
		this._container.querySelectorAll<HTMLTableRowElement>('tbody tr').forEach(row => {
			row.style.cursor = 'pointer';
			this._register(addDisposableListener(row, EventType.CLICK, () => {
				// Future: open detail panel
			}));
		});

		// Card click → open object detail
		this._container.querySelectorAll<HTMLElement>('.su10-card').forEach(card => {
			this._register(addDisposableListener(card, EventType.CLICK, () => {
				// Future: open object detail
			}));
		});

		// Report export buttons
		this._container.querySelectorAll<HTMLButtonElement>('.rep-btn').forEach(btn => {
			this._register(addDisposableListener(btn, EventType.CLICK, () => {
				this.commandService.executeCommand('su10.handleAction', btn.dataset['action'], 'reports');
			}));
		});
	}

	// ─────────────────────────────────────────────────────────────
	// AI Chat initialization
	// ─────────────────────────────────────────────────────────────

	private _initAiChat(): void {
		const inputEl = this._container.querySelector<HTMLTextAreaElement>('#su10-chat-input');
		const sendBtn = this._container.querySelector<HTMLButtonElement>('#su10-send-btn');
		const ctxBar = this._container.querySelector<HTMLElement>('#su10-ctx-bar');

		if (!inputEl || !sendBtn) { return; }

		// Update context when active editor changes
		this._updateChatContext(ctxBar);
		this._register(this.editorService.onDidActiveEditorChange(() => this._updateChatContext(ctxBar)));

		// Auto-resize textarea
		this._register(addDisposableListener(inputEl, EventType.INPUT, () => {
			inputEl.style.height = 'auto';
			inputEl.style.height = Math.min(inputEl.scrollHeight, 120) + 'px';
		}));

		// Send on Enter (not Shift+Enter)
		this._register(addDisposableListener(inputEl, 'keydown', (e: KeyboardEvent) => {
			if (e.key === 'Enter' && !e.shiftKey) {
				e.preventDefault();
				this._handleChatSend(inputEl, sendBtn);
			}
		}));

		// Send button click
		this._register(addDisposableListener(sendBtn, EventType.CLICK, () => {
			this._handleChatSend(inputEl, sendBtn);
		}));

		// Quick chip prompts
		this._container.querySelectorAll<HTMLElement>('.chat-chip').forEach(chip => {
			this._register(addDisposableListener(chip, EventType.CLICK, () => {
				const prompt = chip.dataset['prompt'] ?? chip.textContent ?? '';
				inputEl.value = prompt;
				inputEl.focus();
				this._handleChatSend(inputEl, sendBtn);
			}));
		});
	}

	private _updateChatContext(ctxBar: HTMLElement | null): void {
		const model = (this.editorService.activeTextEditorControl as { getModel?(): { uri: { path: string }; getValue(): string; getValueLength(): number } | null } | undefined)?.getModel?.();
		if (model) {
			const fileName = model.uri.path.split('/').pop() ?? model.uri.path.split('\\').pop() ?? 'файл';
			const content = model.getValue();
			this._chatContext = content.slice(0, 6000);
			if (ctxBar) {
				ctxBar.textContent = `📄 Контекст: ${fileName} (${content.length} символов)`;
			}
		} else {
			this._chatContext = '';
			if (ctxBar) {
				ctxBar.textContent = '📄 Откройте файл — AI увидит его содержимое как контекст';
			}
		}
	}

	private async _handleChatSend(inputEl: HTMLTextAreaElement, sendBtn: HTMLButtonElement): Promise<void> {
		const text = inputEl.value.trim();
		if (!text || this._isSending) { return; }

		inputEl.value = '';
		inputEl.style.height = 'auto';
		this._isSending = true;
		sendBtn.disabled = true;

		const chatList = this._container.querySelector<HTMLElement>('#su10-chat-list');
		if (!chatList) { return; }

		// Remove welcome message on first send
		const welcome = chatList.querySelector('.chat-welcome');
		if (welcome) { welcome.remove(); }

		// Append user message
		const userEl = document.createElement('div');
		userEl.className = 'msg-user';
		userEl.textContent = text;
		chatList.appendChild(userEl);
		chatList.scrollTop = chatList.scrollHeight;

		// Append loading indicator
		const aiEl = document.createElement('div');
		aiEl.className = 'msg-ai loading';
		aiEl.textContent = '⏳ Думаю...';
		chatList.appendChild(aiEl);
		chatList.scrollTop = chatList.scrollHeight;

		try {
			const result = await this._callGemini(text);
			aiEl.className = 'msg-ai';
			aiEl.textContent = result;
		} catch (err: unknown) {
			aiEl.className = 'msg-ai error';
			const msg = err instanceof Error ? err.message : String(err);
			aiEl.textContent = `⚠️ Ошибка: ${msg}\n\nПроверьте API ключ в product.json (su10GeminiApiKey)`;
		} finally {
			this._isSending = false;
			sendBtn.disabled = false;
			chatList.scrollTop = chatList.scrollHeight;
			inputEl.focus();
		}
	}

	private async _callGemini(userMessage: string): Promise<string> {
		const apiKey = (this.productService as ISU10Product).su10GeminiApiKey
			?? (globalThis as { __SU10_GEMINI_KEY__?: string }).__SU10_GEMINI_KEY__
			?? '';

		if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY_HERE') {
			throw new Error('Gemini API ключ не настроен. Укажите su10GeminiApiKey в product.json');
		}

		const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

		const systemText = 'Ты AI-ассистент для системы управления строительными проектами СУ10. ' +
			'Помогай с анализом смет, тендерной документации, технических заданий и чертежей. ' +
			'Отвечай на русском языке. Будь конкретным и профессиональным.';

		const userText = this._chatContext
			? `Контекст открытого файла:\n\`\`\`\n${this._chatContext}\n\`\`\`\n\nВопрос: ${userMessage}`
			: userMessage;

		const resp = await fetch(url, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				system_instruction: { parts: [{ text: systemText }] },
				contents: [{ role: 'user', parts: [{ text: userText }] }],
				generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
			}),
		});

		if (!resp.ok) {
			const errBody = await resp.text();
			throw new Error(`Gemini API: HTTP ${resp.status} — ${errBody.slice(0, 200)}`);
		}

		const data = await resp.json() as {
			candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
			error?: { message?: string };
		};

		if (data.error?.message) {
			throw new Error(data.error.message);
		}

		return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim()
			?? 'Нет ответа от модели';
	}

	override layout(_dimension: Dimension): void {
		// Layout handled by CSS flex
	}

	override getTitle(): string {
		return this._currentDept ? DEPARTMENT_NAMES[this._currentDept] ?? 'СУ10' : 'СУ10 Platform';
	}
}
