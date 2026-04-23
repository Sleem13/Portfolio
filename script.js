/* 
    PORTFOLIO LOGIC - MOHAMED MAHMOUD SELIEM
*/

// Intersection Observer for Reveal Animations
const observerOptions = { threshold: 0.15 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    // 0. PRELOADER (SYSTEM INITIALIZATION)
    const preloader = document.getElementById('preloader');
    const progress = document.querySelector('.loader-progress');
    const status = document.querySelector('.loader-status');
    const statuses = [
        "Connecting to Clinical Database...",
        "Calibrating Neural Networks...",
        "Verifying Encryption Protocols...",
        "System Ready."
    ];

    if (preloader && progress) {
        let p = 0;
        let sIdx = 0;
        const interval = setInterval(() => {
            p += Math.random() * 15;
            if (p >= 100) {
                p = 100;
                clearInterval(interval);
                setTimeout(() => {
                    preloader.style.opacity = '0';
                    setTimeout(() => {
                        preloader.style.display = 'none';
                        document.body.classList.add('loaded');
                    }, 500);
                }, 500);
            }
            progress.style.width = p + '%';
            
            if (p > (sIdx + 1) * 25 && sIdx < statuses.length - 1) {
                sIdx++;
                if (status) status.innerText = statuses[sIdx];
            }
        }, 150);
    }

    console.log("Initializing Portfolio Architecture...");

    // 1. REVEAL SYSTEM (CRITICAL PRIORITY)
    try {
        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach(el => observer.observe(el));
        console.log("Reveal system initialized.");
    } catch (e) { console.error("Reveal Error:", e); }

    // 2. MAGNETIC CURSOR
    try {
        const dot = document.getElementById('cursor-dot');
        const glow = document.getElementById('cursor-glow');
        let mouseX = 0, mouseY = 0, dotX = 0, dotY = 0, glowX = 0, glowY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateCursor() {
            dotX = mouseX; dotY = mouseY;
            if (dot) dot.style.transform = `translate(${dotX - 3}px, ${dotY - 3}px)`;
            glowX += (mouseX - glowX) * 0.15;
            glowY += (mouseY - glowY) * 0.15;
            if (glow) glow.style.transform = `translate(${glowX - 20}px, ${glowY - 20}px)`;
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        const interactives = document.querySelectorAll('a, button, .card, .clickable-trigger, .reel-item, .toggle-btn');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
        });
    } catch (e) { console.error("Cursor Error:", e); }

    // 3. 3D CERTIFICATION REEL — ROBUST REWRITE
    try {
        const reel = document.getElementById('cert-reel');
        const reelContainer = reel ? reel.closest('.reel-container') : null;
        const items = reel ? reel.querySelectorAll('.reel-item') : [];

        if (reel && reelContainer && items.length > 0) {
            const itemCount = items.length;
            const theta = 360 / itemCount;
            let currentDegree = 0;
            let selectedIndex = 0;
            let autoTimer = null;
            let isVisible = false;

            // Dynamically derive safe radius from container — never overflows viewport
            const getRadius = () => {
                const containerW = reelContainer.offsetWidth || 800;
                const itemW = items[0].offsetWidth || 280;
                // radius = half container minus half item, capped to look good
                const computed = Math.min((containerW * 0.42), 420);
                return Math.max(computed, 220);
            };

            const updateReel = () => {
                const radius = getRadius();
                reel.style.transform = `rotateY(${currentDegree}deg)`;

                items.forEach((item, index) => {
                    const itemDeg = index * theta;
                    item.style.transform = `rotateY(${itemDeg}deg) translateZ(${radius}px)`;

                    const rel = ((itemDeg + currentDegree) % 360 + 360) % 360;
                    const isFront = rel < 30 || rel > 330;
                    const isBack  = rel > 150 && rel < 210;

                    if (isFront) {
                        item.classList.add('active-item');
                        item.style.opacity  = '1';
                        item.style.filter   = 'none';
                        item.style.zIndex   = '10';
                    } else {
                        item.classList.remove('active-item');
                        item.style.opacity  = isBack ? '0.12' : '0.45';
                        item.style.filter   = isBack ? 'blur(5px) brightness(0.25)' : 'blur(1.5px) brightness(0.55)';
                        item.style.zIndex   = '1';
                    }
                });
            };

            const startAuto = () => {
                stopAuto();
                autoTimer = setInterval(() => rotate('next'), 4500);
            };
            const stopAuto = () => {
                if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
            };

            const rotate = (dir) => {
                currentDegree += dir === 'next' ? -theta : theta;
                selectedIndex  = dir === 'next'
                    ? (selectedIndex + 1) % itemCount
                    : (selectedIndex - 1 + itemCount) % itemCount;
                updateReel();
            };

            // Pause auto-rotate when not in view (saves CPU + prevents layout jank)
            const visObserver = new IntersectionObserver(entries => {
                isVisible = entries[0].isIntersecting;
                isVisible ? startAuto() : stopAuto();
            }, { threshold: 0.1 });
            visObserver.observe(reelContainer);

            // Defer first render until font/images settle
            const initReel = () => {
                updateReel();
                window.addEventListener('resize', updateReel);
            };

            if (document.readyState === 'complete') {
                setTimeout(initReel, 80);
            } else {
                window.addEventListener('load', () => setTimeout(initReel, 80));
            }

            // Buttons
            document.getElementById('next-reel')?.addEventListener('click', () => {
                rotate('next'); startAuto(); // reset timer on manual click
            });
            document.getElementById('prev-reel')?.addEventListener('click', () => {
                rotate('prev'); startAuto();
            });

            // Click to bring a back card to front
            items.forEach((item, index) => {
                item.addEventListener('click', () => {
                    if (item.classList.contains('active-item')) {
                        const img = item.querySelector('img');
                        if (img) window.showPreview && window.showPreview(img.src);
                    } else {
                        let diff = index - selectedIndex;
                        if (diff >  itemCount / 2) diff -= itemCount;
                        if (diff < -itemCount / 2) diff += itemCount;
                        currentDegree -= diff * theta;
                        selectedIndex = index;
                        updateReel();
                        startAuto();
                    }
                });
            });
        }
    } catch (e) { console.error('Reel Error:', e); }

    // 4. SKILLS DASHBOARD
    try {
        const toggleBtns = document.querySelectorAll('.toggle-btn');
        const skillViews = document.querySelectorAll('.skills-view');
        toggleBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const mode = btn.getAttribute('data-mode');
                toggleBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                skillViews.forEach(view => view.classList.remove('active'));
                document.getElementById(`skills-${mode}`)?.classList.add('active');
            });
        });

        // 4a. SKILL BARS ANIMATION
        const skillFills = document.querySelectorAll('.skill-fill');
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const fill = entry.target;
                    const width = fill.getAttribute('data-width');
                    setTimeout(() => {
                        fill.style.width = width + '%';
                    }, 300);
                    skillObserver.unobserve(fill);
                }
            });
        }, { threshold: 0.3 });
        skillFills.forEach(fill => skillObserver.observe(fill));
    } catch (e) { console.error("Skills Error:", e); }

    // 4b. TIMELINE ANIMATION
    try {
        const timelineItems = document.querySelectorAll('.timeline-item');
        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.2 });
        timelineItems.forEach((item, index) => {
            item.style.transitionDelay = (index * 0.2) + 's';
            timelineObserver.observe(item);
        });
    } catch (e) { console.error("Timeline Error:", e); }

    // 5. NAVIGATION LOGIC
    try {
        const navbar = document.querySelector('nav');
        let lastScrollTop = 0;
        window.addEventListener('scroll', () => {
            let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            if (scrollTop > lastScrollTop && scrollTop > 100) navbar?.classList.add('nav-hidden');
            else navbar?.classList.remove('nav-hidden');
            if (scrollTop <= 50) navbar?.classList.remove('nav-hidden');
            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        });
    } catch (e) { console.error("Nav Error:", e); }

    // 6. BUBBLE ENGINE (FIXED CRASH)
    try {
        const skillCards = document.querySelectorAll('.skill-card');
        const bubbleIcons = {
            'ds': ['fa-python', 'fa-database', 'fa-brain', 'fa-microchip'],
            'bi': ['fa-chart-pie', 'fa-chart-line', 'fa-table'],
            'clinical': ['fa-heartbeat', 'fa-stethoscope', 'fa-notes-medical']
        };
        let lastBubbleTime = 0;

        skillCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const now = Date.now();
                if (now - lastBubbleTime > 150) {
                    const stack = card.getAttribute('data-stack');
                    const icons = bubbleIcons[stack];
                    if (icons) {
                        const randomIcon = icons[Math.floor(Math.random() * icons.length)];
                        spawnBubble(card, e.pageX, e.pageY, randomIcon);
                        lastBubbleTime = now;
                    }
                }
            });
        });

        function spawnBubble(container, x, y, icon) {
            const bubble = document.createElement('div');
            bubble.className = 'skill-bubble';
            const rect = container.getBoundingClientRect();
            bubble.style.left = `${x - (rect.left + window.scrollX)}px`;
            bubble.style.top = `${y - (rect.top + window.scrollY)}px`;
            bubble.style.setProperty('--x-offset', `${(Math.random() - 0.5) * 100}px`);
            bubble.innerHTML = `<i class="fas ${icon}"></i>`;
            container.appendChild(bubble);
            setTimeout(() => bubble.remove(), 1500);
        }
    } catch (e) { console.error("Bubble Error:", e); }

    // 7. CONTEXT BRIDGE & COUNTERS
    try {
        const bridge = document.getElementById('context-bridge');
        if (bridge) {
            const packets = bridge.querySelectorAll('.packet');
            const bridgeObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    packets.forEach(p => p.style.animationPlayState = entry.isIntersecting ? 'running' : 'paused');
                });
            }, { threshold: 0.1 });
            bridgeObserver.observe(bridge);
        }

        const counters = document.querySelectorAll('.counter-glow');
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.innerText);
                    const suffix = el.innerText.replace(/[0-9]/g, '');
                    let count = 0;
                    const startTime = performance.now();
                    const update = (now) => {
                        const progress = Math.min((now - startTime) / 2000, 1);
                        el.innerText = Math.floor(progress * target) + suffix;
                        if (progress < 1) requestAnimationFrame(update);
                    };
                    requestAnimationFrame(update);
                    counterObserver.unobserve(el);
                }
            });
        }, { threshold: 0.5 });
        counters.forEach(c => counterObserver.observe(c));
    } catch (e) { console.error("Visuals Error:", e); }

    // 8. SECURITY & PREVIEW
    try {
        document.addEventListener('contextmenu', (e) => { if (!e.target.closest('#inquiry-form')) e.preventDefault(); });
        document.addEventListener('dragstart', (e) => e.preventDefault());
        
        const modal = document.getElementById('preview-modal');
        
        // Project preview data - maps IDs to preview content
        const projectPreviews = {
            'body-performance': {
                type: 'iframe',
                src: 'assets/Body_Performance_Dashboard.html',
                caption: 'Body Performance Analytics Dashboard'
            },
            'hms-project': {
                type: 'iframe',
                src: 'assets/HMS_Project_Demo.html',
                caption: 'HMS | Clinic Management Dashboard'
            },
            'patient-predictor': {
                type: 'iframe',
                src: 'assets/Patient_Outcome_Demo.html',
                caption: 'Patient Outcome Predictor | ML Prediction Engine'
            },
            'healthcare-dashboard': {
                type: 'iframe',
                src: 'assets/Healthcare_Suite_Demo.html',
                caption: 'Executive Suite | Healthcare Analytics Dashboard'
            },
            'sports-rehab': {
                type: 'iframe',
                src: 'assets/Sports_Rehab_Demo.html',
                caption: 'BioRecover | Sports Performance Tracker'
            },
            'data-pipeline': {
                type: 'iframe',
                src: 'assets/Data_Pipeline_Demo.html',
                caption: 'Pipeline | ETL Orchestration Monitor'
            }
        };
        
        window.showPreview = (identifier) => {
            const img = document.getElementById('modal-img');
            const frame = document.getElementById('modal-frame');
            const caption = document.getElementById('modal-caption');
            const overlay = document.querySelector('.security-overlay');
            
            // Check if it's a project ID or direct src
            if (projectPreviews[identifier]) {
                const preview = projectPreviews[identifier];
                if (preview.type === 'iframe' && frame) {
                    frame.src = preview.src;
                    frame.style.display = 'block';
                    img.style.display = 'none';
                    if (overlay) overlay.style.pointerEvents = 'none'; // Allow interaction for demo
                } else if (img) {
                    img.src = preview.src;
                    img.style.display = 'block';
                    frame.style.display = 'none';
                    if (overlay) overlay.style.pointerEvents = 'all'; // Keep security for images
                }
                if (caption) caption.textContent = preview.caption;
            } else if (img) {
                // Direct src passed
                img.src = identifier;
                img.style.display = 'block';
                if (frame) frame.style.display = 'none';
                if (overlay) overlay.style.pointerEvents = 'all';
            }
            
            if (modal) modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        };
        
        modal?.querySelector('.modal-close')?.addEventListener('click', () => {
            const frame = document.getElementById('modal-frame');
            const overlay = document.querySelector('.security-overlay');
            modal.style.display = 'none'; 
            document.body.style.overflow = 'auto';
            // Clear iframe src to stop any running content
            if (frame) frame.src = '';
            // Reset overlay
            if (overlay) overlay.style.pointerEvents = 'all';
        });
    } catch (e) { console.error("Security Error:", e); }

    // 9. ELITE EFFECTS: SCROLL PROGRESS
    try {
        const progressBar = document.querySelector('.scroll-progress-bar');
        const progressDot = document.querySelector('.scroll-progress-dot');
        const updateScroll = () => {
            const h = document.documentElement,
                  b = document.body,
                  st = 'scrollTop',
                  sh = 'scrollHeight';
            const percent = (h[st] || b[st]) / ((h[sh] || b[sh]) - h.clientHeight) * 100;
            if (progressBar) progressBar.style.height = `${percent}%`;
            if (progressDot) progressDot.style.top = `${percent}%`;
            requestAnimationFrame(updateScroll);
        };
        updateScroll();
    } catch (e) { console.error("Scroll Progress Error:", e); }

    // 10. ELITE EFFECTS: 3D CARD TILT
    try {
        const tiltCards = document.querySelectorAll('.card:not(.dashboard-form), .terminal-card, .solution-card');
        tiltCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const intensity = card.classList.contains('experience-card') ? 30 : 10;
                const rotateX = (y - centerY) / intensity;
                const rotateY = (centerX - x) / intensity;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            });
        });
    } catch (e) { console.error("Tilt Error:", e); }

    // 11. ELITE EFFECTS: CURSOR RIPPLE
    try {
        window.addEventListener('mousedown', (e) => {
            const ripple = document.createElement('div');
            ripple.className = 'cursor-ripple';
            ripple.style.left = `${e.clientX}px`;
            ripple.style.top = `${e.clientY}px`;
            document.body.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    } catch (e) { console.error("Ripple Error:", e); }

    // 12. CONTACT FORM LOGIC
    try {
        const form = document.getElementById('inquiry-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const btn = form.querySelector('.form-submit');
                const originalText = btn.innerHTML;
                
                // Simulation of "Sending..."
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> SENDING...';
                btn.style.pointerEvents = 'none';
                btn.style.opacity = '0.7';
                
                setTimeout(() => {
                    btn.innerHTML = '<i class="fas fa-check"></i> MESSAGE SENT';
                    btn.style.background = '#27c93f';
                    form.reset();
                    
                    setTimeout(() => {
                        btn.innerHTML = originalText;
                        btn.style.background = '';
                        btn.style.pointerEvents = 'all';
                        btn.style.opacity = '1';
                    }, 3000);
                }, 1500);
            });
        }
    } catch (e) { console.error("Contact Form Error:", e); }

    // 6. COUNTER ANIMATION FOR STATS
    try {
        const counterStats = document.querySelectorAll('.counter-glow');
        const counterObserverOpts = { threshold: 0.5 };
        
        const updateCount = (el) => {
            const targetStr = el.getAttribute('data-target') || el.innerText;
            if (!targetStr || targetStr === "0") return;
            
            const target = parseInt(targetStr.replace(/\D/g, ''));
            const suffix = targetStr.replace(/[0-9]/g, '');
            let count = 0;
            const duration = 2000; // 2 seconds
            const startTime = performance.now();
            
            const animate = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out expo
                const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
                count = target * easeProgress;
                
                el.innerText = Math.ceil(count) + suffix;
                
                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    el.innerText = targetStr;
                }
            };
            requestAnimationFrame(animate);
        };

        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCount(entry.target);
                    statsObserver.unobserve(entry.target);
                }
            });
        }, counterObserverOpts);

        counterStats.forEach(stat => {
            stat.setAttribute('data-target', stat.innerText);
            stat.innerText = "0" + stat.innerText.replace(/[0-9]/g, '');
            statsObserver.observe(stat);
        });
    } catch (e) { console.error("Counter Error:", e); }

    // 13. ANTIGRAVITY ENGINE - INTERACTIVE BACKGROUND
    class AntigravityEngine {
        constructor() {
            this.canvas = document.getElementById('antigravity-bg');
            if (!this.canvas) return;
            this.ctx = this.canvas.getContext('2d');
            this.particles = [];
            this.mouse = { x: null, y: null, radius: 150 };
            this.particleCount = window.innerWidth < 768 ? 40 : 100;
            
            window.addEventListener('resize', () => this.init());
            window.addEventListener('mousemove', (e) => {
                this.mouse.x = e.x;
                this.mouse.y = e.y;
            });

            this.init();
            this.animate();
        }

        init() {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
            this.particles = [];
            this.particleCount = window.innerWidth < 768 ? 40 : 100;
            
            for (let i = 0; i < this.particleCount; i++) {
                const size = Math.random() * 2 + 1;
                const x = Math.random() * (this.canvas.width - size * 2) + size;
                const y = Math.random() * (this.canvas.height - size * 2) + size;
                const directionX = (Math.random() * 0.4) - 0.2;
                const directionY = (Math.random() * 0.4) - 0.2;
                const color = 'rgba(0, 242, 255, 0.3)';
                
                this.particles.push(new Particle(x, y, directionX, directionY, size, color, this.canvas, this.ctx, this.mouse));
            }
        }

        animate() {
            requestAnimationFrame(() => this.animate());
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            
            for (let i = 0; i < this.particles.length; i++) {
                this.particles[i].update();
            }
            this.connect();
        }

        connect() {
            let opacityValue = 1;
            for (let a = 0; a < this.particles.length; a++) {
                for (let b = a; b < this.particles.length; b++) {
                    let distance = ((this.particles[a].x - this.particles[b].x) * (this.particles[a].x - this.particles[b].x))
                        + ((this.particles[a].y - this.particles[b].y) * (this.particles[a].y - this.particles[b].y));
                    
                    if (distance < (this.canvas.width / 7) * (this.canvas.height / 7)) {
                        opacityValue = 1 - (distance / 20000);
                        this.ctx.strokeStyle = 'rgba(0, 242, 255,' + opacityValue * 0.15 + ')';
                        this.ctx.lineWidth = 1;
                        this.ctx.beginPath();
                        this.ctx.moveTo(this.particles[a].x, this.particles[a].y);
                        this.ctx.lineTo(this.particles[b].x, this.particles[b].y);
                        this.ctx.stroke();
                    }
                }
            }
        }
    }

    class Particle {
        constructor(x, y, dx, dy, size, color, canvas, ctx, mouse) {
            this.x = x;
            this.y = y;
            this.dx = dx;
            this.dy = dy;
            this.size = size;
            this.color = color;
            this.canvas = canvas;
            this.ctx = ctx;
            this.mouse = mouse;
            this.baseSize = size;
        }

        draw() {
            this.ctx.beginPath();
            this.ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            this.ctx.fillStyle = this.color;
            this.ctx.fill();
        }

        update() {
            // Boundary check
            if (this.x > this.canvas.width || this.x < 0) this.dx = -this.dx;
            if (this.y > this.canvas.height || this.y < 0) this.dy = -this.dy;

            // Mouse interaction (Repulsion)
            let dx = this.mouse.x - this.x;
            let dy = this.mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < this.mouse.radius) {
                const force = (this.mouse.radius - distance) / this.mouse.radius;
                const moveX = dx / distance * force * 5;
                const moveY = dy / distance * force * 5;
                this.x -= moveX;
                this.y -= moveY;
                this.size = this.baseSize * (1 + force * 2);
            } else {
                this.size = this.baseSize;
            }

            this.x += this.dx;
            this.y += this.dy;
            this.draw();
        }
    }

    try {
        new AntigravityEngine();
        console.log("Antigravity Engine stabilized.");
    } catch (e) { console.error("Antigravity Engine Error:", e); }

    // 13. SMOOTH SCROLL FOR NAV LINKS
    try {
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

        // Back-to-top button
        const backToTop = document.getElementById('back-to-top');
        if (backToTop) {
            window.addEventListener('scroll', () => {
                backToTop.style.opacity = window.pageYOffset > 400 ? '1' : '0';
                backToTop.style.pointerEvents = window.pageYOffset > 400 ? 'all' : 'none';
            });
            backToTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    } catch (e) { console.error("Smooth Scroll Error:", e); }

    // 14. PARALLAX EFFECT — hero text layer only (scoped to avoid breaking card tilt)
    try {
        const heroText = document.querySelector('.hero-text');
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            if (heroText) heroText.style.transform = `translateY(${scrolled * 0.08}px)`;
        });
    } catch (e) { console.error("Parallax Error:", e); }

    // 15. ACTIVE NAV LINK ON SCROLL
    try {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-links a');
        
        window.addEventListener('scroll', () => {
            const currentScrollY = window.pageYOffset;
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (currentScrollY >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    } catch (e) { console.error("Nav Active Error:", e); }
});
