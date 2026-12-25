document.addEventListener('DOMContentLoaded', () => {
    initLayout();
    initMobileMenu();

    // Determine current page and initialize specific logic
    const path = window.location.pathname;
    if (path === '/' || path.endsWith('index.html')) {
        loadHomeData();
    } else if (path.endsWith('about.html')) {
        loadTeamData();
        initHistoryModal();
    } else if (path.endsWith('newsletters.html')) {
        loadNewslettersData();
    } else if (path.endsWith('what-we-do.html')) {
        loadWhatWeDoData();
    } else if (path.endsWith('contact.html')) {
        initContactForm();
    }
});

function initLayout() {
    const navbarHtml = `
        <nav class="bg-white shadow-md w-full z-50 fixed top-0 left-0">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center py-4">
                    <div class="flex">
                        <div class="flex-shrink-0 flex items-center">
                            <a href="/" class="flex items-center">
                                <img src="/images/logo.png" alt="Satyam Grama Sangham Logo" class="h-24 w-auto">
                            </a>
                        </div>
                    </div>
                    <div class="hidden md:ml-6 md:flex md:items-center md:space-x-6">
                        <a href="index.html" class="nav-link text-gray-700 hover:text-brand-primary px-3 py-2 rounded-md text-lg font-medium transition-colors">Home</a>
                        <a href="about.html" class="nav-link text-gray-700 hover:text-brand-primary px-3 py-2 rounded-md text-lg font-medium transition-colors">About Us</a>
                        <a href="what-we-do.html" class="nav-link text-gray-700 hover:text-brand-primary px-3 py-2 rounded-md text-lg font-medium transition-colors">What We Do</a>
                        <a href="newsletters.html" class="nav-link text-gray-700 hover:text-brand-primary px-3 py-2 rounded-md text-lg font-medium transition-colors">Newsletter</a>
                        <a href="contact.html" class="nav-link text-gray-700 hover:text-brand-primary px-3 py-2 rounded-md text-lg font-medium transition-colors">Contact Us</a>
                    </div>
                    <div class="flex items-center md:hidden">
                        <button id="mobile-menu-btn" class="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-primary" aria-expanded="false">
                            <span class="sr-only">Open main menu</span>
                            <svg class="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            <div id="mobile-menu" class="md:hidden hidden bg-white shadow-inner">
                <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    <a href="index.html" class="block px-3 py-2 rounded-md text-lg font-medium text-gray-700 hover:text-brand-primary hover:bg-gray-50">Home</a>
                    <a href="about.html" class="block px-3 py-2 rounded-md text-lg font-medium text-gray-700 hover:text-brand-primary hover:bg-gray-50">About Us</a>
                    <a href="what-we-do.html" class="block px-3 py-2 rounded-md text-lg font-medium text-gray-700 hover:text-brand-primary hover:bg-gray-50">What We Do</a>
                    <a href="newsletters.html" class="block px-3 py-2 rounded-md text-lg font-medium text-gray-700 hover:text-brand-primary hover:bg-gray-50">Newsletter</a>
                    <a href="contact.html" class="block px-3 py-2 rounded-md text-lg font-medium text-gray-700 hover:text-brand-primary hover:bg-gray-50">Contact Us</a>
                </div>
            </div>
        </nav>
    `;

    const footerHtml = `
        <footer class="bg-brand-dark text-white pt-12 pb-8 mt-12">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                    <h3 class="text-xl font-bold mb-4 text-brand-accent">Satyam Grama Sangham</h3>
                    <p class="text-gray-400 text-sm">Empowering rural communities through education, health, and sustainable development since 2005.</p>
                </div>
                <div>
                    <h3 class="text-xl font-bold mb-4">Quick Links</h3>
                    <ul class="space-y-2 text-sm text-gray-400">
                        <li><a href="about.html" class="hover:text-white transition-colors">About Us</a></li>
                        <li><a href="what-we-do.html" class="hover:text-white transition-colors">What We Do</a></li>
                        <li><a href="newsletters.html" class="hover:text-white transition-colors">Newsletter</a></li>
                        <li><a href="contact.html" class="hover:text-white transition-colors">Contact Us</a></li>
                    </ul>
                </div>
                <div>
                    <h3 class="text-xl font-bold mb-4">Contact</h3>
                    <ul class="space-y-2 text-sm text-gray-400">
                        <li>📍 123 Rural Development Marg, Village District, State 123456</li>
                        <li>📞 +91 98765 43210</li>
                        <li>✉️ contact@satyamgramasangham.org</li>
                    </ul>
                </div>
            </div>
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-8 border-t border-gray-700 text-sm text-center text-gray-400">
                &copy; ${new Date().getFullYear()} Satyam Grama Sangham. All rights reserved.
            </div>
        </footer>
    `;

    const header = document.querySelector('header');
    if (header) header.innerHTML = navbarHtml;

    const footer = document.querySelector('footer');
    if (!footer) {
        document.body.insertAdjacentHTML('beforeend', footerHtml);
    } else {
        footer.outerHTML = footerHtml;
    }

    // Highlight current nav link
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === path) {
            link.classList.add('text-brand-primary', 'font-bold');
            link.classList.remove('text-gray-700');
        }
    });
}

