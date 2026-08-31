/**
 * JABARI NURUDDIN (BARRY THE BINARY) - BULLETPROOF AUDIO ENGINE
 * - Plays real .m4a / .mp3 / .wav audio files cleanly in all environments (file:// and http://)
 * - Safe WebAudio handling that NEVER silences audio due to browser CORS policies
 * - Full Shuffle Engine, Synced Lyrics Drawer, and Organic Wave Visualizer
 */

class OrganicAudioPlayer {
  constructor() {
    this.playlist = [];
    this.currentIndex = 0;
    this.isPlaying = false;
    this.isShuffle = false;
    
    // Core DOM / Native Audio Element
    this.audioElement = null;
    this.canvas = null;
    this.canvasCtx = null;
    this.animationFrame = null;

    // UI Elements
    this.playBtn = null;
    this.prevBtn = null;
    this.nextBtn = null;
    this.shuffleBtn = null;
    this.progressBar = null;
    this.progressContainer = null;
    this.timeCurrentEl = null;
    this.timeDurationEl = null;
    this.trackTitleEl = null;
    this.trackArtistEl = null;
    this.trackCoverEl = null;
    this.volumeSlider = null;
    this.lyricsContainer = null;
    this.activeLyricIndex = -1;
  }

  init() {
    // 1. Build flat playlist from ARTIST_DATA
    this.playlist = [];
    ARTIST_DATA.albums.forEach(album => {
      album.tracks.forEach(track => {
        this.playlist.push({
          ...track,
          albumTitle: album.title,
          cover: album.cover || ARTIST_DATA.photos.cover,
          artist: `${ARTIST_DATA.stageName}`
        });
      });
    });

    // 2. Bind DOM elements
    this.bindDOM();

    // 3. Create or attach dedicated native Audio element
    let existingAudio = document.getElementById('native-audio-engine');
    if (!existingAudio) {
      this.audioElement = new Audio();
      this.audioElement.id = 'native-audio-engine';
      document.body.appendChild(this.audioElement);
    } else {
      this.audioElement = existingAudio;
    }

    this.audioElement.preload = 'metadata';
    this.setupAudioListeners();
    this.setupVisualizer();

    // Load initial track without autoplay
    this.loadTrack(0, false);
    console.log(`[AudioEngine] Initialized with ${this.playlist.length} master tracks.`);
  }

  bindDOM() {
    this.playBtn = document.getElementById('player-play-btn');
    this.prevBtn = document.getElementById('player-prev-btn');
    this.nextBtn = document.getElementById('player-next-btn');
    this.shuffleBtn = document.getElementById('player-shuffle-btn');
    this.progressBar = document.getElementById('player-progress-bar');
    this.progressContainer = document.getElementById('player-progress-container');
    this.timeCurrentEl = document.getElementById('player-time-current');
    this.timeDurationEl = document.getElementById('player-time-duration');
    this.trackTitleEl = document.getElementById('player-track-title');
    this.trackArtistEl = document.getElementById('player-track-artist');
    this.trackCoverEl = document.getElementById('player-cover-img');
    this.volumeSlider = document.getElementById('player-volume');
    this.canvas = document.getElementById('audio-visualizer-canvas');
    this.lyricsContainer = document.getElementById('lyrics-lines-container');

    if (this.canvas) {
      this.canvasCtx = this.canvas.getContext('2d');
    }
  }

