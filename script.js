/* -----------------------
  Basic UI interactions:
  - burger menu
  - theme toggle (persist)
  - scroll reveal + active nav highlight
  - animate skill bars & counters on enter
  - contact form basic submit (demo)
------------------------*/

// menu toggle
const menuBtn = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuBtn && menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// theme toggle
const themeBtn = document.getElementById('theme-toggle');
const rootBody = document.body;
const saved = localStorage.getItem('theme');
if (saved === 'dark') {
  rootBody.classList.add('dark');
  themeBtn.textContent = '☀️';
}
themeBtn && themeBtn.addEventListener('click', () => {
  rootBody.classList.toggle('dark');
  const isDark = rootBody.classList.contains('dark');
  themeBtn.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

/* typed subtitle (simple typewriter) */
const typedTarget = document.getElementById('typed');
const texts = ["Aspiring Future Computer Engineer", "Web developer" ,"Problem solver", "Building clean digital experiences"];
let ti = 0, char = 0, forward = true;
function typeLoop() {
  if (!typedTarget) return;
  const full = texts[ti];
  if (forward) {
    char++;
    typedTarget.textContent = full.slice(0, char);
    if (char === full.length) { forward = false; setTimeout(typeLoop, 1100); return; }
  } else {
    char--;
    typedTarget.textContent = full.slice(0, char);
    if (char === 0) { forward = true; ti = (ti+1) % texts.length; }
  }
  setTimeout(typeLoop, forward ? 40 : 25);
}
typeLoop();

/* Smooth reveal on scroll + active nav highlighting */
const revealElems = document.querySelectorAll('.reveal');
const navLinksArray = Array.from(document.querySelectorAll('.nav-links a'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.18 });

revealElems.forEach(el => observer.observe(el));

// highlight nav links based on section in view
const sections = document.querySelectorAll('section[id]');
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = entry.target.id;
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (entry.isIntersecting) {
      navLinksArray.forEach(a => a.classList.remove('active-link'));
      link && link.classList.add('active-link');
    }
  });
}, { root: null, threshold: 0.5 });

sections.forEach(s => navObserver.observe(s));

const skillCircles = document.querySelectorAll('.skill-circle');

if ('IntersectionObserver' in window) {
  const skillObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        skillCircles.forEach(circle => {
          const percent = parseInt(circle.dataset.percent, 10);
          const path = circle.querySelector('.progress');
          const radius = 15.9155;
          const dash = (percent / 100) * (2 * Math.PI * radius);
          path.setAttribute('stroke-dasharray', `${dash}, 100`);

          const label = circle.querySelector('.percent');
          let current = 0;
          const stepTime = 15;
          const timer = setInterval(() => {
            current++;
            label.textContent = current + '%';
            if (current >= percent) clearInterval(timer);
          }, stepTime);
        });
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const skillsSection = document.getElementById('skills');
  skillsSection && skillObserver.observe(skillsSection);
}


function animateCounter(el, target) {
  const start = 0;
  const duration = 900;
  const stepTime = Math.abs(Math.floor(duration / target));
  let current = start;
  const timer = setInterval(() => {
    current += 1;
    el.textContent = current + '%';
    if (current >= target) clearInterval(timer);
  }, stepTime);
}

/* contact form (dummy submit) */
const form = document.getElementById('contact-form');
form && form.addEventListener('submit', (e) => {
  e.preventDefault();
  alert("Thanks — message sent (demo). I'll get back to you soon.");
  form.reset();
});

/* Active link click smooth behavior for mobile: close menu */
document.querySelectorAll('.nav-links a').forEach(a=>{
  a.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

function toggleMore(button) {
  const moreText = button.previousElementSibling;

  moreText.classList.toggle("show");

  if (moreText.classList.contains("show")) {
    button.textContent = "View Less";
  } else {
    button.textContent = "View More";
  }
}
