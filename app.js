// Client-side behavior for login and dashboard (updated: University Roll No validation)
const loginForm = document.getElementById('login-form');
const loginSection = document.getElementById('login-section');
const dashboardSection = document.getElementById('dashboard-section');
const loginError = document.getElementById('login-error');
const admissionEl = document.getElementById('admission');
const emailEl = document.getElementById('email');
const passwordEl = document.getElementById('password');
const userAdmission = document.getElementById('user-admission');
const logoutLink = document.getElementById('logout-link');
const viewTitle = document.getElementById('view-title');
const profileInfo = document.getElementById('profile-info');

// Welcome modal
const welcomeModal = document.getElementById('welcome-modal');
const modalClose = welcomeModal ? welcomeModal.querySelector('.modal-close') : null;
const WELCOME_KEY = 'lms_welcome_shown';

// Mock data storage keys
const SESSION_KEY = 'lms_user';

function validateAdmission(a){
  // simple check: numeric and 1-13 digits (University Roll No)
  return /^[0-9]{1,13}$/.test(a);
}

function showDashboard(user){
  loginSection.classList.add('hidden');
  dashboardSection.classList.remove('hidden');
  userAdmission.textContent = user.admission;
  document.getElementById('welcome-msg').textContent = `Logged in as ${user.email}`;
  profileInfo.textContent = `Roll No: ${user.admission} — Email: ${user.email}`;
  // populate simple stats
  document.getElementById('stat-books').textContent = localStorage.getItem('lms_books_count') || '12';
  document.getElementById('stat-issued').textContent = localStorage.getItem('lms_issued_count') || '3';
  document.getElementById('stat-users').textContent = localStorage.getItem('lms_users_count') || '120';
}

function showLogin(){
  loginSection.classList.remove('hidden');
  dashboardSection.classList.add('hidden');
}

// check if already logged in
const existing = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
if(existing){
  showDashboard(existing);
}

// Show welcome modal on first load of session
function showWelcomeIfNeeded(){
  try{
    const shown = sessionStorage.getItem(WELCOME_KEY);
    if(shown) return;
    if(welcomeModal){
      welcomeModal.style.display = 'flex';
      // auto close after 3.5s
      setTimeout(()=>{
        hideWelcome();
      }, 3500);
    }
  }catch(e){console.warn(e)}
}

function hideWelcome(){
  if(!welcomeModal) return;
  welcomeModal.style.display = 'none';
  try{ sessionStorage.setItem(WELCOME_KEY, '1'); }catch(e){}
}

if(modalClose){
  modalClose.addEventListener('click', (e)=>{ e.preventDefault(); hideWelcome(); });
}

// click outside content closes modal
if(welcomeModal){
  welcomeModal.addEventListener('click', (e)=>{
    if(e.target === welcomeModal) hideWelcome();
  });
}

// call on load
document.addEventListener('DOMContentLoaded', ()=>{
  // show welcome only if not logged in? show always on session start
  showWelcomeIfNeeded();
});

loginForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  loginError.textContent = '';
  const admission = admissionEl.value.trim();
  const email = emailEl.value.trim();
  const password = passwordEl.value;

  if(!validateAdmission(admission)){
    loginError.textContent = 'University Roll No should be 1-13 digits.';
    return;
  }
  if(password.length < 6){
    loginError.textContent = 'Password should be at least 6 characters.';
    return;
  }

  // Mock authentication: accept any values that pass validation.
  const user = {admission, email};
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  showDashboard(user);
});

// Navigation
document.querySelectorAll('.nav a[data-view]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    e.preventDefault();
    document.querySelectorAll('.nav a').forEach(x=>x.classList.remove('active'));
    a.classList.add('active');
    const view = a.getAttribute('data-view');
    document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
    const el = document.getElementById(view);
    if(el) el.classList.add('active');
    viewTitle.textContent = a.textContent;
  });
});

logoutLink.addEventListener('click', (e)=>{
  e.preventDefault();
  localStorage.removeItem(SESSION_KEY);
  showLogin();
});
