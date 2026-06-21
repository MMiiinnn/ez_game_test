document.addEventListener('DOMContentLoaded', () => {
  const booksGrid = document.getElementById('all-books-grid');
  if (!booksGrid) return;

  const urlParams = new URLSearchParams(window.location.search);
  const initialGenre = urlParams.get('genre') || 'All';
  let currentSort = urlParams.get('sort') || 'featured';

  let currentBooks = [];

  const filterBtns = document.querySelectorAll('.filter-btn');
  const sortSelect = document.getElementById('sortSelect');
  const countDisplay = document.getElementById('books-count');
  const categoryDisplay = document.getElementById('current-category');
  const searchInput = document.getElementById('searchInput');

  setFilterActive(initialGenre);
  sortSelect.value = currentSort;

  if (initialGenre !== 'All') {
    categoryDisplay.textContent = initialGenre;
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const genre = e.target.dataset.genre;
      setFilterActive(genre);

      const url = new URL(window.location);
      if (genre === 'All') {
        url.searchParams.delete('genre');
      } else {
        url.searchParams.set('genre', genre);
      }
      window.history.pushState({}, '', url);

      categoryDisplay.textContent = genre === 'All' ? 'Books' : genre;
      applyFilters();
    });
  });

  sortSelect.addEventListener('change', (e) => {
    currentSort = e.target.value;
    applyFilters();
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      applyFilters();
    });
  }

  function setFilterActive(genre) {
    filterBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.genre === genre);
    });
  }

  function applyFilters() {
    const activeBtn = document.querySelector('.filter-btn.active');
    const genre = activeBtn ? activeBtn.dataset.genre : 'All';
    const query = searchInput ? searchInput.value.toLowerCase() : '';

    currentBooks = api.getBooksByGenre(genre);

    if (query) {
      currentBooks = currentBooks.filter(book =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query)
      );
    }

    switch (currentSort) {
      case 'price-low':
        currentBooks.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        currentBooks.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        currentBooks.sort((a, b) => b.rating - a.rating);
        break;
      default:
        currentBooks.sort((a, b) => parseInt(a.id) - parseInt(b.id));
    }

    renderBooks();
  }

  function renderBooks() {
    countDisplay.textContent = currentBooks.length;

    if (currentBooks.length === 0) {
      booksGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: var(--space-6); color: var(--color-muted);">No books found matching your criteria.</p>';
      return;
    }

    booksGrid.innerHTML = currentBooks.map(book => window.createBookCard(book)).join('');
  }

  setTimeout(applyFilters, 0);
});
