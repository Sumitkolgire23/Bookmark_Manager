// State Management (In-memory - no localStorage due to sandbox restrictions)
let state = {
  bookmarks: [],
  documents: [],
  categories: [],
  settings: {
    theme: 'light',
    defaultView: 'grid',
    autoCategorize: true,
    autoSummarize: true
  },
  currentPage: 'dashboard',
  filters: {
    category: 'all',
    sort: 'recent',
    searchQuery: ''
  },
  editingBookmark: null
};

// Initialize app
function init() {
  loadMockData();
  setupEventListeners();
  navigateToPage('dashboard');
  updateDashboard();
  renderBookmarks();
  renderDocuments();
  renderCategories();
}

// Load mock data
function loadMockData() {
  // Sample categories
  state.categories = [
    { id: 'cat1', name: 'Development', color: '#3b82f6', icon: '💻', count: 8 },
    { id: 'cat2', name: 'Design', color: '#ec4899', icon: '🎨', count: 5 },
    { id: 'cat3', name: 'Learning', color: '#10b981', icon: '📚', count: 6 },
    { id: 'cat4', name: 'News', color: '#f59e0b', icon: '📰', count: 4 },
    { id: 'cat5', name: 'Tools', color: '#8b5cf6', icon: '🔧', count: 7 }
  ];

  // Sample bookmarks with expanded data
  state.bookmarks = [
    {
      id: '1',
      url: 'https://github.com',
      title: 'GitHub - Where the world builds software',
      description: 'GitHub is where over 100 million developers shape the future of software',
      favicon: 'https://github.com/favicon.ico',
      category: 'Development',
      tags: ['coding', 'git', 'version-control'],
      aiSummary: 'GitHub is a platform for version control and collaboration',
      createdAt: '2025-10-20T10:00:00Z',
      visitCount: 15
    },
    {
      id: '2',
      url: 'https://stackoverflow.com',
      title: 'Stack Overflow - Where Developers Learn & Share',
      description: 'Stack Overflow is the largest online community for programmers',
      favicon: 'https://cdn.sstatic.net/Sites/stackoverflow/Img/favicon.ico',
      category: 'Development',
      tags: ['programming', 'qa', 'learning'],
      aiSummary: 'Q&A platform for developers to ask and answer programming questions',
      createdAt: '2025-10-21T14:30:00Z',
      visitCount: 42
    },
    {
      id: '3',
      url: 'https://dribbble.com',
      title: 'Dribbble - Discover the World\'s Top Designers',
      description: 'Dribbble is the leading destination to find & showcase creative work',
      favicon: 'https://cdn.dribbble.com/assets/favicon.ico',
      category: 'Design',
      tags: ['design', 'inspiration', 'ui-ux'],
      aiSummary: 'Platform for designers to showcase and discover creative work',
      createdAt: '2025-10-22T09:15:00Z',
      visitCount: 8
    },
    {
      id: '4',
      url: 'https://developer.mozilla.org',
      title: 'MDN Web Docs',
      description: 'Resources for developers, by developers',
      favicon: 'https://developer.mozilla.org/favicon.ico',
      category: 'Learning',
      tags: ['documentation', 'web', 'tutorial'],
      aiSummary: 'Comprehensive web development documentation and tutorials',
      createdAt: '2025-10-23T11:20:00Z',
      visitCount: 28
    },
    {
      id: '5',
      url: 'https://figma.com',
      title: 'Figma - The collaborative interface design tool',
      description: 'Build better products as a team with Figma',
      favicon: 'https://static.figma.com/app/icon/1/favicon.ico',
      category: 'Design',
      tags: ['design-tool', 'prototyping', 'collaboration'],
      aiSummary: 'Collaborative design tool for creating user interfaces',
      createdAt: '2025-10-24T16:45:00Z',
      visitCount: 19
    },
    {
      id: '6',
      url: 'https://tailwindcss.com',
      title: 'Tailwind CSS - Rapidly build modern websites',
      description: 'A utility-first CSS framework for rapidly building custom user interfaces',
      favicon: 'https://tailwindcss.com/favicon.ico',
      category: 'Development',
      tags: ['css', 'framework', 'styling'],
      aiSummary: 'Utility-first CSS framework for fast UI development',
      createdAt: '2025-10-19T08:30:00Z',
      visitCount: 33
    },
    {
      id: '7',
      url: 'https://www.notion.so',
      title: 'Notion - The all-in-one workspace',
      description: 'Write, plan, collaborate, and get organized',
      favicon: 'https://www.notion.so/favicon.ico',
      category: 'Tools',
      tags: ['productivity', 'notes', 'collaboration'],
      aiSummary: 'All-in-one workspace for notes, tasks, wikis, and databases',
      createdAt: '2025-10-18T14:00:00Z',
      visitCount: 52
    },
    {
      id: '8',
      url: 'https://vercel.com',
      title: 'Vercel - Develop. Preview. Ship.',
      description: 'Vercel is the platform for frontend developers',
      favicon: 'https://vercel.com/favicon.ico',
      category: 'Development',
      tags: ['hosting', 'deployment', 'frontend'],
      aiSummary: 'Platform for deploying and hosting frontend applications',
      createdAt: '2025-10-17T10:15:00Z',
      visitCount: 21
    }
  ];

  // Sample documents
  state.documents = [
    {
      id: 'doc1',
      filename: 'project_proposal.pdf',
      fileType: 'pdf',
      size: 524288,
      category: 'Work',
      tags: ['project', 'proposal'],
      uploadedAt: '2025-10-25T10:00:00Z'
    },
    {
      id: 'doc2',
      filename: 'meeting_notes.docx',
      fileType: 'docx',
      size: 102400,
      category: 'Work',
      tags: ['meeting', 'notes'],
      uploadedAt: '2025-10-26T14:30:00Z'
    },
    {
      id: 'doc3',
      filename: 'design_mockup.png',
      fileType: 'image',
      size: 2048000,
      category: 'Design',
      tags: ['mockup', 'design'],
      uploadedAt: '2025-10-27T09:00:00Z'
    }
  ];
}

