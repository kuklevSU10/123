/*---------------------------------------------------------------------------------------------
 * SU10 Platform — Commands
 * su10.openDepartment, su10.handleAction, su10.inlineAIRewrite (Ctrl+K)
 *--------------------------------------------------------------------------------------------*/

import { Action2, registerAction2 } from '../../../../platform/actions/common/actions.js';
import { ServicesAccessor } from '../../../../platform/instantiation/common/instantiation.js';
import { IEditorService } from '../../../services/editor/common/editorService.js';
import { IProductService } from '../../../../platform/product/common/productService.js';
import { KeyCode, KeyMod } from '../../../../base/common/keyCodes.js';
import { KeybindingWeight } from '../../../../platform/keybinding/common/keybindingsRegistry.js';
import { IQuickInputService } from '../../../../platform/quickinput/common/quickInput.js';
import { INotificationService, Severity } from '../../../../platform/notification/common/notification.js';
import { SU10DepartmentInput, DepartmentId } from './su10DepartmentInput.js';
import { DEPARTMENT_NAMES } from './su10DepartmentContent.js';

interface ISU10Product {
	readonly su10GeminiApiKey?: string;
}

// ─────────────────────────────────────────────────────────────
// su10.openDepartment — opens a department editor tab
// Called from dashboard buttons and keyboard shortcuts
// ─────────────────────────────────────────────────────────────

registerAction2(class extends Action2 {
	constructor() {
		super({
			id: 'su10.openDepartment',
			title: { value: 'SU10: Open Department', original: 'SU10: Open Department' },
		});
	}

	async run(accessor: ServicesAccessor, department: string): Promise<void> {
		const editorService = accessor.get(IEditorService);
		const dept = (department ?? 'pto') as DepartmentId;
		await editorService.openEditor(new SU10DepartmentInput(dept), { pinned: false });
	}
});

// ─────────────────────────────────────────────────────────────
// su10.openAIAssistant (Ctrl+Shift+A) — opens AI chat tab
// ─────────────────────────────────────────────────────────────

registerAction2(class extends Action2 {
	constructor() {
		super({
			id: 'su10.openAIAssistant',
			title: { value: 'SU10: Open AI Assistant', original: 'SU10: Open AI Assistant' },
			keybinding: {
				primary: KeyMod.CtrlCmd | KeyMod.Shift | KeyCode.KeyA,
				weight: KeybindingWeight.WorkbenchContrib,
			},
		});
	}

	async run(accessor: ServicesAccessor): Promise<void> {
		const editorService = accessor.get(IEditorService);
		await editorService.openEditor(new SU10DepartmentInput('ai-chat'), { pinned: false });
	}
});

// ─────────────────────────────────────────────────────────────
// su10.handleAction — generic action dispatch from department panes
// ─────────────────────────────────────────────────────────────

registerAction2(class extends Action2 {
	constructor() {
		super({
			id: 'su10.handleAction',
			title: { value: 'SU10: Handle Action', original: 'SU10: Handle Action' },
		});
	}

	async run(_accessor: ServicesAccessor, action: string, dept: string): Promise<void> {
		// Placeholder: extend with real business logic per action
		console.log(`[SU10] Action "${action}" in department "${dept}"`);
	}
});

// ─────────────────────────────────────────────────────────────
// su10.inlineAIRewrite (Ctrl+K) — Cursor-style inline rewrite
// Reads selected text → Gemini → replaces selection
// ─────────────────────────────────────────────────────────────

