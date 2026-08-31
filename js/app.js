/**
 * JABARI NURUDDIN (BARRY THE BINARY) - APPLICATION CONTROLLER
 * Renders views (Bio, Albums, External Hub), Theme Switcher (Light/Dark), and UI actions.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Player
  const player = new OrganicAudioPlayer();
  player.init();
  window.appAudioPlayer = player;

  // 2. Initialize Theme Mode
  initThemeToggle();

  // 3. Render Page Views
  initNavigation();
  renderBioSection();
  renderAlbumsSection();
  renderExternalHubSection();
  setupGlobalTriggers();
});

function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (!toggleBtn) return;

  // Check saved theme
  const savedTheme = localStorage.getItem('btb_theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    updateThemeIcon(true);
  }

  toggleBtn.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light-mode');
    localStorage.setItem('btb_theme', isLight ? 'light' : 'dark');
    updateThemeIcon(isLight);
  });
}

function updateThemeIcon(isLight) {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (!toggleBtn) return;
  toggleBtn.innerHTML = isLight 
    ? `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-3.03 0-5.5-2.47-5.5-5.5 0-1.82.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z"/></svg>`
    : `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3" stroke="currentColor" stroke-width="2"/><line x1="12" y1="21" x2="12" y2="23" stroke="currentColor" stroke-width="2"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="currentColor" stroke-width="2"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="currentColor" stroke-width="2"/><line x1="1" y1="12" x2="3" y2="12" stroke="currentColor" stroke-width="2"/><line x1="21" y1="12" x2="23" y2="12" stroke="currentColor" stroke-width="2"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="currentColor" stroke-width="2"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="currentColor" stroke-width="2"/></svg>`;
  toggleBtn.setAttribute('title', isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode');
}

function initNavigation() {
  const tabs = document.querySelectorAll('.nav-tab-btn');
  const sections = document.querySelectorAll('.view-section');

  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      const view = tab.dataset.view;

      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      sections.forEach(s => {
        s.classList.remove('active');
        if (s.id === `view-${view}`) {
          s.classList.add('active');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });
  });
}

function renderBioSection() {
  const bioContainer = document.getElementById('bio-content-container');
  if (!bioContainer) return;

  const bio = ARTIST_DATA.fullBio;
  const phil = ARTIST_DATA.philosophy;

  bioContainer.innerHTML = `
    <div class="organic-bio-wrapper">
      
      <!-- Artist Main Hero Flow -->
      <div class="bio-hero-organic">
        <div class="bio-photo-frame">
          <img src="${ARTIST_DATA.photos.portrait}" alt="${ARTIST_DATA.name}" class="bio-organic-img">
          <div class="photo-organic-overlay"></div>
          <div class="organic-badge">
            <span class="pulse-amber"></span> King of Algs • MC
          </div>
        </div>

        <div class="bio-header-info">
          <span class="organic-tag">LYRICIST & PRODUCER</span>
          <h2 class="artist-title-large">${ARTIST_DATA.name}</h2>
          <span class="artist-aka">aka <strong>${ARTIST_DATA.stageName}</strong></span>
          <p class="hero-tagline">${ARTIST_DATA.tagline}</p>

          <div class="hero-actions-row">
            <button class="btn btn-organic-amber" id="hero-shuffle-btn" onclick="triggerShuffle()">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/></svg>
              ⚡ Shuffle The Vault
            </button>
            <a href="https://www.youtube.com/@JabariNuruddin" target="_blank" rel="noopener" class="btn btn-organic-youtube">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              YouTube
            </a>
            <a href="https://soundcloud.com/jabari-nuruddin" target="_blank" rel="noopener" class="btn btn-organic-outline" style="border-color: var(--accent-soundcloud); color: var(--accent-soundcloud);">
              <span>☁</span> SoundCloud
            </a>
          </div>

          <div class="organic-socials-row">
            ${ARTIST_DATA.externalPlatforms.map(p => `
              <a href="${p.url}" target="_blank" rel="noopener" class="organic-pill-link">
                ${p.icon} ${p.name}
              </a>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Lyrical Technicality Pillars -->
      <div class="philosophy-banner">
        <span class="organic-tag">LYRICAL PHILOSOPHY</span>
        <h3 class="philosophy-heading">The Pillars of Technicality</h3>
        <p class="philosophy-subtitle">${phil.core}</p>

        <div class="pillars-grid">
          ${phil.pillars.map((pillar, i) => `
            <div class="pillar-card">
              <div class="pillar-num">0${i + 1}</div>
              <h4 class="pillar-title">${pillar.title}</h4>
              <p class="pillar-desc">${pillar.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Narrative Section -->
      <div class="bio-narrative-flow">
        <div class="narrative-main">
          <h3 class="narrative-heading">The Flow Architecture</h3>
          <p class="narrative-lead">${bio.lead}</p>
          ${bio.paragraphs.map(p => `<p class="narrative-p">${p}</p>`).join('')}

          <div class="organic-quote-sleeve">
            <blockquote class="organic-quote-text">"${bio.quote}"</blockquote>
            <cite class="organic-quote-author">— Barry The Binary</cite>
          </div>

          <!-- Highlight metrics -->
          <div class="organic-metrics-grid">
            ${bio.highlights.map(h => `
              <div class="organic-metric-card">
                <span class="metric-num">${h.number}</span>
                <span class="metric-title">${h.label}</span>
                <span class="metric-desc">${h.detail}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Aside Imagery -->
        <div class="narrative-aside">
          <div class="aside-image-card">
            <img src="${ARTIST_DATA.photos.studio}" alt="Studio Moments" class="aside-img">
            <span class="aside-caption">In the Lab • Studio Session</span>
          </div>

          <div class="aside-image-card secondary">
            <img src="${ARTIST_DATA.photos.live}" alt="Live Performance" class="aside-img">
            <span class="aside-caption">Live In The Zone</span>
          </div>
        </div>
      </div>

    </div>
  `;
}

function renderAlbumsSection() {
  const albumsGrid = document.getElementById('albums-grid-container');
  if (!albumsGrid) return;

  albumsGrid.innerHTML = ARTIST_DATA.albums.map(album => `
    <article class="organic-album-sleeve" data-album-id="${album.id}">
      
      <div class="sleeve-cover-area">
        <img src="${album.cover}" alt="${album.title}" class="sleeve-img" loading="lazy">
        <div class="sleeve-badge">${album.year}</div>
        <button class="sleeve-play-fab" onclick="playAlbumTrack('${album.id}', 0)" title="Play ${album.title}">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
            <polygon points="6 4 20 12 6 20 6 4" />
          </svg>
        </button>
      </div>

      <div class="sleeve-content">
        <div class="sleeve-header">
          <div>
            <span class="sleeve-sub">${album.subtitle}</span>
            <h3 class="sleeve-title">${album.title}</h3>
          </div>
          <a href="${album.youtubeUrl}" target="_blank" rel="noopener" class="youtube-stream-btn" title="Listen on YouTube">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            YouTube
          </a>
        </div>

        <p class="sleeve-desc">${album.description}</p>

        <!-- Tracklist -->
        <div class="sleeve-tracklist">
          <div class="tracklist-label">TRACKLIST & RHYME SCHEMES</div>
          <div class="tracklist-items">
            ${album.tracks.map((track, idx) => `
              <div class="track-item" data-track-id="${track.id}" onclick="playTrackDirect('${track.id}')">
                <div class="track-info-left">
                  <span class="track-number">${idx + 1}</span>
                  <span class="track-play-glyph">▶</span>
                  <span class="track-heading">${track.title}</span>
                </div>
                <div class="track-info-right">
                  <span class="track-rhyme-tag">${track.rhymeHighlight || track.vibe}</span>
                  <span class="track-time">${track.duration}</span>
                  <a href="${track.youtubeUrl}" target="_blank" rel="noopener" class="track-yt-link" onclick="event.stopPropagation()" title="Open on YouTube">
                    YT ↗
                  </a>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

      </div>

    </article>
  `).join('');
}

function renderExternalHubSection() {
  const container = document.getElementById('external-hub-container');
  if (!container) return;

  container.innerHTML = `
    <div class="external-hub-grid">
      
      <!-- Platforms Cards Row -->
      <div class="platform-cards-row">
        ${ARTIST_DATA.externalPlatforms.map(p => `
          <div class="platform-card">
            <div>
              <div class="platform-card-header">
                <span class="platform-icon">${p.icon}</span>
                <span class="platform-badge">${p.badge}</span>
              </div>
              <h3 class="platform-name">${p.name}</h3>
              <p class="platform-desc">${p.description}</p>
            </div>
            <a href="${p.url}" target="_blank" rel="noopener" class="platform-link-btn ${p.name.toLowerCase().includes('youtube') ? 'youtube' : p.name.toLowerCase().includes('soundcloud') ? 'soundcloud' : 'bandlab'}">
              Visit ${p.name} ↗
            </a>
          </div>
        `).join('')}
      </div>

      <!-- Quick Tracks Directory -->
      <div class="external-catalog-card">
        <h3 class="external-catalog-title">Online Catalog & Video Directory</h3>
        <p class="external-catalog-sub">Quick links to official uploads, videos, and collaborative streams across YouTube and SoundCloud.</p>

        <div class="external-tracks-list">
          ${ARTIST_DATA.externalTracks.map(t => `
            <a href="${t.url}" target="_blank" rel="noopener" class="external-track-row">
              <span class="ext-track-name">${t.title}</span>
              <span class="ext-platform-tag">${t.platform} • ${t.category}</span>
            </a>
          `).join('')}
        </div>
      </div>

    </div>
  `;
}

function playTrackDirect(trackId) {
  if (window.appAudioPlayer) {
    window.appAudioPlayer.playTrackById(trackId);
  }
}

function playAlbumTrack(albumId, trackIndex) {
  const album = ARTIST_DATA.albums.find(a => a.id === albumId);
  if (album && album.tracks[trackIndex]) {
    playTrackDirect(album.tracks[trackIndex].id);
  }
}

function triggerShuffle() {
  if (window.appAudioPlayer) {
    window.appAudioPlayer.shufflePlay();
  }
}

function setupGlobalTriggers() {
  const lyricsToggleBtn = document.getElementById('toggle-lyrics-btn');
  const lyricsDrawer = document.getElementById('lyrics-sync-drawer');

  if (lyricsToggleBtn && lyricsDrawer) {
    lyricsToggleBtn.addEventListener('click', () => {
      lyricsDrawer.classList.toggle('open');
      lyricsToggleBtn.classList.toggle('active');
    });
  }
}
