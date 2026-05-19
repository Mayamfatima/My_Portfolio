// ===== PAGE LOAD =====

window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// ===== CONTACT FORM =====

const form = document.getElementById('contactForm');

if (form) {

  form.addEventListener('submit', function(e) {

    e.preventDefault();

    alert('Message sent successfully!');

    form.reset();
  });
}

// ===== SCROLL REVEAL =====

const revealElements = document.querySelectorAll(
  '.project-card, .about-card, .contact-info, form'
);

function revealOnScroll() {

  revealElements.forEach(el => {

    const top = el.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {
      el.classList.add('show');
    }

  });

}

window.addEventListener('scroll', revealOnScroll);

revealOnScroll();

// ===== PROJECT CARD GLOW =====

document.querySelectorAll('.project-card').forEach(card => {

  card.addEventListener('mousemove', e => {

    const rect = card.getBoundingClientRect();

    card.style.setProperty(
      '--x',
      `${e.clientX - rect.left}px`
    );

    card.style.setProperty(
      '--y',
      `${e.clientY - rect.top}px`
    );

  });

});