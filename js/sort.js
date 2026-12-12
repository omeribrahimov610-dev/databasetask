/**
 * Sort directory users by the selected sort key without mutating the input array.
 * @param {Array<Object>} users
 * @param {string} [sortBy='name-asc']
 * @returns {Array<Object>}
 */
export function sortUsers(users, sortBy = 'name-asc') {
  if (!Array.isArray(users)) {
    return [];
  }

  const copy = [...users];

  switch (sortBy) {
    case 'name-desc':
      return copy.sort((a, b) => String(b.name ?? '').localeCompare(String(a.name ?? '')));
    case 'role-asc':
      return copy.sort((a, b) => String(a.role ?? '').localeCompare(String(b.role ?? '')));
    case 'department-asc':
      return copy.sort((a, b) =>
        String(a.department ?? '').localeCompare(String(b.department ?? '')),
      );
    case 'name-asc':
    default:
      return copy.sort((a, b) => String(a.name ?? '').localeCompare(String(b.name ?? '')));
  }
}
