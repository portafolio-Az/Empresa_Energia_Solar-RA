// ===== INICIALIZAR AOS =====
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    mirror: false
});

// ===== CERRAR MENÚ MÓVIL AL HACER CLIC EN ENLACE (SOLO EN MÓVIL Y EXCLUYENDO DROPDOWNS) =====
const navLinks = document.querySelectorAll('.nav-link:not(.dropdown-toggle)'); // Solo enlaces que no son dropdown
const megaLinks = document.querySelectorAll('.mega-link'); // Enlaces dentro de mega menús
const dropdownItems = document.querySelectorAll('.dropdown-item'); // Enlaces de dropdowns simples
const allCloseLinks = [...navLinks, ...megaLinks, ...dropdownItems]; // Todos los que deben cerrar el menú

const navbarCollapse = document.getElementById('navbarNav');

allCloseLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Solo cerrar si el menú está visible (en móvil) y si el enlace no es dropdown-toggle
        if (navbarCollapse.classList.contains('show')) {
            // Usar el método de Bootstrap para colapsar
            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
            if (bsCollapse) {
                bsCollapse.hide();
            } else {
                // Fallback: remover clase manualmente
                navbarCollapse.classList.remove('show');
            }
        }
    });
});
// ===== CONTADORES DE ESTADÍSTICAS =====
const stats = document.querySelectorAll('.stat-number');

const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-target'));
            let count = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                count += increment;
                if (count >= target) {
                    el.innerText = target;
                    clearInterval(timer);
                } else {
                    el.innerText = Math.floor(count);
                }
            }, 30);
            countObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });

stats.forEach(stat => countObserver.observe(stat));

// ===== BOTÓN VOLVER ARRIBA =====
const scrollBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollBtn.classList.add('show');
    } else {
        scrollBtn.classList.remove('show');
    }
});

scrollBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== SCROLL SUAVE PARA ANCLAS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});