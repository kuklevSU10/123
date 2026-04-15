/*---------------------------------------------------------------------------------------------
 * SU10 Platform — Top Bar Contribution
 * Injects employee profile widget + notification badge into the title bar.
 * Simple DOM injection — no ViewPane complexity.
 *--------------------------------------------------------------------------------------------*/

import { Disposable } from '../../../../base/common/lifecycle.js';
import { $ } from '../../../../base/browser/dom.js';
import { mainWindow } from '../../../../base/browser/window.js';
import { IWorkbenchContribution, registerWorkbenchContribution2, WorkbenchPhase } from '../../../common/contributions.js';
import { IWorkbenchLayoutService, Parts } from '../../../services/layout/browser/layoutService.js';
import { ILifecycleService, LifecyclePhase } from '../../../services/lifecycle/common/lifecycle.js';

export class SU10TopBarContribution extends Disposable implements IWorkbenchContribution {

	static readonly ID = 'su10.topBarContribution';

	constructor(
		@IWorkbenchLayoutService private readonly layoutService: IWorkbenchLayoutService,
		@ILifecycleService lifecycleService: ILifecycleService,
	) {
		super();
		lifecycleService.when(LifecyclePhase.Ready).then(() => {
			// Small delay to ensure titlebar DOM is rendered
			setTimeout(() => this._injectTopBar(), 200);
		});
	}

	private _injectTopBar(): void {
		const titlebar = this.layoutService.getContainer(mainWindow, Parts.TITLEBAR_PART);
		if (!titlebar) { return; }

		// Don't inject twice
		if (titlebar.querySelector('.su10-topbar')) { return; }

		const topBar = $('div.su10-topbar');
		topBar.style.cssText = [
			'position:absolute',
			'right:140px',       // leave room for Minimize/Maximize/Close
			'top:0',
			'height:100%',
			'display:flex',
			'align-items:center',
			'gap:12px',
			'z-index:100',
			'pointer-events:all',
		].join(';');

		// Department quick-access buttons in title bar
		const deptBar = $('div');
		deptBar.style.cssText = 'display:flex;gap:4px;align-items:center';
		const depts: Array<[string, string, string]> = [
			['pto',      '📐', 'ПТО'],
			['tender',   '📋', 'Тендер'],
			['estimate', '💰', 'Сметы'],
			['supply',   '📦', 'Снабжение'],
			['objects',  '🏗️', 'Объекты'],
			['reports',  '📊', 'Отчёты'],
			['ai-chat',  '🤖', 'AI'],
		];

		for (const [dept, icon, label] of depts) {
			const btn = $('button');
			btn.title = label;
			btn.textContent = `${icon} ${label}`;
			btn.style.cssText = [
				'background:rgba(255,255,255,0.1)',
				'border:none',
				'border-radius:4px',
				'color:#fff',
				'padding:3px 8px',
				'font-size:11px',
				'cursor:pointer',
				'white-space:nowrap',
				'transition:background .12s',
			].join(';');
			btn.onmouseenter = () => { btn.style.background = 'rgba(255,255,255,0.22)'; };
			btn.onmouseleave = () => { btn.style.background = 'rgba(255,255,255,0.1)'; };
			btn.onclick = () => {
				// Use VSCode command dispatch
				(window as { su10OpenDept?: (d: string) => void }).su10OpenDept?.(dept);
			};
			deptBar.appendChild(btn);
		}

		topBar.appendChild(deptBar);
		titlebar.style.position = 'relative';
		titlebar.appendChild(topBar);
	}
}

registerWorkbenchContribution2(
	SU10TopBarContribution.ID,
	SU10TopBarContribution,
	WorkbenchPhase.AfterRestored
);
