// --- DATA SEC ---
const SMIU_LOGO_SVG = `<svg width="40" height="40" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <path d="M50 5 L55 20 H45 L50 5Z" fill="#722F37"/>
  <rect x="42" y="20" width="16" height="10" fill="#722F37"/>
  <rect x="47" y="23" width="6" height="6" fill="white" opacity="0.8"/>
  <rect x="25" y="30" width="50" height="30" fill="#722F37"/>
  <path d="M35 60 V50 C35 47 37 45 40 45 C43 45 45 47 45 50 V60" stroke="white" stroke-width="2"/>
  <path d="M47 60 V50 C47 47 49 45 52 45 C55 45 57 47 57 50 V60" stroke="white" stroke-width="2"/>
  <path d="M59 60 V50 C59 47 61 45 64 45 C67 45 69 47 69 50 V60" stroke="white" stroke-width="2"/>
  <rect x="15" y="60" width="70" height="4" fill="#1B4D3E"/>
  <text x="15" y="25" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#722F37">1885</text>
  <text x="50" y="80" font-family="Arial, sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#1B4D3E">UNIVERSITY</text>
  <text x="50" y="45" font-family="Arial, sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="white" opacity="0.9">SMI</text>
</svg>`;

const INITIAL_SUBJECTS = [
  {
    id: 'ds-301',
    name: 'Data Structure',
    description: 'Deep dive into linked lists, trees, graphs, and advanced heap structures. Perfect your algorithmic complexity analysis.',
    icon: '🌳',
    color: 'background: linear-gradient(135deg, #3b82f6, #1d4ed8);',
    files: [
      { id: 'ds-1', name: 'LinkedList & Arrays Masterclass', type: 'pdf', size: '3.1 MB', uploadedAt: '2026-04-01' },
      { id: 'ds-2', name: 'Balanced Trees & Heaps', type: 'pdf', size: '2.8 MB', uploadedAt: '2026-04-05' },
    ],
    feedbacks: [],
  },
  {
    id: 'is-401',
    name: 'Information Security',
    description: 'Cryptography, network security protocols, and ethical hacking fundamentals. Secure your digital world.',
    icon: '🔐',
    color: 'background: linear-gradient(135deg, #ef4444, #991b1b);',
    files: [
      { id: 'is-1', name: 'Cryptography & RSA Explained', type: 'pdf', size: '4.2 MB', uploadedAt: '2026-03-20' },
      { id: 'is-2', name: 'Network Defense Strategies', type: 'pdf', size: '3.5 MB', uploadedAt: '2026-03-22' },
    ],
    feedbacks: [],
  },
  {
    id: 'se-302',
    name: 'Software Engineering',
    description: 'SDLC, Agile methodologies, and design patterns. Learn to build scalable, production-ready software systems.',
    icon: '⚙️',
    color: 'background: linear-gradient(135deg, #10b981, #065f46);',
    files: [
      { id: 'se-1', name: 'Agile & Scrum Framework', type: 'pdf', size: '2.4 MB', uploadedAt: '2026-04-10' },
      { id: 'se-2', name: 'UML Modeling & Design', type: 'doc', size: '1.8 MB', uploadedAt: '2026-04-12' },
    ],
    feedbacks: [],
  },
  {
    id: 'ai-501',
    name: 'Artificial Intelligence',
    description: 'Neural networks, machine learning, and computer vision. Explore the future of intelligent computation.',
    icon: '🧠',
    color: 'background: linear-gradient(135deg, #8b5cf6, #5b21b6);',
    files: [
      { id: 'ai-1', name: 'Neural Networks Basics', type: 'pdf', size: '5.1 MB', uploadedAt: '2026-04-02' },
      { id: 'ai-2', name: 'Deep Learning with Python', type: 'pdf', size: '6.4 MB', uploadedAt: '2026-04-08' },
    ],
    feedbacks: [],
  },
  {
    id: 'ps-202',
    name: 'Probability & Statistics',
    description: 'Statistical distributions, hypothesis testing, and Bayesian theory. The math behind data science.',
    icon: '📈',
    color: 'background: linear-gradient(135deg, #f59e0b, #b45309);',
    files: [
      { id: 'ps-1', name: 'Probability Theory Essentials', type: 'pdf', size: '2.9 MB', uploadedAt: '2026-03-25' },
      { id: 'ps-2', name: 'Inferential Statistics Guide', type: 'pdf', size: '3.2 MB', uploadedAt: '2026-03-28' },
    ],
    feedbacks: [],
  },
  {
    id: 'cn-402',
    name: 'Computer Network',
    description: 'OSI Model, TCP/IP protocols, and routing algorithms. How the internet truly works under the hood.',
    icon: '🌐',
    color: 'background: linear-gradient(135deg, #0ea5e9, #0369a1);',
    files: [
      { id: 'cn-1', name: 'TCP/IP Protocol Suite', type: 'pdf', size: '3.7 MB', uploadedAt: '2026-04-14' },
      { id: 'cn-2', name: 'Routing & Switching Basics', type: 'doc', size: '2.5 MB', uploadedAt: '2026-04-15' },
    ],
    feedbacks: [],
  }
];

