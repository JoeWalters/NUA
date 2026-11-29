'use strict';

// The package is ESM ("type": "module"), so this test imports the module the
// same way the React app does.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { convertDigitsToDOW } from '../src/components/utility_functions/convertDigitsToDOTW.js';

test('a digit string maps to day labels', () => {
    assert.deepEqual(convertDigitsToDOW('12345'), ['M', 'T', 'W', 'Th', 'F']);
});

test('all seven digits produce labels starting Su and ending Sa', () => {
    const labels = convertDigitsToDOW('0123456');
    assert.equal(labels.length, 7);
    assert.equal(labels[0], 'Su');
    assert.equal(labels[6], 'Sa');
});

test('falsy input returns [] without throwing', () => {
    assert.deepEqual(convertDigitsToDOW(null), []);
    assert.deepEqual(convertDigitsToDOW(''), []);
    assert.deepEqual(convertDigitsToDOW(undefined), []);
});

test('non-string input is coerced and does not throw', () => {
    assert.deepEqual(convertDigitsToDOW(12345), ['M', 'T', 'W', 'Th', 'F']);
    assert.doesNotThrow(() => convertDigitsToDOW(['M', 'T']));
});
