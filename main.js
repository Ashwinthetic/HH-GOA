import {
  createIcons,
  MapPin,
  Sparkles,
  Move3d,
  RotateCw,
  Maximize2,
  CreditCard,
  Camera,
  User,
  Cpu,
  Download,
  RefreshCw,
  Twitter,
  Code,
  Github,
  ImagePlus,
  Video,
  Aperture,
  Sliders,
  Shuffle,
  CheckCircle2,
  Calendar,
  Trophy,
  Coffee,
  ShieldCheck,
  Wifi,
  Globe,
  Copy,
  Check,
  Users
} from 'lucide';
import html2canvas from 'html2canvas';
import confetti from 'canvas-confetti';

// State Object - Built by Team Code Synergy
const state = {
  variant: 'emerald', // 'emerald' | 'sunset' | 'gold' | 'obsidian'
  name: 'ASHWIN CHAUHAN',
  role: 'Code Synergy Lead',
  serial: 'HHG-2026-0247',
  xHandle: '@Ashwinthetic',
  devfolioHandle: 'devfolio.co/@Ashwinthetic',
  photoUrl: 'https://github.com/Ashwinthetic.png',
  photoFilter: 'none',
  zoom: 1,
  posY: 0,
  stack: ['RUST', 'SOLANA', 'REACT', 'AI/ML', 'THREE.JS'],
  isFlipped: false,
  team: 'Team Code Synergy',
  teamMembers: [
    { name: 'Aditya Tomar', role: 'Systems & Backend', github: 'https://github.com/adityatomar4877-rgb' },
    { name: 'Sahil Sharma', role: 'Frontend & UI/UX', github: 'https://github.com/SKYGOD07' }
  ]
};

// Initialize Lucide Icons
function initIcons() {
  createIcons({
    icons: {
      MapPin,
      Sparkles,
      Move3d,
      RotateCw,
      Maximize2,
      CreditCard,
      Camera,
      User,
      Cpu,
      Download,
      RefreshCw,
      Twitter,
      Code,
      Github,
      ImagePlus,
      Video,
      Aperture,
      Sliders,
      Shuffle,
      CheckCircle2,
      Calendar,
      Trophy,
      Coffee,
      ShieldCheck,
      Wifi,
      Globe,
      Copy,
      Check,
      Users
    }
  });
}

// --------------------------------------------------------------------------
// 1. 3D CARD INTERACTION ENGINE (TILT, FLIP, STRETCH)
// --------------------------------------------------------------------------

const stage = document.getElementById('card-stage');
const cardWrapper = document.getElementById('card-3d-wrapper');
const holoSheen = document.getElementById('holo-sheen');

let isDragging = false;
let startX = 0, startY = 0;

function setup3DEngine() {
  if (!stage || !cardWrapper) return;

  // Mouse Move Tilt
  stage.addEventListener('mousemove', (e) => {
    if (isDragging) return;
    const rect = stage.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const targetRotX = ((y - centerY) / centerY) * -16;
    const targetRotY = ((x - centerX) / centerX) * 20;

    cardWrapper.style.transform = `rotateX(${targetRotX}deg) rotateY(${targetRotY}deg)`;

    // Update Holo Sheen gradient position
    const sheenX = ((x / rect.width) * 100).toFixed(1);
    const sheenY = ((y / rect.height) * 100).toFixed(1);
    if (holoSheen) {
      holoSheen.style.backgroundPosition = `${sheenX}% ${sheenY}%`;
    }
  });

  // Mouse Leave Reset
  stage.addEventListener('mouseleave', () => {
    if (!isDragging) {
      cardWrapper.style.transform = `rotateX(0deg) rotateY(0deg)`;
    }
  });

  // Drag Stretch Physics
  cardWrapper.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
  });

  window.addEventListener('mouseup', (e) => {
    if (!isDragging) return;
    isDragging = false;

    const diffX = Math.abs(e.clientX - startX);
    const diffY = Math.abs(e.clientY - startY);

    if (diffX > 25 || diffY > 25) {
      triggerStretchAnimation();
    }
  });

  // Double Click / Double Tap to Flip Card
  cardWrapper.addEventListener('dblclick', () => {
    toggleCardFlip();
  });

  // Flip Button Trigger
  const flipBtn = document.getElementById('btn-flip-card');
  if (flipBtn) {
    flipBtn.addEventListener('click', toggleCardFlip);
  }

  // Reset Camera View Button
  const resetBtn = document.getElementById('btn-reset-view');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.isFlipped = false;
      cardWrapper.classList.remove('flipped');
      cardWrapper.style.transform = `rotateX(0deg) rotateY(0deg)`;
    });
  }

  // Theme Variant Selector
  const themeDots = document.querySelectorAll('.theme-dot');
  themeDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      themeDots.forEach((d) => d.classList.remove('active'));
      dot.classList.add('active');
      setCardVariant(dot.dataset.variant);
    });
  });
}

