'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { AllgasApi, API_VERSION } = require('../dist/credentials/AllgasApi.credentials');

test('credential sends the bearer key and Api-Version (only that version header), and tests with GET /contacts?page_size=1', () => {
	const cred = new AllgasApi();
	assert.equal(cred.name, 'allgasApi');
	assert.equal(API_VERSION, '2026-11-01');
	assert.equal(cred.authenticate.properties.headers.Authorization, '=Bearer {{$credentials.apiKey}}');
	assert.equal(cred.authenticate.properties.headers['Api-Version'], '2026-11-01');
	assert.equal(cred.test.request.url, '/contacts');
	assert.deepEqual(cred.test.request.qs, { page_size: 1 });
	assert.match(cred.test.request.baseURL, /\$credentials\.baseUrl/);
	const base = cred.properties.find((p) => p.name === 'baseUrl');
	assert.equal(base.default, 'https://api.allgas.ai/api/v1');
	assert.equal(cred.properties.find((p) => p.name === 'apiKey').typeOptions.password, true);
});

test('package.json n8n block points at the built files', () => {
	const pkg = require('../package.json');
	const fs = require('fs');
	const path = require('path');
	assert.ok(pkg.keywords.includes('n8n-community-node-package'));
	assert.equal(pkg.peerDependencies['n8n-workflow'], '*');
	for (const f of [...pkg.n8n.credentials, ...pkg.n8n.nodes]) assert.ok(fs.existsSync(path.join(__dirname, '..', f)), f);
	assert.ok(fs.existsSync(path.join(__dirname, '..', 'dist/nodes/Allgas/allgas.svg')));
});

test('the API key placeholder shows ag_live_; no prefix check', () => {
	const key = new AllgasApi().properties.find((p) => p.name === 'apiKey');
	assert.match(key.placeholder, /^ag_live_/);
	assert.equal(key.typeOptions.regex, undefined);
});