const INITIAL_USERS = [
  { id: 'admin-001', name: 'Nisar Zain (Admin)', email: 'nisarhussainzain@gmail.com', password: 'admin123', role: 'admin' }
];

// --- STORAGE SEC ---
const KEYS = {
  SUBJECTS: 'unilectures_subjects_v2',
  USERS: 'unilectures_users_v2',
  CURRENT_USER: 'unilectures_session'
};

function getSubjects() {
  const data = localStorage.getItem(KEYS.SUBJECTS);
  return data ? JSON.parse(data) : INITIAL_SUBJECTS;
}

function saveSubjects(data) {
  localStorage.setItem(KEYS.SUBJECTS, JSON.stringify(data));
}

function getUsers() {
  const data = localStorage.getItem(KEYS.USERS);
  return data ? JSON.parse(data) : INITIAL_USERS;
}

function saveUsers(data) {
  localStorage.setItem(KEYS.USERS, JSON.stringify(data));
}

// Force promotion logic for the specific admin email
function ensureAdminExists() {
  const users = getUsers();
  const adminEmail = 'nisarhussainzain@gmail.com';
  const existingUser = users.find(u => u.email === adminEmail);
  
  if (existingUser) {
    if (existingUser.role !== 'admin') {
      existingUser.role = 'admin';
      saveUsers(users);
    }
  } else {
    users.push({ id: 'admin-forced', name: 'Nisar Zain (Admin)', email: adminEmail, password: 'admin123', role: 'admin' });
    saveUsers(users);
  }
}
ensureAdminExists();

function getCurrentUser() {
  const data = localStorage.getItem(KEYS.CURRENT_USER);
  return data ? JSON.parse(data) : null;
}

// --- APP STATE ---
let currentUser = getCurrentUser();
let subjects = getSubjects();
let resetEmail = '';
let currentView = 'home';

// --- ROUTING & ACCESS CONTROL ---
function navigateTo(view, params = {}) {
  const protectedViews = ['dashboard', 'course', 'admin'];
  if (protectedViews.includes(view) && !currentUser) {
    navigateTo('auth');
    return;
  }

  currentView = view;
  document.querySelectorAll('.view').forEach(v => v.style.display = 'none');
  
  const target = document.getElementById(`view-${view}`);
  if (target) {
    target.style.display = 'block';
    renderView(view, params);
    window.scrollTo(0, 0);
    if (window.lucide) lucide.createIcons();
  }
  
  updateNavbar();
}

function updateNavbar() {
  const nav = document.getElementById('navbar');
  const authDiv = document.getElementById('auth-buttons');
  const navLinks = document.querySelector('.nav-links');
  const adminNav = document.getElementById('admin-nav');
  const homeLink = document.getElementById('link-home');
  const dashLink = document.getElementById('link-dashboard');
  
  const isAdmin = currentUser && currentUser.role === 'admin';

  // Hide main nav links on home page or for non-admins
  if (currentView === 'home' || !isAdmin) {
    navLinks.style.display = 'none';
    nav.classList.remove('nav-internal');
  } else {
    navLinks.style.display = 'flex';
    nav.classList.add('nav-internal');
    
    // Individual link logic for admin
    homeLink.style.display = 'block';
    dashLink.style.display = 'block';
    adminNav.style.display = 'block';
  }

  if (!currentUser) {
    authDiv.innerHTML = `<button class="btn btn-primary" onclick="navigateTo('auth')">Sign In</button>`;
  } else {
    authDiv.innerHTML = `
      <div style="display: flex; align-items: center; gap: 1.5rem;">
        <div style="text-align: right;">
          <div style="font-size: 0.85rem; font-weight: 700; color: white;">${currentUser.name}</div>
          <div style="font-size: 0.65rem; color: var(--text-secondary); text-transform: uppercase;">${currentUser.role}</div>
        </div>
        <button class="btn btn-outline" onclick="logout()" style="padding: 0.5rem 1.2rem; font-size: 0.8rem;">Logout</button>
      </div>
    `;
  }
}

