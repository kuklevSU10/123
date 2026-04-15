/*---------------------------------------------------------------------------------------------
 * SU10 Platform — Department Editor Input
 *--------------------------------------------------------------------------------------------*/

import { EditorInput } from '../../../common/editor/editorInput.js';
import { URI } from '../../../../base/common/uri.js';
import { Schemas } from '../../../../base/common/network.js';
import { IUntypedEditorInput } from '../../../common/editor.js';
import { DepartmentId, DEPARTMENT_NAMES } from './su10DepartmentContent.js';

export { DepartmentId, DEPARTMENT_NAMES } from './su10DepartmentContent.js';

export const SU10_DEPARTMENT_EDITOR_ID = 'su10.departmentEditor';

export class SU10DepartmentInput extends EditorInput {

	static readonly ID = SU10_DEPARTMENT_EDITOR_ID;

	constructor(public readonly department: DepartmentId) {
		super();
	}

	override get typeId(): string {
		return SU10DepartmentInput.ID;
	}

	override get editorId(): string | undefined {
		return SU10DepartmentInput.ID;
	}

	override getName(): string {
		return DEPARTMENT_NAMES[this.department] ?? this.department;
	}

	get resource(): URI {
		return URI.from({ scheme: Schemas.walkThrough, authority: `su10_dept_${this.department}` });
	}

	override matches(other: EditorInput | IUntypedEditorInput): boolean {
		if (super.matches(other)) {
			return true;
		}
		return other instanceof SU10DepartmentInput && other.department === this.department;
	}

	override toUntyped(): IUntypedEditorInput {
		return {
			resource: this.resource,
			options: {
				override: SU10DepartmentInput.ID,
				pinned: true,
			}
		};
	}
}
