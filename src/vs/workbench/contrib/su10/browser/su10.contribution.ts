/*---------------------------------------------------------------------------------------------
 * SU10 Platform — Main Contribution
 * Registers editor pane, serializer, default config overrides, and all contributions.
 *--------------------------------------------------------------------------------------------*/

import { Registry } from '../../../../platform/registry/common/platform.js';
import { EditorPaneDescriptor, IEditorPaneRegistry } from '../../../browser/editor.js';
import { EditorExtensions, IEditorFactoryRegistry, IEditorSerializer } from '../../../common/editor.js';
import { SyncDescriptor } from '../../../../platform/instantiation/common/descriptors.js';
import { IInstantiationService } from '../../../../platform/instantiation/common/instantiation.js';
import { Extensions as ConfigurationExtensions, IConfigurationRegistry } from '../../../../platform/configuration/common/configurationRegistry.js';
import { SU10DepartmentInput, DepartmentId } from './su10DepartmentInput.js';
import { SU10DepartmentPane } from './su10DepartmentPane.js';

// ─────────────────────────────────────────────────────────────
// Register the Department EditorPane
// ─────────────────────────────────────────────────────────────

Registry.as<IEditorPaneRegistry>(EditorExtensions.EditorPane).registerEditorPane(
	EditorPaneDescriptor.create(
		SU10DepartmentPane,
		SU10DepartmentPane.ID,
		'SU10 Department'
	),
	[new SyncDescriptor(SU10DepartmentInput)]
);

// ─────────────────────────────────────────────────────────────
// Register editor serializer (so tabs persist across restarts)
// ─────────────────────────────────────────────────────────────

class SU10DepartmentInputSerializer implements IEditorSerializer {
	canSerialize(_input: SU10DepartmentInput): boolean {
		return true;
	}
	serialize(input: SU10DepartmentInput): string {
		return input.department;
	}
	deserialize(_instantiationService: IInstantiationService, serialized: string): SU10DepartmentInput {
		return new SU10DepartmentInput(serialized as DepartmentId);
	}
}

Registry.as<IEditorFactoryRegistry>(EditorExtensions.EditorFactory).registerEditorSerializer(
	SU10DepartmentInput.ID,
	SU10DepartmentInputSerializer
);

// ─────────────────────────────────────────────────────────────
// Default config overrides — hide system files in Explorer
// ─────────────────────────────────────────────────────────────

Registry.as<IConfigurationRegistry>(ConfigurationExtensions.Configuration).registerDefaultConfigurations([{
	overrides: {
		'files.exclude': {
			'**/.git': true,
			'**/.gitignore': true,
			'**/.gitattributes': true,
			'**/node_modules': true,
			'**/.DS_Store': true,
			'**/Thumbs.db': true,
			'**/__pycache__': true,
			'**/*.pyc': true,
			'**/.vscode': true,
			'**/.idea': true,
		},
		'workbench.startupEditor': 'welcomePage',
		'editor.minimap.enabled': false,
		'editor.renderWhitespace': 'none',
		'breadcrumbs.enabled': false,
	}
}]);
