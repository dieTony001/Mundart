import type { VocabLibrary } from '../../../../../types/vocabulary';

/*** Persist the current Vocab library in browser-local storage. */
export function saveVocabLibrary(library: VocabLibrary): void {
  window.localStorage.setItem('mundart:vocab', JSON.stringify(library));
}