// --- RENDER VIEWS ---
function renderView(view, params) {
  const container = document.getElementById(`view-${view}`);
  const isAdmin = currentUser && currentUser.role === 'admin';
  
  switch(view) {
    case 'home':
      container.innerHTML = `
        <section class="hero animate-up" style="padding-top: 2rem; min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center;">
          <div class="department-badge float-anim" style="background: rgba(255, 255, 255, 0.05); border-color: rgba(255, 255, 255, 0.1); color: white;">
            <div class="uni-logo-svg">${SMIU_LOGO_SVG}</div>
            Sindh Madressatul Islam University Karachi
          </div>
          
          <h1 class="text-white" style="text-align: center; margin-bottom: 1.5rem; font-size: 4rem;">
            BS <span class="shimmer-text">Information</span><br>
            <span class="gradient-text">Technology</span> Portal
          </h1>
          
          <p style="text-align: center; max-width: 800px; margin-bottom: 4rem;">
            The ultimate digital repository for BS IT students. Access verified lecture recordings, 
            premium course notes, and exclusive academic resources in a secure, high-performance environment.
          </p>

          <div class="gatekeeper-btns animate-up" style="animation-delay: 0.3s; margin-bottom: 6rem;">
            <button class="btn btn-primary" onclick="navigateTo('auth')" style="padding: 1.2rem 3rem; font-size: 1.1rem;">Get Started Now</button>
            <button class="btn btn-outline" onclick="navigateTo('register')" style="padding: 1.2rem 3rem; font-size: 1.1rem;">Join the Community</button>
          </div>

          <div class="stat-container animate-up" style="animation-delay: 0.5s;">
            <div class="stat-card">
              <span class="stat-value">${subjects.reduce((acc, s) => acc + s.files.length, 0)}</span>
              <span class="stat-label">Verified Lectures</span>
            </div>
            <div class="stat-card">
              <span class="stat-value">${subjects.length}</span>
              <span class="stat-label">Core Subjects</span>
            </div>
            <div class="stat-card" style="border-color: var(--secondary);">
              <span class="stat-value">${getUsers().length}</span>
              <span class="stat-label">Active Users</span>
            </div>
          </div>

          <div class="feature-grid animate-up" style="animation-delay: 0.7s;">
            <div class="feature-item">
              <span class="feature-icon">🛡️</span>
              <h4 style="margin-bottom: 0.75rem; color: white;">Secure Access</h4>
              <p style="font-size: 0.85rem; color: var(--text-secondary);">End-to-end encrypted session management for your academic data.</p>
            </div>
            <div class="feature-item">
              <span class="feature-icon">📂</span>
              <h4 style="margin-bottom: 0.75rem; color: white;">Cloud Sync</h4>
              <p style="font-size: 0.85rem; color: var(--text-secondary);">Access your downloads and feedback from any device, anywhere.</p>
            </div>
            <div class="feature-item">
              <span class="feature-icon">🎥</span>
              <h4 style="margin-bottom: 0.75rem; color: white;">HD Recordings</h4>
              <p style="font-size: 0.85rem; color: var(--text-secondary);">High-definition video and audio recordings of every lecture session.</p>
            </div>
          </div>
        </section>
      `;
      break;
      
    case 'dashboard':
      subjects = getSubjects();
      container.innerHTML = `
        <div class="container">
          <div style="text-align: center; margin-bottom: 5rem;" class="animate-up">
            <h2 style="font-size: 3.5rem; margin-bottom: 1rem;">Available <span class="gradient-text">Courses</span></h2>
            <p style="color: var(--text-secondary);">Select a subject to access all recorded lectures and study materials.</p>
          </div>

          ${isAdmin ? `
            <div class="admin-bar animate-up" style="margin-bottom: 3rem; background: rgba(37, 211, 102, 0.05); border-color: rgba(37, 211, 102, 0.2);">
               <div style="display: flex; align-items: center; gap: 1rem;">
                  <div style="width: 40px; height: 40px; border-radius: 12px; background: rgba(37, 211, 102, 0.1); display: flex; align-items: center; justify-content: center; font-size: 1.25rem;">📱</div>
                  <div>
                    <div style="font-weight: 800; font-size: 0.9rem; color: #25D366;">Administrator Quick Upload</div>
                    <div style="font-size: 0.75rem; color: var(--text-secondary);">Copy lecture links from WhatsApp and paste them into course subjects.</div>
                  </div>
               </div>
               <a href="https://wa.me/923278743910" target="_blank" class="btn btn-outline" style="padding: 0.6rem 1.5rem; font-size: 0.85rem; border-color: #25D366; color: #25D366; background: rgba(37, 211, 102, 0.05);">
                  Open WhatsApp Manager
               </a>
            </div>
          ` : ''}

          <div class="search-container animate-up" style="animation-delay: 0.2s;">
            <input type="text" class="search" placeholder="Search for lectures, topics, or classes..." oninput="filterLectures(this.value)">
          </div>
          <div class="grid" id="lectures-grid">
            ${subjects.map((s, i) => renderSubjectCard(s, i)).join('')}
          </div>
        </div>
      `;
      break;
      
    case 'course':
      subjects = getSubjects();
      const subject = subjects.find(s => s.id === params.id);
      if (!subject) return navigateTo('dashboard');
      
      container.innerHTML = `
        <div class="container animate-up">
          <div style="margin-bottom: 2rem; display: flex; justify-content: space-between; align-items: center;">
            <button class="btn btn-outline" onclick="navigateTo('dashboard')" style="padding: 0.6rem 1.2rem; font-size: 0.85rem; border-radius: 12px;">
              <span style="margin-right: 0.5rem;">←</span> Back to Dashboard
            </button>
            <div style="font-size: 0.8rem; color: var(--text-secondary);">Portal / ${subject.name}</div>
          </div>
          
          <div class="glass-card" style="margin-bottom: 3rem; background: rgba(255,255,255,0.04);">
            <div class="course-icon-bg" style="${subject.color.replace('background: ', '')}">${subject.icon}</div>
            <h2 style="font-size: 3rem; margin-bottom: 1rem; letter-spacing: -1px;">${subject.name}</h2>
            <p style="color: var(--text-secondary); max-width: 800px; margin-bottom: 2.5rem; font-size: 1.1rem; line-height: 1.6;">${subject.description}</p>
            <div style="display: flex; align-items: center; gap: 1.5rem; color: var(--accent-blue); font-weight: 700; font-size: 0.9rem;">
              <span style="background: rgba(56, 189, 248, 0.1); padding: 0.5rem 1rem; border-radius: 10px;">📁 ${subject.files.length} Lectures</span>
              <span style="background: rgba(168, 85, 247, 0.1); color: var(--secondary); padding: 0.5rem 1rem; border-radius: 10px;">💬 ${subject.feedbacks.length} Reviews</span>
            </div>
          </div>

          ${isAdmin ? `
            <div class="admin-bar">
               <div style="display: flex; align-items: center; gap: 1rem;">
                  <span class="admin-badge">Admin Access</span>
                  <span style="font-size: 0.85rem; color: var(--text-secondary);">Principal Administrator</span>
               </div>
               <div style="display: flex; gap: 1rem;">
                  <a href="https://wa.me/923278743910" target="_blank" class="btn btn-outline" style="padding: 0.5rem 1.25rem; font-size: 0.8rem; border-color: #25D366; color: #25D366;">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style="margin-right: 0.5rem;"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    WhatsApp Upload
                  </a>
                  <button class="btn btn-primary" style="padding: 0.5rem 1.25rem; font-size: 0.8rem;" onclick="openModal('${subject.id}')">+ Add Lecture</button>
               </div>
            </div>
          ` : ''}

          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 2rem;">
            <h3 style="font-size: 1.5rem;">Study Materials</h3>
          </div>
          
          <div style="display: grid; gap: 1.25rem; margin-bottom: 5rem;">
            ${subject.files.map(f => `
              <div class="glass-card" style="padding: 1.25rem 2.5rem; display: flex; justify-content: space-between; align-items: center; border-radius: 20px;">
                <div style="display: flex; align-items: center; gap: 1.5rem;">
                   <div style="width: 45px; height: 45px; border-radius: 12px; background: rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: center; font-size: 1.25rem;">📄</div>
                   <div>
                      <div style="font-weight: 800; font-size: 1rem; color: white;">${f.name}</div>
                      <div style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.2rem;">${f.type.toUpperCase()} • ${f.size} • Last Updated ${f.uploadedAt}</div>
                   </div>
                </div>
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <button class="btn btn-primary" style="padding: 0.5rem 1.5rem; font-size: 0.75rem;" onclick="${f.url ? `navigateTo('viewer', {url: '${f.url}', backId: '${subject.id}'})` : "showNotification('No link available for this lecture.')"}">View Lecture</button>
                    ${isAdmin ? `
                       <button class="btn-delete" title="Delete Lecture" onclick="handleDeleteLecture('${subject.id}', '${f.id}')">
                          <i data-lucide="trash-2" style="width: 16px; height: 16px;"></i>
                       </button>
                    ` : ''}
                </div>
              </div>
            `).join('')}
            ${subject.files.length === 0 ? '<div class="glass-card" style="text-align: center; border-style: dashed; opacity: 0.5;">No lectures uploaded yet for this subject.</div>' : ''}
          </div>

          <div style="margin-top: 4rem; border-top: 1px solid var(--glass-border); padding-top: 4rem;">
            <div style="text-align: center; margin-bottom: 3rem;">
               <h3 style="font-size: 2rem; margin-bottom: 0.5rem;">Student Feedback</h3>
               <p style="color: var(--text-secondary); font-size: 0.9rem;">Join the conversation with your fellow students.</p>
             </div>
            
            <div class="glass-card" style="margin-bottom: 3rem; border-color: rgba(99, 102, 241, 0.2);">
              <textarea id="feedback-input" placeholder="What did you think of today's lecture?" rows="4"></textarea>
              <div style="display: flex; justify-content: flex-end;">
                <button class="btn btn-primary" onclick="submitFeedback('${subject.id}')">Post Feedback</button>
              </div>
            </div>

            <div id="feedback-list" style="max-width: 800px; margin: 0 auto;">
              ${subject.feedbacks.map(fb => `
                <div class="feedback-card animate-up">
                  <div class="feedback-header">
                    <div class="avatar" style="width: 40px; height: 40px; font-size: 0.9rem;">${fb.userName.charAt(0)}</div>
                    <div>
                      <div style="font-size: 0.95rem; font-weight: 800; color: white;">${fb.userName}</div>
                      <div style="font-size: 0.7rem; color: var(--text-secondary); margin-top: 0.1rem;">${fb.date}</div>
                    </div>
                  </div>
                  <p style="font-size: 1rem; line-height: 1.6; color: #cbd5e1; padding-left: 0.5rem; border-left: 2px solid var(--primary); margin-left: 20px;">${fb.text}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
      break;

    case 'viewer':
      container.innerHTML = `
        <div class="container animate-up">
           <div class="viewer-container">
              <div class="viewer-header">
                 <div style="display: flex; align-items: center; gap: 1rem;">
                    <div class="logo-icon" style="width: 35px; height: 35px; font-size: 1.1rem;">📖</div>
                    <span style="font-weight: 800; font-size: 0.9rem;">Lecture Viewer</span>
                 </div>
                 <button class="btn btn-outline" style="padding: 0.5rem 1rem; font-size: 0.8rem;" onclick="navigateTo('course', {id: '${params.backId}'})">Close Viewer ×</button>
              </div>
              <iframe src="${params.url}" class="viewer-frame"></iframe>
           </div>
        </div>
      `;
      break;

    case 'auth':
      container.innerHTML = `
        <div class="container" style="display: flex; justify-content: center; align-items: center; min-height: 80vh;">
           <div class="glass-card animate-up" style="width: 100%; max-width: 450px; padding: 3.5rem;">
              <div style="text-align: center; margin-bottom: 2.5rem;">
                <div class="logo-icon" style="margin: 0 auto 1.5rem;">🎓</div>
                <h2 style="font-size: 2rem; margin-bottom: 0.5rem;">Login <span class="gradient-text">Portal</span></h2>
              </div>
              <div id="login-msg" class="status-msg error-msg">Invalid email or password.</div>
              <form onsubmit="handleLogin(event)">
                <div style="margin-bottom: 1.25rem;">
                  <label style="display: block; font-size: 0.7rem; color: var(--text-secondary); margin-bottom: 0.6rem; text-transform: uppercase;">Email</label>
                  <input type="email" id="login-email" class="search" style="padding: 1rem 1.25rem;" placeholder="nisarhussainzain@gmail.com" required>
                </div>
                <div style="margin-bottom: 1.5rem;">
                  <label style="display: block; font-size: 0.7rem; color: var(--text-secondary); margin-bottom: 0.6rem; text-transform: uppercase;">Password</label>
                  <input type="password" id="login-pass" class="search" style="padding: 1rem 1.25rem;" placeholder="••••••••" required>
                </div>
                <div style="text-align: right; margin-bottom: 2rem;">
                  <a href="#" onclick="navigateTo('forgot-password')" style="color: var(--text-secondary); font-size: 0.8rem; text-decoration: none;">Forgot password?</a>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center; padding: 1rem;">Sign In</button>
              </form>
              <div style="margin-top: 2rem; text-align: center; font-size: 0.85rem; color: var(--text-secondary);">
                Don't have an account? <a href="#" onclick="navigateTo('register')" style="color: var(--primary); text-decoration: none; font-weight: 600;">Register Now</a>
              </div>
           </div>
        </div>
      `;
      break;

    case 'register':
      container.innerHTML = `
        <div class="container" style="display: flex; justify-content: center; align-items: center; min-height: 80vh;">
           <div class="glass-card animate-up" style="width: 100%; max-width: 450px; padding: 3.5rem;">
              <h2 style="font-size: 2rem; text-align: center; margin-bottom: 2rem;">Create <span class="gradient-text">Account</span></h2>
              <div id="reg-msg" class="status-msg error-msg">Email already registered.</div>
              <form onsubmit="handleRegister(event)">
                <div style="margin-bottom: 1.25rem;">
                  <label style="display: block; font-size: 0.7rem; color: var(--text-secondary); margin-bottom: 0.6rem; text-transform: uppercase;">Full Name</label>
                  <input type="text" id="reg-name" class="search" style="padding: 1rem 1.25rem;" placeholder="John Doe" required>
                </div>
                <div style="margin-bottom: 1.25rem;">
                  <label style="display: block; font-size: 0.7rem; color: var(--text-secondary); margin-bottom: 0.6rem; text-transform: uppercase;">Email</label>
                  <input type="email" id="reg-email" class="search" style="padding: 1rem 1.25rem;" placeholder="student@example.com" required>
                </div>
                <div style="margin-bottom: 1.25rem;">
                  <label style="display: block; font-size: 0.7rem; color: var(--text-secondary); margin-bottom: 0.6rem; text-transform: uppercase;">Password (Visible)</label>
                  <input type="text" id="reg-pass" class="search" style="padding: 1rem 1.25rem;" placeholder="••••••••" required>
                </div>
                <div style="margin-bottom: 2.5rem;">
                  <label style="display: block; font-size: 0.7rem; color: var(--text-secondary); margin-bottom: 0.6rem; text-transform: uppercase;">Confirm Password (Hidden)</label>
                  <input type="password" id="reg-confirm-pass" class="search" style="padding: 1rem 1.25rem;" placeholder="••••••••" required>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center; padding: 1rem;">Register Now</button>
              </form>
              <div style="margin-top: 2rem; text-align: center; font-size: 0.85rem; color: var(--text-secondary);">
                Already have an account? <a href="#" onclick="navigateTo('auth')" style="color: var(--primary); text-decoration: none; font-weight: 600;">Sign In</a>
              </div>
           </div>
        </div>
      `;
      break;

    case 'admin':
      container.innerHTML = `
        <div class="container animate-up">
           <div style="text-align: center; margin-bottom: 4rem;">
              <h2 style="font-size: 3rem; margin-bottom: 1rem;">Admin <span class="gradient-text">Console</span></h2>
              <p style="color: var(--text-secondary);">Global management for subjects and lectures.</p>
           </div>
           
           <div class="grid">
              <div class="glass-card">
                 <h3 style="margin-bottom: 1.5rem;">Portal Overview</h3>
                 <div style="display: grid; gap: 1rem;">
                    <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">
                       <span style="color: var(--text-secondary);">Total Subjects</span>
                       <span style="font-weight: 800;">${subjects.length}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">
                       <span style="color: var(--text-secondary);">Total Lectures</span>
                       <span style="font-weight: 800;">${subjects.reduce((acc, s) => acc + s.files.length, 0)}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between;">
                       <span style="color: var(--text-secondary);">Active Students</span>
                       <span style="font-weight: 800;">${getUsers().length - 1}</span>
                    </div>
                 </div>
              </div>
              
              <div class="glass-card">
                 <h3 style="margin-bottom: 1.5rem;">Quick Actions</h3>
                 <div style="display: flex; flex-direction: column; gap: 1rem;">
                    <button class="btn btn-primary" onclick="navigateTo('dashboard')" style="justify-content: center;">Manage Course Lectures</button>
                    <a href="https://wa.me/923278743910" target="_blank" class="btn btn-outline" style="justify-content: center; border-color: #25D366; color: #25D366;">Launch WhatsApp Manager</a>
                    <button class="btn btn-outline" onclick="showNotification('Feature coming soon: Analytics Dashboard')" style="justify-content: center;">View Student Feedback</button>
                 </div>
              </div>
           </div>

           <div style="margin-top: 4rem;">
              <h3 style="margin-bottom: 2rem;">Subject Management</h3>
              <div style="display: grid; gap: 1rem;">
                 ${subjects.map(s => `
                    <div class="glass-card" style="padding: 1.5rem 2rem; display: flex; justify-content: space-between; align-items: center;">
                       <div style="display: flex; align-items: center; gap: 1rem;">
                          <div style="font-size: 1.5rem;">${s.icon}</div>
                          <div>
                             <div style="font-weight: 800;">${s.name}</div>
                             <div style="font-size: 0.75rem; color: var(--text-secondary);">${s.files.length} Files</div>
                          </div>
                       </div>
                       <button class="btn btn-outline" style="padding: 0.4rem 1rem; font-size: 0.8rem;" onclick="navigateTo('course', {id: '${s.id}'})">Configure</button>
                    </div>
                 `).join('')}
              </div>
           </div>
        </div>
      `;
      break;
  }
}

