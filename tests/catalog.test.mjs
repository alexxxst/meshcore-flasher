import test from 'node:test';
import assert from 'node:assert/strict';

import { formatNotes } from '../js/catalog.js';

test('formatNotes keeps issue numbers as plain text', () => {
  const html = formatNotes('Blacklist каналов и префиксов (#2343), синхронизация времени.');

  assert.match(html, /\(#2343\)/);
  assert.doesNotMatch(html, /<a\b/);
  assert.doesNotMatch(html, /github\.com/);
});

test('formatNotes puts the MeshCore build line on its own line', () => {
  const html = formatNotes('Blacklist каналов и префиксов (#2343). Собрано из MeshCore 1.19.');

  assert.equal(
    html,
    'Blacklist каналов и префиксов (#2343).<br>Собрано из MeshCore 1.19.',
  );
});

test('formatNotes escapes markup and keeps line breaks', () => {
  const html = formatNotes('a <b> & "c"\nвторая строка');

  assert.equal(html, 'a &lt;b&gt; &amp; &quot;c&quot;<br>вторая строка');
});

test('formatNotes keeps RS232 pin notes intact', () => {
  const html = formatNotes('Мост RS232, RX 15 / TX 16. Blacklist каналов и префиксов (#2343), синхронизация времени. Собрано из MeshCore 1.19.');

  assert.match(html, /Мост RS232, RX 15 \/ TX 16\./);
  assert.match(html, /<br>Собрано из MeshCore 1\.19\./);
  assert.doesNotMatch(html, /github\.com/);
});