function toggleCardFlip() {
  state.isFlipped = !state.isFlipped;
  if (state.isFlipped) {
    cardWrapper.classList.add('flipped');
  } else {
    cardWrapper.classList.remove('flipped');
  }
}

function triggerStretchAnimation() {
  cardWrapper.classList.add('stretching');
  setTimeout(() => {
    cardWrapper.classList.remove('stretching');
  }, 500);
}

function setCardVariant(variantName) {
  state.variant = variantName;
  cardWrapper.className = `card-3d-wrapper tier-${variantName}`;
  if (state.isFlipped) cardWrapper.classList.add('flipped');

  // Update badge label
  const badgeEl = document.getElementById('card-pass-type-badge');
  if (badgeEl) {
    const titles = {
      emerald: 'GENESIS PASS',
      sunset: 'CYBER SUNSET',
      gold: 'SOLAR GOLD',
      obsidian: 'JUNGLE PASS'
    };
    badgeEl.textContent = titles[variantName] || 'GENESIS PASS';
  }
}

// --------------------------------------------------------------------------
// 2. UI & FORM CONTROLS SYNC
// --------------------------------------------------------------------------

function setupFormControls() {
  // Tab Navigation
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => b.classList.remove('active'));
      tabPanels.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      const tabId = btn.dataset.tab;
      const targetPanel = document.getElementById(tabId);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });

  // Profile Inputs
  const nameInput = document.getElementById('input-full-name');
  const roleInput = document.getElementById('input-builder-role');
  const rolePreset = document.getElementById('select-role-preset');
  const xInput = document.getElementById('input-x-handle');
  const devfolioInput = document.getElementById('input-devfolio-handle');
  const serialInput = document.getElementById('input-pass-id');
  const randomizeBtn = document.getElementById('btn-randomize-serial');

  nameInput?.addEventListener('input', (e) => {
    state.name = e.target.value.toUpperCase() || 'ANONYMOUS BUILDER';
    updateCardDisplay();
  });

  roleInput?.addEventListener('input', (e) => {
    state.role = e.target.value || 'GENESIS BUILDER';
    updateCardDisplay();
  });

  rolePreset?.addEventListener('change', (e) => {
    if (e.target.value) {
      state.role = e.target.value;
      if (roleInput) roleInput.value = e.target.value;
      updateCardDisplay();
    }
  });

  xInput?.addEventListener('input', (e) => {
    state.xHandle = e.target.value || '@builder';
    updateCardDisplay();
  });

  devfolioInput?.addEventListener('input', (e) => {
    state.devfolioHandle = e.target.value || 'devfolio.co/@builder';
    updateCardDisplay();
  });

  serialInput?.addEventListener('input', (e) => {
    state.serial = e.target.value || 'HHG-2026-0247';
    updateCardDisplay();
  });

  randomizeBtn?.addEventListener('click', () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newId = `HHG-2026-${randomNum}`;
    state.serial = newId;
    if (serialInput) serialInput.value = newId;
    updateCardDisplay();
  });

  // Photo Upload & Dropzone
  const fileInput = document.getElementById('input-photo-file');
  const dropzone = document.getElementById('dropzone');

  dropzone?.addEventListener('click', () => {
    fileInput?.click();
  });

  fileInput?.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
      loadPhotoFile(e.target.files[0]);
    }
  });

  dropzone?.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.style.borderColor = 'var(--hh-yellow)';
  });

  dropzone?.addEventListener('dragleave', () => {
    dropzone.style.borderColor = 'var(--border-light)';
  });

  dropzone?.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.style.borderColor = 'var(--border-light)';
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      loadPhotoFile(e.dataTransfer.files[0]);
    }
  });

  // Photo Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.photoFilter = btn.dataset.filter;
      updatePhotoTransform();
    });
  });

  // Photo Sliders (Zoom & Pos Y)
  const zoomSlider = document.getElementById('slider-zoom');
  const posYSlider = document.getElementById('slider-pos-y');

  zoomSlider?.addEventListener('input', (e) => {
    state.zoom = parseFloat(e.target.value);
    updatePhotoTransform();
  });

  posYSlider?.addEventListener('input', (e) => {
    state.posY = parseInt(e.target.value, 10);
    updatePhotoTransform();
  });

  // Webcam Setup
  setupWebcam();

  // Tech Stack System
  setupTechStack();

  // Export Actions
  setupExportActions();
}

