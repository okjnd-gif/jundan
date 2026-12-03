// 1. Inisialisasi Lenis Smooth Scroll
        let lenisInstance = null;
        if (typeof Lenis !== 'undefined') {
            lenisInstance = new Lenis({
                duration: 1.45,
                easing: (t) => 1 - Math.pow(1 - t, 4),
                smoothWheel: true,
                wheelMultiplier: 0.92,
                touchMultiplier: 1.4,
            });
            function rafLenis(time) {
                lenisInstance.raf(time);
                requestAnimationFrame(rafLenis);
            }
            requestAnimationFrame(rafLenis);

            document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
                anchor.addEventListener('click', (e) => {
                    const targetId = anchor.getAttribute('href');
                    if (targetId && targetId.length > 1) {
                        const targetEl = document.querySelector(targetId);
                        if (targetEl) {
                            e.preventDefault();
                            lenisInstance.scrollTo(targetEl, { offset: 0 });
                        }
                    }
                });
            });
        }

        // 2. Animasi Entrance Pembuka
        function playSmoothEntrance() {
            const curtain = document.getElementById('entrance-curtain');
            const canvas4D = document.getElementById('spatial-4d-canvas');
            const heroItems = document.querySelectorAll('.hero-entrance-item');

            if (curtain) {
                setTimeout(() => {
                    curtain.style.opacity = '0';
                    curtain.style.transform = 'translateY(-100%)';
                }, 220);
            }
            if (canvas4D) {
                setTimeout(() => {
                    canvas4D.style.opacity = '0.78';
                }, 350);
            }
            heroItems.forEach((item, idx) => {
                setTimeout(() => {
                    item.classList.add('entered');
                }, 380 + idx * 95);
            });
        }

        // 3. Ruang 3D/4D Latar Belakang (Three.js)
        let wireframeMat = null;
        let innerMat = null;
        let particleMat = null;
        let currentThreeColor = new THREE.Color('#B89F5D');
        let targetThreeColor = new THREE.Color('#B89F5D');

        function initSpatial4DCanvas() {
            const canvas = document.getElementById('spatial-4d-canvas');
            if (!canvas || typeof THREE === 'undefined') return;

            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
            camera.position.z = 26;

            const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

            // Artefak Geometris Berlapis
            const outerGeo = new THREE.IcosahedronGeometry(9.5, 1);
            wireframeMat = new THREE.MeshBasicMaterial({
                color: currentThreeColor,
                wireframe: true,
                transparent: true,
                opacity: 0.16
            });
            const outerMesh = new THREE.Mesh(outerGeo, wireframeMat);
            scene.add(outerMesh);

            const innerGeo = new THREE.OctahedronGeometry(4.8, 0);
            innerMat = new THREE.MeshBasicMaterial({
                color: currentThreeColor,
                wireframe: true,
                transparent: true,
                opacity: 0.24
            });
            const innerMesh = new THREE.Mesh(innerGeo, innerMat);
            scene.add(innerMesh);

            // Partikel Cahaya Melayang
            const particleCount = 520;
            const positions = new Float32Array(particleCount * 3);
            for (let i = 0; i < particleCount * 3; i += 3) {
                positions[i] = (Math.random() - 0.5) * 65;
                positions[i + 1] = (Math.random() - 0.5) * 65;
                positions[i + 2] = (Math.random() - 0.5) * 55;
            }
            const particleGeo = new THREE.BufferGeometry();
            particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            particleMat = new THREE.PointsMaterial({
                color: currentThreeColor,
                size: 0.18,
                transparent: true,
                opacity: 0.55
            });
            const particles = new THREE.Points(particleGeo, particleMat);
            scene.add(particles);

            let pointerX = 0;
            let pointerY = 0;
            window.addEventListener('mousemove', (e) => {
                pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
                pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
            }, { passive: true });

            window.addEventListener('resize', () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            });

            function animate4D() {
                requestAnimationFrame(animate4D);
                currentThreeColor.lerp(targetThreeColor, 0.06);
                wireframeMat.color.copy(currentThreeColor);
                innerMat.color.copy(currentThreeColor);
                particleMat.color.copy(currentThreeColor);

                // Rotasi 4D berjalan mandiri dan tidak mengikuti scroll.
                const rotBoost = 1;
                outerMesh.rotation.y += 0.0018 * rotBoost;
                outerMesh.rotation.x += 0.001 * rotBoost;
                innerMesh.rotation.y -= 0.0032 * rotBoost;
                innerMesh.rotation.z += 0.002 * rotBoost;
                particles.rotation.y += 0.0008 * rotBoost;

                camera.position.x += (pointerX * 2.2 - camera.position.x) * 0.04;
                camera.position.y += (-pointerY * 2.2 - camera.position.y) * 0.04;
                camera.lookAt(scene.position);

                renderer.render(scene, camera);
            }
            animate4D();
        }
        // 4. Koreografi Animasi Scroll Kontinu, Portal Teks, Gambar & 4D

        function initContinuousScrollEffects() {
            const progressBar = document.getElementById('scroll-progress-bar');
            const roomIndicator = document.getElementById('active-room-indicator');
            const marqueeLeft = document.getElementById('marquee-left');
            const marqueeRight = document.getElementById('marquee-right');
            const spotlight = document.getElementById('ambient-spotlight');

            // Elemen Slide 02: Portal Teks ABOUT ME -> Tentang Kita -> Usap Kiri ke Desain
            const portalSection = document.getElementById('pengalaman-4k');
            const portalIntro = document.getElementById('portal-intro-layer');
            const portalTitle = document.getElementById('portal-zoom-title');
            const portalWhiteout = document.getElementById('portal-whiteout-layer');
            const portalExpLayer = document.getElementById('portal-experience-layer');
            const portalDesignReveal = document.getElementById('portal-design-reveal-layer');

            // Elemen Transisi Gambar Desain -> Langsung Hilang -> Video
            const diveSection = document.getElementById('portal-editing-dive');
            const diveFrame = document.getElementById('image-dive-frame');
            const divePhoto = document.getElementById('image-dive-photo');
            const diveCaption = document.getElementById('image-dive-caption');

            // Elemen Portal 4D -> Kolaborasi
            const fourDSection = document.getElementById('portal-4k-transition');
            const fourDCenterBadge = document.getElementById('k4-center-badge');
            const fourDHeroText = document.getElementById('k4-hero-text');

            const roomSections = Array.from(document.querySelectorAll('section[data-room]'));
            const themeHexMap = {
                ivory: '#B89F5D',
                amethyst: '#E879F9',
                sapphire: '#38BDF8',
                emerald: '#34D399',
                terracotta: '#FB923C'
            };

            let smoothPortalProgress = 0;
            let smoothDiveProgress = 0;
            let smooth4DProgress = 0;
            let currentActiveTheme = 'ivory';
            let pendingTheme = null;
            let themeChangeTimer = null;
            let currentActiveLabel = '01. PERKENALAN KURATOR';
            let marqueePosLeft = 0;
            let marqueePosRight = -50;
            let lastScrollY = window.scrollY;
            let scrollVelocity = 0;
            let mouseX = window.innerWidth / 2;
            let mouseY = window.innerHeight / 2;
            let spotX = mouseX;
            let spotY = mouseY;

            window.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
            }, { passive: true });

            function applyRoomTheme(theme, label) {
                if (theme && theme !== currentActiveTheme) {
                    // Fungsi ini dipanggil setiap frame; jangan reset timer selama
                    // tema yang menunggu masih sama, agar perubahan benar-benar terjadi.
                    if (pendingTheme !== theme) {
                        pendingTheme = theme;
                        clearTimeout(themeChangeTimer);
                        themeChangeTimer = setTimeout(() => {
                            if (!pendingTheme || pendingTheme === currentActiveTheme) return;

                            currentActiveTheme = pendingTheme;
                            if (themeHexMap[currentActiveTheme]) {
                                targetThreeColor.set(themeHexMap[currentActiveTheme]);
                            }
                            document.body.setAttribute('data-theme', currentActiveTheme);
                            pendingTheme = null;
                        }, 140);
                    }
                } else if (theme === currentActiveTheme) {
                    pendingTheme = null;
                    clearTimeout(themeChangeTimer);
                }
                if (label && label !== currentActiveLabel && roomIndicator) {
                    currentActiveLabel = label;
                    roomIndicator.textContent = label;
                }
            }

            function smoothstep(min, max, value) {
                const x = Math.max(0, Math.min(1, (value - min) / (max - min)));
                return x * x * (3 - 2 * x);
            }

            function updateScrollChoreography() {
                const currentY = window.scrollY;
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                const scrollPercent = docHeight > 0 ? Math.min(100, Math.max(0, (currentY / docHeight) * 100)) : 0;
                if (progressBar) {
                    progressBar.style.width = `${scrollPercent}%`;
                }

                scrollVelocity += ((currentY - lastScrollY) - scrollVelocity) * 0.14;
                lastScrollY = currentY;

                // Deteksi ruangan aktif
                const triggerY = window.innerHeight * 0.45;
                let matchedSection = roomSections[0];
                for (let i = 0; i < roomSections.length; i++) {
                    const rect = roomSections[i].getBoundingClientRect();
                    if (rect.top <= triggerY && rect.bottom >= triggerY) {
                        matchedSection = roomSections[i];
                        break;
                    }
                }

                // A. Portal Teks ABOUT ME -> Putih Polos -> Tentang Kita -> Usap Kiri ke Desain
                let portalProg = 0;
                if (portalSection && portalIntro && portalTitle && portalWhiteout && portalExpLayer) {
                    const rect = portalSection.getBoundingClientRect();
                    const scrollableDist = rect.height - window.innerHeight;
                    const rawProg = scrollableDist > 0 ? Math.min(1, Math.max(0, -rect.top / scrollableDist)) : 0;
                    smoothPortalProgress += (rawProg - smoothPortalProgress) * 0.2;
                    portalProg = smoothPortalProgress;

                    // Fase 1 (0 -> 0.30): zoom terkontrol, lalu teks memudar sebelum
                    // membesar melewati batas layar agar tidak tampak terpotong.
                    const zoomT = Math.min(1, portalProg / 0.30);
                    const scaleVal = 1 + Math.pow(zoomT, 2.1) * 13;
                    const titleFadeOut = 1 - smoothstep(0.075, 0.17, portalProg);

                    // Reset penuh saat kembali ke awal Slide 2 agar tidak meninggalkan
                    // transform zoom ekstrem yang tampil sebagai garis-garis huruf.
                    if (portalProg < 0.035) {
                        portalTitle.style.transform = 'translate3d(0, 0, 0) scale(1)';
                        portalTitle.style.opacity = '1';
                    } else {
                        portalTitle.style.transform = `translate3d(0,0,0) scale(${scaleVal})`;
                        portalTitle.style.opacity = titleFadeOut.toFixed(3);
                    }
                    portalIntro.style.opacity = (1 - smoothstep(0.18, 0.27, portalProg)).toFixed(3);

                    // Lapisan putih menutup transisi teks, lalu membuka konten berikutnya.
                    let whiteAlpha = 0;
                    if (portalProg >= 0.12 && portalProg <= 0.32) {
                        whiteAlpha = smoothstep(0.12, 0.27, portalProg);
                    } else if (portalProg > 0.32 && portalProg <= 0.46) {
                        whiteAlpha = 1 - smoothstep(0.32, 0.46, portalProg);
                    }
                    portalWhiteout.style.opacity = whiteAlpha.toFixed(3);

                    // Fase 2 (0.35 -> 0.68): Tampilkan Tentang Kita, lalu Fase 3 (0.68 -> 1.0): Usap ke Kiri
                    if (portalProg >= 0.34) {
                        portalExpLayer.style.visibility = 'visible';
                        const expFadeIn = smoothstep(0.38, 0.50, portalProg);
                        const wipeLeftT = smoothstep(0.66, 0.98, portalProg);
                        const translateX = -wipeLeftT * 108;

                        portalExpLayer.style.opacity = (expFadeIn * (1 - wipeLeftT * 0.35)).toFixed(3);
                        portalExpLayer.style.transform = `translate3d(${translateX}%, 0, 0)`;

                        if (portalDesignReveal) {
                            portalDesignReveal.style.opacity = wipeLeftT.toFixed(3);
                            portalDesignReveal.style.transform = `translate3d(0,0,0) scale(${0.92 + wipeLeftT * 0.08})`;
                        }
                    } else {
                        portalExpLayer.style.opacity = '0';
                        portalExpLayer.style.visibility = 'hidden';
                        portalExpLayer.style.transform = 'translate3d(0, 0, 0)';
                        if (portalDesignReveal) {
                            portalDesignReveal.style.opacity = '0';
                        }
                    }
                }

                // B. Transisi Zoom Masuk ke Gambar Desain -> Langsung Hilang -> Video
                if (diveSection && diveFrame && divePhoto) {
                    const rect = diveSection.getBoundingClientRect();
                    const scrollableDist = rect.height - window.innerHeight;
                    const rawDive = scrollableDist > 0 ? Math.min(1, Math.max(0, -rect.top / scrollableDist)) : 0;
                    smoothDiveProgress += (rawDive - smoothDiveProgress) * 0.15;
                    const dProg = smoothDiveProgress;

                    // Zoom masuk langsung (0 -> 0.72), lalu langsung menghilang (0.62 -> 0.88) agar tidak tertahan
                    const zoomScale = 1 + Math.pow(dProg, 1.65) * 3.4;
                    const frameFadeOut = 1 - smoothstep(0.58, 0.86, dProg);

                    if (frameFadeOut <= 0.01) {
                        diveFrame.style.opacity = '0';
                        diveFrame.style.visibility = 'hidden';
                    } else {
                        diveFrame.style.visibility = 'visible';
                        diveFrame.style.opacity = frameFadeOut.toFixed(3);
                        diveFrame.style.transform = `translate3d(0,0,0) scale(${zoomScale})`;
                        divePhoto.style.transform = `scale(${1 + dProg * 0.35})`;
                    }

                    if (diveCaption) {
                        const capFade = 1 - smoothstep(0.18, 0.45, dProg);
                        diveCaption.style.opacity = capFade.toFixed(3);
                        diveCaption.style.transform = `translate3d(0, ${-dProg * 36}px, 0)`;
                    }
                }

                // C. Portal 4D -> Kolaborasi
                if (fourDSection && fourDCenterBadge && fourDHeroText) {
                    const rect = fourDSection.getBoundingClientRect();
                    const scrollableDist = Math.max(1, rect.height - window.innerHeight);
                    const entryOffset = window.innerHeight * 0.45;
                    const rawGal = Math.min(1, Math.max(0, (entryOffset - rect.top) / (scrollableDist + entryOffset)));
                    smooth4DProgress += (rawGal - smooth4DProgress) * 0.16;
                    const gProg = smooth4DProgress;

                    // Kamera dan teks meluncur mulus masuk ke dalam galaksi
                    const flyScale = 0.88 + Math.pow(gProg, 1.5) * 5.2;
                    const badgeFade = gProg < 0.12
                        ? smoothstep(0.0, 0.12, gProg)
                        : 1 - smoothstep(0.55, 0.86, gProg);

                    fourDCenterBadge.style.opacity = badgeFade.toFixed(3);
                    fourDCenterBadge.style.transform = `translate3d(0,0,0) scale(${flyScale})`;

                    // Galaksi tetap menjadi latar utama selama masuk, lalu perlahan
                    // tertarik ke inti sebelum berpindah ke slide berikutnya.
                } else {
                }

                // Sinkronisasi tema warna antar ruangan
                if (matchedSection) {
                    const secId = matchedSection.id;
                    const roomLabel = matchedSection.getAttribute('data-room');
                    const roomTheme = matchedSection.getAttribute('data-theme') || 'ivory';

                    if (secId === 'pengalaman-4k') {
                        if (portalProg < 0.34) {
                            applyRoomTheme('ivory', '01. PERKENALAN KURATOR', false);
                        } else if (portalProg >= 0.78) {
                            applyRoomTheme('sapphire', '03. KOLEKSI DESAIN', false);
                        } else {
                            const insideWhite = portalProg >= 0.33 && portalProg <= 0.38;
                            applyRoomTheme('amethyst', roomLabel, insideWhite);
                        }
                    } else {
                        applyRoomTheme(roomTheme, roomLabel, false);
                    }
                }

                // Animasi Marquee Kinetik
                const speedFactor = 0.045 + Math.min(0.45, Math.abs(scrollVelocity) * 0.012);
                marqueePosLeft -= speedFactor;
                marqueePosRight += speedFactor;
                if (marqueePosLeft <= -50) marqueePosLeft = 0;
                if (marqueePosRight >= 0) marqueePosRight = -50;

                if (marqueeLeft) marqueeLeft.style.transform = `translate3d(${marqueePosLeft}%, 0, 0)`;
                if (marqueeRight) marqueeRight.style.transform = `translate3d(${marqueePosRight}%, 0, 0)`;

                // Ambient Spotlight halus
                spotX += (mouseX - spotX) * 0.08;
                spotY += (mouseY - spotY) * 0.08;
                if (spotlight) {
                    spotlight.style.background = `radial-gradient(560px circle at ${spotX}px ${spotY}px, var(--accent-glow), transparent 72%)`;
                }

                requestAnimationFrame(updateScrollChoreography);
            }
            requestAnimationFrame(updateScrollChoreography);
        }

        // 6. Observer Reveal & Efek 3D Tilt pada Kartu
        function initRevealAndTilt() {
            const revealEls = document.querySelectorAll('.reveal-item, .art-frame-reveal, .gold-rule-draw');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                    }
                });
            }, { threshold: 0.14 });

            revealEls.forEach((el) => observer.observe(el));

            // 3D Tilt interaktif pada bingkai karya
            document.querySelectorAll('.tilt-card').forEach((card) => {
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const rotateY = ((x / rect.width) - 0.5) * 9;
                    const rotateX = (0.5 - (y / rect.height)) * 9;
                    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
                    card.style.setProperty('--glare-x', `${(x / rect.width) * 100}%`);
                    card.style.setProperty('--glare-y', `${(y / rect.height) * 100}%`);
                });
                card.addEventListener('mouseleave', () => {
                    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
                });
            });
        }

        // 7. Filter Kategori, Modal Detail Plakat, Before/After Slider & Meja Informasi
        function initGalleryInteractions() {
            // Mobile Menu Toggle
            const mobileMenuBtn = document.getElementById('mobile-menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');
            if (mobileMenuBtn && mobileMenu) {
                mobileMenuBtn.addEventListener('click', () => {
                    mobileMenu.classList.toggle('hidden');
                });
                document.querySelectorAll('.mobile-nav-link').forEach((link) => {
                    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
                });
            }

            // Filter Kategori Koleksi Desain
            const filterBtns = document.querySelectorAll('.filter-btn');
            const getExhibitCards = () => document.querySelectorAll('.exhibit-card, .collection-card');
            filterBtns.forEach((btn) => {
                btn.addEventListener('click', () => {
                    const filter = btn.getAttribute('data-filter');
                    filterBtns.forEach((b) => {
                        b.classList.remove('active', 'bg-gallery-ink', 'text-gallery-bg', 'border-gallery-ink');
                        b.classList.add('bg-gallery-card', 'text-gallery-ink', 'border-gallery-border');
                    });
                    btn.classList.add('active', 'bg-gallery-ink', 'text-gallery-bg', 'border-gallery-ink');
                    btn.classList.remove('bg-gallery-card', 'border-gallery-border');

                    getExhibitCards().forEach((card) => {
                        const cat = card.getAttribute('data-category');
                        if (filter === 'all' || cat === filter) {
                            card.style.display = '';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            });

            // Modal Plakat Detail Karya
            const modal = document.getElementById('exhibit-modal');
            const closeModalBtn = document.getElementById('close-modal-btn');
            const collectionGrid = document.getElementById('collection-grid');
            const openExhibitModal = (card) => {
                    if (!modal) return;
                    document.getElementById('modal-exhibit-id').textContent = card.dataset.id || '';
                    document.getElementById('modal-title').textContent = card.dataset.title || '';
                    document.getElementById('modal-image').src = card.dataset.image || '';
                    document.getElementById('modal-year').textContent = card.dataset.year || '';
                    document.getElementById('modal-client').textContent = card.dataset.client || '';
                    document.getElementById('modal-medium').textContent = card.dataset.medium || '';
                    document.getElementById('modal-background').textContent = card.dataset.background || '';
                    document.getElementById('modal-process').textContent = card.dataset.process || '';
                    document.getElementById('modal-impact').textContent = card.dataset.impact || '';

                    modal.classList.remove('hidden');
                    modal.classList.add('flex');
            };
            collectionGrid?.addEventListener('click', (event) => {
                const card = event.target.closest('.exhibit-card, .collection-card');
                if (card) openExhibitModal(card);
            });

            if (closeModalBtn && modal) {
                closeModalBtn.addEventListener('click', () => {
                    modal.classList.add('hidden');
                    modal.classList.remove('flex');
                });
                modal.addEventListener('click', (e) => {
                    if (e.target === modal) {
                        modal.classList.add('hidden');
                        modal.classList.remove('flex');
                    }
                });
            }

            // Interactive Before/After Comparison Slider
            const compContainer = document.getElementById('comparison-container');
            const beforeLayer = document.getElementById('comparison-before-layer');
            const beforeImg = document.getElementById('comparison-before-img');
            const sliderHandle = document.getElementById('comparison-handle');

            function syncBeforeImageWidth() {
                if (compContainer && beforeImg) {
                    beforeImg.style.width = `${compContainer.offsetWidth}px`;
                }
            }
            syncBeforeImageWidth();
            window.addEventListener('resize', syncBeforeImageWidth);

            let isDragging = false;
            function updateSliderPosition(clientX) {
                if (!compContainer || !beforeLayer || !sliderHandle) return;
                const rect = compContainer.getBoundingClientRect();
                const pct = Math.min(96, Math.max(4, ((clientX - rect.left) / rect.width) * 100));
                beforeLayer.style.width = `${pct}%`;
                sliderHandle.style.left = `${pct}%`;
            }

            if (compContainer) {
                compContainer.addEventListener('mousedown', (e) => {
                    isDragging = true;
                    updateSliderPosition(e.clientX);
                });
                window.addEventListener('mousemove', (e) => {
                    if (isDragging) updateSliderPosition(e.clientX);
                });
                window.addEventListener('mouseup', () => { isDragging = false; });

                compContainer.addEventListener('touchstart', (e) => {
                    isDragging = true;
                    if (e.touches[0]) updateSliderPosition(e.touches[0].clientX);
                }, { passive: true });
                window.addEventListener('touchmove', (e) => {
                    if (isDragging && e.touches[0]) updateSliderPosition(e.touches[0].clientX);
                }, { passive: true });
                window.addEventListener('touchend', () => { isDragging = false; });
            }

            // Toast Helper
            function showToast(msg) {
                const toast = document.getElementById('museum-toast');
                const toastText = document.getElementById('museum-toast-text');
                if (!toast || !toastText) return;
                toastText.textContent = msg;
                toast.classList.remove('translate-y-24', 'opacity-0');
                setTimeout(() => {
                    toast.classList.add('translate-y-24', 'opacity-0');
                }, 3200);
            }

            // Salin Email Kurator
            const copyEmailBtn = document.getElementById('copy-email-btn');
            if (copyEmailBtn) {
                copyEmailBtn.addEventListener('click', () => {
                    const email = document.getElementById('curator-email-text')?.textContent || 'kurator@thearchive.id';
                    const tempInput = document.createElement('input');
                    tempInput.value = email;
                    document.body.appendChild(tempInput);
                    tempInput.select();
                    document.execCommand('copy');
                    document.body.removeChild(tempInput);
                    showToast('Alamat email kurator berhasil disalin ke papan klip.');
                });
            }

            // Buku Tamu & Formulir Kolaborasi
            const guestbookForm = document.getElementById('guestbook-form');
            if (guestbookForm) {
                guestbookForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const name = document.getElementById('visitor-name')?.value || 'Pengunjung';
                    showToast(`Terima kasih, ${name}. Catatan kolaborasi Anda telah tersimpan di arsip kurator.`);
                    guestbookForm.reset();
                });
            }
        }

        // Kartu koleksi mengikuti gambar yang diunggah dan disimpan di browser ini.
        function initUploadedCollection() {
            const grid = document.getElementById('collection-grid');
            const upload = document.getElementById('collection-upload');
            if (!grid || !upload) return;
            const key = 'the-archive-collection-v1';
            const defaultWorks = [
                { title: 'Hygiene HUB', image: './uploads/desain/Hygiene%20HUB.png', category: 'graphic', year: new Date().getFullYear(), medium: 'Graphic Design', description: 'Karya desain Hygiene HUB.' },
                { title: 'LINE OC 1', image: './uploads/desain/LINE%20OC%201.png', category: 'graphic', year: new Date().getFullYear(), medium: 'Graphic Design', description: 'Karya desain LINE OC 1.' },
                { title: 'MAPS MICOTOPIA', image: './uploads/desain/MAPS%20MICOTOPIA.jpeg', category: 'graphic', year: new Date().getFullYear(), medium: 'Graphic Design', description: 'Karya desain Maps Micotopia.' },
                { title: 'Selecta', image: './uploads/desain/Selecta.jpeg', category: 'graphic', year: new Date().getFullYear(), medium: 'Graphic Design', description: 'Karya desain Selecta.' }
            ];
            let works;
            try { works = JSON.parse(localStorage.getItem(key) || 'null'); } catch (_) { works = null; }
            if (!Array.isArray(works) || works.some((work) => !work.image || work.image.includes('1..png'))) {
                works = defaultWorks;
                localStorage.setItem(key, JSON.stringify(defaultWorks));
            }
            const render = () => {
                grid.innerHTML = '';
                works.forEach((work, index) => {
                    const card = document.createElement('article');
                    card.className = `collection-card museum-frame rounded-3xl overflow-hidden group ${index % 2 ? 'from-right' : 'from-left'}`;
                    card.dataset.category = work.category;
                    card.dataset.id = `KARYA ${String(index + 1).padStart(2, '0')}`;
                    card.dataset.title = work.title;
                    card.dataset.year = work.year;
                    card.dataset.image = work.image;
                    card.dataset.medium = work.medium || 'Karya unggahan';
                    card.dataset.client = 'Koleksi unggahan';
                    card.dataset.background = work.description || 'Karya visual yang diunggah ke koleksi.';
                    card.dataset.process = 'Ditampilkan sesuai file yang Anda unggah.';
                    card.dataset.impact = 'Koleksi pribadi.';
                    card.innerHTML = `<div class="flex items-center justify-between font-mono text-[10px] tracking-widest uppercase text-gallery-gold mb-4"><span>KARYA ${String(index + 1).padStart(2, '0')}</span><span class="px-3 py-1 rounded-full border border-gallery-border">${work.category} · ${work.year}</span></div><div class="aspect-[16/10] rounded-2xl overflow-hidden bg-gallery-surface mb-5 border border-gallery-border"><img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt=""></div><h3 class="font-serif text-2xl sm:text-3xl font-bold text-gallery-ink mb-2"></h3><p class="text-xs sm:text-sm text-gallery-muted leading-relaxed mb-5"></p><div class="pt-4 border-t border-gallery-border flex items-center font-mono text-[11px] uppercase text-gallery-muted"><span></span></div>`;
                    card.querySelector('img').src = work.image;
                    card.querySelector('img').alt = work.title;
                    card.querySelector('h3').textContent = work.title;
                    card.querySelector('p').textContent = work.description || 'Karya visual pilihan.';
                    card.querySelector('.pt-4 span').textContent = work.medium || work.category;
                    grid.appendChild(card);
                });
                const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
                    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
                }), { threshold: 0.12 });
                grid.querySelectorAll('.collection-card').forEach((card) => observer.observe(card));
            };
            upload.addEventListener('change', async () => {
                const selectedFiles = [...(upload.files || [])].filter((file) => file.type.startsWith('image/'));
                if (!selectedFiles.length) return;
                works = [];
                for (const file of selectedFiles) {
                    const image = await new Promise((resolve) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.readAsDataURL(file); });
                    works.unshift({ title: file.name.replace(/\.[^.]+$/, ''), image, category: 'graphic', year: new Date().getFullYear(), medium: 'Karya unggahan', description: 'Karya visual pilihan.' });
                }
                try { localStorage.setItem(key, JSON.stringify(works)); } catch (_) { alert('Gambar terlalu besar untuk penyimpanan browser. Gunakan file yang lebih kecil.'); }
                render(); upload.value = '';
            });
            render();
        }

        // Jalankan seluruh modul setelah halaman siap
        window.addEventListener('load', () => {
            playSmoothEntrance();
            initSpatial4DCanvas();
            initContinuousScrollEffects();
            initRevealAndTilt();
            initGalleryInteractions();
            initUploadedCollection();
        });
