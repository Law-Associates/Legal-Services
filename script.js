/* ---------- Mobile menu ---------- */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(link=>{
  link.addEventListener('click', ()=> navLinks.classList.remove('open'));
});

/* ---------- Cursor glow ---------- */
const cursorGlow = document.getElementById('cursorGlow');
window.addEventListener('mousemove', (e)=>{
  cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});

/* ---------- Scroll reveal (Intersection Observer) ---------- */
const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
},{threshold:0.15});
revealEls.forEach(el=>revealObserver.observe(el));

/* ---------- 3D tilt on cards ---------- */
const tiltEls = document.querySelectorAll('.tilt-wrap');
tiltEls.forEach(el=>{
  el.addEventListener('mousemove', (e)=>{
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });
  el.addEventListener('mouseleave', ()=>{
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
  });
});

/* ---------- Particle background (hero canvas) ---------- */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];
let animFrame;

function resizeCanvas(){
  const hero = document.getElementById('home');
  canvas.width = hero.offsetWidth;
  canvas.height = hero.offsetHeight;
}

function createParticles(){
  const count = Math.min(70, Math.floor(canvas.width / 18));
  particles = Array.from({length:count}, ()=>({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.8 + 0.6,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    alpha: Math.random() * 0.5 + 0.2
  }));
}

function drawParticles(){
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // connecting lines
  for(let i = 0; i < particles.length; i++){
    for(let j = i + 1; j < particles.length; j++){
      const p1 = particles[i], p2 = particles[j];
      const dx = p1.x - p2.x, dy = p1.y - p2.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if(dist < 120){
        ctx.strokeStyle = `rgba(201,162,39,${0.12 * (1 - dist/120)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
    }
  }

  // particles
  particles.forEach(p=>{
    p.x += p.vx;
    p.y += p.vy;
    if(p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if(p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(232,201,90,${p.alpha})`;
    ctx.fill();
  });

  animFrame = requestAnimationFrame(drawParticles);
}

function initParticles(){
  resizeCanvas();
  createParticles();
  cancelAnimationFrame(animFrame);
  drawParticles();
}
window.addEventListener('resize', initParticles);
initParticles();

/* ---------- Internship CNIC search (demo database) ---------- */
const internDatabase = {
  "4250187426037": { name: "NOMAN RIASAT", father: "RIASAT ALI", dept: "CIVIL LITIGATION" },
  "42201-9876543-2": { name: "SARA KHAN", father: "IMRAN KHAN", dept: "CORPORATE LAW" },
  "42101-2569874-9": { name: "BILAL AHMED", father: "TARIQ AHMED", dept: "CRIMINAL DEFENSE" }
};

function searchCNIC(){
  const input = document.getElementById('cnicInput').value.trim();
  const resultCard = document.getElementById('resultCard');
  const notFound = document.getElementById('notFound');

  if(!input){
    alert('Please enter a CNIC number.');
    return;
  }

  const record = internDatabase[input];

  // reset animation so it can replay
  resultCard.classList.remove('show');
  notFound.classList.remove('show');
  void resultCard.offsetWidth; // force reflow to restart animation

  if(record){
    document.getElementById('resName').textContent = record.name;
    document.getElementById('resFather').textContent = record.father;
    document.getElementById('resCnic').textContent = input;
    document.getElementById('resDept').textContent = record.dept;
    document.getElementById('resStatus').textContent = "Selected";
    resultCard.classList.add('show');
  } else {
    notFound.classList.add('show');
  }
}

document.getElementById('cnicInput').addEventListener('keypress', (e)=>{
  if(e.key === 'Enter') searchCNIC();
});

/* ---------- Contact form ---------- */
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  alert('Message sent successfully!');
  this.reset();
});

/* ---------- Active nav link on scroll ---------- */
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', ()=>{
  let current = '';
  sections.forEach(sec=>{
    const top = sec.offsetTop - 90;
    if(scrollY >= top) current = sec.getAttribute('id');
  });
  document.querySelectorAll('.nav-links a').forEach(a=>{
    a.classList.remove('active');
    if(a.getAttribute('href') === '#'+current) a.classList.add('active');
  });
});
