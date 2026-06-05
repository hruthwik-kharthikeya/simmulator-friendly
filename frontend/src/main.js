import './style.css';

document.querySelector('#app').innerHTML = `
  <div class="app-container">
    
    <!-- Intro / Welcome Screen -->
    <div class="welcome-screen flex-center">
      <svg class="welcome-svg" viewBox="0 0 800 200">
        <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" class="pen-text">
          Welcome
        </text>
      </svg>
    </div>

    <div class="profile-screen flex-center">
      <!-- Animated Dotted Wave Background -->
      <div class="wave-background">
        <svg viewBox="0 0 1000 400" preserveAspectRatio="none" class="wave-svg">
          <path d="M0,200 Q250,100 500,200 T1000,200" class="wave-path wave-1"></path>
          <path d="M0,250 Q250,150 500,250 T1000,250" class="wave-path wave-2"></path>
          <path d="M0,150 Q250,50 500,150 T1000,150" class="wave-path wave-3"></path>
        </svg>
      </div>

      <div class="profile-bg-container">
        <img id="profileBgImage" src="" class="profile-bg-image">
      </div>
      <div class="profile-card">
        <h2 class="profile-greeting">Hello, I am</h2>
        <div class="profile-image-container">
          <!-- Using hero.png as a placeholder until the user replaces it -->
          <img src="/src/assets/hero.png" alt="BHIMAVARAPU HRUTHWIK KHARTHIKEYA" class="profile-image" id="profileImage">
        </div>
        <h1 class="profile-name">BHIMAVARAPU HRUTHWIK KHARTHIKEYA</h1>
        <div class="profile-divider"></div>
      </div>

      <!-- Dashboard Layout -->
      <div class="dashboard-layout" id="dashboardLayout">
        <div class="dashboard-box bio-box" contenteditable="true" id="bioBox">
A curious Electronics and Communication Engineering student passionate about building intelligent systems and real-world technology. Focused on robotics, embedded systems, AI, and software development to turn ideas into practical innovation.</div>
        <div class="dashboard-box titles-box" contenteditable="true" id="titlesBox">
IoT & Embedded Systems Developer | ECE Student | intern @ MCEME | 2 X Hackathon winner</div>
        <div class="dashboard-box about-box" contenteditable="true" id="aboutBox">
<b>About:</b><br><br>I'm Hruthwik Karthikeya, an Electronics and Communication Engineering student passionate about Robotics, AI, Embedded Systems, and software development. I enjoy building real-world projects by combining hardware and software to solve practical problems.<br><br>My interests include:<br>• Robotics and Automation<br>• Embedded Systems & IoT<br>• AI & Intelligent Systems<br>• Linux and System Programming<br>• Unity & C# Development<br><br>I have experience with Python, C, Java, HTML, Arduino, sensors, Bluetooth modules, and Linux environments. I continuously focus on improving my technical skills, building impactful projects, and growing as an engineer who creates real solutions through technology.</div>
      </div>

      <!-- Settings Button and Menu -->
      <button class="settings-btn" id="settingsBtn">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
          <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L3.82 5.56c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
        </svg>
      </button>

      <div class="settings-menu" id="settingsMenu">
        <div class="settings-item" id="editProfileOption">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
          </svg>
          <span>Edit Profile Details</span>
        </div>
        <div class="settings-item" id="changePhotoOption">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
          <span>Change Profile Photo</span>
        </div>
        <div class="settings-item" id="changeBgOption">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
          </svg>
          <span>Change Background</span>
        </div>
        <div class="settings-item" id="removeBgOption">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
          </svg>
          <span>Remove Background</span>
        </div>
        <div class="settings-item" id="addTextOption">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M13 6v15h-2V6H5V4h14v2h-6z"/>
          </svg>
          <span>Add Text Box</span>
        </div>
        <div class="settings-item" id="changeNameSizeOption">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M2.5 4v3h5v12h3V7h5V4h-13zm19 5h-9v3h3v7h3v-7h3V9z"/>
          </svg>
          <span>Change Name Size</span>
        </div>
        <div class="settings-item" id="changeTextBoxSizeOption">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M2.5 4v3h5v12h3V7h5V4h-13zm19 5h-9v3h3v7h3v-7h3V9z"/>
          </svg>
          <span>Change Text Box Size</span>
        </div>
        <div class="settings-item" id="scanMobileOption">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M4 4h7v7H4V4zm2 2v3h3V6H6zm2 2H7V7h1V8zm3 3H4v7h7v-7zm-2 5H6v-3h3v3zM6 15h1v1H6v-1zm1 1h1v1H7v-1zm10-12h7v7h-7V4zm2 2v3h3V6h-3zm2 2h-1V7h1v1zm-2 3h1v1h-1v-1zm3 0h1v1h-1v-1zm-3 1h1v1h-1v-1zm1 1h1v1h-1v-1zm1-1h1v1h-1v-1zm1 1h1v1h-1v-1zm-1 1h1v1h-1v-1zm-3 1h1v1h-1v-1zm1 1h1v1h-1v-1zm1-1h1v1h-1v-1zm1 1h1v1h-1v-1zm-3-1h1v1h-1v-1zm1 1h1v1h-1v-1z"/>
          </svg>
          <span>Scan to View on Mobile</span>
        </div>
      </div>

      <!-- QR Code Modal -->
      <div class="qr-modal" id="qrModal">
        <div class="qr-content">
          <h3 class="qr-title">View on Mobile</h3>
          <p class="qr-desc">Scan this QR code to view your portfolio on your mobile device.</p>
          
          <div class="qr-ip-config">
            <label for="qrIpInput">Local IP Address:</label>
            <input type="text" id="qrIpInput" class="qr-ip-input" placeholder="e.g. 192.168.1.5">
          </div>

          <div id="localIpNote" style="font-size: 0.8rem; color: #ffcc00; margin-bottom: 1rem; display: none;">
            Tip: For local testing, ensure your phone is on the same Wi-Fi network.
          </div>
          <img src="" alt="QR Code" class="qr-image" id="qrImage">
          <p id="qrUrlText" style="font-size: 0.7rem; color: #888; margin-bottom: 1rem; word-break: break-all;"></p>
          <button class="close-qr" id="closeQrBtn">Close</button>
        </div>
      </div>

      <!-- Edit Profile Modal -->
      <div class="profile-modal" id="profileModal">
        <div class="profile-modal-content">
          <h3 class="modal-title">Edit Profile Details</h3>
          
          <div class="form-group">
            <label for="inputGreeting">Greeting Text</label>
            <input type="text" id="inputGreeting" placeholder="e.g. Hello, I am">
          </div>
          
          <div class="form-group">
            <label for="inputName">Full Name</label>
            <input type="text" id="inputName" placeholder="e.g. BHIMAVARAPU HRUTHWIK KHARTHIKEYA">
          </div>
          
          <div class="form-group">
            <label for="inputBio">Bio (Short Intro)</label>
            <textarea id="inputBio" rows="3" placeholder="A short introduction..."></textarea>
          </div>
          
          <div class="form-group">
            <label for="inputTitles">Titles / Subtitles (pipe separated)</label>
            <input type="text" id="inputTitles" placeholder="e.g. IoT & Embedded Systems Developer | ECE Student">
          </div>
          
          <div class="form-group">
            <label for="inputAbout">About Me (Full details, HTML/line breaks allowed)</label>
            <textarea id="inputAbout" rows="6" placeholder="Detailed about information..."></textarea>
          </div>
          
          <div class="modal-actions">
            <button class="modal-btn secondary" id="cancelProfileBtn">Cancel</button>
            <button class="modal-btn primary" id="saveProfileBtn">Save Changes</button>
          </div>
        </div>
      </div>

    </div>

  </div>
`;

