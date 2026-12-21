'use strict';

// Names: nothing a workflow builder reads (node and credential names, descriptions, hints, icons) carries a retired
// brand (finn, agnb, hirefinn, allgasnobrakes). The product name is allgas.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { Allgas } = require('../dist/nodes/Allgas/Allgas.node');
const { AllgasTrigger } = require('../dist/nodes/AllgasTrigger/AllgasTrigger.node');
const { AllgasApi } = require('../dist/credentials/AllgasApi.credentials');

const BRAND = /(finn|agnb|hirefinn|allgasnobrakes)/i;
const VISIBLE = new Set(['displayName', 'description', 'hint', 'placeholder', 'subtitle', 'action', 'name']);

function visibleStrings(node, at, out = []) {
	if (Array.isArray(node)) node.forEach((v, i) => visibleStrings(v, `${at}[${i}]`, out));
	else if (node && typeof node === 'object') {
		for (const [k, v] of Object.entries(node)) {
			if (typeof v === 'string' && VISIBLE.has(k)) out.push([`${at}.${k}`, v]);
			else visibleStrings(v, `${at}.${k}`, out);
		}
	}
	return out;
}

test('node, trigger and credential text carries no retired brand', () => {
	const strings = [
		...visibleStrings(new Allgas().description, 'Allgas'),
		...visibleStrings(new AllgasTrigger().description, 'AllgasTrigger'),
		...visibleStrings({ displayName: new AllgasApi().displayName, properties: new AllgasApi().properties }, 'AllgasApi'),
	];
	// Internal names and option values are identifiers, not text: only `name` keys whose value has a space or
	// a capital (display text such as defaults.name) are checked.
	const hits = strings.filter(([k, v]) => (!k.endsWith('.name') || /[A-Z ]/.test(v)) && BRAND.test(v));
	assert.deepEqual(hits, []);
});

test('node and credential names are allgas', () => {
	assert.equal(new Allgas().description.name, 'allgas');
	assert.equal(new AllgasTrigger().description.name, 'allgasTrigger');
	assert.equal(new AllgasApi().name, 'allgasApi');
	assert.equal(new Allgas().description.displayName, 'allgas');
	assert.equal(new AllgasTrigger().description.displayName, 'allgas Trigger');
	assert.equal(new AllgasApi().displayName, 'Allgas API');
});

test('icons carry no retired brand text', () => {
	for (const rel of ['dist/nodes/Allgas/allgas.svg', 'dist/nodes/AllgasTrigger/allgas.svg', 'dist/credentials/allgas.svg']) {
		assert.doesNotMatch(fs.readFileSync(path.join(__dirname, '..', rel), 'utf8'), BRAND, rel);
	}
});
