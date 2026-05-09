// ==========================
// MOBILE MENU
// ==========================

const menuBtn =
document.getElementById('menuBtn');

const navLinks =
document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {

  navLinks.classList.toggle('active');

});

// AUTO CLOSE MOBILE MENU

const navItems =
document.querySelectorAll('.nav-links a');

navItems.forEach(item => {

  item.addEventListener('click', () => {

    navLinks.classList.remove('active');

  });

});

// ==========================
// DARK / LIGHT MODE
// ==========================

const themeBtn =
document.getElementById('themeBtn');

themeBtn.addEventListener('click', () => {

  document.body
  .classList.toggle('light-mode');

  // ICON CHANGE

  if(
    document.body
    .classList.contains('light-mode')
  ){

    themeBtn.innerHTML =
    '<i class=\"fa-solid fa-sun\"></i>';

  }

  else{

    themeBtn.innerHTML =
    '<i class=\"fa-solid fa-moon\"></i>';

  }

});

// ==========================
// CONTACT BUTTON
// ==========================

document
.querySelector('.hire-btn')
.addEventListener('click', () => {

  document
  .querySelector('.contact')
  .scrollIntoView({

    behavior:'smooth'

  });

});

// ==========================
// VIEW PORTFOLIO BUTTON
// ==========================

document
.querySelector('.primary-btn')
.addEventListener('click', () => {

  document
  .querySelector('.services')
  .scrollIntoView({

    behavior:'smooth'

  });

});

// ==========================
// HIRE ME BUTTON
// ==========================

document
.querySelector('.secondary-btn')
.addEventListener('click', () => {

  document
  .querySelector('.contact')
  .scrollIntoView({

    behavior:'smooth'

  });

});

// ==========================
// TOP TOAST NOTIFICATION
// ==========================

const toast =
document.getElementById('toast');

const toastText =
document.getElementById('toastText');

// ==========================
// CONTACT FORM VALIDATION
// ==========================

const contactForm =
document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e){

  e.preventDefault();

  const name =
  document.getElementById('name')
  .value.trim();

  const email =
  document.getElementById('email')
  .value.trim();

  const message =
  document.getElementById('message')
  .value.trim();

  const emailPattern =
  /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  // ==========================
  // NAME VALIDATION
  // ==========================

  if(name === ''){

    showToast(
      'Please enter your name',
      false
    );

    return;

  }

  // ==========================
  // EMAIL VALIDATION
  // ==========================

  if(!email.match(emailPattern)){

    showToast(
      'Please enter valid email',
      false
    );

    return;

  }

  // ==========================
  // MESSAGE VALIDATION
  // ==========================

  if(message === ''){

    showToast(
      'Message cannot be empty',
      false
    );

    return;

  }

  // ==========================
  // SUCCESS MESSAGE
  // ==========================

  showToast(
    'Message Sent Successfully!',
    true
  );

  // RESET FORM

  contactForm.reset();

});

// ==========================
// TOAST FUNCTION
// ==========================

function showToast(message, success){

  toastText.innerText = message;

  // SUCCESS STYLE

  if(success){

    toast.style.borderLeft =
    '6px solid #00b894';

  }

  // ERROR STYLE

  else{

    toast.style.borderLeft =
    '6px solid red';

  }

  // SHOW TOAST

  toast.classList.add('show');

  // REMOVE TOAST

  setTimeout(() => {

    toast.classList.remove('show');

  },3000);

}

// ==========================
// FLOATING CARD HOVER EFFECT
// ==========================

const cards =
document.querySelectorAll('.floating-card');

cards.forEach(card => {

  card.addEventListener('mouseenter', () => {

    card.style.transform =
    'translateY(-10px) scale(1.03)';

  });

  card.addEventListener('mouseleave', () => {

    card.style.transform =
    'translateY(0px) scale(1)';

  });

});

// ==========================
// SERVICE CARD INTERACTION
// ==========================

const serviceCards =
document.querySelectorAll('.service-card');

serviceCards.forEach(card => {

  card.addEventListener('click', () => {

    showToast(
      'Service Details Coming Soon',
      true
    );

  });

});

// ==========================
// SMOOTH SCROLL FOR NAVBAR
// ==========================

document.querySelectorAll('a[href^=\"#\"]')
.forEach(anchor => {

  anchor.addEventListener('click', function(e){

    e.preventDefault();

    const target =
    document.querySelector(
      this.getAttribute('href')
    );

    target.scrollIntoView({

      behavior:'smooth'

    });

  });

});

// ==========================
// HERO IMAGE PARALLAX EFFECT
// ==========================

const heroImage =
document.querySelector('.hero-image-box');

window.addEventListener('mousemove', (e) => {

  let x =
  (window.innerWidth / 500 - e.pageX) / 50;

  let y =
  (window.innerHeight / 6 - e.pageY) / 40;

  heroImage.style.transform =
  `rotateY(${x}deg) rotateX(${y}deg)`;

});

// ==========================
// BUTTON GLOW EFFECT
// ==========================

const buttons =
document.querySelectorAll(
  '.primary-btn, .secondary-btn, .hire-btn'
);

buttons.forEach(button => {

  button.addEventListener('mouseenter', () => {

    button.style.boxShadow =
    '0 0 30px rgba(255,204,0,0.6)';

  });

  button.addEventListener('mouseleave', () => {

    button.style.boxShadow =
    'none';

  });

});
// ==========================
// READ MORE BUTTON
// ==========================

const readMoreBtn =
document.getElementById('readMoreBtn');

const extraText =
document.getElementById('extraText');

readMoreBtn.addEventListener('click', () => {

  extraText.classList.toggle('show');

  if(extraText.classList.contains('show')){

    readMoreBtn.innerText =
    'Show Less';

  }

  else{

    readMoreBtn.innerText =
    'Read More';

  }

});
// ==========================
// COUNTER ANIMATION
// ==========================
function animateCounter(id, target){

  let count = 0;

  const speed = target / 100;

  const counter =
  document.getElementById(id);

  const updateCounter = () => {

    if(count < target){

      count += speed;

      counter.innerText =
      Math.floor(count);

      requestAnimationFrame(
        updateCounter
      );

    }

    else{

      counter.innerText = target;

    }

  };

  updateCounter();

}

// START COUNTERS

animateCounter(
  'projectCount',
  120
);

animateCounter(
  'clientCount',
  85
);

animateCounter(
  'experienceCount',
  2
);
// ==========================
// SMOOTH NAVIGATION
// ==========================

document
.querySelectorAll('.nav-links a')
.forEach(anchor => {

  anchor.addEventListener('click', function(e){

    e.preventDefault();
    const target =
    document.querySelector(
      this.getAttribute('href')
    );

    target.scrollIntoView({

      behavior:'smooth'

    });

  });

});