function loadPhotoFile(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    state.photoUrl = e.target.result;
    const avatarImg = document.getElementById('card-avatar-img');
    if (avatarImg) avatarImg.src = state.photoUrl;
  };
  reader.readAsDataURL(file);
}

function updatePhotoTransform() {
  const avatarImg = document.getElementById('card-avatar-img');
  if (!avatarImg) return;

  avatarImg.className = state.photoFilter !== 'none' ? `filter-${state.photoFilter}` : '';
  avatarImg.style.transform = `scale(${state.zoom}) translateY(${state.posY}px)`;
}

// --------------------------------------------------------------------------
// 3. WEBCAM INTEGRATION
// --------------------------------------------------------------------------

function setupWebcam() {
  const btnOpen = document.getElementById('btn-webcam-open');
  const btnCapture = document.getElementById('btn-webcam-capture');
  const btnClose = document.getElementById('btn-webcam-close');
  const webcamBox = document.getElementById('webcam-container');
  const video = document.getElementById('webcam-video');

  let mediaStream = null;

  btnOpen?.addEventListener('click', async () => {
    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (video) {
        video.srcObject = mediaStream;
        webcamBox?.classList.remove('hidden');
      }
    } catch (err) {
      alert('Camera access unavailable: ' + err.message);
    }
  });

  btnCapture?.addEventListener('click', () => {
    if (!video) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 300;
    canvas.height = video.videoHeight || 300;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    state.photoUrl = canvas.toDataURL('image/png');
    const avatarImg = document.getElementById('card-avatar-img');
    if (avatarImg) avatarImg.src = state.photoUrl;

    stopWebcam();
  });

  btnClose?.addEventListener('click', () => {
    stopWebcam();
  });

  function stopWebcam() {
    if (mediaStream) {
      mediaStream.getTracks().forEach((track) => track.stop());
    }
    webcamBox?.classList.add('hidden');
  }
}

// --------------------------------------------------------------------------
// 4. TECH STACK TAGS SYSTEM
// --------------------------------------------------------------------------

function setupTechStack() {
  const chips = document.querySelectorAll('#preset-tags-container .chip-selectable');
  const customInput = document.getElementById('input-custom-tag');
  const btnAdd = document.getElementById('btn-add-tag');

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const tag = chip.dataset.tag;
      if (state.stack.includes(tag)) {
        state.stack = state.stack.filter((t) => t !== tag);
        chip.classList.remove('active');
      } else {
        if (state.stack.length >= 5) {
          alert('Maximum 5 tech weapons allowed on pass!');
          return;
        }
        state.stack.push(tag);
        chip.classList.add('active');
      }
      renderStackTags();
    });
  });

  btnAdd?.addEventListener('click', () => {
    const customTag = customInput?.value.trim().toUpperCase();
    if (customTag && !state.stack.includes(customTag)) {
      if (state.stack.length >= 5) {
        alert('Maximum 5 tech weapons allowed on pass!');
        return;
      }
      state.stack.push(customTag);
      if (customInput) customInput.value = '';
      renderStackTags();
    }
  });
}

function renderStackTags() {
  const container = document.getElementById('card-stack-tags');
  if (!container) return;
  container.innerHTML = state.stack
    .map((tag) => `<span class="card-tag-pill">${tag}</span>`)
    .join('');
}

// --------------------------------------------------------------------------
// 5. QR CODE GENERATION FOR CARD BACK
// --------------------------------------------------------------------------