function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    if (btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });
    }
}

async function fetchSiteData() {
    try {
        const response = await fetch('/api/data');
        if (!response.ok) throw new Error('Failed to fetch data');
        return await response.json();
    } catch (error) {
        console.error('Error loading data:', error);
        return null;
    }
}

async function loadHomeData() {
    const data = await fetchSiteData();
    if (!data) return;

    // 1. Load Carousel
    const carouselContainer = document.getElementById('carousel-inner');
    const carouselIndicators = document.getElementById('carousel-indicators');
    if (carouselContainer && data.carousel) {
        let itemsHtml = '';
        let indicatorsHtml = '';
        data.carousel.forEach((item, index) => {
            const activeClass = index === 0 ? 'block' : 'hidden';
            const dotClass = index === 0 ? 'bg-white' : 'bg-white/50';
            
            itemsHtml += `
                <div class="carousel-item ${activeClass} relative w-full h-96 md:h-[32rem] transition-opacity duration-500 ease-in-out">
                    <img src="${item.url}" class="w-full h-full object-cover" alt="Slide ${index + 1}">
                    <div class="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <h2 class="text-white text-3xl md:text-5xl font-bold text-center px-4 drop-shadow-lg">${item.caption}</h2>
                    </div>
                </div>
            `;
            indicatorsHtml += `<button class="w-3 h-3 rounded-full ${dotClass} mx-1 focus:outline-none" data-slide="${index}"></button>`;
        });
        carouselContainer.innerHTML = itemsHtml;
        carouselIndicators.innerHTML = indicatorsHtml;

        // Init simple carousel logic
        let currentSlide = 0;
        const items = carouselContainer.querySelectorAll('.carousel-item');
        const dots = carouselIndicators.querySelectorAll('button');
        
        const showSlide = (index) => {
            items.forEach(i => i.classList.replace('block', 'hidden'));
            dots.forEach(d => d.classList.replace('bg-white', 'bg-white/50'));
            items[index].classList.replace('hidden', 'block');
            dots[index].classList.replace('bg-white/50', 'bg-white');
        };

        setInterval(() => {
            currentSlide = (currentSlide + 1) % items.length;
            showSlide(currentSlide);
        }, 5000);

        dots.forEach((dot, idx) => {
            dot.addEventListener('click', () => {
                currentSlide = idx;
                showSlide(currentSlide);
            });
        });
    }

    // 2. Load News
    const newsContainer = document.getElementById('news-container');
    if (newsContainer && data.news) {
        const topNews = data.news.slice(0, 3);
        let newsHtml = '';
        topNews.forEach(item => {
            newsHtml += `
                <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                    <span class="text-sm text-brand-secondary font-semibold mb-2 block">${new Date(item.date).toLocaleDateString()}</span>
                    <h3 class="text-xl font-bold text-gray-900 mb-3">${item.title}</h3>
                    <p class="text-gray-600">${item.content}</p>
                </div>
            `;
        });
        newsContainer.innerHTML = newsHtml;
    }
}

