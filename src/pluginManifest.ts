/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Personal Journal Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-journal`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-journal',
  version: '0.1.0-alpha.5',
  moduleId: 'journal',
  kind: 'route-cluster',
  title: 'Personal Journal Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@askkim/pedigree-host",
  "@domain/inputSanitization",
  "@domain/models",
  "@domain/speciesMemo",
  "@hooks/workspaceStore/storeFacades"
]),
  sourceFileCount: 16,
  sourceFiles: Object.freeze([
  "src/components/JournalScreen.tsx",
  "src/components/journal/JournalEditorActions.tsx",
  "src/components/journal/JournalEditorAttachments.tsx",
  "src/components/journal/JournalEditorForm.tsx",
  "src/components/journal/JournalEditorToolbar.tsx",
  "src/components/journal/JournalEmptyState.tsx",
  "src/components/journal/JournalEntryCard.tsx",
  "src/components/journal/JournalEntryDeleteControl.tsx",
  "src/components/journal/JournalEntryTimeline.tsx",
  "src/components/journal/JournalHeaderSection.tsx",
  "src/components/journal/JournalRichTextBody.tsx",
  "src/components/journal/JournalSearchFilterSection.tsx",
  "src/components/journal/JournalSummaryStats.tsx",
  "src/components/journal/editorState.ts",
  "src/components/routes/journal.tsx",
  "src/domain/journal.ts"
]),
});