// Setup event listeners
function setupEventListeners() {
  // Navigation
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const page = item.dataset.page;
      navigateToPage(page);
    });
  });

  // Mobile menu toggle
  document.getElementById('mobileMenuToggle').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('active');
  });

  // Theme toggle
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);

  // Quick Add button
  document.getElementById('quickAddBtn').addEventListener('click', () => openModal('quickAddModal'));

  // Add Bookmark button
  document.getElementById('addBookmarkBtn').addEventListener('click', () => {
    state.editingBookmark = null;
    document.getElementById('bookmarkModalTitle').textContent = 'Add Bookmark';
    clearBookmarkForm();
    openModal('bookmarkModal');
  });

  // Toggle view button
  document.getElementById('toggleViewBtn').addEventListener('click', toggleView);

  // Modal close buttons
  document.querySelectorAll('.modal-close, [data-modal]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const modalId = btn.dataset.modal || btn.closest('.modal').id;
      closeModal(modalId);
    });
  });

  // Quick save
  document.getElementById('quickSaveBtn').addEventListener('click', quickSaveBookmark);

  // Save bookmark
  document.getElementById('saveBookmarkBtn').addEventListener('click', saveBookmark);

  // AI Analyze
  document.getElementById('aiAnalyzeBtn').addEventListener('click', aiAnalyzeBookmark);

  // Filters
  document.getElementById('categoryFilter').addEventListener('change', (e) => {
    state.filters.category = e.target.value;
    renderBookmarks();
  });

  document.getElementById('sortFilter').addEventListener('change', (e) => {
    state.filters.sort = e.target.value;
    renderBookmarks();
  });

  // Global search
  let searchTimeout;
  document.getElementById('globalSearch').addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      if (e.target.value) {
        state.filters.searchQuery = e.target.value;
        navigateToPage('search');
        performSearch(e.target.value);
      }
    }, 300);
  });

  // Main search
  document.getElementById('searchBtn').addEventListener('click', () => {
    const query = document.getElementById('mainSearchInput').value;
    performSearch(query);
  });

  document.getElementById('mainSearchInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      performSearch(e.target.value);
    }
  });

  // Search modes
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Upload document
  document.getElementById('uploadDocBtn').addEventListener('click', () => {
    document.getElementById('fileInput').click();
  });

  document.getElementById('uploadZone').addEventListener('click', () => {
    document.getElementById('fileInput').click();
  });

  document.getElementById('fileInput').addEventListener('change', handleFileUpload);

  // Document filters
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterDocuments(btn.dataset.type);
    });
  });

  // Settings
  document.getElementById('themeSelect').addEventListener('change', (e) => {
    state.settings.theme = e.target.value;
    applyTheme(e.target.value);
  });

  document.getElementById('addCategoryBtn').addEventListener('click', () => {
    openModal('categoryModal');
  });

  document.getElementById('saveCategoryBtn').addEventListener('click', saveCategory);

  // Color picker
  document.querySelectorAll('.color-option').forEach(option => {
    option.addEventListener('click', () => {
      document.querySelectorAll('.color-option').forEach(o => o.classList.remove('selected'));
      option.classList.add('selected');
      document.getElementById('categoryColor').value = option.dataset.color;
    });
  });

  // Data management
  document.getElementById('exportDataBtn').addEventListener('click', exportData);
  document.getElementById('clearDataBtn').addEventListener('click', clearAllData);
}

