let currentSlide = 0;
const slides = document.querySelector(".slides");
const dots = document.querySelectorAll(".dot");

// Go to slide
function goToSlide(n) {
    if (!slides) return;
    currentSlide = n;
    slides.style.transform = `translateX(-${n * 100}%)`;

    if (dots && dots.length) {
        dots.forEach(dot => dot.classList.remove("active"));
        if (dots[n]) dots[n].classList.add("active");
    }
}

// Auto slide
if (slides) {
    setInterval(() => {
        currentSlide = (currentSlide + 1) % 3;
        goToSlide(currentSlide);
    }, 5000);
    goToSlide(0);
}

// NAVBAR TOGGLE
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// NEWSLETTER SUBSCRIPTION SUCCESS TOAST
function showToast(message){
    let toast = document.getElementById('toast');
    if(!toast){
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

function wireNewsletter(){
    const forms = document.querySelectorAll('.newsletter-form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('input[type="email"], input');
            const val = (input && input.value || '').trim();
            if(val.length === 0){
                showToast('Please enter your email');
                return;
            }
            // Simulate success
            showToast('Your subscription was successful');
            if(input) input.value = '';
        });
    });
}

// Initialize newsletter after DOM is ready
if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', wireNewsletter);
} else {
    wireNewsletter();
}

// Services page interactions
function wireServices(){
  const tabs = document.querySelectorAll('.srv-tab');
  const panels = document.querySelectorAll('.srv-panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const id = tab.getAttribute('data-tab');
      panels.forEach(p => p.classList.remove('show'));
      const target = document.getElementById(id);
      if(target) target.classList.add('show');
    });
  });

  const track = document.querySelector('.srv-track');
  const dots = document.querySelectorAll('.srv-dot');
  let idx = 0;
  function go(n){
    idx = n;
    dots.forEach(d => d.classList.remove('active'));
    if(dots[n]) dots[n].classList.add('active');
    if(track) track.style.transform = `translateX(-${n * 100}%)`;
  }
  dots.forEach(d => d.addEventListener('click', () => go(parseInt(d.getAttribute('data-slide'),10))));
  if(track) go(0);
}

if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', wireServices);
} else {
  wireServices();
}


// NAV MENU AUTO ACTIVE
const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll(".nav-menu a").forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === currentPage);
});

// MOBILE MENU TOGGLE - Removed duplicate handler, using the one above

// CONTACT FORM POPUP
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (popup) popup.style.display = "flex";
    });
}

if (closePopup) {
    closePopup.onclick = () => {
        if (popup) popup.style.display = "none";
    };
}

// MODAL FUNCTIONS FOR INTERACTIVE CARDS
function openJobModal(title, location, experience, type, description) {
    const modal = document.getElementById("jobModal");
    const modalBody = document.getElementById("jobModalBody");
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <h2>${title}</h2>
            <span class="close" onclick="closeJobModal()">&times;</span>
        </div>
        <div class="modal-content">
            <div class="job-details">
                <p><strong>Location:</strong> ${location}</p>
                <p><strong>Experience:</strong> ${experience}</p>
                <p><strong>Type:</strong> ${type}</p>
            </div>
            <div class="job-description">
                <h3>Job Description</h3>
                <p>${description}</p>
            </div>
            <div class="modal-actions">
                <button class="btn-primary" onclick="applyForJob('${title}')">Apply Now</button>
                <button class="btn-secondary" onclick="closeJobModal()">Close</button>
            </div>
        </div>
    `;
    
    modal.style.display = "flex";
}

function closeJobModal() {
    document.getElementById("jobModal").style.display = "none";
}

function openCultureModal(title, description) {
    const modal = document.getElementById("cultureModal");
    const modalBody = document.getElementById("cultureModalBody");
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <h2>${title}</h2>
            <span class="close" onclick="closeCultureModal()">&times;</span>
        </div>
        <div class="modal-content">
            <p>${description}</p>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeCultureModal()">Close</button>
            </div>
        </div>
    `;
    
    modal.style.display = "flex";
}

function closeCultureModal() {
    document.getElementById("cultureModal").style.display = "none";
}

function openHrModal(name, position, description) {
    const modal = document.getElementById("hrModal");
    const modalBody = document.getElementById("hrModalBody");
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <h2>${name}</h2>
            <span class="close" onclick="closeHrModal()">&times;</span>
        </div>
        <div class="modal-content">
            <h3>${position}</h3>
            <p>${description}</p>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeHrModal()">Close</button>
            </div>
        </div>
    `;
    
    modal.style.display = "flex";
}

function closeHrModal() {
    document.getElementById("hrModal").style.display = "none";
}

function applyForJob(jobTitle) {
    alert(`Thank you for your interest in the ${jobTitle} position! Please email your resume to careers@stackly.com`);
    closeJobModal();
}

// Close modals when clicking outside
window.onclick = function(event) {
    const jobModal = document.getElementById("jobModal");
    const cultureModal = document.getElementById("cultureModal");
    const hrModal = document.getElementById("hrModal");
    const governorModal = document.getElementById("governorModal");
    const leaderModal = document.getElementById("leaderModal");
    
    if (event.target === jobModal) {
        closeJobModal();
    }
    if (event.target === cultureModal) {
        closeCultureModal();
    }
    if (event.target === hrModal) {
        closeHrModal();
    }
    if (event.target === governorModal) {
        closeGovernorModal();
    }
    if (event.target === leaderModal) {
        closeLeaderModal();
    }
}

// GOVERNOR MODAL FUNCTIONS
function openGovernorModal(name, position, image, bio) {
    const modal = document.getElementById("governorModal");
    const modalBody = document.getElementById("governorModalBody");
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <img src="${image}" alt="${name}" class="modal-image">
            <div class="modal-title-section">
                <h2>${name}</h2>
                <h3>${position}</h3>
            </div>
        </div>
        <div class="modal-content">
            <p>${bio}</p>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeGovernorModal()">Close</button>
            </div>
        </div>
    `;
    
    modal.style.display = "flex";
}

function closeGovernorModal() {
    document.getElementById("governorModal").style.display = "none";
}

// LEADER MODAL FUNCTIONS
function openLeaderModal(name, position, image, bio) {
    const modal = document.getElementById("leaderModal");
    const modalBody = document.getElementById("leaderModalBody");
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <img src="${image}" alt="${name}" class="modal-image">
            <div class="modal-title-section">
                <h2>${name}</h2>
                <h3>${position}</h3>
            </div>
        </div>
        <div class="modal-content">
            <p>${bio}</p>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeLeaderModal()">Close</button>
            </div>
        </div>
    `;
    
    modal.style.display = "flex";
}

function closeLeaderModal() {
    document.getElementById("leaderModal").style.display = "none";
}