// Logic to load the saved profile details from localStorage
const profileImage = document.getElementById('profileImage');
const profileBgImage = document.getElementById('profileBgImage');

// Load saved images from localStorage on startup
const savedImage = localStorage.getItem('profileImage');
if (savedImage) {
  profileImage.src = savedImage;
}

const savedBgImage = localStorage.getItem('profileBgImage');
if (savedBgImage) {
  profileBgImage.src = savedBgImage;
}

// Load saved name and greeting from localStorage on startup
const savedName = localStorage.getItem('profileName');
if (savedName) {
  const nameEl = document.querySelector('.profile-name');
  if (nameEl) nameEl.innerText = savedName;
}

const savedGreeting = localStorage.getItem('profileGreeting');
if (savedGreeting) {
  const greetingEl = document.querySelector('.profile-greeting');
  if (greetingEl) greetingEl.innerText = savedGreeting;
}

// Settings Menu Logic
const settingsBtn = document.getElementById('settingsBtn');
const settingsMenu = document.getElementById('settingsMenu');
const editProfileOption = document.getElementById('editProfileOption');
const changePhotoOption = document.getElementById('changePhotoOption');
const changeBgOption = document.getElementById('changeBgOption');
const removeBgOption = document.getElementById('removeBgOption');
const addTextOption = document.getElementById('addTextOption');
const changeNameSizeOption = document.getElementById('changeNameSizeOption');
const changeTextBoxSizeOption = document.getElementById('changeTextBoxSizeOption');

