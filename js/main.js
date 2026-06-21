window.createBookCard = function(book) {
  const badgeHtml = book.badges.map(b => `<span class="badge ${b}">${b}</span>`).join('');
  const originalPriceHtml = book.originalPrice
    ? `<span class="book-price-original">$${book.originalPrice.toFixed(2)}</span>`
    : '';

  return `
    <div class="book-card" onclick="window.location.href='book-detail.html?id=${book.id}'">
      <div class="book-cover-wrap" style="background-color: ${book.coverColor}">
        ${badgeHtml}
        <div class="book-cover-title">${book.title}</div>
        <div class="book-cover-author">${book.author}</div>
      </div>
      <div class="book-info">
        <h3 class="book-title">${book.title}</h3>
        <p class="book-author">${book.author}</p>
        <div class="book-meta">
          <div>
            <span class="book-price">$${book.price.toFixed(2)}</span>
            ${originalPriceHtml}
          </div>
          <span class="book-rating"><i>★</i> ${book.rating}</span>
        </div>
      </div>
    </div>
  `;
};

document.addEventListener('DOMContentLoaded', () => {
  const genres = ['Fiction', 'Mystery', 'Sci-Fi', 'Poetry', 'Children', 'Non-fiction'];
  genres.forEach(genre => {
    const el = document.getElementById(`count-${genre}`);
    if (el) el.textContent = `${api.getBooksByGenre(genre).length} titles`;
  });

  const featuredGrid = document.getElementById('featured-grid');
  if (featuredGrid) {
    featuredGrid.innerHTML = api.getFeatured().map(window.createBookCard).join('');
  }

  const bestsellersGrid = document.getElementById('bestsellers-grid');
  if (bestsellersGrid) {
    bestsellersGrid.innerHTML = api.getBestsellers().slice(0, 4).map(window.createBookCard).join('');
  }

  const newGrid = document.getElementById('new-grid');
  if (newGrid) {
    newGrid.innerHTML = api.getNewArrivals().slice(0, 4).map(window.createBookCard).join('');
  }

  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath && currentPath !== 'books.html') {
      document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
});
