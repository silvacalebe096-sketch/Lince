document.addEventListener("DOMContentLoaded", () => {
    
    /* ==========================================
       1. CABEÇALHO CAMALEÃO (Efeito Vidro no Scroll)
       ========================================== */
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ==========================================
       2. REVELAÇÃO SUAVE DE CONTEÚDO (Scroll Animation)
       ========================================== */
    const observerOptions = {
        root: null,
        threshold: 0.15, // Ativa quando 15% do elemento aparece
        rootMargin: "0px 0px -50px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Remove a observação após animar para otimizar a performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
    elementsToAnimate.forEach(el => scrollObserver.observe(el));

    /* ==========================================
       3. MENU HAMBÚRGUER (Responsividade Mobile)
       ========================================== */
    const hamburger = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-item');

    // Abre e fecha o menu
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animação do X no hambúrguer (opcional via JS ou CSS)
        hamburger.classList.toggle('toggle');
    });

    // Fecha o menu quando um link é clicado
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('toggle');
        });
    });
});