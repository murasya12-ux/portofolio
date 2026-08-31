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
  { 
    img: 'gamafav/AK.png', 
    title: 'ARKNIGHT', 
    desc: 'Arknights is a free-to-play tactical RPG/tower defense mobile game with gacha game mechanics.',
    gameplay: 'Players deploy Operators on a grid-based map to defend against waves of enemies. Each Operator has unique skills and roles like Vanguard, Guard, Sniper, and more.',
    tags: ['RPG', 'Tower Defense', 'Gacha'],
    screenshots: ['gamafav/ak1.jpg', 'gamafav/ak2.jpg', 'gamafav/ak3.jpg']
  },
  { 
    img: 'gamafav/AK.png', 
    title: 'ARKNIGHT', 
    desc: 'Arknights is a free-to-play tactical RPG/tower defense mobile game with gacha game mechanics.',
    gameplay: 'Players deploy Operators on a grid-based map to defend against waves of enemies. Each Operator has unique skills and roles like Vanguard, Guard, Sniper, and more.',
    tags: ['RPG', 'Tower Defense', 'Gacha'],
    screenshots: ['gamafav/ak1.jpg', 'gamafav/ak2.jpg', 'gamafav/ak3.jpg']
  },
  { 
    img: 'gamafav/AK.png', 
    title: 'ARKNIGHT', 
    desc: 'Arknights is a free-to-play tactical RPG/tower defense mobile game with gacha game mechanics.',
    gameplay: 'Players deploy Operators on a grid-based map to defend against waves of enemies. Each Operator has unique skills and roles like Vanguard, Guard, Sniper, and more.',
    tags: ['RPG', 'Tower Defense', 'Gacha'],
    screenshots: ['gamafav/ak1.jpg', 'gamafav/ak2.jpg', 'gamafav/ak3.jpg']
  },
  { 
    img: 'gamafav/AK.png', 
    title: 'ARKNIGHT', 
    desc: 'Arknights is a free-to-play tactical RPG/tower defense mobile game with gacha game mechanics.',
    gameplay: 'Players deploy Operators on a grid-based map to defend against waves of enemies. Each Operator has unique skills and roles like Vanguard, Guard, Sniper, and more.',
    tags: ['RPG', 'Tower Defense', 'Gacha'],
    screenshots: ['gamafav/ak1.jpg', 'gamafav/ak2.jpg', 'gamafav/ak3.jpg']
  },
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
  const mainImg = document.getElementById('modalImg');
  mainImg.src = game.img;
  document.getElementById('modalTitle').textContent = game.title;
  document.getElementById('modalDesc').textContent = game.desc;
  document.getElementById('modalGameplay').textContent = game.gameplay;

  const tagsEl = document.getElementById('modalTags');
  tagsEl.innerHTML = game.tags.map(t => `<span class="modal-tag">${t}</span>`).join('');

  const screensEl = document.getElementById('modalScreenshots');
  if (game.screenshots && game.screenshots.length > 0) {
    screensEl.innerHTML = game.screenshots.map((src, i) => 
      `<img src="${src}" class="modal-screenshot ${i===0?'active':''}" onclick="changeMainImg(this, '${src}')">`
    ).join('');
  } else {
    screensEl.innerHTML = '';
  }

  document.getElementById('modalOverlay').classList.add('open');
}

function changeMainImg(el, src) {
  document.getElementById('modalImg').src = src;
  document.querySelectorAll('.modal-screenshot').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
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

    