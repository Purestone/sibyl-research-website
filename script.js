/* ===================================================
   Sibyl Research System — GEEK Canvas & Interactions
   Matrix Rain · Node Cluster · Liquid Flow · Glitch
   =================================================== */

(function () {
    'use strict';

    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W, H, animId;
    let mouse = { x: -1000, y: -1000 };
    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    // ============================================================
    // CONFIG
    // ============================================================
    const CFG = {
        nodeCount: 55,
        connectionDist: 170,
        mouseRadius: 220,
        matrixColumns: 0, // auto
        matrixSpeed: 0.7,
        flowCount: 40,
    };

    // Colors
    const C = {
        amber: [232, 163, 23],
        amberBright: [255, 194, 51],
        blue: [74, 144, 217],
        blueLight: [108, 180, 238],
        green: [0, 255, 136],
    };

    function rgba(c, a) { return `rgba(${c[0]},${c[1]},${c[2]},${a})`; }

    // ============================================================
    // MATRIX RAIN (falling characters)
    // ============================================================
    const CHARS = 'ΣΩψδφαβγ01█▓░▒SIBYL西比拉AGENT自進化GPU'.split('');
    let matrixDrops = [];
    let matrixColWidth = 18;

    function initMatrix() {
        CFG.matrixColumns = Math.floor(W / matrixColWidth);
        matrixDrops = [];
        for (let i = 0; i < CFG.matrixColumns; i++) {
            matrixDrops.push({
                x: i * matrixColWidth,
                y: Math.random() * H * 2 - H,
                speed: Math.random() * CFG.matrixSpeed + 0.3,
                chars: [],
                length: Math.floor(Math.random() * 15) + 5,
                isAmber: Math.random() > 0.3,
            });
        }
    }

    function drawMatrix() {
        for (const drop of matrixDrops) {
            const baseColor = drop.isAmber ? C.amber : C.blue;
            for (let j = 0; j < drop.length; j++) {
                const y = drop.y - j * matrixColWidth;
                if (y < 0 || y > H) continue;

                const progress = j / drop.length;
                const alpha = (1 - progress) * 0.25;
                if (alpha < 0.02) continue;

                const char = CHARS[Math.floor(Math.random() * CHARS.length * 100) % CHARS.length];
                ctx.fillStyle = j === 0
                    ? rgba(drop.isAmber ? C.amberBright : C.blueLight, 0.6)
                    : rgba(baseColor, alpha);
                ctx.font = `${matrixColWidth - 4}px "JetBrains Mono", monospace`;
                ctx.fillText(char, drop.x, y);
            }

            drop.y += drop.speed;
            if (drop.y - drop.length * matrixColWidth > H) {
                drop.y = -drop.length * matrixColWidth;
                drop.x = Math.floor(Math.random() * CFG.matrixColumns) * matrixColWidth;
                drop.isAmber = Math.random() > 0.3;
            }
        }
    }

    // ============================================================
    // NODE CLUSTER (interconnected particles)
    // ============================================================
    let nodes = [];

    class Node {
        constructor() {
            this.x = Math.random() * W;
            this.y = Math.random() * H;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.size = Math.random() * 2.5 + 1;
            this.isAmber = Math.random() > 0.3;
            this.alpha = Math.random() * 0.5 + 0.3;
            this.pulsePhase = Math.random() * Math.PI * 2;
        }

        update(t) {
            this.x += this.vx;
            this.y += this.vy;
            this.alpha = 0.3 + Math.sin(t * 0.001 + this.pulsePhase) * 0.15;

            // Mouse repulsion
            const dx = this.x - mouse.x;
            const dy = this.y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < CFG.mouseRadius && dist > 0) {
                const force = (CFG.mouseRadius - dist) / CFG.mouseRadius * 0.03;
                this.vx += (dx / dist) * force;
                this.vy += (dy / dist) * force;
            }

            this.vx *= 0.997;
            this.vy *= 0.997;

            // Wrap
            if (this.x < 0) this.x = W;
            if (this.x > W) this.x = 0;
            if (this.y < 0) this.y = H;
            if (this.y > H) this.y = 0;
        }

        draw() {
            const col = this.isAmber ? C.amber : C.blue;

            // Outer glow
            if (this.size > 1.8) {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size * 4, 0, Math.PI * 2);
                ctx.fillStyle = rgba(col, this.alpha * 0.08);
                ctx.fill();
            }

            // Core
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = rgba(col, this.alpha);
            ctx.fill();

            // Bright center
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size * 0.4, 0, Math.PI * 2);
            ctx.fillStyle = rgba(this.isAmber ? C.amberBright : C.blueLight, this.alpha * 1.5);
            ctx.fill();
        }
    }

    function drawConnections() {
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < CFG.connectionDist) {
                    const alpha = (1 - dist / CFG.connectionDist) * 0.12;
                    const isAmber = nodes[i].isAmber && nodes[j].isAmber;
                    const col = isAmber ? C.amber : C.blue;

                    ctx.beginPath();
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                    ctx.strokeStyle = rgba(col, alpha);
                    ctx.lineWidth = 0.6;
                    ctx.stroke();
                }
            }
        }
    }

    // ============================================================
    // LIQUID FLOW (upward-moving nutrient fluid particles)
    // ============================================================
    let flows = [];

    class FlowDrop {
        constructor(startDistributed) {
            this.reset(startDistributed);
        }

        reset(distributed) {
            this.x = Math.random() * W;
            this.y = distributed ? Math.random() * H : H + Math.random() * 50;
            this.speed = Math.random() * 1.2 + 0.4;
            this.size = Math.random() * 2 + 0.5;
            this.alpha = Math.random() * 0.3 + 0.1;
            this.wobbleAmp = Math.random() * 1.5 + 0.5;
            this.wobbleFreq = Math.random() * 0.008 + 0.003;
            this.wobbleOffset = Math.random() * 100;
        }

        update(t) {
            this.y -= this.speed;
            this.x += Math.sin((t + this.wobbleOffset) * this.wobbleFreq) * this.wobbleAmp;

            if (this.y < -20) this.reset(false);
        }

        draw() {
            // Trail
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x, this.y + this.size * 8);
            const grad = ctx.createLinearGradient(this.x, this.y, this.x, this.y + this.size * 8);
            grad.addColorStop(0, rgba(C.amber, this.alpha));
            grad.addColorStop(1, rgba(C.amber, 0));
            ctx.strokeStyle = grad;
            ctx.lineWidth = this.size;
            ctx.stroke();

            // Head glow
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = rgba(C.amberBright, this.alpha * 1.5);
            ctx.fill();
        }
    }

    // ============================================================
    // HEX GRID BACKGROUND
    // ============================================================
    function drawHexGrid() {
        const hexSize = 50;
        const hexH = hexSize * Math.sqrt(3);
        const cols = Math.ceil(W / (hexSize * 1.5)) + 1;
        const rows = Math.ceil(H / hexH) + 1;

        ctx.strokeStyle = rgba(C.amber, 0.025);
        ctx.lineWidth = 0.5;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cx = c * hexSize * 1.5;
                const cy = r * hexH + (c % 2 ? hexH / 2 : 0);

                ctx.beginPath();
                for (let i = 0; i < 6; i++) {
                    const angle = (Math.PI / 3) * i - Math.PI / 6;
                    const hx = cx + hexSize * 0.5 * Math.cos(angle);
                    const hy = cy + hexSize * 0.5 * Math.sin(angle);
                    if (i === 0) ctx.moveTo(hx, hy);
                    else ctx.lineTo(hx, hy);
                }
                ctx.closePath();
                ctx.stroke();
            }
        }
    }

    // ============================================================
    // INIT & RESIZE
    // ============================================================
    function init() {
        canvas.width = canvas.offsetWidth * DPR;
        canvas.height = canvas.offsetHeight * DPR;
        ctx.scale(DPR, DPR);
        W = canvas.offsetWidth;
        H = canvas.offsetHeight;

        nodes = [];
        for (let i = 0; i < CFG.nodeCount; i++) nodes.push(new Node());

        flows = [];
        for (let i = 0; i < CFG.flowCount; i++) flows.push(new FlowDrop(true));

        initMatrix();
    }

    // ============================================================
    // MAIN LOOP
    // ============================================================
    function animate(t) {
        ctx.clearRect(0, 0, W, H);

        // Layer 1: Hex grid
        drawHexGrid();

        // Layer 2: Matrix rain
        drawMatrix();

        // Layer 3: Connections
        drawConnections();

        // Layer 4: Nodes
        for (const n of nodes) {
            n.update(t);
            n.draw();
        }

        // Layer 5: Liquid flow
        for (const f of flows) {
            f.update(t);
            f.draw();
        }

        animId = requestAnimationFrame(animate);
    }

    // Mouse
    const hero = document.getElementById('hero');
    hero.addEventListener('mousemove', (e) => {
        const r = hero.getBoundingClientRect();
        mouse.x = e.clientX - r.left;
        mouse.y = e.clientY - r.top;
    });
    hero.addEventListener('mouseleave', () => { mouse.x = -1000; mouse.y = -1000; });

    // Resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            cancelAnimationFrame(animId);
            init();
            animId = requestAnimationFrame(animate);
        }, 200);
    });

    init();
    animId = requestAnimationFrame(animate);

    // ============================================================
    // SCROLL REVEAL
    // ============================================================
    const revealEls = document.querySelectorAll('.reveal');
    const revealObs = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                revealObs.unobserve(e.target);
            }
        }),
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObs.observe(el));

    // ============================================================
    // NAV SCROLL
    // ============================================================
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });

    // ============================================================
    // MOBILE NAV
    // ============================================================
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            navToggle.textContent = navLinks.classList.contains('active') ? '[X]' : '[=]';
        });
        navLinks.querySelectorAll('a').forEach((a) => {
            a.addEventListener('click', () => {
                navLinks.classList.remove('active');
                navToggle.textContent = '[=]';
            });
        });
    }

    // ============================================================
    // COUNTER ANIMATION
    // ============================================================
    const statEls = document.querySelectorAll('.stat-value[data-count]');
    const counterObs = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
            if (e.isIntersecting) {
                animateCount(e.target, parseInt(e.target.dataset.count));
                counterObs.unobserve(e.target);
            }
        }),
        { threshold: 0.3 }
    );
    statEls.forEach((el) => counterObs.observe(el));

    function animateCount(el, target) {
        const dur = 2000;
        const start = performance.now();
        (function step(now) {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(eased * target) + (p >= 1 ? '+' : '');
            if (p < 1) requestAnimationFrame(step);
        })(start);
    }

    // ============================================================
    // SMOOTH SCROLL
    // ============================================================
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
        a.addEventListener('click', (e) => {
            const id = a.getAttribute('href');
            if (id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                const top = target.getBoundingClientRect().top + window.scrollY - 80;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ============================================================
    // PIPELINE STEP HOVER (neon dot glow)
    // ============================================================
    document.querySelectorAll('.pipeline-step').forEach((step) => {
        step.addEventListener('mouseenter', () => {
            const dot = step.querySelector('.pipeline-step-dot');
            if (dot) {
                dot.style.boxShadow = '0 0 15px rgba(232,163,23,0.8)';
                dot.style.transform = 'scale(1.4)';
                dot.style.transition = 'all 0.25s';
            }
        });
        step.addEventListener('mouseleave', () => {
            const dot = step.querySelector('.pipeline-step-dot');
            if (dot) {
                dot.style.boxShadow = '';
                dot.style.transform = 'scale(1)';
            }
        });
    });

    // ============================================================
    // TYPING EFFECT FOR HERO DESCRIPTION
    // ============================================================
    const heroDesc = document.querySelector('.hero-desc');
    if (heroDesc) {
        const originalText = heroDesc.textContent;
        const obs = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    heroDesc.textContent = '';
                    heroDesc.style.opacity = '1';
                    let i = 0;
                    const cursor = document.createElement('span');
                    cursor.textContent = '█';
                    cursor.style.color = 'var(--amber)';
                    cursor.style.animation = 'dotBlink 0.8s ease-in-out infinite';
                    heroDesc.appendChild(cursor);

                    function type() {
                        if (i < originalText.length) {
                            heroDesc.insertBefore(document.createTextNode(originalText[i]), cursor);
                            i++;
                            setTimeout(type, 18 + Math.random() * 12);
                        } else {
                            setTimeout(() => cursor.remove(), 2000);
                        }
                    }
                    type();
                    obs.unobserve(heroDesc);
                }
            });
        }, { threshold: 0.5 });
        obs.observe(heroDesc);
    }

})();
