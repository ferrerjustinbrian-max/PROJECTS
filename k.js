// NAV: replay animation on each click + highlight active link + smooth scroll
const navLinks = document.querySelectorAll('.nav-link');
const panels = document.querySelectorAll('.panel');
const header = document.querySelector('.site-header');

function setActiveNav(id){
  navLinks.forEach(a=>{
    const matches = a.dataset.section === id;
    a.classList.toggle('active', matches);
    // replay click animation if clicked
    if (matches){
      a.classList.remove('animate');
      void a.offsetWidth;
      a.classList.add('animate');
    }
  });
}

// Smooth scroll + set active on click
navLinks.forEach(link=>{
  link.addEventListener('click', (e)=>{
    e.preventDefault();
    const target = link.getAttribute('href');
    const el = document.querySelector(target);
    if (!el) return;
    el.scrollIntoView({behavior:'smooth', block:'start'});
    // slight delay to update active after scroll starts
    setTimeout(()=> setActiveNav(link.dataset.section), 120);
  });
});

// Update active nav while scrolling (intersection)
const observerOpts = { root: null, rootMargin: '0px', threshold: 0.55 };
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if (entry.isIntersecting){
      const id = entry.target.id;
      setActiveNav(id);
    }
  });
}, observerOpts);

panels.forEach(p => observer.observe(p));

// FEEDBACK: show modal then clear textarea (no save)
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');

function showModal(){
  modal.setAttribute('aria-hidden','false');
}
function hideModal(){
  modal.setAttribute('aria-hidden','true');
}
modalClose.addEventListener('click', hideModal);

// clicking backdrop closes modal
modal.addEventListener('click', (e)=>{
  if (e.target === modal) hideModal();
});

// submit handler
function submitFeedback(e){
  e.preventDefault();
  const ta = document.getElementById('userFeedback');
  if (!ta || ta.value.trim() === '') {
    // simple inline feedback (no alert)
    ta.focus();
    return;
  }
  // show modal
  showModal();
  // clear textarea immediately (disappear)
  ta.value = '';
  // auto-close modal after 2.5s
  setTimeout(hideModal, 2500);
}