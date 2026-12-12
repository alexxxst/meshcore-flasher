import test from 'node:test';
import assert from 'node:assert/strict';

import { buildPath, parsePath } from '../js/router.js';

const firmware = {
  role: 'mtl1_868_bridge_rs232_repeater',
  class: 'mtl1-868-bridge-rs232',
  version: { 'v1.19 · BL+TS': { files: [{ type: 'flash-update' }] } },
};
const device = { name: 'MTL-1', firmware: [firmware] };
const config = {
  firmwareClass: { 'mtl1-868': {}, 'mtl1-868-bridge': {}, 'mtl1-868-bridge-rs232': {} },
  device: [device],
};

test('parsePath prefers the longest firmware class prefix', () => {
  const path = buildPath(config, { device, firmware, version: 'v1.19 · BL+TS', firmwareClass: 'mtl1-868-bridge-rs232' });
  const selection = parsePath(config, path);

  assert.equal(selection.firmwareClass, 'mtl1-868-bridge-rs232');
  assert.equal(selection.device, device);
  assert.equal(selection.firmware, firmware);
  assert.equal(selection.version, 'v1.19 · BL+TS');
});

test('parsePath still resolves shorter bridge classes', () => {
  const selection = parsePath(config, '/mtl1-868-bridge-mtl-1/mtl1868bridgerepeater/v119blts');

  assert.equal(selection.firmwareClass, 'mtl1-868-bridge');
  assert.equal(selection.device, device);
});
