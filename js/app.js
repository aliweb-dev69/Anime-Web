// ===== STATE =====
let currentSection = 'home';
let currentAnime = null;
let currentEpisode = 1;
let heroIndex = 0;
let watchlist = JSON.parse(localStorage.getItem('aniverse_watchlist') || '[]');
let continueWatching = JSON.parse(localStorage.getItem('aniverse_continue') || '[]');
let historyStack = ['home'];

const heroAnime = animeData.filter(a => a.popular).slice(0, 5);

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderHome();
  renderGenres();
  updateWatchlistUI();
  setupSearch();
  loadTheme();
  
  // Close dropdowns on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.user-menu')) {
      document.getElementById('userDropdown').classList.remove('active');
    }
    if (!e.target.closest('.search-box')) {
      document.getElementById('searchResults').classList.remove('active');
    }
  });
});

// ===== NAVIGATION =====
function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(id + 'Section').classList.add('active');
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const link = document.querySelector(`.nav-link[data-section="${id}"]`);
  if (link) link.classList.add('active');
  currentSection = id;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showHome() {
  historyStack = ['home'];
  showSection('home');
  renderHome();
}

function showBrowse() {
  historyStack.push('browse');
  showSection('browse');
  applyFilters();
}

function showGenres() {
  historyStack.push('genres');
  showSection('genres');
  document.getElementById('genresGrid').style.display = 'grid';
  document.getElementById('genreResults').style.display = 'none';
}

function showWatchlist() {
  historyStack.push('watchlist');
  showSection('watchlist');
  renderWatchlist();
}

function showDetails(id) {
  const anime = animeData.find(a => a.id === id);
  if (!anime) return;
  currentAnime = anime;
  historyStack.push('details');
  showSection('details');
  renderDetails(anime);
}

function goBack() {
  if (historyStack.length > 1) {
    historyStack.pop();
    const prev = historyStack[historyStack.length - 1];
    if (prev === 'home') showHome();
    else if (prev === 'browse') showBrowse();
    else if (prev === 'genres') showGenres();
    else if (prev === 'watchlist') showWatchlist();
    else showHome();
  } else {
    showHome();
  }
}

function goBackFromPlayer() {
  if (currentAnime) {
    showDetails(currentAnime.id);
  } else {
    showHome();
  }
}

// ===== RENDER HOME =====

function renderPortfolio() {
  const grid = document.getElementById('portfolioGrid');
  if (!grid) return;
  const items = [...animeData].sort((a, b) => b.rating - a.rating).slice(0, 12);
  grid.innerHTML = items.map(a => {
    const isNew = a.new || a.status === 'Ongoing';
    return (
      '<div class="pf-card" onclick="showDetails(' + a.id + ')">' +
        (isNew ? '<span class="pf-badge">NEW</span>' : '') +
        '<span class="pf-rating"><i class="fas fa-star"></i> ' + a.rating + '</span>' +
        '<img src="' + a.poster + '" alt="" loading="lazy" onerror="this.src=\'https://placehold.co/300x450/1a1a24/e50914?text=Anime\'" />' +
        '<div class="pf-overlay">' +
          '<h3>' + a.title + '</h3>' +
          '<span>★ ' + a.rating + ' · ' + a.year + '</span>' +
        '</div>' +
      '</div>'
    );
  }).join('');
}

function renderHome() {
  updateHero();
  renderRow('popularList', animeData.filter(a => a.popular));
  renderRow('newList', animeData.filter(a => a.new));
  renderRow('topRatedList', [...animeData].sort((a, b) => b.rating - a.rating).slice(0, 10));
  renderRow('actionList', animeData.filter(a => a.genres.includes('Action')));
  renderContinue();
  if (typeof renderTop10 === "function") renderTop10();
  if (typeof renderPortfolio === "function") renderPortfolio();
}

function renderRow(containerId, list) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = list.map(a => createCard(a)).join('');
}