// --- ADMIN MANAGEMENT ACTIONS ---
function openModal(subjectId) {
    document.getElementById('upload-subject-id').value = subjectId;
    document.getElementById('upload-modal').style.display = 'flex';
}

function closeModal(e) {
    if (e && e.target !== e.currentTarget) return;
    document.getElementById('upload-modal').style.display = 'none';
}

function handleAddLecture(e) {
    e.preventDefault();
    if (!currentUser || currentUser.role !== 'admin') return;

    const subjectId = document.getElementById('upload-subject-id').value;
    const title = document.getElementById('lecture-title').value;
    const type = document.getElementById('lecture-type').value;
    const size = document.getElementById('lecture-size').value;
    const link = document.getElementById('lecture-link').value;

    const subjectsData = getSubjects();
    const idx = subjectsData.findIndex(s => s.id === subjectId);
    
    if (idx !== -1) {
        const newFile = {
            id: 'file-' + Date.now(),
            name: title,
            type: type,
            size: size,
            url: link,
            uploadedAt: new Date().toISOString().split('T')[0]
        };
        subjectsData[idx].files.push(newFile);
        saveSubjects(subjectsData);
        
        // Reset form
        document.getElementById('lecture-title').value = '';
        document.getElementById('lecture-size').value = '';
        document.getElementById('lecture-link').value = '';
        
        closeModal();
        renderView('course', {id: subjectId});
        showNotification(`Success: <b>${title}</b> has been uploaded to the portal.`);
    }
}

