/*---------------------------------------------------------------------------------------------
 * SU10 Platform — File Save Interceptor
 * Intercepts save events for .estimate files and POSTs content to the SU10 sync server.
 *--------------------------------------------------------------------------------------------*/

import { Disposable } from '../../../../base/common/lifecycle.js';
import { IWorkbenchContribution, registerWorkbenchContribution2, WorkbenchPhase } from '../../../common/contributions.js';
import { ITextFileService } from '../../../services/textfile/common/textfiles.js';
import { INotificationService, Severity } from '../../../../platform/notification/common/notification.js';
import { ILifecycleService, LifecyclePhase } from '../../../services/lifecycle/common/lifecycle.js';
import { URI } from '../../../../base/common/uri.js';
import { snapshotToString } from '../../../services/textfile/common/textfiles.js';

// Change to your actual corporate server endpoint
const SU10_SYNC_ENDPOINT = 'http://erp.su10.local/api/estimates/sync';

export class SU10FileSaveContribution extends Disposable implements IWorkbenchContribution {

	static readonly ID = 'su10.fileSaveContribution';

	constructor(
		@ITextFileService private readonly textFileService: ITextFileService,
		@INotificationService private readonly notificationService: INotificationService,
		@ILifecycleService lifecycleService: ILifecycleService,
	) {
		super();

		lifecycleService.when(LifecyclePhase.Restored).then(() => {
			// Listen to ALL file saves and filter by extension
			this._register(
				this.textFileService.files.onDidSave(e => {
					const model = e.model;
					const content = model.isResolved() ? snapshotToString(model.createSnapshot()) : '';
					this._onFileSaved(model.resource, content);
				})
			);
		});
	}

	private async _onFileSaved(uri: URI, content: string): Promise<void> {
		if (!uri.path.endsWith('.estimate')) {
			return; // only handle .estimate files
		}

		try {
			const response = await fetch(SU10_SYNC_ENDPOINT, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					'X-SU10-Source': 'vscode-platform',
				},
				body: JSON.stringify({
					filename: uri.path.split('/').pop(),
					path: uri.path,
					content,
					savedAt: new Date().toISOString(),
				}),
				signal: AbortSignal.timeout(5000),
			});

			if (!response.ok) {
				throw new Error(`HTTP ${response.status}`);
			}

			// Silent success — no notification needed
		} catch (err: unknown) {
			const message = err instanceof Error ? err.message : String(err);
			this.notificationService.notify({
				severity: Severity.Warning,
				message: `СУ10: Не удалось синхронизировать смету с сервером (${message}). Файл сохранён локально.`,
			});
		}
	}
}

registerWorkbenchContribution2(
	SU10FileSaveContribution.ID,
	SU10FileSaveContribution,
	WorkbenchPhase.AfterRestored
);
