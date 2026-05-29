/* ==========================================================================
   LÓGICA JAVASCRIPT - PORTAFOLIO MOCKUP
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Selector de Tema (Oscuro / Claro)
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // Comprobar tema guardado en localStorage o preferencia del sistema
    const currentTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (currentTheme === 'light' || (!currentTheme && !systemPrefersDark)) {
        document.body.classList.add('light-theme');
        themeIcon.className = 'fa-solid fa-sun';
    } else {
        themeIcon.className = 'fa-solid fa-moon';
    }
    
    // Evento de clic para alternar el tema
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        
        let theme = 'dark';
        if (document.body.classList.contains('light-theme')) {
            theme = 'light';
            themeIcon.className = 'fa-solid fa-sun';
        } else {
            themeIcon.className = 'fa-solid fa-moon';
        }
        
        localStorage.setItem('theme', theme);
    });

    // 2. Menú Móvil Hamburguesa
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuIcon = mobileMenuBtn.querySelector('i');
    const navbar = document.getElementById('navbar');
    const navLinksList = document.querySelectorAll('.nav-link');
    
    mobileMenuBtn.addEventListener('click', () => {
        navbar.classList.toggle('open');
        
        // Alternar icono de barras a cruz (X)
        if (navbar.classList.contains('open')) {
            mobileMenuIcon.className = 'fa-solid fa-xmark';
        } else {
            mobileMenuIcon.className = 'fa-solid fa-bars';
        }
    });
    
    // Cerrar menú al hacer clic en cualquier enlace
    navLinksList.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('open');
            mobileMenuIcon.className = 'fa-solid fa-bars';
        });
    });

    // 3. Efecto Header al hacer scroll
    const header = document.querySelector('.main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '10px 0';
            header.style.boxShadow = 'var(--shadow-md)';
        } else {
            header.style.padding = '0';
            header.style.boxShadow = 'none';
        }
    });

    // 4. Resaltar enlace activo según la sección actual en pantalla (IntersectionObserver)
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Detecta cuando la sección ocupa la parte central
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // Quitar clase active de todos los links
                navLinksList.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => observer.observe(section));

    // 5. Validación y Simulación del Formulario de Contacto
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Evitar recarga de página
        
        // Mostrar estado de "enviando"
        formStatus.textContent = 'Enviando mensaje...';
        formStatus.className = 'form-status';
        
        // Simular envío con un retardo
        setTimeout(() => {
            // Validación básica adicional
            const nameInput = document.getElementById('name').value.trim();
            const emailInput = document.getElementById('email').value.trim();
            const messageInput = document.getElementById('message').value.trim();
            
            if (nameInput === '' || emailInput === '' || messageInput === '') {
                formStatus.textContent = 'Por favor, completa todos los campos.';
                formStatus.className = 'form-status error';
                return;
            }
            
            // Simulación de éxito
            formStatus.textContent = '¡Mensaje enviado con éxito! Nos contactaremos pronto.';
            formStatus.className = 'form-status success';
            
            // Limpiar formulario
            contactForm.reset();
            
            // Ocultar mensaje de éxito tras 5 segundos
            setTimeout(() => {
                formStatus.textContent = '';
                formStatus.className = 'form-status';
            }, 5000);
            
        }, 1500);
    });
});