// Edit Profile Modal DOM Elements
const profileModal = document.getElementById('profileModal');
const cancelProfileBtn = document.getElementById('cancelProfileBtn');
const saveProfileBtn = document.getElementById('saveProfileBtn');
const inputGreeting = document.getElementById('inputGreeting');
const inputName = document.getElementById('inputName');
const inputBio = document.getElementById('inputBio');
const inputTitles = document.getElementById('inputTitles');
const inputAbout = document.getElementById('inputAbout');

settingsBtn.addEventListener('click', () => {
  settingsMenu.classList.toggle('active');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!settingsBtn.contains(e.target) && !settingsMenu.contains(e.target)) {
    settingsMenu.classList.remove('active');
  }
});

// Persistence for text blocks (Clearing old dragging blocks to favor new dashboard layout)
localStorage.removeItem('textBlocks');

function createTextBlock(data) {
  const block = document.createElement('div');
  block.className = 'editable-text-block';
  block.contentEditable = true;
  block.innerText = data.text || 'Type your text here...';
  block.style.left = data.left || '50%';
  block.style.top = data.top || '50%';
  block.id = data.id || `text-${Date.now()}`;

  if (data.fontSize) {
    block.style.fontSize = data.fontSize;
  } else {
    const savedTextBoxSize = localStorage.getItem('textBoxFontSize');
    if (savedTextBoxSize) block.style.fontSize = savedTextBoxSize;
  }

  // Make draggable
  let isDragging = false;
  let offsetX, offsetY;

  block.addEventListener('mousedown', (e) => {
    if (e.target !== block) return;
    isDragging = true;
    offsetX = e.clientX - block.offsetLeft;
    offsetY = e.clientY - block.offsetTop;
    block.style.cursor = 'grabbing';
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    block.style.left = `${e.clientX - offsetX}px`;
    block.style.top = `${e.clientY - offsetY}px`;
  });

  block.addEventListener('touchstart', (e) => {
    if (e.target !== block) return;
    isDragging = true;
    const touch = e.touches[0];
    offsetX = touch.clientX - block.offsetLeft;
    offsetY = touch.clientY - block.offsetTop;
    block.style.cursor = 'grabbing';
    e.preventDefault();
  }, { passive: false });

  document.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    block.style.left = `${touch.clientX - offsetX}px`;
    block.style.top = `${touch.clientY - offsetY}px`;
  }, { passive: false });

  document.addEventListener('touchend', () => {
    if (isDragging) {
      isDragging = false;
      block.style.cursor = 'move';
      saveTextBlocks();
    }
  });

  document.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      block.style.cursor = 'move';
      saveTextBlocks();
    }
  });

  block.addEventListener('input', saveTextBlocks);
  block.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    block.remove();
    saveTextBlocks();
  });

  document.querySelector('.profile-screen').appendChild(block);
}