// Navigation
function navigateToPage(page) {
  state.currentPage = page;
  
  // Update active nav item
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.dataset.page === page) {
      item.classList.add('active');
    }
  });

  // Show active page
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(`${page}Page`).classList.add('active');

  // Close mobile menu
  document.getElementById('sidebar').classList.remove('active');

  // Update page-specific content
  if (page === 'bookmarks') {
    renderBookmarks();
    populateCategoryFilter();
  } else if (page === 'documents') {
    renderDocuments();
  } else if (page === 'settings') {
    renderCategories();
  } else if (page === 'dashboard') {
    updateDashboard();
  }
}

// Dashboard
function updateDashboard() {
  document.getElementById('totalBookmarks').textContent = state.bookmarks.length;
  document.getElementById('totalDocuments').textContent = state.documents.length;
  document.getElementById('totalCategories').textContent = state.categories.length;
  document.getElementById('recentActivity').textContent = state.bookmarks.slice(0, 7).length;

  // Render recent bookmarks
  const recentBookmarks = [...state.bookmarks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 6);
  
  const container = document.getElementById('recentBookmarks');
  container.innerHTML = recentBookmarks.map(bookmark => createBookmarkCard(bookmark)).join('');

  // Add click handlers
  container.querySelectorAll('.bookmark-card').forEach((card, index) => {
    card.addEventListener('click', () => {
      window.open(recentBookmarks[index].url, '_blank');
    });
  });
}

// Bookmarks
function renderBookmarks() {
  let filtered = [...state.bookmarks];

  // Apply category filter
  if (state.filters.category !== 'all') {
    filtered = filtered.filter(b => b.category === state.filters.category);
  }

  // Apply sorting
  switch (state.filters.sort) {
    case 'recent':
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      break;
    case 'alphabetical':
      filtered.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'visited':
      filtered.sort((a, b) => b.visitCount - a.visitCount);
      break;
  }

  const container = document.getElementById('bookmarksList');
  container.innerHTML = filtered.map(bookmark => createBookmarkCard(bookmark, true)).join('');

  // Add click handlers
  container.querySelectorAll('.bookmark-card').forEach((card, index) => {
    const bookmark = filtered[index];
    
    card.addEventListener('click', (e) => {
      if (!e.target.closest('.action-btn')) {
        window.open(bookmark.url, '_blank');
      }
    });

    const editBtn = card.querySelector('.edit-btn');
    if (editBtn) {
      editBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        editBookmark(bookmark);
      });
    }

    const deleteBtn = card.querySelector('.delete-btn');
    if (deleteBtn) {
      deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteBookmark(bookmark.id);
      });
    }
  });

  // Render tag filters
  const allTags = [...new Set(state.bookmarks.flatMap(b => b.tags))];
  const tagFilters = document.getElementById('tagFilters');
  tagFilters.innerHTML = allTags.slice(0, 10).map(tag => 
    `<span class="tag" style="cursor: pointer;">${tag}</span>`
  ).join('');
}