async function loadTeamData() {
    const data = await fetchSiteData();
    if (!data || !data.team) return;

    const sliderTrack = document.getElementById('team-slider-track');
    const gridContainer = document.getElementById('team-grid-container');
    const toggleContainer = document.getElementById('team-toggle-container');
    const toggleBtn = document.getElementById('toggle-team-view-btn');
    const prevBtn = document.getElementById('team-prev-btn');
    const nextBtn = document.getElementById('team-next-btn');

    if (sliderTrack && gridContainer) {
        // 1. Render Slider View (Top 4 Members)
        const top4 = data.team.slice(0, 4);
        let sliderHtml = '';
        top4.forEach(member => {
            sliderHtml += `
                <div class="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)] flex-shrink-0 bg-white rounded-xl shadow-sm overflow-hidden text-center hover:shadow-lg transition-all border border-gray-100 flex flex-col justify-between">
                    <div>
                        <img src="${member.photo}" alt="${member.name}" class="w-full h-64 object-cover">
                        <div class="p-6">
                            <h3 class="text-xl font-bold text-gray-900">${member.name}</h3>
                            <p class="text-brand-secondary font-medium mt-1">${member.role}</p>
                        </div>
                    </div>
                </div>
            `;
        });
        sliderTrack.innerHTML = sliderHtml;

        // 2. Render Grid View (All Members)
        let gridHtml = '';
        data.team.forEach(member => {
            gridHtml += `
                <div class="bg-white rounded-xl shadow-sm overflow-hidden text-center hover:shadow-lg transition-all border border-gray-100 flex flex-col justify-between">
                    <div>
                        <img src="${member.photo}" alt="${member.name}" class="w-full h-64 object-cover">
                        <div class="p-6">
                            <h3 class="text-xl font-bold text-gray-900">${member.name}</h3>
                            <p class="text-brand-secondary font-medium mt-1">${member.role}</p>
                        </div>
                    </div>
                </div>
            `;
        });
        gridContainer.innerHTML = gridHtml;

        // 3. Setup Carousel Slider Logic
        let teamIndex = 0;
        function getVisibleCardsCount() {
            if (window.innerWidth >= 1280) return 4;
            if (window.innerWidth >= 1024) return 3;
            if (window.innerWidth >= 768) return 2;
            return 1;
        }

        function updateTeamSlider() {
            const visibleCards = getVisibleCardsCount();
            const totalCards = top4.length;
            const maxIndex = Math.max(0, totalCards - visibleCards);
            
            if (teamIndex > maxIndex) {
                teamIndex = maxIndex;
            }

            const cardWidthPercent = 100 / visibleCards;
            sliderTrack.style.transform = `translateX(-${teamIndex * cardWidthPercent}%)`;

            if (prevBtn && nextBtn) {
                if (maxIndex === 0) {
                    prevBtn.classList.add('hidden');
                    nextBtn.classList.add('hidden');
                } else {
                    prevBtn.classList.remove('hidden');
                    nextBtn.classList.remove('hidden');
                    
                    prevBtn.disabled = (teamIndex === 0);
                    prevBtn.style.opacity = (teamIndex === 0) ? '0.4' : '1';
                    prevBtn.style.cursor = (teamIndex === 0) ? 'default' : 'pointer';

                    nextBtn.disabled = (teamIndex === maxIndex);
                    nextBtn.style.opacity = (teamIndex === maxIndex) ? '0.4' : '1';
                    nextBtn.style.cursor = (teamIndex === maxIndex) ? 'default' : 'pointer';
                }
            }
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (teamIndex > 0) {
                    teamIndex--;
                    updateTeamSlider();
                }
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                const visibleCards = getVisibleCardsCount();
                if (teamIndex < top4.length - visibleCards) {
                    teamIndex++;
                    updateTeamSlider();
                }
            });
        }

        // Initialize and bind window resize
        updateTeamSlider();
        window.addEventListener('resize', updateTeamSlider);

        // 4. Toggle Show All Button View
        if (data.team.length > 4 && toggleContainer && toggleBtn) {
            toggleContainer.classList.remove('hidden');
            
            let isGridView = false;
            toggleBtn.addEventListener('click', () => {
                isGridView = !isGridView;
                const sliderWrapper = document.getElementById('team-slider-wrapper');
                
                if (isGridView) {
                    sliderWrapper.classList.add('hidden');
                    gridContainer.classList.remove('hidden');
                    toggleBtn.innerHTML = `
                        <span>Show Less</span>
                        <svg class="w-5 h-5 transform rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                    `;
                } else {
                    sliderWrapper.classList.remove('hidden');
                    gridContainer.classList.add('hidden');
                    toggleBtn.innerHTML = `
                        <span>See All Members</span>
                        <svg class="w-5 h-5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                    `;
                    teamIndex = 0; // Reset index to beginning
                    updateTeamSlider();
                }
            });
        }
    }

    const certContainer = document.getElementById('certificates-container');
    if (certContainer && data.certificates) {
        let certHtml = '';
        data.certificates.forEach(cert => {
            certHtml += `
                <a href="${cert.image}" target="_blank" class="block bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-lg transition-all border border-gray-200">
                    <div class="aspect-[3/4] w-full bg-gray-100 rounded-lg overflow-hidden mb-4 flex items-center justify-center p-2">
                        <img src="${cert.image}" alt="${cert.title}" class="w-full h-full object-contain">
                    </div>
                    <h3 class="text-center font-bold text-brand-primary">${cert.title}</h3>
                </a>
            `;
        });
        certContainer.innerHTML = certHtml;
    }
}