function createCard(anime) {
  const inList = watchlist.includes(anime.id);
  // Better image: try larger version + solid fallback
  const imgSrc = anime.poster || '';
  return `
    <div class="anime-card" onclick="showDetails(${anime.id})">
      <div class="card-poster">
        <div class="card-skeleton"></div>
        <img 
          src="${imgSrc}" 
          alt="${anime.title}" 
          loading="lazy" 
          decoding="async"
          onload="this.classList.add('loaded'); this.previousElementSibling.style.display='none';"
          onerror="this.onerror=null; this.src='https://placehold.co/300x450/1a1a24/e50914?text=${encodeURIComponent(anime.title.slice(0,12))}'; this.classList.add('loaded'); this.previousElementSibling.style.display='none';"
        />
        <div class="card-rating"><i class="fas fa-star"></i> ${anime.rating}</div>
        <div class="card-badge">${anime.status === 'Ongoing' ? 'NEW' : ''}</div>
        <div class="card-overlay">
          <div class="card-actions">
            <button class="card-action-btn" onclick="event.stopPropagation(); playAnime(${anime.id})" title="Play">
              <i class="fas fa-play"></i>
            </button>
            <button class="card-action-btn ${inList ? 'active' : ''}" onclick="event.stopPropagation(); toggleWatchlist(${anime.id})" title="${inList ? 'Remove' : 'Add to List'}">
              <i class="fas fa-${inList ? 'check' : 'plus'}"></i>
            </button>
            <button class="card-action-btn" onclick="event.stopPropagation(); showDetails(${anime.id})" title="Info">
              <i class="fas fa-info"></i>
            </button>
          </div>
          <p class="card-title-overlay">${anime.title}</p>
        </div>
      </div>
      <div class="card-info">
        <h3>${anime.title}</h3>
        <span>${anime.year} • ${anime.episodes} Ep • ★ ${anime.rating}</span>
      </div>
    </div>
  `;
}

function renderContinue() {
  const row = document.getElementById('continueRow');
  const list = document.getElementById('continueList');
  if (continueWatching.length === 0) {
    row.style.display = 'none';
    return;
  }
  row.style.display = 'block';
  list.innerHTML = continueWatching.map(item => {
    const anime = animeData.find(a => a.id === item.id);
    if (!anime) return '';
    return `
      <div class="anime-card" onclick="playAnime(${anime.id}, ${item.episode})">
        <div class="card-poster">
          <img src="${anime.poster}" alt="${anime.title}" loading="lazy" />
          <div class="card-rating">Ep ${item.episode}</div>
          <div class="card-overlay">
            <div class="card-actions">
              <button class="card-action-btn" onclick="event.stopPropagation(); playAnime(${anime.id}, ${item.episode})">
                <i class="fas fa-play"></i>
              </button>
            </div>
          </div>
        </div>
        <div class="card-info">
          <h3>${anime.title}</h3>
          <span>Episode ${item.episode}</span>
        </div>
      </div>
    `;
  }).join('');
}

// ===== HERO =====
function updateHero() {
  const anime = heroAnime[heroIndex];
  const bg = document.querySelector('.hero-bg');
  bg.style.backgroundImage = `url(${anime.banner || anime.poster})`;
  document.getElementById('heroTitle').textContent = anime.title;
  document.getElementById('heroDesc').textContent = anime.description;
  
  const meta = document.querySelector('.hero-meta');
  meta.innerHTML = `
    <span class="rating"><i class="fas fa-star"></i> ${anime.rating}</span>
    <span>${anime.year}</span>
    <span>${anime.episodes} Episodes</span>
    ${anime.genres.slice(0, 3).map(g => `<span class="genre-tag">${g}</span>`).join('')}
  `;
  
  const icon = document.getElementById('heroWatchlistIcon');
  if (icon) {
    icon.className = watchlist.includes(anime.id) ? 'fas fa-check' : 'fas fa-plus';
  }
  
  // Update play buttons
  document.querySelector('.hero-btns .btn-primary').onclick = () => playAnime(anime.id);
  document.querySelector('.hero-btns .btn-secondary').onclick = () => toggleWatchlist(anime.id);
  document.querySelector('.hero-btns .btn-ghost').onclick = () => showDetails(anime.id);
}

function nextHero() {
  heroIndex = (heroIndex + 1) % heroAnime.length;
  updateHero();
}

function prevHero() {
  heroIndex = (heroIndex - 1 + heroAnime.length) % heroAnime.length;
  updateHero();
}

// Auto rotate hero
setInterval(() => {
  if (currentSection === 'home') nextHero();
}, 8000);

