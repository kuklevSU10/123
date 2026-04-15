/*---------------------------------------------------------------------------------------------
 * SU10 Platform — Tender Department AI Agent
 * Opens a terminal, runs a Python PDF parser, returns result to the AI chat.
 * Called from su10Commands.ts via 'su10.runTenderAgent' command.
 *--------------------------------------------------------------------------------------------*/

import { Action2, registerAction2 } from '../../../../platform/actions/common/actions.js';
import { ServicesAccessor } from '../../../../platform/instantiation/common/instantiation.js';
import { ITerminalService } from '../../../contrib/terminal/browser/terminal.js';
import { INotificationService, Severity } from '../../../../platform/notification/common/notification.js';
import { ITerminalLaunchError } from '../../../../platform/terminal/common/terminal.js';

// Path to the Python parser script bundled with the platform
const PDF_PARSER_SCRIPT = 'C:\\SU10\\scripts\\parse_tender_pdf.py';

/**
 * AI Tender Agent — example architecture:
 *
 *  1. User asks: "Разбери PDF тендера на диске C:\Тендеры\Тендер_042.pdf"
 *  2. AI chat (su10TopBar.contribution.ts) detects intent and calls this command
 *  3. This command opens a hidden terminal, runs the Python script
 *  4. Terminal output is captured and returned to the chat
 *
 * The Python script (parse_tender_pdf.py) should:
 *   - Accept: python parse_tender_pdf.py <pdf_path> --json
 *   - Return: JSON with extracted fields (lot name, deadline, price, etc.)
 */
registerAction2(class extends Action2 {
	constructor() {
		super({
			id: 'su10.runTenderAgent',
			title: { value: 'SU10: Run Tender Agent', original: 'SU10: Run Tender Agent' },
		});
	}

	async run(accessor: ServicesAccessor, pdfPath: string): Promise<string> {
		const terminalService = accessor.get(ITerminalService);
		const notificationService = accessor.get(INotificationService);

		// Create a terminal instance (hidden from user)
		const terminal = await terminalService.createTerminal({
			config: {
				name: 'СУ10 Агент',
				hideFromUser: true,
				executable: 'python',
				args: [PDF_PARSER_SCRIPT, pdfPath, '--json'],
			},
		});

		return new Promise<string>((resolve, reject) => {
			let output = '';
			const timeout = setTimeout(() => {
				terminal.dispose();
				reject(new Error('Timeout: Python parser took too long'));
			}, 30_000);

			// Collect terminal data
			terminal.onData((data: string) => { output += data; });

			// Wait for process exit
			terminal.onExit((exitCodeOrError: number | ITerminalLaunchError | undefined) => {
				clearTimeout(timeout);
				terminal.dispose();

				const exitCode = typeof exitCodeOrError === 'number' ? exitCodeOrError : 1;

				if (exitCode !== 0) {
					notificationService.notify({
						severity: Severity.Error,
						message: `СУ10 Агент: Ошибка парсера PDF (код ${exitCode})`,
					});
					reject(new Error(`Parser exited with code ${exitCode}`));
					return;
				}

				// Extract JSON from terminal output
				const jsonMatch = output.match(/\{[\s\S]*\}/);
				if (jsonMatch) {
					resolve(jsonMatch[0]);
				} else {
					resolve(output.trim());
				}
			});
		});
	}
});

/*
 * PYTHON PARSER SCRIPT TEMPLATE
 * Save as C:\SU10\scripts\parse_tender_pdf.py
 *
 * import sys, json, re
 * import pdfplumber   # pip install pdfplumber
 *
 * def parse_tender(path):
 *     with pdfplumber.open(path) as pdf:
 *         text = '\n'.join(p.extract_text() or '' for p in pdf.pages)
 *
 *     return {
 *         "lot_name":   re.search(r'Наименование лота[:\s]+(.+)', text, re.I)?.group(1)?.strip(),
 *         "deadline":   re.search(r'Срок подачи[:\s]+(.+)', text, re.I)?.group(1)?.strip(),
 *         "price":      re.search(r'Начальная цена[:\s]+([\d\s,.]+)', text, re.I)?.group(1)?.strip(),
 *         "raw_text":   text[:2000],
 *     }
 *
 * if __name__ == '__main__':
 *     result = parse_tender(sys.argv[1])
 *     print(json.dumps(result, ensure_ascii=False))
 */
