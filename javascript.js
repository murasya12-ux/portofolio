    const panels = document.querySelectorAll('.panel');
    const classes = ['far-left', 'left', 'center', 'right', 'far-right'];
    let current = 0;

    function rotate(dir) {
      panels.forEach((panel, i) => {
        panel.className = 'panel';
        let idx = (i - current * dir + classes.length * 10) % classes.length;
        // shift index
      });

      current = (current + dir + panels.length) % panels.length;
      updatePanels();
    }

    function updatePanels() {
      panels.forEach((panel, i) => {
        panel.className = 'panel';
        let offset = (i - current + panels.length) % panels.length;
        if (offset === 0) panel.classList.add('center');
        else if (offset === 1) panel.classList.add('right');
        else if (offset === 2) panel.classList.add('far-right');
        else if (offset === panels.length - 1) panel.classList.add('left');
        else if (offset === panels.length - 2) panel.classList.add('far-left');
        else panel.classList.add('hidden');
      });
    }

const thumbs = document.querySelectorAll('.thumb');
const heroImg = document.getElementById('heroImg');
const heroTitle = document.getElementById('heroTitle');
const heroDesc = document.getElementById('heroDesc');
const thumbnailsEl = document.getElementById('thumbnails');

const games = [
  { img: 'gamafav/AK.png', title: 'ARKNIGHT', desc: 'Arknights is a free-to-play tactical RPG/tower defense mobile game with gacha game mechanics, developed and published by Chinese studio Hypergryph.', tags: ['RPG', 'Tower Defense', 'Gacha'] },
  { img: 'gamafav/gt-background.jpg', title: 'Guardian Tales', desc: 'Guardian Tales revolves around an imaginary kingdom called Kanterbury where you play as The Knight trying to save said kingdom.', tags: ['RPG', 'Adventure', 'Gacha'] },
  { img: 'gamafav/mash.jpg', title: 'Fate Grand Order', desc: 'The game is centered around turn-based combat where the player summons and commands powerful familiars known as Servants.', tags: ['RPG', 'Turn-Based', 'Gacha'] },
  { img: 'gamafav/war-Thunder.jpg', title: 'War Thunder', desc: 'War Thunder is the most comprehensive free-to-play MMO military game dedicated to aviation, armoured vehicles, and naval vessels.', tags: ['Action', 'MMO', 'Simulation'] },
  { img: 'gamafav/Zenless zone zero.jpg', title: 'Zenless Zone Zero', desc: 'Zenless Zone Zero is an urban fantasy ARPG from HoYoverse set in a contemporary civilisation destroyed by a calamity known as Hollows.', tags: ['ARPG', 'Fantasy', 'Gacha'] },
  { img: 'gamafav/theforest.jpg', title: 'The Forest', desc: 'As the lone survivor of a passenger jet crash, you find yourself in a mysterious forest battling to stay alive against cannibalistic mutants.', tags: ['Survival', 'Horror', 'Open World'] },
  { img: 'gamafav/minecraft.jpg', title: 'Minecraft', desc: 'Minecraft is a three-dimensional sandbox video game that has no required goals, giving players a large amount of freedom in how to play.', tags: ['Sandbox', 'Survival', 'Creative'] },
  { img: 'gamafav/AK.png', title: 'Dead Island 2', desc: 'Slash, smash, and shoot your way through an undead paradise as you fight to survive.', tags: ['Action', 'Zombie', 'Co-op'] },
];

let selectedGame = 0;

function selectGame(index) {
  selectedGame = index;
  thumbs.forEach(t => t.classList.remove('active'));
  thumbs[index].classList.add('active');
  heroImg.style.opacity = '0';
  setTimeout(() => {
    heroImg.src = games[index].img;
    heroTitle.textContent = games[index].title;
    heroDesc.textContent = games[index].desc;
    heroImg.style.opacity = '1';
  }, 300);
}

function scrollThumbs(dir) {
  thumbnailsEl.scrollBy({ left: dir * 200, behavior: 'smooth' });
}

function openModal() {
  const game = games[selectedGame];
  document.getElementById('modalImg').src = game.img;
  document.getElementById('modalTitle').textContent = game.title;
  document.getElementById('modalDesc').textContent = game.desc;
  const tagsEl = document.getElementById('modalTags');
  tagsEl.innerHTML = game.tags.map(t => `<span class="modal-tag">${t}</span>`).join('');
  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

function scrollThumbs(dir) {
  thumbnailsEl.scrollBy({ left: dir * 200, behavior: 'smooth' });
}

const music = document.getElementById('bgMusic');
    const btn = document.getElementById('musicBtn');
    let playing = false;

    document.addEventListener('click', () => {
      if (!playing) {
        music.play().then(() => {
          playing = true;
          btn.textContent = '🔊';
        }).catch(() => {});
      }
    }, { once: true });

    function toggleMusic() {
      if (playing) {
        music.pause();
        btn.textContent = '🔇';
        playing = false;
      } else {
        music.play();
        btn.textContent = '🔊';
        playing = true;
      }
    }

    