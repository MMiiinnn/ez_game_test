document.addEventListener('DOMContentLoaded', () => {
  const carouselInner = document.getElementById('hero-carousel-inner');
  const indicatorsContainer = document.getElementById('carousel-indicators');
  const btnPrev = document.getElementById('carousel-prev');
  const btnNext = document.getElementById('carousel-next');
  if (!carouselInner) return;

  const slides = [
    {
      label: 'STAFF FAVOURITES',
      title: 'The shelves<br>we keep<br>coming back to',
      desc: "Our booksellers pick the titles they can't stop pressing into customers' hands.",
      btnText: 'Browse bestsellers',
      btnLink: 'books.html?sort=rating',
      bgColor: '#3d5c41'
    },
    {
      label: 'NEW RELEASES',
      title: 'Fresh ink<br>& new<br>adventures',
      desc: 'Discover the latest arrivals that everyone is talking about this month.',
      btnText: 'Shop new arrivals',
      btnLink: 'books.html?sort=featured',
      bgColor: '#4f668f'
    },
    {
      label: 'CURATED COLLECTION',
      title: 'Stories that<br>stay with<br>you forever',
      desc: 'Award-winning fiction and timeless classics for your personal library.',
      btnText: 'Explore fiction',
      btnLink: 'books.html?genre=Fiction',
      bgColor: '#6a5a7c'
    }
  ];

  carouselInner.innerHTML = slides.map((slide, i) => `
    <div class="carousel-slide${i === 0 ? ' active' : ''}" style="background-color: ${slide.bgColor}">
      <div class="hero-content">
        <span class="hero-label">${slide.label}</span>
        <h1 class="hero-title">${slide.title}</h1>
        <p class="hero-desc">${slide.desc}</p>
        <a href="${slide.btnLink}" class="hero-btn">${slide.btnText}</a>
      </div>
    </div>
  `).join('');

  if (indicatorsContainer) {
    indicatorsContainer.innerHTML = slides.map((_, i) => `
      <div class="indicator${i === 0 ? ' active' : ''}" data-index="${i}"></div>
    `).join('');
  }

  const slideEls = document.querySelectorAll('.carousel-slide');
  const indicatorEls = document.querySelectorAll('.indicator');
  let current = 0;
  let timer;

  function goTo(index) {
    if (indicatorEls[current]) indicatorEls[current].classList.remove('active');
    current = (index + slideEls.length) % slideEls.length;
    if (indicatorEls[current]) indicatorEls[current].classList.add('active');
    carouselInner.style.transform = `translateX(-${current * 100}%)`;
  }

  function start() { timer = setInterval(() => goTo(current + 1), 5000); }
  function stop() { clearInterval(timer); }

  if (btnNext) btnNext.addEventListener('click', () => { goTo(current + 1); stop(); start(); });
  if (btnPrev) btnPrev.addEventListener('click', () => { goTo(current - 1); stop(); start(); });

  indicatorEls.forEach(el => {
    el.addEventListener('click', (e) => {
      goTo(parseInt(e.target.dataset.index));
      stop();
      start();
    });
  });

  const carousel = document.querySelector('.hero-carousel');
  carousel.addEventListener('mouseenter', stop);
  carousel.addEventListener('mouseleave', start);

  start();
});
