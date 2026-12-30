// Urban Green Cover Management using a Binary Search Tree (BST)
// Each record is keyed by a unique numeric green-space ID.

class TreeNode {
  constructor(record) {
    this.record = record;
    this.left = null;
    this.right = null;
  }
}

class GreenSpaceBST {
  constructor() { this.root = null; }

  insert(record) {
    if (!this.root) { this.root = new TreeNode(record); return true; }
    let current = this.root;
    while (true) {
      if (record.id === current.record.id) return false;
      if (record.id < current.record.id) {
        if (!current.left) { current.left = new TreeNode(record); return true; }
        current = current.left;
      } else {
        if (!current.right) { current.right = new TreeNode(record); return true; }
        current = current.right;
      }
    }
  }

  search(id) {
    let current = this.root;
    while (current) {
      if (id === current.record.id) return current.record;
      current = id < current.record.id ? current.left : current.right;
    }
    return null;
  }

  delete(id) {
    let deleted = false;
    const remove = (node, key) => {
      if (!node) return null;
      if (key < node.record.id) node.left = remove(node.left, key);
      else if (key > node.record.id) node.right = remove(node.right, key);
      else {
        deleted = true;
        if (!node.left) return node.right;
        if (!node.right) return node.left;
        let successor = node.right;
        while (successor.left) successor = successor.left;
        node.record = successor.record;
        node.right = removeSuccessor(node.right);
      }
      return node;
    };
    const removeSuccessor = node => {
      if (!node.left) return node.right;
      node.left = removeSuccessor(node.left);
      return node;
    };
    this.root = remove(this.root, id);
    return deleted;
  }

  traverse(order) {
    const result = [];
    const visit = node => {
      if (!node) return;
      if (order === 'preorder') result.push(node.record.id);
      visit(node.left);
      if (order === 'inorder') result.push(node.record.id);
      visit(node.right);
      if (order === 'postorder') result.push(node.record.id);
    };
    visit(this.root);
    return result;
  }

  getAll() { return this.traverse('inorder').map(id => this.search(id)); }

  height(node = this.root) {
    if (!node) return 0;
    return 1 + Math.max(this.height(node.left), this.height(node.right));
  }
}

const tree = new GreenSpaceBST();
const sampleData = [
  {id: 50, name: 'Central City Park', type: 'Park', area: 12.5},
  {id: 30, name: 'Rose Garden', type: 'Garden', area: 4.2},
  {id: 70, name: 'Green Belt Forest', type: 'Urban Forest', area: 25},
  {id: 20, name: 'Lake View Garden', type: 'Lake Garden', area: 6.8},
  {id: 40, name: 'Community Park', type: 'Park', area: 8.1},
  {id: 60, name: 'East Side Playground', type: 'Playground', area: 2.4},
  {id: 80, name: 'Nature Reserve', type: 'Urban Forest', area: 31.6}
];

const $ = id => document.getElementById(id);
const formatArea = value => `${Number(value).toFixed(1).replace(/\.0$/, '')} acres`;

function renderTree() {
  const canvas = $('treeCanvas');
  canvas.innerHTML = '';
  if (!tree.root) {
    canvas.innerHTML = '<p class="empty">The tree is empty. Add a green space to begin.</p>';
  } else {
    canvas.appendChild(buildNode(tree.root));
  }
  const records = tree.getAll();
  $('spaceCount').textContent = records.length;
  $('totalArea').textContent = formatArea(records.reduce((sum, r) => sum + r.area, 0));
  $('treeHeight').textContent = tree.height();
  $('recordPill').textContent = `${records.length} record${records.length === 1 ? '' : 's'}`;
  $('inorder').textContent = tree.traverse('inorder').join(' → ') || '—';
  $('preorder').textContent = tree.traverse('preorder').join(' → ') || '—';
  $('postorder').textContent = tree.traverse('postorder').join(' → ') || '—';
  $('recordsBody').innerHTML = records.length ? records.map(r =>
    `<tr><td>${r.id}</td><td>${escapeHTML(r.name)}</td><td>${escapeHTML(r.type)}</td><td>${formatArea(r.area)}</td></tr>`
  ).join('') : '<tr><td colspan="4" class="empty-cell">No records available.</td></tr>';
}

function buildNode(node) {
  const wrap = document.createElement('div');
  wrap.className = 'tree-node-wrap';
  const card = document.createElement('div');
  card.className = 'node';
  card.innerHTML = `<strong>${node.record.id}</strong><small>${escapeHTML(node.record.name)}</small><span class="node-area">${formatArea(node.record.area)}</span>`;
  wrap.appendChild(card);
  if (node.left || node.right) {
    const children = document.createElement('div');
    children.className = 'children';
    [node.left, node.right].forEach(child => {
      const slot = document.createElement('div');
      slot.className = 'child-slot';
      if (child) slot.appendChild(buildNode(child));
      else slot.style.minWidth = '40px';
      children.appendChild(slot);
    });
    wrap.appendChild(children);
  }
  return wrap;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

$('spaceForm').addEventListener('submit', event => {
  event.preventDefault();
  const record = {
    id: Number($('spaceId').value),
    name: $('spaceName').value.trim(),
    type: $('spaceType').value,
    area: Number($('spaceArea').value)
  };
  if (!Number.isInteger(record.id) || record.id < 1 || !record.name || !Number.isFinite(record.area) || record.area <= 0) {
    $('formMessage').textContent = 'Please enter a valid ID, name and area greater than zero.';
    return;
  }
  if (!tree.insert(record)) {
    $('formMessage').textContent = `ID ${record.id} already exists. Use a unique ID.`;
    return;
  }
  $('formMessage').textContent = `Added ${record.name} successfully.`;
  $('spaceForm').reset();
  renderTree();
});

$('searchBtn').addEventListener('click', () => {
  const id = Number($('searchId').value);
  if (!id) { $('searchResult').textContent = 'Please enter a valid ID.'; return; }
  const record = tree.search(id);
  $('searchResult').innerHTML = record
    ? `<strong>Record found</strong><br>ID: ${record.id}<br>Name: ${escapeHTML(record.name)}<br>Type: ${escapeHTML(record.type)}<br>Area: ${formatArea(record.area)}`
    : `No green-space record found with ID ${id}.`;
});

$('deleteBtn').addEventListener('click', () => {
  const id = Number($('deleteId').value);
  if (!id) { $('deleteMessage').textContent = 'Please enter a valid ID.'; return; }
  const deleted = tree.delete(id);
  $('deleteMessage').textContent = deleted ? `Record ${id} deleted successfully.` : `Record ${id} was not found.`;
  $('deleteId').value = '';
  renderTree();
});

function loadSampleData() {
  tree.root = null;
  sampleData.forEach(record => tree.insert({...record}));
  $('formMessage').textContent = 'Sample records loaded.';
  $('searchResult').textContent = 'Search by green-space ID to view its details.';
  $('deleteMessage').textContent = '';
  renderTree();
}
$('resetBtn').addEventListener('click', loadSampleData);
loadSampleData();