function createBookmarkCard(bookmark, showActions = false) {
  const category = state.categories.find(c => c.name === bookmark.category);
  const categoryColor = category ? category.color : '#3b82f6';
  const categoryIcon = category ? category.icon : '📁';

  return `
    <div class="bookmark-card">
      <div class="bookmark-header">
        <img src="${bookmark.favicon}" alt="" class="bookmark-favicon" onerror="this.style.display='none'">
        <div style="flex: 1; min-width: 0;">
          <div class="bookmark-title">${bookmark.title}</div>
          <div class="bookmark-url">${bookmark.url}</div>
        </div>
      </div>
      <div class="bookmark-description">${bookmark.description}</div>
      <div class="bookmark-meta">
        <span class="category-badge" style="background: ${categoryColor}20; color: ${categoryColor};">
          ${categoryIcon} ${bookmark.category}
        </span>
        ${bookmark.tags.slice(0, 2).map(tag => `<span class="tag">${tag}</span>`).join('')}
      </div>
      ${showActions ? `
        <div class="bookmark-actions">
          <button class="action-btn edit-btn">✏️ Edit</button>
          <button class="action-btn delete-btn">🗑️ Delete</button>
        </div>
      ` : ''}
    </div>
  `;
}

function editBookmark(bookmark) {
  state.editingBookmark = bookmark;
  document.getElementById('bookmarkModalTitle').textContent = 'Edit Bookmark';
  document.getElementById('bookmarkUrl').value = bookmark.url;
  document.getElementById('bookmarkTitle').value = bookmark.title;
  document.getElementById('bookmarkDescription').value = bookmark.description;
  document.getElementById('bookmarkCategory').value = bookmark.category;
  document.getElementById('bookmarkTags').value = bookmark.tags.join(', ');
  openModal('bookmarkModal');
}

function deleteBookmark(id) {
  if (confirm('Are you sure you want to delete this bookmark?')) {
    state.bookmarks = state.bookmarks.filter(b => b.id !== id);
    renderBookmarks();
    updateDashboard();
    showToast('Bookmark deleted successfully');
  }
}

function toggleView() {
  const container = document.getElementById('bookmarksList');
  const isGrid = container.classList.contains('list-view');
  
  if (isGrid) {
    container.classList.remove('list-view');
    document.getElementById('viewIcon').textContent = '📱';
    document.getElementById('viewText').textContent = 'Grid View';
  } else {
    container.classList.add('list-view');
    document.getElementById('viewIcon').textContent = '📋';
    document.getElementById('viewText').textContent = 'List View';
  }
}

function populateCategoryFilter() {
  const select = document.getElementById('categoryFilter');
  select.innerHTML = '<option value="all">All Categories</option>' +
    state.categories.map(cat => `<option value="${cat.name}">${cat.icon} ${cat.name}</option>`).join('');
}

// Quick Add
function quickSaveBookmark() {
  const url = document.getElementById('quickUrl').value;
  const note = document.getElementById('quickNote').value;

  if (!url) {
    alert('Please enter a URL');
    return;
  }

  // Simulate AI categorization
  const category = simulateAICategorization(url);
  
  const bookmark = {
    id: Date.now().toString(),
    url,
    title: extractTitleFromUrl(url),
    description: note,
    favicon: `${new URL(url).origin}/favicon.ico`,
    category,
    tags: [],
    aiSummary: note.substring(0, 150) || 'AI-generated summary',
    createdAt: new Date().toISOString(),
    visitCount: 0
  };

  state.bookmarks.unshift(bookmark);
  closeModal('quickAddModal');
  document.getElementById('quickUrl').value = '';
  document.getElementById('quickNote').value = '';
  showToast('Bookmark saved with AI categorization!');
  updateDashboard();
}