registerAction2(class extends Action2 {
	constructor() {
		super({
			id: 'su10.inlineAIRewrite',
			title: { value: 'SU10: AI Inline Rewrite', original: 'SU10: AI Inline Rewrite' },
			keybinding: {
				primary: KeyMod.CtrlCmd | KeyCode.KeyK,
				weight: KeybindingWeight.WorkbenchContrib + 1,
			},
		});
	}

	async run(accessor: ServicesAccessor): Promise<void> {
		const editorService    = accessor.get(IEditorService);
		const quickInputService = accessor.get(IQuickInputService);
		const productService   = accessor.get(IProductService);
		const notifService     = accessor.get(INotificationService);

		const control = editorService.activeTextEditorControl as {
			getSelection?(): { startLineNumber: number; startColumn: number; endLineNumber: number; endColumn: number } | null;
			getModel?(): { getValueInRange?(r: { startLineNumber: number; startColumn: number; endLineNumber: number; endColumn: number }): string } | null;
			executeEdits?(source: string, edits: Array<{ range: { startLineNumber: number; startColumn: number; endLineNumber: number; endColumn: number }; text: string; forceMoveMarkers: boolean }>): boolean;
		} | undefined;

		if (!control) { return; }

		const selection = control.getSelection?.();
		if (!selection) { return; }

		const selectedText = control.getModel?.()?.getValueInRange?.(selection) ?? '';
		if (!selectedText.trim()) {
			notifService.notify({ severity: Severity.Info, message: 'СУ10: Выделите текст для AI-переписывания' });
			return;
		}

		const prompt = await quickInputService.input({
			prompt: 'СУ10 AI: Что сделать с выделенным текстом?',
			placeHolder: 'Например: перепиши как официальный документ / сократи / исправь ошибки',
		});

		if (!prompt) { return; }

		const apiKey = (productService as ISU10Product).su10GeminiApiKey
			?? (globalThis as { __SU10_GEMINI_KEY__?: string }).__SU10_GEMINI_KEY__
			?? '';

		if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY_HERE') {
			notifService.notify({
				severity: Severity.Error,
				message: 'СУ10: Gemini API ключ не настроен. Укажите su10GeminiApiKey в product.json',
			});
			return;
		}

		try {
			const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;
			const resp = await fetch(url, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					system_instruction: {
						parts: [{ text: 'Ты редактор строительных документов СУ10. Верни ТОЛЬКО переработанный текст, без пояснений и кавычек.' }]
					},
					contents: [{ role: 'user', parts: [{ text: `${prompt}\n\nТекст:\n${selectedText}` }] }],
					generationConfig: { temperature: 0.3, maxOutputTokens: 1024 },
				}),
			});

			const data = await resp.json() as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>; error?: { message?: string } };

			if (data.error?.message) { throw new Error(data.error.message); }

			const result = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? '';
			if (!result) { return; }

			control.executeEdits?.('su10.inlineAI', [{
				range: selection,
				text: result,
				forceMoveMarkers: true,
			}]);
		} catch (err: unknown) {
			const msg = err instanceof Error ? err.message : String(err);
			notifService.notify({ severity: Severity.Error, message: `СУ10 AI: ${msg}` });
		}
	}
});

// ─────────────────────────────────────────────────────────────
// Keyboard shortcuts for departments  Ctrl+1…6
// ─────────────────────────────────────────────────────────────

const DEPT_SHORTCUTS: Array<[DepartmentId, number]> = [
	['pto',      KeyCode.Digit1],
	['tender',   KeyCode.Digit2],
	['estimate', KeyCode.Digit3],
	['supply',   KeyCode.Digit4],
	['objects',  KeyCode.Digit5],
	['reports',  KeyCode.Digit6],
];

for (const [dept, key] of DEPT_SHORTCUTS) {
	const id = `su10.openDept.${dept}`;
	registerAction2(class extends Action2 {
		constructor() {
			super({
				id,
				title: { value: `SU10: ${DEPARTMENT_NAMES[dept]}`, original: `SU10: ${DEPARTMENT_NAMES[dept]}` },
				keybinding: {
					primary: KeyMod.CtrlCmd | KeyMod.Alt | key,
					weight: KeybindingWeight.WorkbenchContrib,
				},
			});
		}
		async run(accessor: ServicesAccessor): Promise<void> {
			await accessor.get(IEditorService).openEditor(new SU10DepartmentInput(dept), { pinned: false });
		}
	});
}
