import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { sortUsers } from '../js/sort.js';

const sampleUsers = [
  { id: 1, name: 'Kamran Aliyev', role: 'Designer', department: 'Product Design' },
  { id: 2, name: 'Aysel Mammadova', role: 'Developer', department: 'Engineering' },
  { id: 3, name: 'Nigar Hasanova', role: 'Admin', department: 'Operations' },
];

describe('sortUsers', () => {
  it('sorts users by name ascending and descending without mutating input', () => {
    const asc = sortUsers(sampleUsers, 'name-asc');
    assert.deepEqual(
      asc.map((u) => u.name),
      ['Aysel Mammadova', 'Kamran Aliyev', 'Nigar Hasanova'],
    );

    const desc = sortUsers(sampleUsers, 'name-desc');
    assert.deepEqual(
      desc.map((u) => u.name),
      ['Nigar Hasanova', 'Kamran Aliyev', 'Aysel Mammadova'],
    );

    assert.equal(sampleUsers[0].name, 'Kamran Aliyev');
  });

  it('sorts users by role and department ascending', () => {
    const byRole = sortUsers(sampleUsers, 'role-asc');
    assert.deepEqual(
      byRole.map((u) => u.role),
      ['Admin', 'Designer', 'Developer'],
    );

    const byDepartment = sortUsers(sampleUsers, 'department-asc');
    assert.deepEqual(
      byDepartment.map((u) => u.department),
      ['Engineering', 'Operations', 'Product Design'],
    );
  });
});