// ===== DETAILS =====
function renderDetails(anime) {
  document.getElementById('detailsPoster').src = anime.poster;
  document.getElementById('detailsTitle').textContent = anime.title;
  document.getElementById('detailsDesc').textContent = anime.description;
  document.getElementById('detailsStudio').textContent = anime.studio;
  document.getElementById('detailsStatus').textContent = anime.status;
  document.getElementById('detailsEpisodes').textContent = anime.episodes;
  
  document.querySelector('.details-bg').style.backgroundImage = `url(${anime.banner || anime.poster})`;
  
  document.getElementById('detailsMeta').innerHTML = `
    <span class="rating" style="color:#ffd700"><i class="fas fa-star"></i> ${anime.rating}</span>
    <span>${anime.year}</span>
    <span>${anime.episodes} Episodes</span>
    ${anime.genres.map(g => `<span class="genre-tag">${g}</span>`).join('')}
  `;
  
  const inList = watchlist.includes(anime.id);
  const wlBtn = document.getElementById('detailsWatchlistBtn');
  wlBtn.innerHTML = inList ? '<i class="fas fa-check"></i> In My List' : '<i class="fas fa-plus"></i> Add to List';
  wlBtn.onclick = () => toggleWatchlist(anime.id);
  
  document.getElementById('detailsPlayBtn').onclick = () => playAnime(anime.id);
  
  // Episodes
  const epGrid = document.getElementById('episodesGrid');
  const maxShow = Math.min(anime.episodes, 24);
  epGrid.innerHTML = Array.from({ length: maxShow }, (_, i) => {
    const ep = i + 1;
    return `
      <div class="episode-card" onclick="playAnime(${anime.id}, ${ep})">
        <div class="ep-num">${ep}</div>
        <div class="ep-info">
          <h4>Episode ${ep}</h4>
          <span>${anime.title}</span>
        </div>
      </div>
    `;
  }).join('');
  
  // Related
  const related = animeData
    .filter(a => a.id !== anime.id && a.genres.some(g => anime.genres.includes(g)))
    .slice(0, 12);
  renderRow('relatedList', related);
}

// ===== PLAYER =====
function playAnime(id, episode = 1) {
  const anime = animeData.find(a => a.id === id);
  if (!anime) return;
  currentAnime = anime;
  currentEpisode = episode;
  
  // Save to continue watching
  continueWatching = continueWatching.filter(c => c.id !== id);
  continueWatching.unshift({ id, episode });
  if (continueWatching.length > 10) continueWatching.pop();
  localStorage.setItem('aniverse_continue', JSON.stringify(continueWatching));
  
  historyStack.push('watch');
  showSection('watch');
  
  document.getElementById('playerTitle').textContent = anime.title;
  document.getElementById('playerEpisode').textContent = `Episode ${episode} of ${anime.episodes}`;
  
  // Use a sample video (Big Buck Bunny) as demo since we can't stream real anime
  const video = document.getElementById('videoPlayer');
  video.poster = anime.banner || anime.poster;
  video.src = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
  video.load();
  
  document.getElementById('playerOverlay').classList.remove('hidden');
  
  // Episode list
  const epList = document.getElementById('playerEpList');
  const maxEp = Math.min(anime.episodes, 50);
  epList.innerHTML = Array.from({ length: maxEp }, (_, i) => {
    const ep = i + 1;
    return `<button class="ep-btn ${ep === episode ? 'active' : ''}" onclick="playAnime(${id}, ${ep})">${ep}</button>`;
  }).join('');
  
  document.getElementById('prevEpBtn').disabled = episode <= 1;
  document.getElementById('nextEpBtn').disabled = episode >= anime.episodes;
  
  showToast(`Now playing: ${anime.title} - Ep ${episode}`, 'success');
}

function playVideo() {
  const video = document.getElementById('videoPlayer');
  video.play();
  document.getElementById('playerOverlay').classList.add('hidden');
}

function prevEpisode() {
  if (currentEpisode > 1) playAnime(currentAnime.id, currentEpisode - 1);
}

function nextEpisode() {
  if (currentEpisode < currentAnime.episodes) playAnime(currentAnime.id, currentEpisode + 1);
}

// ===== WATCHLIST =====
function toggleWatchlist(id) {
  const idx = watchlist.indexOf(id);
  const anime = animeData.find(a => a.id === id);
  if (idx > -1) {
    watchlist.splice(idx, 1);
    showToast(`Removed "${anime.title}" from list`, 'error');
  } else {
    watchlist.push(id);
    showToast(`Added "${anime.title}" to My List`, 'success');
  }
  localStorage.setItem('aniverse_watchlist', JSON.stringify(watchlist));
  updateWatchlistUI();
  
  // Re-render current views
  if (currentSection === 'home') renderHome();
  if (currentSection === 'browse') applyFilters();
  if (currentSection === 'watchlist') renderWatchlist();
  if (currentSection === 'details' && currentAnime) renderDetails(currentAnime);
}

