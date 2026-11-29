import test from 'node:test';
import assert from 'node:assert/strict';
import {archiveWindow,activeIssues} from './archive.mjs';

test('public archive includes both boundary days and excludes future editions',()=>{
  const issues=['2026-05-28','2026-05-29','2026-11-29','2026-11-30'].map(published=>({published}));
  assert.deepEqual(activeIssues(issues,archiveWindow('2026-11-29')).map(i=>i.published),['2026-11-29','2026-05-29']);
});
test('calendar-month retention clamps to February in ordinary and leap years',()=>{
  assert.equal(archiveWindow('2027-08-31').cutoff,'2027-02-28');
  assert.equal(archiveWindow('2028-08-31').cutoff,'2028-02-29');
});
test('invalid dates are rejected and an expired archive can be empty',()=>{
  assert.throws(()=>archiveWindow('2026-02-30'));
  assert.deepEqual(activeIssues([{published:'2026-11-16'}],archiveWindow('2027-06-01')),[]);
});
