import { users } from './users.js';
import { filterUsers } from './filter.js';
import { sortUsers } from './sort.js';

const searchInput = document.getElementById('search-input');
const roleFilter = document.getElementById('role-filter');
const sortSelect = document.getElementById('sort-select');
const userGrid = document.getElementById('user-grid');
const userCount = document.getElementById('user-count');
const emptyState = document.getElementById('empty-state');
const resetButton = document.getElementById('reset-filters');

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

function populateRoles() {
  const roles = [...new Set(users.map((user) => user.role))].sort();
  roles.forEach((role) => {
    const option = document.createElement('option');
    option.value = role;
    option.textContent = role;
    roleFilter.appendChild(option);
  });
}

function renderUsers(list) {
  userGrid.innerHTML = '';
  const label = list.length === 1 ? '1 user' : `${list.length} users`;
  userCount.textContent = label;

  if (list.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  const fragment = document.createDocumentFragment();

  list.forEach((user) => {
    const card = document.createElement('article');
    card.className = 'user-card';

    const statusClass = user.status === 'Active' ? 'badge-active' : 'badge-away';

    card.innerHTML = `
      <div class="user-card-header">
        <div class="avatar" aria-hidden="true">${getInitials(user.name)}</div>
        <div>
          <h2 class="user-name">${user.name}</h2>
          <p class="user-department">${user.department}</p>
        </div>
      </div>
      <div class="badges">
        <span class="badge badge-role">${user.role}</span>
        <span class="badge ${statusClass}">${user.status}</span>
      </div>
      <div class="user-meta">
        <a href="mailto:${user.email}">${user.email}</a>
        <span>Location: ${user.location}</span>
      </div>
    `;

    fragment.appendChild(card);
  });

  userGrid.appendChild(fragment);
}

function updateView() {
  const filtered = filterUsers(users, searchInput.value, roleFilter.value);
  const sorted = sortUsers(filtered, sortSelect.value);
  renderUsers(sorted);
}

searchInput.addEventListener('input', updateView);
roleFilter.addEventListener('change', updateView);
sortSelect.addEventListener('change', updateView);
resetButton.addEventListener('click', () => {
  searchInput.value = '';
  roleFilter.value = 'all';
  sortSelect.value = 'name-asc';
  updateView();
});

populateRoles();
updateView();
