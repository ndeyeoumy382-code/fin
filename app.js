  // Données de la playlist
        const playlist = [
            {
                id: 1,
                title: "Nuit d'été",
                artist: "Clara Luna",
                duration: "3:45",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
                cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            },
            {
                id: 2,
                title: "Horizon lointain",
                artist: "Julien Mercier",
                duration: "4:20",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
                cover: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            },
            {
                id: 3,
                title: "Sous la pluie",
                artist: "Émilie Dubois",
                duration: "3:15",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
                cover: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            },
            {
                id: 4,
                title: "Rêverie éveillée",
                artist: "Thomas Lefèvre",
                duration: "5:10",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
                cover: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            },
            {
                id: 5,
                title: "Le dernier voyage",
                artist: "Anaïs Blanc",
                duration: "4:55",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
                cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            }
        ];

        // Variables globales
        let currentTrackIndex = 0;
        let isPlaying = false;
        let currentVolume = 0.7;
        const audio = new Audio();

        // Éléments DOM
        const playPauseBtn = document.getElementById('play-pause-btn');
        const playPauseIcon = document.getElementById('play-pause-icon');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const progressBar = document.getElementById('progress-bar');
        const progress = document.getElementById('progress');
        const currentTimeEl = document.getElementById('current-time');
        const durationEl = document.getElementById('duration');
        const currentTitle = document.getElementById('currentTitle');
        const currentArtist = document.getElementById('currentArtist');
        const currentAlbumArt = document.getElementById('currentAlbumArt');
        const volumeSlider = document.getElementById('volume-slider');
        const volumePercent = document.getElementById('volume-percent');
        const volumeValue = document.getElementById('volume-value');
        const playlistTracks = document.getElementById('playlist-tracks');

        // Initialisation
        function init() {
            loadTrack(currentTrackIndex);
            renderPlaylist();
            setupEventListeners();
            updateVolumeUI();
        }

        // Charger une piste
        function loadTrack(index) {
            const track = playlist[index];
            audio.src = track.src;
            
            currentTitle.textContent = track.title;
            currentArtist.textContent = track.artist;
            currentAlbumArt.src = track.cover;
            durationEl.textContent = track.duration;
            
            // Mettre à jour la playlist visuelle
            updateActiveTrackInPlaylist();
        }

        // Rendre la playlist
        function renderPlaylist() {
            playlistTracks.innerHTML = '';
            
            playlist.forEach((track, index) => {
                const trackElement = document.createElement('div');
                trackElement.className = `track-item ${index === currentTrackIndex ? 'active' : ''}`;
                trackElement.dataset.index = index;
                
                trackElement.innerHTML = `
                    <img src="${track.cover}" alt="${track.title}">
                    <div class="track-details">
                        <h4>${track.title}</h4>
                        <p>${track.artist}</p>
                    </div>
                    <div class="track-duration">${track.duration}</div>
                `;
                
                trackElement.addEventListener('click', () => {
                    playTrack(index);
                });
                
                playlistTracks.appendChild(trackElement);
            });
        }

        // Mettre à jour la piste active dans la playlist
        function updateActiveTrackInPlaylist() {
            document.querySelectorAll('.track-item').forEach((item, index) => {
                if (index === currentTrackIndex) {
                    item.classList.add('active');
                } else {
                    item.classList.remove('active');
                }
            });
        }

        // Jouer une piste spécifique
        function playTrack(index) {
            if (index === currentTrackIndex && isPlaying) {
                pauseTrack();
                return;
            }
            
            currentTrackIndex = index;
            loadTrack(currentTrackIndex);
            playTrack();
        }

        // Jouer la piste
        function playTrack() {
            isPlaying = true;
            audio.play();
            playPauseIcon.classList.remove('fa-play');
            playPauseIcon.classList.add('fa-pause');
        }

        // Mettre en pause la piste
        function pauseTrack() {
            isPlaying = false;
            audio.pause();
            playPauseIcon.classList.remove('fa-pause');
            playPauseIcon.classList.add('fa-play');
        }

        // Piste suivante
        function nextTrack() {
            currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
            loadTrack(currentTrackIndex);
            if (isPlaying) {
                playTrack();
            }
        }

        // Piste précédente
        function prevTrack() {
            currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
            loadTrack(currentTrackIndex);
            if (isPlaying) {
                playTrack();
            }
        }

        // Mettre à jour la barre de progression
        function updateProgress(e) {
            const { duration, currentTime } = e.srcElement;
            
            // Mettre à jour la largeur de la barre de progression
            const progressPercent = (currentTime / duration) * 100;
            progress.style.width = `${progressPercent}%`;
            
            // Mettre à jour le temps
            currentTimeEl.textContent = formatTime(currentTime);
        }

        // Définir la progression
        function setProgress(e) {
            const width = this.clientWidth;
            const clickX = e.offsetX;
            const duration = audio.duration;
            
            audio.currentTime = (clickX / width) * duration;
        }

        // Mettre à jour le volume
        function setVolume(e) {
            const width = this.clientWidth;
            const clickX = e.offsetX;
            currentVolume = clickX / width;
            
            if (currentVolume < 0) currentVolume = 0;
            if (currentVolume > 1) currentVolume = 1;
            
            audio.volume = currentVolume;
            updateVolumeUI();
        }

        // Mettre à jour l'interface du volume
        function updateVolumeUI() {
            const volumePercentValue = currentVolume * 100;
            volumePercent.style.width = `${volumePercentValue}%`;
            volumeValue.textContent = `${Math.round(volumePercentValue)}%`;
        }

        // Formater le temps (secondes en MM:SS)
        function formatTime(seconds) {
            const mins = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
        }

        // Configurer les écouteurs d'événements
        function setupEventListeners() {
            // Bouton play/pause
            playPauseBtn.addEventListener('click', () => {
                if (isPlaying) {
                    pauseTrack();
                } else {
                    playTrack();
                }
            });
            
            // Boutons précédent/suivant
            prevBtn.addEventListener('click', prevTrack);
            nextBtn.addEventListener('click', nextTrack);
            
            // Barre de progression
            audio.addEventListener('timeupdate', updateProgress);
            audio.addEventListener('ended', nextTrack);
            progressBar.addEventListener('click', setProgress);
            
            // Contrôle du volume
            volumeSlider.addEventListener('click', setVolume);
            
            // Mettre à jour la durée totale quand les métadonnées sont chargées
            audio.addEventListener('loadedmetadata', () => {
                durationEl.textContent = formatTime(audio.duration);
            });
        }

        // Démarrer l'application
        document.addEventListener('DOMContentLoaded', init);