// Add/Edit Bookmark
function saveBookmark() {
  const url = document.getElementById('bookmarkUrl').value;
  const title = document.getElementById('bookmarkTitle').value;
  const description = document.getElementById('bookmarkDescription').value;
  const category = document.getElementById('bookmarkCategory').value;
  const tags = document.getElementById('bookmarkTags').value.split(',').map(t => t.trim()).filter(t => t);

  if (!url) {
    alert('Please enter a URL');
    return;
  }

  if (state.editingBookmark) {
    // Update existing
    const index = state.bookmarks.findIndex(b => b.id === state.editingBookmark.id);
    state.bookmarks[index] = {
      ...state.bookmarks[index],
      url,
      title: title || extractTitleFromUrl(url),
      description,
      category,
      tags,
      updatedAt: new Date().toISOString()
    };
    showToast('Bookmark updated successfully!');
  } else {
    // Create new
    const bookmark = {
      id: Date.now().toString(),
      url,
      title: title || extractTitleFromUrl(url),
      description,
      favicon: `${new URL(url).origin}/favicon.ico`,
      category: category || 'Uncategorized',
      tags,
      aiSummary: description.substring(0, 150) || 'AI-generated summary',
      createdAt: new Date().toISOString(),
      visitCount: 0
    };
    state.bookmarks.unshift(bookmark);
    showToast('Bookmark added successfully!');
  }

  closeModal('bookmarkModal');
  clearBookmarkForm();
  renderBookmarks();
  updateDashboard();
}

function aiAnalyzeBookmark() {
  const url = document.getElementById('bookmarkUrl').value;
  
  if (!url) {
    alert('Please enter a URL first');
    return;
  }

  // Simulate AI analysis
  showToast('Analyzing URL with AI...');
  
  setTimeout(() => {
    const title = extractTitleFromUrl(url);
    const category = simulateAICategorization(url);
    const description = `Auto-generated description for ${title}. This is a ${category.toLowerCase()} resource.`;

    document.getElementById('bookmarkTitle').value = title;
    document.getElementById('bookmarkDescription').value = description;
    document.getElementById('bookmarkCategory').value = category;
    
    showToast('AI analysis complete!');
  }, 1000);
}

function clearBookmarkForm() {
  document.getElementById('bookmarkUrl').value = '';
  document.getElementById('bookmarkTitle').value = '';
  document.getElementById('bookmarkDescription').value = '';
  document.getElementById('bookmarkCategory').value = '';
  document.getElementById('bookmarkTags').value = '';
  populateBookmarkCategories();
}

function populateBookmarkCategories() {
  const select = document.getElementById('bookmarkCategory');
  select.innerHTML = '<option value="">Select a category</option>' +
    state.categories.map(cat => `<option value="${cat.name}">${cat.icon} ${cat.name}</option>`).join('');
}

// Documents
function renderDocuments() {
  const container = document.getElementById('documentsList');
  
  if (state.documents.length === 0) {
    container.innerHTML = '<p style="text-align: center; color: var(--color-text-secondary); padding: 40px;">No documents uploaded yet</p>';
    return;
  }

  container.innerHTML = state.documents.map(doc => createDocumentCard(doc)).join('');

  container.querySelectorAll('.document-card').forEach((card, index) => {
    card.addEventListener('click', () => {
      showToast(`Opening ${state.documents[index].filename}`);
    });
  });
}

function createDocumentCard(doc) {
  const icons = {
    pdf: '📕',
    docx: '📘',
    txt: '📄',
    image: '🖼️'
  };

  return `
    <div class="document-card">
      <div class="doc-icon">${icons[doc.fileType] || '📄'}</div>
      <div class="doc-name">${doc.filename}</div>
      <div class="doc-meta">${formatFileSize(doc.size)} • ${formatDate(doc.uploadedAt)}</div>
    </div>
  `;
}

