// Wacht tot DOM volledig geladen is
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== INITIALISATIE ==========
    console.log('%c🌍 Wereldnieuws Special - Globalisering', 
        'color: #6c63ff; font-size: 18px; font-weight: bold; background: #0f0f1a; padding: 12px; border-radius: 8px;');
    console.log('%cEindopdracht Burgerschap - Interactieve Documentaire', 
        'color: #ff6584; font-size: 14px; padding: 5px;');
    
    // Variabelen initialiseren
    let currentTheme = document.body.getAttribute('data-bs-theme') || 'dark';
    let isScrolling = false;
    
    // ========== SMOOTH SCROLL FUNCTIE ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                // Sluit mobiel menu als open
                closeMobileMenu();
                
                // Smooth scroll naar target
                smoothScrollTo(targetElement);
            }
        });
    });
    
    function smoothScrollTo(element) {
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = element.offsetTop - navbarHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
    
    function closeMobileMenu() {
        const navbarCollapse = document.querySelector('.navbar-collapse.show');
        if(navbarCollapse) {
            const navbarToggler = document.querySelector('.navbar-toggler');
            if(navbarToggler) navbarToggler.click();
        }
    }
    
    // ========== TERUG NAAR BOVEN KNOOP ==========
    const backToTopButton = document.getElementById('backToTop');
    
    if(backToTopButton) {
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ========== SCROLL EVENT HANDLERS ==========
    window.addEventListener('scroll', function() {
        if(isScrolling) return;
        isScrolling = true;
        
        requestAnimationFrame(() => {
            handleScrollEffects();
            isScrolling = false;
        });
    });
    
    function handleScrollEffects() {
        const scrollY = window.scrollY;
        
        // Toon/verberg terug naar boven knop
        if(backToTopButton) {
            backToTopButton.style.display = scrollY > 500 ? 'flex' : 'none';
        }
        
        // Navbar styling bij scrollen
        const navbar = document.querySelector('.navbar');
        if(navbar) {
            navbar.classList.toggle('scrolled', scrollY > 100);
        }
        
        // Update actieve navigatie link
        updateActiveNavLink();
        
        // Parallax effect voor hero sectie
        applyParallaxEffect(scrollY);
        
        // Update scroll progress indicator
        updateScrollProgress(scrollY);
        
        // Trigger animaties wanneer elementen in beeld komen
        checkElementsInView();
    }
    
    function applyParallaxEffect(scrollY) {
        const hero = document.querySelector('.hero');
        if(hero) {
            const rate = scrollY * -0.3;
            hero.style.backgroundPosition = `center ${rate}px`;
        }
    }
    
    function updateScrollProgress(scrollY) {
        const winScroll = document.body.scrollTop || scrollY;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        const progressBar = document.querySelector('.scroll-progress');
        if(progressBar) {
            progressBar.style.width = scrolled + '%';
        }
    }
    
    // ========== ACTIEVE NAVIGATIE LINK ==========
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
        
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 200;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if(scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = '#' + section.id;
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if(link.getAttribute('href') === currentSectionId) {
                link.classList.add('active');
            }
        });
    }
    
    // ========== INTERACTIEVE ELEMENTEN ==========
    
    // Card hover effecten
    const cards = document.querySelectorAll('.card-hover, .problem-card-dark, .org-card-dark, .solution-card, .trade-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
            this.style.zIndex = '10';
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
            this.style.zIndex = '';
        });
    });
    
    // Interactieve stats
    const statElements = document.querySelectorAll('.stat');
    statElements.forEach(stat => {
        stat.addEventListener('click', function() {
            const number = this.querySelector('.stat-number')?.textContent || '';
            const label = this.querySelector('.stat-label')?.textContent || '';
            
            if(number && label) {
                showNotification(`📊 Statistiek: ${number} ${label}`, 'info');
            }
        });
        
        // Tooltip toevoegen
        stat.title = 'Klik voor meer informatie';
    });
    
    // Trade cards interactie
    const tradeCards = document.querySelectorAll('.trade-card');
    tradeCards.forEach(card => {
        card.addEventListener('click', function() {
            const type = this.classList.contains('import') ? 'Import' : 'Export';
            const items = this.querySelectorAll('li');
            let message = `<strong>Nederlandse ${type.toLowerCase()}:</strong><br><br>`;
            
            items.forEach(item => {
                const itemText = item.querySelector('.trade-item')?.textContent || '';
                const sourceText = item.querySelector('.trade-source, .trade-stat')?.textContent || '';
                if(itemText) {
                    message += `• ${itemText} (${sourceText})<br>`;
                }
            });
            
            showNotification(message, type === 'Import' ? 'danger' : 'success');
        });
        
        card.style.cursor = 'pointer';
        card.title = 'Klik voor details';
    });
    
    // Interactive timeline markers
    const timelineMarkers = document.querySelectorAll('.timeline-marker');
    timelineMarkers.forEach(marker => {
        marker.addEventListener('click', function() {
            const content = this.nextElementSibling?.querySelector('p')?.textContent || '';
            if(content) {
                showNotification(`📍 ${content}`, 'info');
            }
        });
        
        marker.style.cursor = 'pointer';
        marker.title = 'Klik voor tijdlijn informatie';
    });
    
    // ========== NOTIFICATIE SYSTEEM ==========
    function showNotification(message, type = 'info') {
        // Verwijder bestaande notificaties
        const existingNotifications = document.querySelectorAll('.custom-notification');
        existingNotifications.forEach(notification => {
            notification.remove();
        });
        
        const notification = document.createElement('div');
        notification.className = `custom-notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <div class="notification-icon">
                    ${getNotificationIcon(type)}
                </div>
                <div class="notification-text">
                    ${message}
                </div>
                <button class="notification-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Remove on click
        notification.querySelector('.notification-close').addEventListener('click', function() {
            closeNotification(notification);
        });
        
        // Auto remove after 6 seconds
        setTimeout(() => {
            closeNotification(notification);
        }, 6000);
    }
    
    function closeNotification(notification) {
        if(!notification || !document.body.contains(notification)) return;
        
        notification.classList.remove('show');
        setTimeout(() => {
            if(document.body.contains(notification)) {
                notification.remove();
            }
        }, 300);
    }
    
    function getNotificationIcon(type) {
        const icons = {
            'info': '<i class="fas fa-info-circle"></i>',
            'danger': '<i class="fas fa-exclamation-triangle"></i>',
            'success': '<i class="fas fa-check-circle"></i>'
        };
        return icons[type] || icons.info;
    }
    
    // ========== ANIMATIE SYSTEMEN ==========
    
    // Intersection Observer voor scroll animaties
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Extra animatie voor timeline items
                if(entry.target.classList.contains('timeline-item')) {
                    entry.target.style.animationDelay = '0.2s';
                }
            }
        });
    }, observerOptions);
    
    // Observeer alle animatie elementen
    document.querySelectorAll('.section-card, .timeline-item, .trade-card, .problem-card-dark, .org-card-dark, .solution-card, .stat').forEach(el => {
        observer.observe(el);
    });
    
    // Typewriter effect voor hero tekst
    const heroText = document.querySelector('.hero h1');
    if(heroText) {
        const originalText = heroText.textContent;
        heroText.textContent = '';
        heroText.style.minHeight = '60px'; // Voorkom layout shift
        
        let i = 0;
        let speed = 30; // Type snelheid in ms
        
        function typeWriter() {
            if(i < originalText.length) {
                heroText.textContent += originalText.charAt(i);
                i++;
                
                // Wissel type snelheid voor natuurlijk effect
                speed = Math.random() * 20 + 25;
                setTimeout(typeWriter, speed);
            } else {
                // Voeg knipperende cursor toe na voltooiing
                const cursor = document.createElement('span');
                cursor.className = 'typewriter-cursor';
                cursor.innerHTML = '|';
                heroText.appendChild(cursor);
                
                setInterval(() => {
                    cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0';
                }, 500);
            }
        }
        
        // Start typing effect
        setTimeout(typeWriter, 500);
    }
    
    // ========== THEME TOGGLE ==========
    function initializeThemeToggle() {
        const themeToggle = document.createElement('button');
        themeToggle.className = 'theme-toggle-button';
        themeToggle.id = 'themeToggle';
        themeToggle.innerHTML = currentTheme === 'dark' ? 
            '<i class="fas fa-sun"></i>' : 
            '<i class="fas fa-moon"></i>';
        themeToggle.title = 'Wissel thema';
        
        document.body.appendChild(themeToggle);
        
        themeToggle.addEventListener('click', toggleTheme);
        
        // Voeg CSS toe voor theme toggle
        const themeToggleStyle = document.createElement('style');
        themeToggleStyle.textContent = `
            .theme-toggle-button {
                position: fixed;
                bottom: 20px;
                left: 20px;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                background: var(--dark-card);
                border: 1px solid var(--dark-border);
                color: var(--primary);
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                z-index: 999;
                transition: all 0.3s ease;
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            }
            
            .theme-toggle-button:hover {
                transform: scale(1.1);
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
                color: var(--accent);
            }
            
            .theme-toggle-button i {
                font-size: 1.2rem;
            }
        `;
        document.head.appendChild(themeToggleStyle);
    }
    
    function toggleTheme() {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.body.setAttribute('data-bs-theme', currentTheme);
        
        const themeToggle = document.getElementById('themeToggle');
        if(themeToggle) {
            themeToggle.innerHTML = currentTheme === 'dark' ? 
                '<i class="fas fa-moon"></i>' : 
                '<i class="fas fa-sun"></i>';
        }
        
        // Sla thema voorkeur op in localStorage
        localStorage.setItem('preferredTheme', currentTheme);
        
        showNotification(
            `Thema veranderd naar ${currentTheme === 'dark' ? 'Donker 🌙' : 'Licht ☀️'}`,
            'info'
        );
    }
    
    // ========== PROGRESS INDICATOR ==========
    function initializeProgressIndicator() {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        
        document.body.appendChild(progressBar);
        
        // Voeg CSS toe voor progress indicator
        const progressStyle = document.createElement('style');
        progressStyle.textContent = `
            .scroll-progress {
                position: fixed;
                top: 0;
                left: 0;
                width: 0%;
                height: 3px;
                background: linear-gradient(90deg, var(--primary), var(--accent));
                z-index: 1001;
                transition: width 0.1s ease;
                box-shadow: 0 2px 10px rgba(108, 99, 255, 0.3);
            }
        `;
        document.head.appendChild(progressStyle);
    }
    
    // ========== INITIALISATIE FUNCTIES ==========
    function initializeComponents() {
        // Voeg datum toe aan footer
        addCurrentDate();
        
        // Initialiseer theme toggle
        initializeThemeToggle();
        
        // Initialiseer progress indicator
        initializeProgressIndicator();
        
        // Laad opgeslagen thema voorkeur
        loadThemePreference();
        
        // Voeg custom styles toe
        addCustomStyles();
    }
    
    function addCurrentDate() {
        const now = new Date();
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            weekday: 'long'
        };
        const dateString = now.toLocaleDateString('nl-NL', options);
        
        const dateElement = document.createElement('div');
        dateElement.className = 'footer-date';
        dateElement.innerHTML = `
            <div class="text-center mt-4">
                <small class="opacity-75">
                    <i class="fas fa-calendar-alt me-2"></i>
                    Laatste update: ${dateString}
                </small>
                <br>
                <small class="opacity-50">
                    <i class="fas fa-clock me-2"></i>
                    ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}
                </small>
            </div>
        `;
        
        const footerContainer = document.querySelector('.footer .container');
        if(footerContainer) {
            footerContainer.appendChild(dateElement);
        }
    }
    
    function loadThemePreference() {
        const savedTheme = localStorage.getItem('preferredTheme');
        if(savedTheme) {
            currentTheme = savedTheme;
            document.body.setAttribute('data-bs-theme', currentTheme);
        }
    }
    
    function addCustomStyles() {
        const customStyles = document.createElement('style');
        customStyles.textContent = `
            /* Notification Styles */
            .custom-notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: var(--dark-card);
                border: 1px solid var(--dark-border);
                border-radius: 12px;
                padding: 16px;
                max-width: 350px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
                transform: translateX(150%);
                transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                z-index: 9999;
                backdrop-filter: blur(10px);
            }
            
            .custom-notification.show {
                transform: translateX(0);
            }
            
            .custom-notification.info {
                border-left: 4px solid var(--primary);
            }
            
            .custom-notification.danger {
                border-left: 4px solid var(--danger);
            }
            
            .custom-notification.success {
                border-left: 4px solid var(--success);
            }
            
            .notification-content {
                display: flex;
                align-items: flex-start;
                gap: 12px;
                position: relative;
            }
            
            .notification-icon {
                color: var(--primary);
                font-size: 1.2rem;
                margin-top: 2px;
            }
            
            .notification-text {
                flex: 1;
                color: var(--dark-text);
                font-size: 0.9rem;
                line-height: 1.5;
            }
            
            .notification-close {
                position: absolute;
                top: -8px;
                right: -8px;
                width: 24px;
                height: 24px;
                border-radius: 50%;
                background: var(--dark-bg);
                border: 1px solid var(--dark-border);
                color: var(--dark-text);
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                font-size: 0.8rem;
                transition: all 0.3s ease;
            }
            
            .notification-close:hover {
                background: var(--danger);
                color: white;
                border-color: var(--danger);
                transform: scale(1.1);
            }
            
            /* Animation Styles */
            .section-card, .timeline-item, .trade-card, 
            .problem-card-dark, .org-card-dark, .solution-card,
            .stat {
                opacity: 0;
                transform: translateY(30px);
                transition: opacity 0.6s ease, transform 0.6s ease;
            }
            
            .section-card.animated, .timeline-item.animated, 
            .trade-card.animated, .problem-card-dark.animated, 
            .org-card-dark.animated, .solution-card.animated,
            .stat.animated {
                opacity: 1;
                transform: translateY(0);
            }
            
            .typewriter-cursor {
                color: var(--primary);
                animation: blink 1s infinite;
            }
            
            @keyframes blink {
                0%, 100% { opacity: 1; }
                50% { opacity: 0; }
            }
            
            /* Scrollbar styling */
            ::-webkit-scrollbar {
                width: 10px;
            }
            
            ::-webkit-scrollbar-track {
                background: var(--dark-bg);
            }
            
            ::-webkit-scrollbar-thumb {
                background: var(--dark-border);
                border-radius: 5px;
            }
            
            ::-webkit-scrollbar-thumb:hover {
                background: var(--primary);
            }
        `;
        document.head.appendChild(customStyles);
    }
    
    function checkElementsInView() {
        const animatedElements = document.querySelectorAll('.section-card, .timeline-item, .trade-card, .stat');
        animatedElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const isVisible = (
                rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.85 &&
                rect.bottom >= 0
            );
            
            if(isVisible) {
                el.classList.add('animated');
            }
        });
    }
    
    // ========== START APPLICATIE ==========
    function init() {
        initializeComponents();
        
        // Start scroll event voor initiale staat
        handleScrollEffects();
        
        // Welkomstbericht
        setTimeout(() => {
            showNotification(
                'Welkom bij de Wereldnieuws Special!<br>Ontdek de impact van globalisering op Nederland. 👋',
                'info'
            );
        }, 1500);
        
        // Voeg keyboard shortcuts toe
        setupKeyboardShortcuts();
        
        console.log('✅ Website volledig geïnitialiseerd');
    }
    
    // ========== KEYBOARD SHORTCUTS ==========
    function setupKeyboardShortcuts() {
        document.addEventListener('keydown', function(e) {
            // Alt + T: Wissel thema
            if(e.altKey && e.key === 't') {
                e.preventDefault();
                toggleTheme();
            }
            
            // Escape: Sluit notificaties
            if(e.key === 'Escape') {
                const notifications = document.querySelectorAll('.custom-notification');
                notifications.forEach(notification => {
                    closeNotification(notification);
                });
            }
            
            // Home: Naar boven
            if(e.key === 'Home') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            
            // End: Naar beneden
            if(e.key === 'End') {
                e.preventDefault();
                window.scrollTo({ 
                    top: document.body.scrollHeight, 
                    behavior: 'smooth' 
                });
            }
        });
        
        // Info over shortcuts
        setTimeout(() => {
            console.log('%c🎹 Keyboard Shortcuts:', 'color: #6c63ff; font-weight: bold;');
            console.log('Alt + T: Wissel thema');
            console.log('Escape: Sluit notificaties');
            console.log('Home: Scroll naar boven');
            console.log('End: Scroll naar beneden');
        }, 2000);
    }
    
    // ========== START DE APPLICATIE ==========
    init();
    
});