  setupAudioListeners() {
    if (this.playBtn) {
      this.playBtn.addEventListener('click', () => this.togglePlay());
    }
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.prevTrack());
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.nextTrack());
    }
    if (this.shuffleBtn) {
      this.shuffleBtn.addEventListener('click', () => this.toggleShuffle());
    }
    if (this.progressContainer) {
      this.progressContainer.addEventListener('click', (e) => this.seek(e));
    }
    if (this.volumeSlider) {
      this.volumeSlider.addEventListener('input', (e) => {
        this.audioElement.volume = parseFloat(e.target.value);
      });
    }

    // Audio Element Event Handlers
    this.audioElement.addEventListener('timeupdate', () => this.onTimeUpdate());
    this.audioElement.addEventListener('ended', () => this.onTrackEnded());
    this.audioElement.addEventListener('loadedmetadata', () => {
      if (this.timeDurationEl && !isNaN(this.audioElement.duration)) {
        this.timeDurationEl.textContent = this.formatTime(this.audioElement.duration);
      }
    });

    this.audioElement.addEventListener('play', () => {
      this.isPlaying = true;
      this.updatePlayBtnUI();
      this.startVisualizer();
      const disc = document.getElementById('vinyl-disc');
      if (disc) disc.classList.add('spinning');
    });

    this.audioElement.addEventListener('pause', () => {
      this.isPlaying = false;
      this.updatePlayBtnUI();
      const disc = document.getElementById('vinyl-disc');
      if (disc) disc.classList.remove('spinning');
    });

    this.audioElement.addEventListener('error', (e) => {
      console.warn('[AudioEngine] Error event on audio element:', e, this.audioElement.error);
    });
  }

  loadTrack(index, autoplay = false) {
    if (index < 0 || index >= this.playlist.length) return;
    this.currentIndex = index;
    const track = this.playlist[this.currentIndex];

    // Set source directly
    this.audioElement.src = track.file;
    this.audioElement.load();

    this.updateTrackInfo();
    this.renderLyricsDrawer();

    if (autoplay) {
      this.play();
    }
  }

  play() {
    const playPromise = this.audioElement.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        this.isPlaying = true;
        this.updatePlayBtnUI();
        this.startVisualizer();
      }).catch(err => {
        console.log('[AudioEngine] Playback interaction needed:', err);
      });
    }
  }

  pause() {
    this.audioElement.pause();
    this.isPlaying = false;
    this.updatePlayBtnUI();
  }

  togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  playTrackById(trackId) {
    const idx = this.playlist.findIndex(t => t.id === trackId);
    if (idx !== -1) {
      this.loadTrack(idx, true);
    }
  }

  shufflePlay() {
    this.isShuffle = true;
    if (this.shuffleBtn) this.shuffleBtn.classList.add('active');
    
    let randomIdx;
    do {
      randomIdx = Math.floor(Math.random() * this.playlist.length);
    } while (randomIdx === this.currentIndex && this.playlist.length > 1);

    this.loadTrack(randomIdx, true);
  }

  toggleShuffle() {
    this.isShuffle = !this.isShuffle;
    if (this.shuffleBtn) {
      this.shuffleBtn.classList.toggle('active', this.isShuffle);
    }
    if (this.isShuffle && !this.isPlaying) {
      this.shufflePlay();
    }
  }

  nextTrack() {
    if (this.isShuffle) {
      this.shufflePlay();
    } else {
      const nextIdx = (this.currentIndex + 1) % this.playlist.length;
      this.loadTrack(nextIdx, true);
    }
  }

  prevTrack() {
    if (this.audioElement.currentTime > 3) {
      this.audioElement.currentTime = 0;
    } else {
      const prevIdx = (this.currentIndex - 1 + this.playlist.length) % this.playlist.length;
      this.loadTrack(prevIdx, true);
    }
  }

  seek(e) {
    if (!this.audioElement.duration) return;
    const rect = this.progressContainer.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    this.audioElement.currentTime = Math.max(0, Math.min(pos * this.audioElement.duration, this.audioElement.duration));
  }

  onTimeUpdate() {
    const cur = this.audioElement.currentTime || 0;
    const dur = this.audioElement.duration || 1;
    const percent = Math.min(100, (cur / dur) * 100);

    if (this.progressBar) this.progressBar.style.width = `${percent}%`;
    if (this.timeCurrentEl) this.timeCurrentEl.textContent = this.formatTime(cur);

    this.syncLyrics(cur);
  }

  onTrackEnded() {
    this.nextTrack();
  }

  updateTrackInfo() {
    const track = this.playlist[this.currentIndex];
    if (!track) return;

    if (this.trackTitleEl) this.trackTitleEl.textContent = track.title;
    if (this.trackArtistEl) this.trackArtistEl.textContent = `${track.albumTitle} • Barry The Binary`;
    if (this.trackCoverEl) this.trackCoverEl.src = track.cover;
    if (this.timeDurationEl) this.timeDurationEl.textContent = track.duration || "3:00";

    // Update active highlight in DOM
    document.querySelectorAll('.track-item').forEach(el => {
      el.classList.remove('active-playing');
      if (el.dataset.trackId === track.id) {
        el.classList.add('active-playing');
      }
    });
  }

  updatePlayBtnUI() {
    if (!this.playBtn) return;
    if (this.isPlaying) {
      this.playBtn.innerHTML = `
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <rect x="6" y="4" width="4" height="16" rx="2" />
          <rect x="14" y="4" width="4" height="16" rx="2" />
        </svg>`;
    } else {
      this.playBtn.innerHTML = `
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <polygon points="5 3 19 12 5 21 5 3" />
        </svg>`;
    }
  }

  formatTime(secs) {
    if (isNaN(secs) || secs < 0) return "0:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  /* ------------------------------------------------------------------------
     LYRICS DRAWER
     ------------------------------------------------------------------------ */
  renderLyricsDrawer() {
    if (!this.lyricsContainer) return;
    const track = this.playlist[this.currentIndex];

    if (!track.lyrics || track.lyrics.length === 0) {
      this.lyricsContainer.innerHTML = `
        <div class="no-lyrics-msg">
          <p>🎵 Playing: <strong>${track.title}</strong></p>
          <span class="rhyme-tag">Rhyme Palette: ${track.rhymeHighlight || 'Multisyllabic cadence'}</span>
        </div>`;
      return;
    }

    this.lyricsContainer.innerHTML = `
      <div class="lyrics-header">
        <span class="lyric-track-name">${track.title}</span>
        <span class="lyric-rhymes-badge">Rhyme Scheme: ${track.rhymeHighlight || 'Internal Bars'}</span>
      </div>
      <div class="lyrics-scroll">
        ${track.lyrics.map((l, i) => `
          <p class="lyric-line ${i === 0 ? 'current' : ''}" data-time="${l.time}" data-index="${i}">
            ${l.text}
          </p>
        `).join('')}
      </div>
    `;
  }

  syncLyrics(currentTime) {
    const track = this.playlist[this.currentIndex];
    if (!track.lyrics || !this.lyricsContainer) return;

    const lines = this.lyricsContainer.querySelectorAll('.lyric-line');
    let activeIdx = 0;
    track.lyrics.forEach((l, idx) => {
      if (currentTime >= l.time) {
        activeIdx = idx;
      }
    });

    if (activeIdx !== this.activeLyricIndex) {
      this.activeLyricIndex = activeIdx;
      lines.forEach((line, idx) => {
        line.classList.toggle('current', idx === activeIdx);
        if (idx === activeIdx) {
          line.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     ORGANIC FLUID WAVEFORM VISUALIZER
     ------------------------------------------------------------------------ */
  setupVisualizer() {
    if (!this.canvas) return;
    const resize = () => {
      this.canvas.width = this.canvas.parentElement.clientWidth || 320;
      this.canvas.height = 38;
    };
    resize();
    window.addEventListener('resize', resize);
  }

  startVisualizer() {
    if (!this.canvas || !this.canvasCtx) return;

    const renderFluid = () => {
      if (!this.isPlaying) {
        this.canvasCtx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.canvasCtx.beginPath();
        this.canvasCtx.moveTo(0, this.canvas.height / 2);
        this.canvasCtx.bezierCurveTo(
          this.canvas.width * 0.3, this.canvas.height / 2 - 3,
          this.canvas.width * 0.7, this.canvas.height / 2 + 3,
          this.canvas.width, this.canvas.height / 2
        );
        this.canvasCtx.strokeStyle = 'rgba(217, 119, 69, 0.4)';
        this.canvasCtx.lineWidth = 2;
        this.canvasCtx.stroke();
        return;
      }

      this.animationFrame = requestAnimationFrame(renderFluid);

      const width = this.canvas.width;
      const height = this.canvas.height;
      const time = Date.now() / 300;

      this.canvasCtx.clearRect(0, 0, width, height);

      // Organic layered wave calculation
      this.canvasCtx.beginPath();
      this.canvasCtx.moveTo(0, height / 2);

      const segments = 24;
      const step = width / segments;

      for (let i = 0; i <= segments; i++) {
        const x = i * step;
        const wave1 = Math.sin(time + i * 0.4) * 8;
        const wave2 = Math.cos(time * 0.8 + i * 0.25) * 6;
        const y = (height / 2) + wave1 + wave2;

        if (i === 0) {
          this.canvasCtx.moveTo(x, y);
        } else {
          const prevX = (i - 1) * step;
          const prevY = (height / 2) + Math.sin(time + (i - 1) * 0.4) * 8 + Math.cos(time * 0.8 + (i - 1) * 0.25) * 6;
          const cx = (prevX + x) / 2;
          const cy = (prevY + y) / 2;
          this.canvasCtx.quadraticCurveTo(prevX, prevY, cx, cy);
        }
      }

      const grad = this.canvasCtx.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, '#d97745');
      grad.addColorStop(0.5, '#e5a93c');
      grad.addColorStop(1, '#7e9f85');

      this.canvasCtx.strokeStyle = grad;
      this.canvasCtx.lineWidth = 2.8;
      this.canvasCtx.lineCap = 'round';
      this.canvasCtx.stroke();
    };

    renderFluid();
  }
}

window.OrganicAudioPlayer = OrganicAudioPlayer;