function handleFileUpload(e) {
  const files = Array.from(e.target.files);
  
  files.forEach(file => {
    const doc = {
      id: Date.now().toString() + Math.random(),
      filename: file.name,
      fileType: getFileType(file.name),
      size: file.size,
      category: 'Uncategorized',
      tags: [],
      uploadedAt: new Date().toISOString()
    };
    
    state.documents.push(doc);
  });

  showToast(`${files.length} document(s) uploaded successfully!`);
  renderDocuments();
  updateDashboard();
  e.target.value = '';
}

function getFileType(filename) {
  const ext = filename.split('.').pop().toLowerCase();
  if (ext === 'pdf') return 'pdf';
  if (ext === 'docx' || ext === 'doc') return 'docx';
  if (ext === 'txt') return 'txt';
  if (['jpg', 'jpeg', 'png', 'gif', 'svg'].includes(ext)) return 'image';
  return 'other';
}

function filterDocuments(type) {
  const container = document.getElementById('documentsList');
  const filtered = type === 'all' 
    ? state.documents 
    : state.documents.filter(doc => doc.fileType === type);
  
  container.innerHTML = filtered.map(doc => createDocumentCard(doc)).join('');
}

// Search
function performSearch(query) {
  const results = [];
  const lowerQuery = query.toLowerCase();

  // Search bookmarks
  state.bookmarks.forEach(bookmark => {
    if (bookmark.title.toLowerCase().includes(lowerQuery) ||
        bookmark.description.toLowerCase().includes(lowerQuery) ||
        bookmark.url.toLowerCase().includes(lowerQuery) ||
        bookmark.tags.some(tag => tag.toLowerCase().includes(lowerQuery))) {
      results.push({
        type: 'bookmark',
        data: bookmark,
        score: calculateRelevance(bookmark, lowerQuery)
      });
    }
  });

  // Search documents
  state.documents.forEach(doc => {
    if (doc.filename.toLowerCase().includes(lowerQuery)) {
      results.push({
        type: 'document',
        data: doc,
        score: calculateRelevance(doc, lowerQuery)
      });
    }
  });

  // Sort by relevance
  results.sort((a, b) => b.score - a.score);

  renderSearchResults(results, query);
}

function calculateRelevance(item, query) {
  let score = 0;
  const title = item.title || item.filename || '';
  const description = item.description || '';
  
  if (title.toLowerCase().includes(query)) score += 10;
  if (description.toLowerCase().includes(query)) score += 5;
  if (item.tags && item.tags.some(tag => tag.toLowerCase().includes(query))) score += 3;
  
  return score;
}

function renderSearchResults(results, query) {
  const container = document.getElementById('searchResults');
  
  if (results.length === 0) {
    container.innerHTML = '<p style="text-align: center; color: var(--color-text-secondary); padding: 40px;">No results found</p>';
    return;
  }

  container.innerHTML = `
    <h3 style="margin-bottom: 16px; color: var(--color-text);">Found ${results.length} results for "${query}"</h3>
    ${results.map(result => createSearchResultCard(result)).join('')}
  `;

  // Add click handlers
  container.querySelectorAll('.search-result-card').forEach((card, index) => {
    card.addEventListener('click', () => {
      const result = results[index];
      if (result.type === 'bookmark') {
        window.open(result.data.url, '_blank');
      } else {
        showToast(`Opening ${result.data.filename}`);
      }
    });
  });
}

function createSearchResultCard(result) {
  const { type, data } = result;
  
  if (type === 'bookmark') {
    return `
      <div class="search-result-card">
        <span class="result-type" style="background: var(--color-bg-1);">🔖 Bookmark</span>
        <div class="result-title">${data.title}</div>
        <div class="result-snippet">${data.description}</div>
      </div>
    `;
  } else {
    return `
      <div class="search-result-card">
        <span class="result-type" style="background: var(--color-bg-2);">📄 Document</span>
        <div class="result-title">${data.filename}</div>
        <div class="result-snippet">${formatFileSize(data.size)} • ${formatDate(data.uploadedAt)}</div>
      </div>
    `;
  }
}