function updateWatchlistUI() {
  // Update any active buttons if needed
}

function renderWatchlist() {
  const grid = document.getElementById('watchlistGrid');
  const empty = document.getElementById('watchlistEmpty');
  const count = document.getElementById('watchlistCount');
  
  count.textContent = `${watchlist.length} anime in your list`;
  
  if (watchlist.length === 0) {
    grid.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  
  empty.style.display = 'none';
  const list = watchlist.map(id => animeData.find(a => a.id === id)).filter(Boolean);
  grid.innerHTML = list.map(a => createCard(a)).join('');
}

function clearWatchlist() {
  if (watchlist.length === 0) return;
  if (confirm('Clear your entire watchlist?')) {
    watchlist = [];
    localStorage.setItem('aniverse_watchlist', JSON.stringify(watchlist));
    renderWatchlist();
    showToast('Watchlist cleared', 'success');
  }
}

// ===== BROWSE & FILTERS =====
function applyFilters() {
  const sort = document.getElementById('sortSelect').value;
  const year = document.getElementById('yearSelect').value;
  const status = document.getElementById('statusSelect').value;
  
  let list = [...animeData];
  
  if (year !== 'all') {
    if (year === 'older') list = list.filter(a => a.year < 2020);
    else list = list.filter(a => a.year === parseInt(year));
  }
  
  if (status !== 'all') {
    list = list.filter(a => a.status === status);
  }
  
  if (sort === 'popular') list = list.filter(a => a.popular).concat(list.filter(a => !a.popular));
  else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
  else if (sort === 'newest') list.sort((a, b) => b.year - a.year);
  else if (sort === 'title') list.sort((a, b) => a.title.localeCompare(b.title));
  
  document.getElementById('browseGrid').innerHTML = list.map(a => createCard(a)).join('');
}

// ===== GENRES =====
function renderGenres() {
  const grid = document.getElementById('genresGrid');
  grid.innerHTML = genresList.map(g => `
    <div class="genre-card" style="background: ${g.color}" onclick="filterByGenre('${g.name}')">
      <span><i class="fas ${g.icon}"></i> ${g.name}</span>
    </div>
  `).join('');
}

function filterByGenre(genre) {
  historyStack.push('genres');
  showSection('genres');
  document.getElementById('genresGrid').style.display = 'none';
  document.getElementById('genreResults').style.display = 'block';
  document.getElementById('genreTitle').textContent = genre + ' Anime';
  
  const list = animeData.filter(a => a.genres.includes(genre));
  document.getElementById('genreAnimeGrid').innerHTML = list.map(a => createCard(a)).join('');
}

function backToGenres() {
  document.getElementById('genresGrid').style.display = 'grid';
  document.getElementById('genreResults').style.display = 'none';
}

// ===== SEARCH =====
function setupSearch() {
  const input = document.getElementById('searchInput');
  input.addEventListener('focus', () => {
    if (input.value.trim()) handleSearch({ target: input });
  });
}

function handleSearch(e) {
  const query = e.target.value.trim().toLowerCase();
  const results = document.getElementById('searchResults');
  
  if (query.length < 2) {
    results.classList.remove('active');
    return;
  }
  
  const matches = animeData.filter(a =>
    a.title.toLowerCase().includes(query) ||
    a.titleJP.includes(query) ||
    a.genres.some(g => g.toLowerCase().includes(query))
  ).slice(0, 12);
  
  if (matches.length === 0) {
    results.innerHTML = '<div class="search-item"><span style="padding:12px;color:var(--text-muted)">No results found</span></div>';
  } else {
    results.innerHTML = matches.map(a => `
      <div class="search-item" onclick="showDetails(${a.id}); document.getElementById('searchResults').classList.remove('active'); document.getElementById('searchInput').value='';">
        <img src="${a.poster}" alt="${a.title}" onerror="this.src='https://via.placeholder.com/40x56/1a1a24/666?text=?'" />
        <div class="search-item-info">
          <h4>${a.title}</h4>
          <span>${a.year} • ★ ${a.rating}</span>
        </div>
      </div>
    `).join('');
  }
  results.classList.add('active');
}

// ===== THEME =====
function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme');
  const next = current === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next === 'dark' ? '' : 'light');
  localStorage.setItem('aniverse_theme', next);
  document.getElementById('themeIcon').className = next === 'light' ? 'fas fa-sun' : 'fas fa-moon';
}

