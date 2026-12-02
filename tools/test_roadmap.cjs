'use strict';
const assert = require('node:assert/strict');
const {test} = require('node:test');
const {validate, refresh, statusLabel} = require('../public/js/roadmap.js');
const registry = require('../_data/roadmap.json');
const copy = () => JSON.parse(JSON.stringify(registry));
const AUTHORING = registry.milestones.findIndex(m => m.id === 'persistent-world-authoring');
const EXTRACTION = registry.milestones.findIndex(m => m.id === 'extraction-survival');
const pr = (e, state = 'merged') => ({number: e.number, base: {repo: {full_name: e.repository}}, draft: state === 'draft', state: ['merged', 'closed'].includes(state) ? 'closed' : 'open', merged: state === 'merged', merge_commit_sha: state === 'merged' ? 'a'.repeat(40) : null});
test('registry is valid and merged prerequisites never complete milestones or make them available', async () => {
  const next = await refresh(copy(), async e => pr(e));
  assert.equal(next.milestones[AUTHORING].status, 'in_progress');
  assert.equal(next.milestones[EXTRACTION].status, 'in_progress');
  assert.ok(next.milestones.every(m => m.availability === 'unverified' || /^https:\/\//.test(m.availability_evidence)));
  assert.equal(next.milestones[AUTHORING].availability, 'unverified');
  assert.equal(statusLabel(next.milestones[AUTHORING]), 'In progress');
  assert.equal(statusLabel(next.milestones[EXTRACTION]), 'In progress');
  assert.ok(next.milestones.filter(m => m.completion).every(m => m.status === 'completed'));
});
test('only reviewed exhaustive implementation acceptance advances a goal', async () => {
  const data = copy(), m = data.milestones[EXTRACTION];
  m.completion = {acceptance_verified: true, basis: 'Required gameplay and recovery contracts verified', required_prs: m.evidence.map(e => `${e.repository}#${e.number}`)};
  const partial = await refresh(data, async e => pr(e, e.number === 3118 ? 'open' : 'merged'));
  assert.equal(partial.milestones[EXTRACTION].status, 'in_progress');
  assert.equal(statusLabel(partial.milestones[EXTRACTION]), 'In progress');
  const done = await refresh(data, async e => pr(e));
  assert.equal(done.milestones[EXTRACTION].status, 'completed');
  assert.equal(done.milestones[EXTRACTION].availability, 'unverified');
  assert.equal(statusLabel(done.milestones[EXTRACTION]), 'Available');
});
test('stored and verified milestones keep their open-playtest labels', () => {
  assert.equal(statusLabel({status: 'completed', availability: 'unverified'}), 'Available');
  assert.equal(statusLabel({status: 'in_progress', availability: 'verified'}), 'Available');
  assert.equal(statusLabel({status: 'planned', availability: 'unverified'}), 'Planned');
});
test('failed refresh is atomic and leaves original last-known-good unchanged', async () => {
  const data = copy(), before = JSON.stringify(data);
  await assert.rejects(refresh(data, async e => { if (e.number === 3118) throw new Error('Rate limit'); return pr(e); }));
  assert.equal(JSON.stringify(data), before);
});
test('planned drafts stay planned; open implementation advances without downgrading existing progress', async () => {
  const planned = copy(); planned.milestones[EXTRACTION].status = 'planned';
  const drafts = await refresh(planned, async e => pr(e, e.number === 3811 ? 'merged' : 'draft'));
  assert.equal(drafts.milestones[EXTRACTION].status, 'planned');
  const active = await refresh(planned, async e => pr(e, e.number === 3082 ? 'open' : 'draft'));
  assert.equal(active.milestones[EXTRACTION].status, 'in_progress');
  const progressed = copy(); progressed.milestones[EXTRACTION].status = 'in_progress';
  const staleDrafts = await refresh(progressed, async e => pr(e, 'draft'));
  assert.equal(staleDrafts.milestones[EXTRACTION].status, 'in_progress');
});
test('wrong repository, malformed merge, unreviewed acceptance and invented availability fail closed', async () => {
  await assert.rejects(refresh(copy(), async e => ({...pr(e), base: {repo: {full_name: 'other/repo'}}})));
  await assert.rejects(refresh(copy(), async e => ({...pr(e), merge_commit_sha: null})));
  const data = copy(); data.milestones[AUTHORING].completion = {acceptance_verified: false, basis: 'Unverified', required_prs: ['Civ13/Civ13#3811']};
  assert.throws(() => validate(data));
  const live = copy(); live.milestones[AUTHORING].availability = 'verified'; assert.throws(() => validate(live));
});
test('neither the milestone count nor the evidence or reference counts are capped', () => {
  const data = copy();
  const extra = {...data.milestones[0].evidence[0], role: 'prerequisite'};
  for (let n = 0; n < 200; n++) data.milestones[0].evidence.push({...extra, number: 100000 + n});
  const template = data.milestones[0];
  for (let n = 0; n < 80; n++) data.milestones.push({...template, id: `extra-${n}`, completion: null, status: 'planned'});
  data.milestones[0].references = Array.from({length: 60}, (_, n) => ({repository: 'Civ13/Civ13', number: 200000 + n}));
  assert.doesNotThrow(() => validate(data));
});

test('every existing card has linked progress; static links neither fetch nor advance state', async () => {
  const data = copy();
  const staticOnly = data.milestones.find(m => m.id === 'cross-server-travel');
  assert.equal(staticOnly.status, 'planned');
  assert.ok(staticOnly.references.length && !staticOnly.evidence.length);
  assert.ok(data.milestones.every(m => m.evidence.length || m.references?.length));
  const expected = new Set(data.milestones.flatMap(m => m.evidence.map(e => `${e.repository}#${e.number}`)));
  const requested = new Set();
  const result = await refresh(data, async e => { requested.add(`${e.repository}#${e.number}`); return pr(e); });
  assert.deepEqual(requested, expected);
  assert.deepEqual(result.milestones.find(m => m.id === staticOnly.id), staticOnly);
});
test('invalid static references and duplicate links fail closed', () => {
  const data = copy(), m = data.milestones[0];
  m.references = [{repository: 'other/repo', number: 1}];
  assert.throws(() => validate(data), /Invalid reference/);
  m.references = [m.evidence[0]];
  assert.throws(() => validate(data), /Duplicate reference/);
  m.references = [{repository: 'Civ13/civ13-wiki', number: 10, label: ''}];
  assert.throws(() => validate(data), /Invalid reference/);
});