function handleDeleteLecture(subjectId, fileId) {
    if (!currentUser || currentUser.role !== 'admin') return;
    if (!confirm("Are you sure you want to delete this lecture?")) return;

    const subjectsData = getSubjects();
    const idx = subjectsData.findIndex(s => s.id === subjectId);

    if (idx !== -1) {
        subjectsData[idx].files = subjectsData[idx].files.filter(f => f.id !== fileId);
        saveSubjects(subjectsData);
        renderView('course', {id: subjectId});
        showNotification("Lecture has been permanently removed.");
    }
}

// --- CORE ACTIONS ---
function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const pass = document.getElementById('login-pass').value;
  const msg = document.getElementById('login-msg');
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === pass);
  
  if (user) {
    currentUser = user;
    localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(currentUser));
    navigateTo('dashboard');
  } else {
    msg.style.display = 'block';
    setTimeout(() => { msg.style.display = 'none'; }, 3000);
  }
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('reg-name').value;
  const email = document.getElementById('reg-email').value;
  const pass = document.getElementById('reg-pass').value;
  const confirmPass = document.getElementById('reg-confirm-pass').value;
  const msg = document.getElementById('reg-msg');

  if (pass !== confirmPass) {
    msg.innerHTML = "Passwords do not match!";
    msg.style.display = 'block';
    setTimeout(() => { msg.style.display = 'none'; }, 3000);
    return;
  }

  const users = getUsers();
  if (users.some(u => u.email === email)) {
    msg.innerHTML = "Email already registered.";
    msg.style.display = 'block';
    setTimeout(() => { msg.style.display = 'none'; }, 3000);
    return;
  }
  const newUser = { id: Date.now().toString(), name, email, password: pass, role: 'student' };
  users.push(newUser);
  saveUsers(users);
  currentUser = newUser;
  localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(currentUser));
  navigateTo('dashboard');
}