function saveTextBlocks() {
  const blocks = Array.from(document.querySelectorAll('.editable-text-block')).map(b => ({
    id: b.id,
    text: b.innerText,
    left: b.style.left,
    top: b.style.top,
    fontSize: b.style.fontSize
  }));
  localStorage.setItem('textBlocks', JSON.stringify(blocks));
}

// Setup persistence for new static dashboard boxes
['bioBox', 'titlesBox', 'aboutBox'].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    const saved = localStorage.getItem(id);
    if (saved) el.innerHTML = saved;
    el.addEventListener('input', () => {
      localStorage.setItem(id, el.innerHTML);
    });
  }
});

// Add Text Box Logic
addTextOption.addEventListener('click', () => {
  createTextBlock({ text: 'New Text Block', left: '50%', top: '60%' });
  settingsMenu.classList.remove('active');
  saveTextBlocks();
});

// Change Name Size Logic
changeNameSizeOption.addEventListener('click', () => {
  const currentSize = localStorage.getItem('nameFontSize') || '2.2rem';
  const newSize = prompt('Enter new font size for your Name (e.g. 2.5rem, 30px):', currentSize);
  if (newSize) {
    document.querySelector('.profile-name').style.fontSize = newSize;
    localStorage.setItem('nameFontSize', newSize);
  }
  settingsMenu.classList.remove('active');
});

// Change Text Box Size Logic
changeTextBoxSizeOption.addEventListener('click', () => {
  const currentSize = localStorage.getItem('textBoxFontSize') || '1.1rem';
  const newSize = prompt('Enter new font size for text boxes (e.g. 1.5rem, 20px):', currentSize);
  if (newSize) {
    document.querySelectorAll('.editable-text-block').forEach(block => {
      block.style.fontSize = newSize;
    });
    localStorage.setItem('textBoxFontSize', newSize);
    saveTextBlocks();
  }
  settingsMenu.classList.remove('active');
});

// Load saved name size on startup
const savedNameSize = localStorage.getItem('nameFontSize');
if (savedNameSize) {
  document.querySelector('.profile-name').style.fontSize = savedNameSize;
}

// Change Profile Photo Logic
changePhotoOption.addEventListener('click', () => {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.onchange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result;
        profileImage.src = result;
        localStorage.setItem('profileImage', result);
        settingsMenu.classList.remove('active');
      };
      reader.readAsDataURL(file);
    }
  };
  input.click();
});

// Change Background Logic
changeBgOption.addEventListener('click', () => {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.onchange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      profileBgImage.src = result;
      localStorage.setItem('profileBgImage', result);
      settingsMenu.classList.remove('active');
    };
    reader.readAsDataURL(file);
  };
  input.click();
});

// Remove Background Logic
removeBgOption.addEventListener('click', () => {
  profileBgImage.src = '';
  localStorage.removeItem('profileBgImage');
  settingsMenu.classList.remove('active');
});

// QR Scanner Logic
const scanMobileOption = document.getElementById('scanMobileOption');
const qrModal = document.getElementById('qrModal');
const qrImage = document.getElementById('qrImage');
const qrUrlText = document.getElementById('qrUrlText');
const closeQrBtn = document.getElementById('closeQrBtn');
const qrIpInput = document.getElementById('qrIpInput');

