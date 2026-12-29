import { describe, expect, test } from 'bun:test';

import { recordVocabWord } from './recordVocabWord';

describe('recordVocabWord', () => {
  test('creates one stable Vocab entry and increments later correct resolutions', () => {
    const first = recordVocabWord({ entries: [] }, 'animals-katze');
    const second = recordVocabWord(first, 'animals-katze');

    expect(first.entries).toEqual([{ wordId: 'animals-katze', correctResolutions: 1 }]);
    expect(second.entries).toEqual([{ wordId: 'animals-katze', correctResolutions: 2 }]);
  });

  test('keeps different resolved words as separate entries', () => {
    const first = recordVocabWord({ entries: [] }, 'animals-katze');
    const second = recordVocabWord(first, 'food-brot');

    expect(second.entries).toHaveLength(2);
  });
});