function handleForgotPasswordRequest(e) {
  e.preventDefault();
  const email = document.getElementById('forgot-email').value;
  const users = getUsers();
  const msg = document.getElementById('reset-msg');
  if (users.some(u => u.email === email)) {
    resetEmail = email;
    msg.innerHTML = "Success! Verification link sent to your inbox.";
    msg.className = "status-msg success-msg";
    msg.style.display = "block";
    document.getElementById('forgot-step-1').style.display = 'none';
    document.getElementById('forgot-step-2').style.display = 'block';
    showNotification(`New Email: Verify reset for <b>${email}</b>. Code: <b>123456</b>`);
  } else {
    msg.innerHTML = "Error: Email not found.";
    msg.className = "status-msg error-msg";
    msg.style.display = "block";
    setTimeout(() => { msg.style.display = "none"; }, 3000);
  }
}

function handleResetPassword(e) {
  e.preventDefault();
  const code = document.getElementById('reset-code').value;
  const newPass = document.getElementById('reset-pass').value;
  const msg = document.getElementById('reset-msg');
  if (code === '123456') {
     const users = getUsers();
     const idx = users.findIndex(u => u.email === resetEmail);
     if (idx !== -1) {
        users[idx].password = newPass;
        saveUsers(users);
        msg.innerHTML = "Success! Your password has been updated.";
        msg.className = "status-msg success-msg";
        setTimeout(() => { navigateTo('auth'); }, 2000);
     }
  } else {
    msg.innerHTML = "Incorrect code. Please use 123456.";
    msg.className = "status-msg error-msg";
    msg.style.display = "block";
  }
}

