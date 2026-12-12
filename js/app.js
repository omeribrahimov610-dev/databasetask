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

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

function populateRoles() {
  const roles = [...new Set(users.map((user) => user.role))].sort();
  roles.forEach((role) => {
    const option = createElement('option', '', role);
    option.value = role;
    roleFilter.appendChild(option);
  });
}

function createUserCard(user) {
  const card = createElement('article', 'user-card');

  const header = createElement('div', 'user-card-header');
  const avatar = createElement('div', 'avatar', getInitials(user.name));
  avatar.setAttribute('aria-hidden', 'true');

  const titleGroup = document.createElement('div');
  titleGroup.append(
    createElement('h2', 'user-name', user.name),
    createElement('p', 'user-department', user.department),
  );
  header.append(avatar, titleGroup);

  const badges = createElement('div', 'badges');
  const statusClass = user.status === 'Active' ? 'badge-active' : 'badge-away';
  badges.append(
    createElement('span', 'badge badge-role', user.role),
    createElement('span', `badge ${statusClass}`, user.status),
  );

  const meta = createElement('div', 'user-meta');
  const emailLink = createElement('a', '', user.email);
  emailLink.href = `mailto:${user.email}`;
  const locationLine = createElement('span', '', `Location: ${user.location}`);
  meta.append(emailLink, locationLine);

  card.append(header, badges, meta);
  return card;
}

function renderUsers(list) {
  userGrid.replaceChildren();
  const label = list.length === 1 ? '1 user' : `${list.length} users`;
  userCount.textContent = label;

  if (list.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  const fragment = document.createDocumentFragment();
  list.forEach((user) => {
    fragment.appendChild(createUserCard(user));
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
  searchInput.focus();
});

populateRoles();
updateView();