function loadTheme() {
  const theme = localStorage.getItem('aniverse_theme') || 'dark';
  if (theme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    document.getElementById('themeIcon').className = 'fas fa-sun';
  }
}

// ===== MOBILE MENU =====
function toggleMobileMenu() {
  document.getElementById('mobileMenu').classList.toggle('active');
}

function toggleUserMenu() {
  document.getElementById('userDropdown').classList.toggle('active');
}

// ===== TOAST =====
function showToast(msg, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = 'toast show ' + type;
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== EXTRA FEATURES (fixed) =====
function setAccent(name, el) {
  try {
    if (!name || name === 'red') {
      document.documentElement.removeAttribute('data-accent');
      name = 'red';
    } else {
      document.documentElement.setAttribute('data-accent', name);
    }
    localStorage.setItem('aniverse_accent', name);
    document.querySelectorAll('.accent-dot').forEach(function(d) { d.classList.remove('on'); });
    var dot = el || document.querySelector('.accent-dot[data-a="' + name + '"]');
    if (dot) dot.classList.add('on');
  } catch (e) { console.log(e); }
}

function loadAccent() {
  var a = localStorage.getItem('aniverse_accent') || 'red';
  setAccent(a, null);
}

function showMovies() {
  historyStack.push('movies');
  showSection('movies');
  var list = animeData.filter(function(a) { return a.episodes === 1; });
  if (!list.length) list = animeData.filter(function(a) { return a.episodes <= 3; }).slice(0, 12);
  if (!list.length) list = animeData.slice(0, 8);
  var grid = document.getElementById('moviesGrid');
  if (grid) grid.innerHTML = list.map(function(a) { return createCard(a); }).join('');
}

function randomAnime() {
  var a = animeData[Math.floor(Math.random() * animeData.length)];
  if (a) {
    showDetails(a.id);
    showToast('Random: ' + a.title, 'success');
  }
}

var TRAILERS = {
  1: 'LHtdKWJdif4', 2: 'VQGCKyvzIM4', 3: 'pkKu9hLT-tY', 4: 'MCb13lbVGE0',
  5: '1dy2zPPrKD0', 6: 'NlJZ-YgBb-o', 7: '2uq34TeWEdQ', 10: 'I6VU-_g2XVs',
  11: 'gmRKv7n2If8', 13: 'xU47nhruN-Q'
};

function openTrailer() {
  if (!currentAnime) return;
  var id = TRAILERS[currentAnime.id] || 'LHtdKWJdif4';
  document.getElementById('trailerTitle').textContent = currentAnime.title + ' — Trailer';
  document.getElementById('trailerFrame').src = 'https://www.youtube.com/embed/' + id + '?autoplay=1';
  document.getElementById('trailerModal').classList.add('open');
}

function closeTrailer() {
  var m = document.getElementById('trailerModal');
  if (m) m.classList.remove('open');
  var f = document.getElementById('trailerFrame');
  if (f) f.src = '';
}

function shareAnime() {
  if (!currentAnime) return;
  var text = currentAnime.title + ' — AniVerse';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function() {
      showToast('Copied: ' + currentAnime.title, 'success');
    }).catch(function() { showToast(text, 'success'); });
  } else {
    showToast(text, 'success');
  }
}

function renderTop10() {
  var el = document.getElementById('top10List');
  if (!el) return;
  var top = animeData.slice().sort(function(a, b) { return b.rating - a.rating; }).slice(0, 10);
  el.innerHTML = top.map(function(a, i) {
    return '<div class="anime-card" onclick="showDetails(' + a.id + ')">' +
      '<div class="card-poster">' +
        '<span class="top10-num">' + (i + 1) + '</span>' +
        '<img src="' + a.poster + '" alt="" loading="lazy" onerror="this.src=\'https://placehold.co/300x450/1a1a24/e50914?text=Anime\'" />' +
        '<div class="card-rating"><i class="fas fa-star"></i> ' + a.rating + '</div>' +
      '</div>' +
      '<div class="card-info"><h3>' + a.title + '</h3><span>' + a.year + '</span></div>' +
    '</div>';
  }).join('');
}

document.addEventListener('click', function(e) {
  var m = document.getElementById('trailerModal');
  if (m && e.target === m) closeTrailer();
});

document.addEventListener('DOMContentLoaded', function() {
  loadAccent();
  if (typeof renderTop10 === 'function') renderTop10();
});