function showNotification(body) {
    const notif = document.getElementById('notification');
    const b = notif.querySelector('.notif-body');
    b.innerHTML = body;
    notif.classList.add('show');
}

function closeNotification() {
    document.getElementById('notification').classList.remove('show');
}

function logout() {
  currentUser = null;
  localStorage.removeItem(KEYS.CURRENT_USER);
  navigateTo('home');
}

function submitFeedback(subjectId) {
  const text = document.getElementById('feedback-input').value;
  if (!text.trim() || !currentUser) return;
  const subjectsData = getSubjects();
  const index = subjectsData.findIndex(s => s.id === subjectId);
  const newFeedback = {
    id: Date.now().toString(),
    userName: currentUser.name,
    text,
    date: new Date().toISOString().split('T')[0]
  };
  subjectsData[index].feedbacks.unshift(newFeedback);
  saveSubjects(subjectsData);
  renderView('course', {id: subjectId});
}

function filterLectures(query) {
  const grid = document.getElementById('lectures-grid');
  const filtered = subjects.filter(s => 
    s.name.toLowerCase().includes(query.toLowerCase()) || 
    s.description.toLowerCase().includes(query.toLowerCase())
  );
  grid.innerHTML = filtered.map((s, i) => renderSubjectCard(s, i)).join('');
}

function renderSubjectCard(s, i) {
  return `
    <div class="glass-card glass-card-hover animate-up" style="animation-delay: ${i * 100}ms; cursor: pointer;" onclick="navigateTo('course', {id: '${s.id}'})">
      <div class="course-icon-bg" style="${s.color.replace('background: ', '')}">${s.icon}</div>
      <h3 style="font-size: 1.5rem; margin-bottom: 0.75rem;">${s.name}</h3>
      <p style="font-size: 0.95rem; color: var(--text-secondary); line-height: 1.6; margin-bottom: 2rem; height: 3.2rem; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">${s.description}</p>
      <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 1.25rem;">
        <span style="font-size: 0.8rem; color: var(--accent-blue); font-weight: 800;">📁 ${s.files.length} LECTURES</span>
        <button class="btn btn-outline" style="padding: 0.4rem 0.8rem; font-size: 0.7rem; border-radius: 10px;">ENTER →</button>
      </div>
    </div>
  `;
}

// Initial Navigation
navigateTo('home');

// Scroll effect for nav
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 50) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});