function renderQRCode() {
  const qrBox = document.getElementById('qr-code-box');
  if (!qrBox) return;

  const qrSvg = `
    <svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" fill="#FFFFFF"/>
      <path d="M8,8 h26 v26 h-26 z M13,13 h16 v16 h-16 z M18,18 h6 v6 h-6 z" fill="#0B6839"/>
      <path d="M66,8 h26 v26 h-26 z M71,13 h16 v16 h-16 z M76,18 h6 v6 h-6 z" fill="#0B6839"/>
      <path d="M8,66 h26 v26 h-26 z M13,71 h16 v16 h-16 z M18,76 h6 v6 h-6 z" fill="#0B6839"/>
      <!-- QR Blocks -->
      <rect x="42" y="10" width="12" height="12" fill="#0B6839"/>
      <rect x="56" y="22" width="8" height="18" fill="#0B6839"/>
      <rect x="10" y="44" width="18" height="10" fill="#0B6839"/>
      <rect x="36" y="44" width="22" height="12" fill="#0B6839"/>
      <rect x="68" y="44" width="24" height="10" fill="#0B6839"/>
      <rect x="42" y="66" width="12" height="24" fill="#0B6839"/>
      <rect x="64" y="66" width="18" height="12" fill="#0B6839"/>
      <rect x="84" y="72" width="10" height="18" fill="#0B6839"/>
      <rect x="68" y="84" width="12" height="10" fill="#0B6839"/>
    </svg>
  `;
  qrBox.innerHTML = qrSvg;
}

// --------------------------------------------------------------------------
// 6. CARD DISPLAY UPDATE & TWEET SYNCHRONIZATION
// --------------------------------------------------------------------------

function updateCardDisplay() {
  // Front Side Text
  const nameEl = document.getElementById('card-name-display');
  const roleEl = document.getElementById('card-role-display');
  const serialEl = document.getElementById('card-serial');

  if (nameEl) nameEl.textContent = state.name;
  if (roleEl) roleEl.textContent = state.role.toUpperCase();
  if (serialEl) serialEl.textContent = state.serial;

  // Back Side Text
  const sigEl = document.getElementById('card-sig-display');
  const xEl = document.getElementById('card-x-handle');
  const devfolioEl = document.getElementById('card-devfolio-handle');

  if (sigEl) sigEl.textContent = state.name;
  if (xEl) xEl.textContent = state.xHandle;
  if (devfolioEl) devfolioEl.textContent = state.devfolioHandle;

  // Stack & QR
  renderStackTags();
  renderQRCode();

  // Tweet Preview
  updateTweetText();
}

function updateTweetText() {
  const tweetBox = document.getElementById('tweet-preview-text');
  if (!tweetBox) return;

  const stackStr = state.stack.join(', ');
  const tweetContent = `Locked in for Hacker House Goa 2026 with Team Code Synergy! 🚀🌴

Just minted our official 3D Virtual Builder Pass!
⚡ Builders: Ashwin Chauhan (@Ashwinthetic), Aditya Tomar (@adityatomar4877-rgb), Sahil Sharma (@SKYGOD07)
⚡ Stack: ${stackStr}

Generate your 3D pass for the #FrameInGoa challenge: https://hhgoa.com/ @247pmstudio #HHGoa2026`;

  tweetBox.value = tweetContent;
}

// --------------------------------------------------------------------------
// 7. HIGH-RES PNG EXPORT & SHARE TO X
// --------------------------------------------------------------------------

function setupExportActions() {
  const btnDownloadFront = document.getElementById('btn-download-front');
  const btnDownloadBack = document.getElementById('btn-download-back');
  const btnShareX = document.getElementById('btn-share-x');
  const btnCopyTweet = document.getElementById('btn-copy-tweet');

  btnDownloadFront?.addEventListener('click', () => {
    exportCardPNG('front');
  });

  btnDownloadBack?.addEventListener('click', () => {
    exportCardPNG('back');
  });

  btnShareX?.addEventListener('click', () => {
    const text = encodeURIComponent(document.getElementById('tweet-preview-text')?.value || '');
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
  });

  btnCopyTweet?.addEventListener('click', () => {
    const text = document.getElementById('tweet-preview-text')?.value;
    if (text) {
      navigator.clipboard.writeText(text);
      btnCopyTweet.innerHTML = `<i data-lucide="check"></i> Copied to Clipboard!`;
      setTimeout(() => {
        btnCopyTweet.innerHTML = `<i data-lucide="copy"></i> Copy Post Text`;
        initIcons();
      }, 2000);
    }
  });
}

async function exportCardPNG(face = 'front') {
  const node = document.getElementById(face === 'front' ? 'card-front-node' : 'card-back-node');
  if (!node) return;

  try {
    // Show confetti celebratory effect!
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });

    const canvas = await html2canvas(node, {
      scale: 3, // 3x ultra-crisp resolution
      useCORS: true,
      allowTaint: true,
      backgroundColor: null
    });

    const image = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `HH-GOA-2026-PASS-${state.serial}-${face.toUpperCase()}.png`;
    link.href = image;
    link.click();
  } catch (err) {
    alert('Export failed: ' + err.message);
  }
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  setup3DEngine();
  setupFormControls();
  updateCardDisplay();
});
