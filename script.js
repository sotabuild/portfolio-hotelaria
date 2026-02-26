/* ============================================================
   INTERATIVIDADE — PORTFÓLIO DE SOLUÇÕES HOTELEIRAS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Efeito de Scroll Suave para Links Internos
  const links = document.querySelectorAll('.nav-link, .btn-secondary');
  
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          window.scrollTo({
            top: target.offsetTop - 80,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // 2. Efeito de Header Sticky com Mudança de Estilo
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 3. Animação de Entrada de Elementos (Intersection Observer)
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll('.met-card, .case-card, .problem-content, .problem-image');
  animatedElements.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });

  // 4. Efeito de Hover nos Cards (Geração de Curiosidade)
  const caseCards = document.querySelectorAll('.case-card');
  caseCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      console.log('Interesse detectado no case:', card.querySelector('h3').innerText);
    });
  });

  // 5. Verificação de Mobile
  const checkMobile = () => {
    if (window.innerWidth <= 768) {
      console.log('Versão mobile ativa — Otimizando layout para toque.');
    }
  };
  
  window.addEventListener('resize', checkMobile);
  checkMobile();
});