async function loadNewslettersData() {
    try {
        const response = await fetch('/api/newsletters');
        if (!response.ok) throw new Error('Failed to fetch newsletters');
        const newsletters = await response.json();
        
        const container = document.getElementById('newsletters-container');
        if (container) {
            if (!newsletters || newsletters.length === 0) {
                container.innerHTML = `
                    <div class="text-center py-12">
                        <p class="text-gray-500 text-lg">No newsletters found. Check back later!</p>
                    </div>
                `;
                return;
            }
            
            // Helper to get year
            const getYear = (monthYear) => {
                const parts = monthYear.trim().split(/\s+/);
                return parts[parts.length - 1];
            };

            // Group by year
            const newslettersByYear = {};
            newsletters.forEach(item => {
                const year = getYear(item.monthYear);
                if (!newslettersByYear[year]) {
                    newslettersByYear[year] = [];
                }
                newslettersByYear[year].push(item);
            });

            // Sort years descending
            const sortedYears = Object.keys(newslettersByYear).sort((a, b) => b - a);
            let activeYear = sortedYears[0];

            // Render container skeleton: Tabs bar + List container
            container.className = "max-w-4xl mx-auto px-4"; // Override grid class
            container.innerHTML = `
                <!-- Horizontal Tabs Stacking -->
                <div class="flex justify-center border-b border-gray-200 mb-10">
                    <div id="newsletter-tabs-track" class="flex flex-wrap gap-4 -mb-px pb-3 justify-center">
                        <!-- Year tabs inserted dynamically -->
                    </div>
                </div>

                <!-- Vertical List of Newsletters -->
                <div id="newsletter-vertical-list" class="flex flex-col gap-5 transition-opacity duration-300 opacity-100">
                    <!-- Newsletter list elements -->
                </div>
            `;

            const tabsTrack = document.getElementById('newsletter-tabs-track');
            const listContainer = document.getElementById('newsletter-vertical-list');

            function renderTabs() {
                if (!tabsTrack) return;
                let tabsHtml = '';
                sortedYears.forEach(year => {
                    const isActive = year === activeYear;
                    const activeClasses = "bg-brand-secondary text-white border-brand-secondary shadow-md hover:bg-green-700";
                    const inactiveClasses = "bg-white text-gray-600 hover:text-brand-secondary border-gray-200 hover:border-gray-300 hover:bg-gray-50";
                    
                    tabsHtml += `
                        <button data-year="${year}" class="year-tab px-6 py-2.5 rounded-full font-bold text-sm transition-all border shadow-sm ${isActive ? activeClasses : inactiveClasses}">
                            ${year}
                        </button>
                    `;
                });
                tabsTrack.innerHTML = tabsHtml;

                // Add event listeners
                document.querySelectorAll('.year-tab').forEach(button => {
                    button.addEventListener('click', (e) => {
                        const clickedYear = e.currentTarget.getAttribute('data-year');
                        if (clickedYear !== activeYear) {
                            activeYear = clickedYear;
                            // Smooth minimize and expand
                            if (listContainer) {
                                listContainer.style.opacity = '0';
                                setTimeout(() => {
                                    renderNewsletters();
                                    renderTabs();
                                    listContainer.style.opacity = '1';
                                }, 150);
                            }
                        }
                    });
                });
            }

            function renderNewsletters() {
                if (!listContainer) return;
                const items = newslettersByYear[activeYear] || [];
                const sortedItems = [...items].sort((a, b) => b.id - a.id);
                
                let listHtml = '';
                sortedItems.forEach(item => {
                    listHtml += `
                        <div class="bg-white rounded-2xl p-5 border border-gray-150 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div class="flex items-center gap-4">
                                <div class="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-brand-secondary flex-shrink-0 border border-green-100">
                                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                                    </svg>
                                </div>
                                <div>
                                    <h3 class="text-lg font-bold text-gray-900">${item.monthYear}</h3>
                                    <p class="text-sm text-gray-500">Official monthly newsletter containing news, events, and ground reports.</p>
                                </div>
                            </div>
                            <a href="${item.pdfLink}" target="_blank" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-secondary hover:bg-green-700 text-white font-bold py-2.5 px-6 rounded-xl transition-all shadow-sm hover:shadow-md flex-shrink-0">
                                <span>Read Newsletter</span>
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                                </svg>
                            </a>
                        </div>
                    `;
                });
                listContainer.innerHTML = listHtml;
            }

            // Initial render
            renderTabs();
            renderNewsletters();
        }
    } catch (err) {
        console.error(err);
        const container = document.getElementById('newsletters-container');
        if (container) {
            container.innerHTML = `
                <div class="text-center py-12">
                    <p class="text-red-500 text-lg font-semibold">Error loading newsletters. Please try again later.</p>
                </div>
            `;
        }
    }
}

