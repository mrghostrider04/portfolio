/* ==========================================
   Karthik S. Portfolio Interactions Script
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Toast Notification Helper
    // ==========================================
    const toast = document.getElementById('toast-notification');
    const toastMsg = document.getElementById('toast-message');

    function showToast(message) {
        toastMsg.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3500);
    }

    // Bind warning message to all dummy live buttons
    document.querySelectorAll('.demo-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const message = btn.getAttribute('data-msg') || 'Link simulation accessed!';
            showToast(message);
        });
    });

    // ==========================================
    // 2. Custom Cursor Follower (Desktop Only)
    // ==========================================
    const cursor = document.getElementById('custom-cursor');
    const cursorBlur = document.getElementById('cursor-blur');
    
    // Check if device is desktop / has pointer
    if (window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
            
            // Smooth lagging effect for the larger blur halo
            cursorBlur.animate({
                left: `${e.clientX}px`,
                top: `${e.clientY}px`
            }, { duration: 600, fill: "forwards" });
        });

        // Expand cursor on interactive hover items
        const hoverables = document.querySelectorAll('a, button, .project-card, .hackathon-card, .cert-card, .theme-btn, .hamburger');
        hoverables.forEach(item => {
            item.addEventListener('mouseenter', () => {
                cursor.style.width = '35px';
                cursor.style.height = '35px';
                cursor.style.background = 'transparent';
                cursor.style.border = '2px solid var(--accent-cyan)';
            });
            item.addEventListener('mouseleave', () => {
                cursor.style.width = '12px';
                cursor.style.height = '12px';
                cursor.style.background = 'linear-gradient(135deg, var(--accent-indigo), var(--accent-cyan))';
                cursor.style.border = 'none';
            });
        });
    } else {
        // Hide on touch screens
        cursor.style.display = 'none';
        cursorBlur.style.display = 'none';
    }

    // ==========================================
    // 3. Navigation Scroll and Mobile Menu
    // ==========================================
    const navbar = document.querySelector('.navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Active link highlighting during scroll (Scroll-Spy)
        let fromTop = window.scrollY + 120;
        navLinks.forEach(link => {
            const section = document.querySelector(link.getAttribute('href'));
            if (section) {
                if (
                    section.offsetTop <= fromTop &&
                    section.offsetTop + section.offsetHeight > fromTop
                ) {
                    navLinks.forEach(n => n.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    });

    // Mobile Hamburger Toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // ==========================================
    // 4. Dark / Light Theme Toggle
    // ==========================================
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Check initial preference
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
        updateThemeIcon(newTheme);
        showToast(`Theme switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} Mode!`);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-sun';
        } else {
            themeIcon.className = 'fas fa-moon';
        }
    }

    // ==========================================
    // 5. Dynamic Role Typewriter Animation
    // ==========================================
    const typewriterEl = document.getElementById('typewriter');
    const roles = ["Computer Engineering Student", "Deep Learning Enthusiast", "Full-Stack Developer", "Classical Vocalist"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function handleTypewriter() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typewriterEl.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Delete faster
        } else {
            typewriterEl.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Type normally
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 1800; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Pause before typing next
        }

        setTimeout(handleTypewriter, typingSpeed);
    }
    
    if (typewriterEl) {
        handleTypewriter();
    }



    // ==========================================
    // 7. Interactive Category Filter (Projects)
    // ==========================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const projectsGrid = document.getElementById('projects-grid');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Toggle active tabs
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.getAttribute('data-filter');
            
            // Smooth exit transition
            projectsGrid.style.opacity = '0';
            
            setTimeout(() => {
                projectCards.forEach(card => {
                    const cardCat = card.getAttribute('data-category');
                    if (category === 'all' || cardCat === category) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                });
                
                // Fade back in
                projectsGrid.style.opacity = '1';
            }, 250);
        });
    });

    // ==========================================
    // 8. Modular Credentials & Photos Modal
    // ==========================================
    const mediaModal = document.getElementById('media-modal');
    const modalClose = document.getElementById('modal-close');
    const modalTitle = document.getElementById('modal-title');
    const modalDetails = document.getElementById('modal-details');
    const modalCertLink = document.getElementById('modal-cert-drive-link');
    const modalPhotosLink = document.getElementById('modal-photos-drive-link');
    const openMediaBtns = document.querySelectorAll('.open-media-btn');
    
    const tabBtns = document.querySelectorAll('.modal-tab-btn');
    const tabContents = document.querySelectorAll('.modal-tab-content');

    // Dynamic Google Drive Preview Iframe Url Helper
    function getGoogleDrivePreviewUrl(url) {
        if (!url) return null;
        if (url.includes('/preview')) return url;
        
        // Match /file/d/FILE_ID/view
        const fileMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
        if (fileMatch && fileMatch[1]) {
            return `https://drive.google.com/file/d/${fileMatch[1]}/preview`;
        }
        
        // Match open?id=FILE_ID
        const idMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
        if (idMatch && idMatch[1]) {
            return `https://drive.google.com/file/d/${idMatch[1]}/preview`;
        }
        
        return url;
    }

    openMediaBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const title = btn.getAttribute('data-title');
            const details = btn.getAttribute('data-details');
            const certLink = btn.getAttribute('data-drive-cert');
            const photosLink = btn.getAttribute('data-drive-photos');
            
            // Set Modal Details
            modalTitle.textContent = title;
            modalDetails.textContent = details;
            
            // Set targets
            modalCertLink.href = certLink;
            modalPhotosLink.href = photosLink;

            // Handle custom text based on hackathon name
            const modalCertReason = document.getElementById('modal-cert-reason');
            if (modalCertReason) {
                modalCertReason.textContent = `Awarded for placement at the ${title} competitive event hosted by academic partners.`;
            }

            // Helper for robust preview iframe loading
            function setupPreviewIframe(iframeElement, containerElement, spinnerElement, fallbackElement, directUrl, isGridFallback = false) {
                iframeElement.onload = null;
                if (iframeElement.timeoutId) {
                    clearTimeout(iframeElement.timeoutId);
                }

                if (!directUrl) {
                    iframeElement.removeAttribute('src');
                    iframeElement.classList.remove('loaded');
                    containerElement.style.display = 'none';
                    spinnerElement.style.display = 'none';
                    fallbackElement.style.display = isGridFallback ? 'grid' : 'block';
                    return;
                }

                containerElement.style.display = 'block';
                spinnerElement.style.display = 'block';
                iframeElement.classList.remove('loaded');
                fallbackElement.style.display = 'none';

                const timeoutId = setTimeout(() => {
                    spinnerElement.style.display = 'none';
                    iframeElement.classList.add('loaded');
                }, 8000);
                iframeElement.timeoutId = timeoutId;

                function handleSuccess() {
                    clearTimeout(timeoutId);
                    spinnerElement.style.display = 'none';
                    iframeElement.classList.add('loaded');
                }

                iframeElement.onload = handleSuccess;
                iframeElement.src = directUrl;
            }

            // 1. Dynamic Certificate Image Loading
            const certImageContainer = document.getElementById('modal-cert-image-container');
            const certIframe = document.getElementById('modal-cert-iframe');
            const certSpinner = document.getElementById('modal-cert-spinner');
            const certFallback = document.getElementById('modal-cert-fallback');
            const directCertUrl = getGoogleDrivePreviewUrl(certLink);

            setupPreviewIframe(certIframe, certImageContainer, certSpinner, certFallback, directCertUrl, false);

            // 2. Dynamic Photo Image Loading
            const photoImageContainer = document.getElementById('modal-photo-image-container');
            const photoIframe = document.getElementById('modal-photo-iframe');
            const photoSpinner = document.getElementById('modal-photo-spinner');
            const photoFallback = document.getElementById('modal-photo-fallback');
            const directPhotoUrl = getGoogleDrivePreviewUrl(photosLink);

            setupPreviewIframe(photoIframe, photoImageContainer, photoSpinner, photoFallback, directPhotoUrl, true);

            // Always open with Certificate tab active
            switchTab('certificate');

            // Open Modal
            mediaModal.classList.add('open');
            document.body.style.overflow = 'hidden'; // Lock background scroll
        });
    });

    function switchTab(tabId) {
        tabBtns.forEach(btn => {
            if (btn.getAttribute('data-tab') === tabId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        tabContents.forEach(content => {
            if (content.id === `tab-${tabId}`) {
                content.classList.add('active');
            } else {
                content.classList.remove('active');
            }
        });
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            switchTab(btn.getAttribute('data-tab'));
        });
    });

    // Close Modal Event bindings
    function closeModal() {
        mediaModal.classList.remove('open');
        document.body.style.overflow = ''; // Unlock scroll
    }

    modalClose.addEventListener('click', closeModal);
    mediaModal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
    
    // Close on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mediaModal.classList.contains('open')) {
            closeModal();
        }
    });

    // ==========================================
    // 9. Intersection Observer (Scroll Reveal)
    // ==========================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Remove once revealed
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before element fits in view
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // ==========================================
    // 10. Particle Background Canvas Engine
    // ==========================================
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let numParticles = 40;
        let animationFrame;

        // Size adjustment
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            
            // Adjust density
            if (window.innerWidth < 768) {
                numParticles = 20;
            } else {
                numParticles = 40;
            }
        }
        
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        class Particle {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1; // 1 to 3px
                this.speedX = Math.random() * 0.3 - 0.15; // slow float
                this.speedY = Math.random() * -0.4 - 0.1; // float up
                this.opacity = Math.random() * 0.5 + 0.1;
                this.color = Math.random() > 0.5 ? '#6366f1' : '#06b6d4'; // indigo or cyan
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Loop particles around boundaries
                if (this.y < 0 || this.x < 0 || this.x > canvas.width) {
                    this.reset();
                    this.y = canvas.height; // restart at bottom
                }
            }

            draw() {
                ctx.save();
                ctx.globalAlpha = this.opacity;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                // Subtle neon glow effect on dots
                ctx.shadowBlur = 8;
                ctx.shadowColor = this.color;
                ctx.fill();
                ctx.restore();
            }
        }

        // Initialize particles array
        function initParticles() {
            particles = [];
            for (let i = 0; i < numParticles; i++) {
                particles.push(new Particle());
            }
        }
        
        initParticles();

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            
            animationFrame = requestAnimationFrame(animateParticles);
        }

        animateParticles();
        
        // Handle canvas optimization on tab visibility change
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                cancelAnimationFrame(animationFrame);
            } else {
                animateParticles();
            }
        });
    }

    // ==========================================
    // 11. Contact Form Submit Handler
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            const action = contactForm.getAttribute('action');
            
            // If it is still the placeholder form id, show simulation toast
            if (!action || action.includes('your-form-id')) {
                e.preventDefault();
                showToast('Simulation: Message sent successfully! Configure Formspree ID for real email.');
                contactForm.reset();
                return;
            }
            
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;
            
            try {
                const response = await fetch(action, {
                    method: 'POST',
                    body: new FormData(contactForm),
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    showToast('Message sent successfully! I will get back to you soon.');
                    contactForm.reset();
                } else {
                    showToast('Oops! There was a problem sending your message.');
                }
            } catch (error) {
                showToast('Connection error. Please check your network.');
            } finally {
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }
});
