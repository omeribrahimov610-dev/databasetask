import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { filterUsers } from '../js/filter.js';

const sampleUsers = [
  {
    id: 1,
    name: 'Aysel Mammadova',
    email: 'aysel@example.com',
    role: 'Developer',
    department: 'Engineering',
  },
  {
    id: 2,
    name: 'Kamran Aliyev',
    email: 'kamran@example.com',
    role: 'Designer',
    department: 'Product Design',
  },
  {
    id: 3,
    name: 'Nigar Hasanova',
    email: 'nigar@example.com',
    role: 'Manager',
    department: 'Engineering',
  },
  {
    id: 4,
    name: 'Tural Huseynov',
    email: 'tural@example.com',
    role: 'Developer',
    department: 'Platform',
  },
];

describe('filterUsers', () => {
  it('filters users by name, email, or department case-insensitively', () => {
    const byName = filterUsers(sampleUsers, '  AYSEL ');
    assert.equal(byName.length, 1);
    assert.equal(byName[0].id, 1);

    const byDepartment = filterUsers(sampleUsers, 'engineering');
    assert.deepEqual(
      byDepartment.map((u) => u.id),
      [1, 3],
    );
  });

  it('filters users by role and returns all when role is "all"', () => {
    const developers = filterUsers(sampleUsers, '', 'Developer');
    assert.deepEqual(
      developers.map((u) => u.id),
      [1, 4],
    );

    const allUsers = filterUsers(sampleUsers, '', 'all');
    assert.equal(allUsers.length, 4);
  });

  it('combines search query and role filter', () => {
    const result = filterUsers(sampleUsers, 'engineering', 'Manager');
    assert.deepEqual(
      result.map((u) => u.name),
      ['Nigar Hasanova'],
    );
  });

  it('returns an empty array when no users match', () => {
    const result = filterUsers(sampleUsers, 'nonexistent', 'Developer');
    assert.deepEqual(result, []);
  });
});