async function loadWhatWeDoData() {
    const data = await fetchSiteData();
    const wwdContainer = document.getElementById('what-we-do-container');
    if (wwdContainer && data && data.whatWeDo) {
        let html = '';
        data.whatWeDo.forEach(item => {
            html += `
                <a href="${item.link || '#'}" class="block bg-gray-50 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transform transition-all duration-300 border border-gray-100 flex flex-col justify-between">
                    <div>
                        <div class="w-16 h-16 bg-brand-primary rounded-full flex items-center justify-center mb-6 text-white text-2xl">
                            ${item.icon}
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 mb-4">${item.title}</h3>
                        <p class="text-gray-600 leading-relaxed mb-6">
                            ${item.description}
                        </p>
                    </div>
                    <div class="flex items-center text-brand-primary font-bold text-sm hover:text-orange-600 transition-colors">
                        Learn More 
                        <svg class="w-4 h-4 ml-1.5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"></path>
                        </svg>
                    </div>
                </a>
            `;
        });
        wwdContainer.innerHTML = html;
    }
}

function initContactForm() {
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            console.log('Form submitted:', data);
            
            // Simple visual feedback
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            btn.innerText = 'Sent Successfully!';
            btn.classList.add('bg-green-600');
            form.reset();
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.classList.remove('bg-green-600');
            }, 3000);
        });
    }
}

function initHistoryModal() {
    const modal = document.getElementById('history-modal');
    const overlay = document.getElementById('history-modal-overlay');
    const content = document.getElementById('history-modal-content');
    const openBtn = document.getElementById('open-history-modal-btn');
    const closeBtn = document.getElementById('close-history-modal-btn');

    if (!modal || !overlay || !content || !openBtn || !closeBtn) return;

    function openModal() {
        modal.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
        
        setTimeout(() => {
            overlay.classList.remove('opacity-0');
            overlay.classList.add('opacity-100');
            content.classList.remove('opacity-0', 'scale-95');
            content.classList.add('opacity-100', 'scale-100');
        }, 10);
    }

    function closeModal() {
        overlay.classList.remove('opacity-100');
        overlay.classList.add('opacity-0');
        content.classList.remove('opacity-100', 'scale-100');
        content.classList.add('opacity-0', 'scale-95');
        document.body.classList.remove('overflow-hidden');

        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }

    openBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
}