function updateQrCode() {
  let currentUrl = window.location.href;
  
  if (currentUrl.includes('localhost') || currentUrl.includes('127.0.0.1')) {
    const savedIp = localStorage.getItem('qrCustomIp') || '10.199.130.97';
    if (qrIpInput) qrIpInput.value = savedIp;
    currentUrl = currentUrl.replace(/localhost|127\.0\.0\.1/, savedIp);
  } else {
    if (qrIpInput) qrIpInput.value = window.location.hostname;
  }

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(currentUrl)}`;
  qrImage.src = qrUrl;
  qrUrlText.innerText = currentUrl;
}

scanMobileOption.addEventListener('click', () => {
  const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  const localIpNote = document.getElementById('localIpNote');
  const qrIpConfig = document.querySelector('.qr-ip-config');

  if (isLocal) {
    if (localIpNote) localIpNote.style.display = 'block';
    if (qrIpConfig) qrIpConfig.style.display = 'flex';
  } else {
    if (localIpNote) localIpNote.style.display = 'none';
    if (qrIpConfig) qrIpConfig.style.display = 'none';
  }

  updateQrCode();
  qrModal.classList.add('active');
  settingsMenu.classList.remove('active');
});

if (qrIpInput) {
  qrIpInput.addEventListener('input', () => {
    const newIp = qrIpInput.value.trim();
    if (newIp) {
      localStorage.setItem('qrCustomIp', newIp);
      updateQrCode();
    }
  });
}

closeQrBtn.addEventListener('click', () => {
  qrModal.classList.remove('active');
});

// Close modal on background click
qrModal.addEventListener('click', (e) => {
  if (e.target === qrModal) {
    qrModal.classList.remove('active');
  }
});

// Edit Profile Modal Logic
editProfileOption.addEventListener('click', () => {
  const nameEl = document.querySelector('.profile-name');
  const greetingEl = document.querySelector('.profile-greeting');
  const bioEl = document.getElementById('bioBox');
  const titlesEl = document.getElementById('titlesBox');
  const aboutEl = document.getElementById('aboutBox');

  inputGreeting.value = greetingEl ? greetingEl.innerText : 'Hello, I am';
  inputName.value = nameEl ? nameEl.innerText : 'BHIMAVARAPU HRUTHWIK KHARTHIKEYA';
  inputBio.value = bioEl ? bioEl.innerText : '';
  inputTitles.value = titlesEl ? titlesEl.innerText : '';
  
  // Format HTML/line breaks back to normal text for easier editing
  inputAbout.value = aboutEl ? aboutEl.innerHTML.replace(/<br\s*\/?>/gi, '\n') : '';

  profileModal.classList.add('active');
  settingsMenu.classList.remove('active');
});

cancelProfileBtn.addEventListener('click', () => {
  profileModal.classList.remove('active');
});

profileModal.addEventListener('click', (e) => {
  if (e.target === profileModal) {
    profileModal.classList.remove('active');
  }
});

saveProfileBtn.addEventListener('click', () => {
  const newGreeting = inputGreeting.value.trim();
  const newName = inputName.value.trim();
  const newBio = inputBio.value.trim();
  const newTitles = inputTitles.value.trim();
  const newAbout = inputAbout.value.trim();

  if (newName) {
    const nameEl = document.querySelector('.profile-name');
    if (nameEl) nameEl.innerText = newName;
    localStorage.setItem('profileName', newName);
  }
  
  const greetingEl = document.querySelector('.profile-greeting');
  if (greetingEl) {
    greetingEl.innerText = newGreeting || 'Hello, I am';
    localStorage.setItem('profileGreeting', newGreeting || 'Hello, I am');
  }

  const bioEl = document.getElementById('bioBox');
  if (bioEl) {
    bioEl.innerText = newBio;
    localStorage.setItem('bioBox', newBio);
  }

  const titlesEl = document.getElementById('titlesBox');
  if (titlesEl) {
    titlesEl.innerText = newTitles;
    localStorage.setItem('titlesBox', newTitles);
  }

  const aboutEl = document.getElementById('aboutBox');
  if (aboutEl) {
    // Convert newlines back to HTML line breaks for layout rendering
    const formattedAbout = newAbout.replace(/\n/g, '<br>');
    aboutEl.innerHTML = formattedAbout;
    localStorage.setItem('aboutBox', formattedAbout);
  }

  profileModal.classList.remove('active');
});


