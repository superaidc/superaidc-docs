import test from 'node:test';
import assert from 'node:assert/strict';
import { copyText } from '../src/lib/clipboard.ts';

const withClipboard = async (clipboard, run) => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  Object.defineProperty(globalThis, 'navigator', {
    value: { clipboard },
    configurable: true,
    writable: true,
  });
  try {
    await run();
  } finally {
    if (original) {
      Object.defineProperty(globalThis, 'navigator', original);
    } else {
      delete globalThis.navigator;
    }
  }
};

test('copyText returns false when Clipboard API is unavailable', async () => {
  await withClipboard(undefined, async () => {
    assert.equal(await copyText('example'), false);
  });
});

test('copyText returns false when writeText rejects', async () => {
  await withClipboard(
    {
      writeText: async () => {
        throw new DOMException('denied', 'NotAllowedError');
      },
    },
    async () => {
      assert.equal(await copyText('example'), false);
    },
  );
});

test('copyText returns true and writes the exact text', async () => {
  let written = '';
  await withClipboard(
    {
      writeText: async (text) => {
        written = text;
      },
    },
    async () => {
      assert.equal(await copyText('hello'), true);
      assert.equal(written, 'hello');
    },
  );
});
