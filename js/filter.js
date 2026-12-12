/**
 * Filter directory users by search query and role.
 * @param {Array<Object>} users
 * @param {string} [query='']
 * @param {string} [role='all']
 * @returns {Array<Object>}
 */
export function filterUsers(users, query = '', role = 'all') {
  if (!Array.isArray(users)) {
    return [];
  }

  const normalizedQuery = String(query).trim().toLowerCase();
  const normalizedRole = role || 'all';

  return users.filter((user) => {
    const matchesRole = normalizedRole === 'all' || user.role === normalizedRole;
    if (!matchesRole) {
      return false;
    }

    if (normalizedQuery === '') {
      return true;
    }

    const name = String(user.name ?? '').toLowerCase();
    const email = String(user.email ?? '').toLowerCase();
    const department = String(user.department ?? '').toLowerCase();

    return (
      name.includes(normalizedQuery) ||
      email.includes(normalizedQuery) ||
      department.includes(normalizedQuery)
    );
  });
}