// Categories
function renderCategories() {
  const container = document.getElementById('categoriesList');
  
  container.innerHTML = state.categories.map(category => `
    <div class="category-item">
      <div class="category-info">
        <div class="category-color-dot" style="background: ${category.color};"></div>
        <span class="category-name">${category.icon} ${category.name}</span>
      </div>
      <div class="category-actions">
        <span class="category-count">${countBookmarksInCategory(category.name)} items</span>
        <button class="icon-btn" onclick="deleteCategory('${category.id}')">🗑️</button>
      </div>
    </div>
  `).join('');
}

function countBookmarksInCategory(categoryName) {
  return state.bookmarks.filter(b => b.category === categoryName).length;
}

function saveCategory() {
  const name = document.getElementById('categoryName').value;
  const icon = document.getElementById('categoryIcon').value;
  const color = document.getElementById('categoryColor').value;

  if (!name) {
    alert('Please enter a category name');
    return;
  }

  const category = {
    id: Date.now().toString(),
    name,
    icon: icon || '📁',
    color: color || '#3b82f6',
    count: 0
  };

  state.categories.push(category);
  closeModal('categoryModal');
  document.getElementById('categoryName').value = '';
  document.getElementById('categoryIcon').value = '';
  renderCategories();
  showToast('Category added successfully!');
}

function deleteCategory(id) {
  if (confirm('Are you sure you want to delete this category?')) {
    state.categories = state.categories.filter(c => c.id !== id);
    renderCategories();
    showToast('Category deleted successfully!');
  }
}

// Theme
function toggleTheme() {
  const html = document.documentElement;
  const currentTheme = html.getAttribute('data-color-scheme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  html.setAttribute('data-color-scheme', newTheme);
  document.querySelector('.theme-icon').textContent = newTheme === 'dark' ? '☀️' : '🌙';
  state.settings.theme = newTheme;
}

function applyTheme(theme) {
  if (theme === 'auto') {
    document.documentElement.removeAttribute('data-color-scheme');
  } else {
    document.documentElement.setAttribute('data-color-scheme', theme);
  }
  document.querySelector('.theme-icon').textContent = theme === 'dark' ? '☀️' : '🌙';
}

// Data Management
function exportData() {
  const data = {
    bookmarks: state.bookmarks,
    documents: state.documents,
    categories: state.categories,
    settings: state.settings
  };
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `bookmark-backup-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Data exported successfully!');
}

function clearAllData() {
  if (confirm('Are you sure you want to clear all data? This cannot be undone!')) {
    state.bookmarks = [];
    state.documents = [];
    renderBookmarks();
    renderDocuments();
    updateDashboard();
    showToast('All data cleared');
  }
}

// Utilities
function simulateAICategorization(url) {
  const urlLower = url.toLowerCase();
  if (urlLower.includes('github') || urlLower.includes('stackoverflow') || urlLower.includes('dev')) {
    return 'Development';
  } else if (urlLower.includes('dribbble') || urlLower.includes('figma') || urlLower.includes('behance')) {
    return 'Design';
  } else if (urlLower.includes('mdn') || urlLower.includes('tutorial') || urlLower.includes('learn')) {
    return 'Learning';
  } else if (urlLower.includes('news') || urlLower.includes('blog')) {
    return 'News';
  } else {
    return 'Tools';
  }
}

function extractTitleFromUrl(url) {
  try {
    const hostname = new URL(url).hostname.replace('www.', '');
    return hostname.split('.')[0].charAt(0).toUpperCase() + hostname.split('.')[0].slice(1);
  } catch {
    return 'Untitled Bookmark';
  }
}

function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  
  return date.toLocaleDateString();
}

function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

// Modal utilities
function openModal(modalId) {
  document.getElementById(modalId).classList.add('active');
  if (modalId === 'bookmarkModal') {
    populateBookmarkCategories();
  }
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove('active');
}

// Toast notification
function showToast(message) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMessage').textContent = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// Initialize on load
window.addEventListener('DOMContentLoaded', init);