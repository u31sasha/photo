// Mobile Navigation Active Section Highlighting
function initMobileNavigation() {
    // Only run on mobile devices
    if (window.innerWidth <= 768) {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-links a');

        // Function to highlight active section
        function highlightActiveSection() {
            let current = '';

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (window.pageYOffset >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        }

        // Initial highlight
        highlightActiveSection();

        // Highlight on scroll
        window.addEventListener('scroll', highlightActiveSection);

        // Smooth scroll for mobile navigation
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Initialize mobile navigation when page loads
document.addEventListener('DOMContentLoaded', initMobileNavigation);
window.addEventListener('resize', initMobileNavigation);

// Portfolio Gallery Data
const portfolioGalleries = {
    beach: {
        title: "Beach Shoots",
        images: [
            "../1f236b055074f50a5db7db201390ce54.jpg",
            "../d5667b4da865f7954d030ac4f44b8481.jpg",
            "../Z5hClZbqstJ996lH_SeptemberWeddinattheVillaBellezza-E+J-2243.jpg.avif",
            "../1f236b055074f50a5db7db201390ce54.jpg",
            "../d5667b4da865f7954d030ac4f44b8481.jpg"
        ]
    },
    studio: {
        title: "Studio Photography",
        images: [
            "../d5667b4da865f7954d030ac4f44b8481.jpg",
            "../1f236b055074f50a5db7db201390ce54.jpg",
            "../Z5hClZbqstJ996lH_SeptemberWeddinattheVillaBellezza-E+J-2243.jpg.avif",
            "../d5667b4da865f7954d030ac4f44b8481.jpg",
            "../1f236b055074f50a5db7db201390ce54.jpg"
        ]
    },
    urban: {
        title: "Urban & Outdoor",
        images: [
            "../Z5hClZbqstJ996lH_SeptemberWeddinattheVillaBellezza-E+J-2243.jpg.avif",
            "../1f236b055074f50a5db7db201390ce54.jpg",
            "../d5667b4da865f7954d030ac4f44b8481.jpg",
            "../Z5hClZbqstJ996lH_SeptemberWeddinattheVillaBellezza-E+J-2243.jpg.avif",
            "../1f236b055074f50a5db7db201390ce54.jpg"
        ]
    },
    // Family galleries
    "family-beach": {
        title: "Beach Family Sessions",
        images: [
            "../d5667b4da865f7954d030ac4f44b8481.jpg",
            "../1f236b055074f50a5db7db201390ce54.jpg",
            "../Z5hClZbqstJ996lH_SeptemberWeddinattheVillaBellezza-E+J-2243.jpg.avif",
            "../d5667b4da865f7954d030ac4f44b8481.jpg",
            "../1f236b055074f50a5db7db201390ce54.jpg"
        ]
    },
    maternity: {
        title: "Maternity Photography",
        images: [
            "../1f236b055074f50a5db7db201390ce54.jpg",
            "../d5667b4da865f7954d030ac4f44b8481.jpg",
            "../Z5hClZbqstJ996lH_SeptemberWeddinattheVillaBellezza-E+J-2243.jpg.avif",
            "../1f236b055074f50a5db7db201390ce54.jpg",
            "../d5667b4da865f7954d030ac4f44b8481.jpg"
        ]
    },
    lifestyle: {
        title: "Lifestyle Family",
        images: [
            "../Z5hClZbqstJ996lH_SeptemberWeddinattheVillaBellezza-E+J-2243.jpg.avif",
            "../d5667b4da865f7954d030ac4f44b8481.jpg",
            "../1f236b055074f50a5db7db201390ce54.jpg",
            "../Z5hClZbqstJ996lH_SeptemberWeddinattheVillaBellezza-E+J-2243.jpg.avif",
            "../d5667b4da865f7954d030ac4f44b8481.jpg"
        ]
    },
    // Events galleries
    weddings: {
        title: "Wedding Photography",
        images: [
            "../Z5hClZbqstJ996lH_SeptemberWeddinattheVillaBellezza-E+J-2243.jpg.avif",
            "../1f236b055074f50a5db7db201390ce54.jpg",
            "../d5667b4da865f7954d030ac4f44b8481.jpg",
            "../Z5hClZbqstJ996lH_SeptemberWeddinattheVillaBellezza-E+J-2243.jpg.avif",
            "../1f236b055074f50a5db7db201390ce54.jpg"
        ]
    },
    birthdays: {
        title: "Birthday Celebrations",
        images: [
            "../1f236b055074f50a5db7db201390ce54.jpg",
            "../Z5hClZbqstJ996lH_SeptemberWeddinattheVillaBellezza-E+J-2243.jpg.avif",
            "../d5667b4da865f7954d030ac4f44b8481.jpg",
            "../1f236b055074f50a5db7db201390ce54.jpg",
            "../Z5hClZbqstJ996lH_SeptemberWeddinattheVillaBellezza-E+J-2243.jpg.avif"
        ]
    },
    corporate: {
        title: "Corporate Events",
        images: [
            "../d5667b4da865f7954d030ac4f44b8481.jpg",
            "../Z5hClZbqstJ996lH_SeptemberWeddinattheVillaBellezza-E+J-2243.jpg.avif",
            "../1f236b055074f50a5db7db201390ce54.jpg",
            "../d5667b4da865f7954d030ac4f44b8481.jpg",
            "../Z5hClZbqstJ996lH_SeptemberWeddinattheVillaBellezza-E+J-2243.jpg.avif"
        ]
    }
};

// Gallery functionality
let currentGallery = null;
let currentImageIndex = 0;

function openGallery(galleryType) {
    console.log('openGallery called with type:', galleryType);
    console.log('Available galleries:', Object.keys(portfolioGalleries));

    currentGallery = portfolioGalleries[galleryType];
    console.log('Current gallery:', currentGallery);

    if (!currentGallery) {
        console.error('Gallery not found for type:', galleryType);
        return;
    }

    currentImageIndex = 0;

    const modal = document.getElementById('gallery-modal');
    const title = document.getElementById('gallery-title');
    const imagesContainer = document.getElementById('gallery-images');
    const totalImages = document.getElementById('total-images');

    console.log('Modal elements found:', {
        modal: modal ? 'Yes' : 'No',
        title: title ? 'Yes' : 'No',
        imagesContainer: imagesContainer ? 'Yes' : 'No',
        totalImages: totalImages ? 'Yes' : 'No'
    });

    if (title) title.textContent = currentGallery.title;
    if (totalImages) totalImages.textContent = currentGallery.images.length;

    // Clear and populate images
    if (imagesContainer) {
        imagesContainer.innerHTML = '';
        currentGallery.images.forEach((src, index) => {
            const img = document.createElement('img');
            img.src = src;
            img.alt = `${currentGallery.title} - Image ${index + 1}`;
            img.loading = 'lazy';
            img.style.display = index === 0 ? 'block' : 'none';
            if (index === 0) img.classList.add('active');

            // Error handling for broken images
            img.onerror = function() {
                console.error('Failed to load image:', src);
                this.style.display = 'none';
            };

            imagesContainer.appendChild(img);
        });
    }

    updateGalleryDisplay();
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        console.log('Gallery opened successfully');
    }
}

function closeGallery() {
    const modal = document.getElementById('gallery-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function navigateGallery(direction) {
    const images = document.querySelectorAll('#gallery-images img');
    if (!images.length) return;

    // Hide current image
    images[currentImageIndex].classList.remove('active');
    images[currentImageIndex].style.display = 'none';

    // Calculate new index
    if (direction === 'next') {
        currentImageIndex = (currentImageIndex + 1) % images.length;
    } else {
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    }

    // Show new image
    images[currentImageIndex].classList.add('active');
    images[currentImageIndex].style.display = 'block';

    updateGalleryDisplay();
    console.log(`Navigated to image ${currentImageIndex + 1}/${images.length}`);
}

function updateGalleryDisplay() {
    const currentCounter = document.getElementById('current-image');
    const prevBtn = document.querySelector('.gallery-prev');
    const nextBtn = document.querySelector('.gallery-next');

    if (currentCounter) {
        currentCounter.textContent = currentImageIndex + 1;
    }

    // Disable buttons at start/end
    if (prevBtn) prevBtn.disabled = currentImageIndex === 0;
    if (nextBtn) nextBtn.disabled = currentImageIndex === currentGallery.images.length - 1;

    // Preload adjacent images
    preloadAdjacentImages();
}

function preloadAdjacentImages() {
    if (!currentGallery) return;

    const preloadIndexes = [
        currentImageIndex - 1,
        currentImageIndex + 1
    ].filter(index => index >= 0 && index < currentGallery.images.length);

    preloadIndexes.forEach(index => {
        const img = new Image();
        img.src = currentGallery.images[index];
    });
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Intersection Observer for reveal animations
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe all reveal elements
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Update active navigation item on scroll with throttling
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    let isScrolling = false;
    let currentActiveLink = null;
    let scrollTimeout;

    // Throttle function for better performance
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }

    function updateActiveNav() {
        let current = '';
        const scrollPos = window.scrollY + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        const targetLink = document.querySelector(`.nav-links a[href="#${current}"]`);

        if (targetLink && targetLink !== currentActiveLink) {
            // Remove active from all links instantly
            navLinks.forEach(link => link.classList.remove('active'));

            // Add active to current link
            if (targetLink) {
                targetLink.classList.add('active');
                currentActiveLink = targetLink;
            }
        }
    }

    // Scroll event handler with performance optimization
    window.addEventListener('scroll', () => {
        // Add scrolling class to disable transitions
        document.body.classList.add('scrolling');

        // Clear existing timeout
        clearTimeout(scrollTimeout);

        // Update navigation
        throttle(updateActiveNav, 100)();

        // Remove scrolling class after scroll ends
        scrollTimeout = setTimeout(() => {
            document.body.classList.remove('scrolling');
        }, 150);
    });

    // Header background on scroll
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(245, 243, 240, 0.98)';
            header.style.boxShadow = '0 2px 30px rgba(0,0,0,0.15)';
        } else {
            header.style.backgroundColor = 'rgba(245, 243, 240, 0.95)';
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        }
    });

    // Hero Slider Functionality
    const slider = document.querySelector('.slider-container');
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slider-dot');
    const prevButton = document.querySelector('.slider-arrow-prev');
    const nextButton = document.querySelector('.slider-arrow-next');

    let currentSlide = 0;
    let isTransitioning = false;

    // Touch/swipe variables
    let startX = 0;
    let endX = 0;
    let isDragging = false;

    function updateSlider() {
        if (isTransitioning) return;

        isTransitioning = true;

        // Update slider position
        slider.style.transform = `translateX(-${currentSlide * 100}%)`;

        // Update active states
        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === currentSlide);
        });

        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });

        // Reset transition flag after animation
        setTimeout(() => {
            isTransitioning = false;
        }, 500);
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        updateSlider();
    }

    function prevSlide() {
        currentSlide = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
        updateSlider();
    }

    function goToSlide(index) {
        currentSlide = index;
        updateSlider();
    }


    // Event listeners for arrows
    nextButton.addEventListener('click', () => {
        nextSlide();
    });

    prevButton.addEventListener('click', () => {
        prevSlide();
    });

    // Event listeners for dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
        });
    });

    // Touch/Swipe functionality
    function handleTouchStart(e) {
        startX = e.touches[0].clientX;
        isDragging = true;
    }

    function handleTouchMove(e) {
        if (!isDragging) return;
        endX = e.touches[0].clientX;
    }

    function handleTouchEnd() {
        if (!isDragging) return;
        isDragging = false;

        const threshold = 50;
        const diff = startX - endX;

        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }

    // Mouse drag functionality for desktop
    function handleMouseDown(e) {
        startX = e.clientX;
        isDragging = true;
        slider.style.cursor = 'grabbing';
        e.preventDefault();
    }

    function handleMouseMove(e) {
        if (!isDragging) return;
        endX = e.clientX;
    }

    function handleMouseUp() {
        if (!isDragging) return;
        isDragging = false;
        slider.style.cursor = 'grab';

        const threshold = 50;
        const diff = startX - endX;

        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }

    // Keyboard navigation
    function handleKeyDown(e) {
        if (e.target.closest('.hero-slider')) {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                prevSlide();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                nextSlide();
            }
        }
    }

    // Attach touch events
    slider.addEventListener('touchstart', handleTouchStart, { passive: true });
    slider.addEventListener('touchmove', handleTouchMove, { passive: true });
    slider.addEventListener('touchend', handleTouchEnd, { passive: true });

    // Attach mouse events
    slider.addEventListener('mousedown', handleMouseDown);
    slider.addEventListener('mousemove', handleMouseMove);
    slider.addEventListener('mouseup', handleMouseUp);
    slider.addEventListener('mouseleave', handleMouseUp);

    // Keyboard navigation
    document.addEventListener('keydown', handleKeyDown);


    // Throttle function for performance
    function throttleSlider(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }

    // Apply throttling to touch move
    const throttledTouchMove = throttleSlider(handleTouchMove, 16);
    const throttledMouseMove = throttleSlider(handleMouseMove, 16);

    slider.removeEventListener('touchmove', handleTouchMove);
    slider.removeEventListener('mousemove', handleMouseMove);
    slider.addEventListener('touchmove', throttledTouchMove, { passive: true });
    slider.addEventListener('mousemove', throttledMouseMove);

    // Service Card Selection
    const serviceCards = document.querySelectorAll('.offer-card');

    serviceCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove selected class from all cards
            serviceCards.forEach(c => c.classList.remove('selected'));

            // Add selected class to clicked card
            card.classList.add('selected');
        });
    });

    // Portfolio Gallery Event Listeners
    const galleryTriggers = document.querySelectorAll('.gallery-trigger, .portfolio-item[data-gallery]');
    const viewGalleryButtons = document.querySelectorAll('.view-gallery');
    const galleryModal = document.getElementById('gallery-modal');
    const galleryClose = document.querySelector('.gallery-close');
    const galleryPrev = document.querySelector('.gallery-prev');
    const galleryNext = document.querySelector('.gallery-next');

    // Debug info (comment out for production)
    console.log('Gallery triggers found:', galleryTriggers.length);
    console.log('View gallery buttons found:', viewGalleryButtons.length);
    console.log('Gallery modal found:', galleryModal ? 'Yes' : 'No');

    // Function to handle gallery opening
    function handleGalleryOpen(element, event) {
        event.preventDefault();
        event.stopPropagation();
        console.log('Gallery opened from:', element);

        const galleryType = element.getAttribute('data-gallery') ||
                          element.closest('[data-gallery]')?.getAttribute('data-gallery');

        console.log('Opening gallery type:', galleryType);
        if (galleryType) {
            openGallery(galleryType);
        } else {
            console.error('No gallery type found');
        }
    }

    // Open gallery on portfolio item click
    galleryTriggers.forEach((trigger, index) => {
        console.log(`Setting up trigger ${index}:`, trigger.getAttribute('data-gallery'));
        trigger.addEventListener('click', (e) => handleGalleryOpen(trigger, e));
    });

    // Open gallery on view gallery button click
    viewGalleryButtons.forEach((button, index) => {
        console.log(`Setting up view button ${index}`);
        button.addEventListener('click', (e) => handleGalleryOpen(button, e));
    });

    // Close gallery
    if (galleryClose) {
        galleryClose.addEventListener('click', closeGallery);
    }

    // Navigation buttons
    if (galleryPrev) {
        galleryPrev.addEventListener('click', () => navigateGallery('prev'));
    }
    if (galleryNext) {
        galleryNext.addEventListener('click', () => navigateGallery('next'));
    }

    // Close on background click
    if (galleryModal) {
        galleryModal.addEventListener('click', (e) => {
            if (e.target === galleryModal) {
                closeGallery();
            }
        });
    }

    // Keyboard navigation for gallery
    document.addEventListener('keydown', (e) => {
        if (galleryModal && galleryModal.classList.contains('active')) {
            switch(e.key) {
                case 'Escape':
                    e.preventDefault();
                    closeGallery();
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    navigateGallery('prev');
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    navigateGallery('next');
                    break;
                case ' ':
                    e.preventDefault();
                    navigateGallery('next');
                    break;
            }
        }
    });

    // Touch/swipe support for mobile
    let touchStartX = null;
    let touchStartY = null;

    if (galleryModal) {
        galleryModal.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        }, { passive: true });

        galleryModal.addEventListener('touchend', (e) => {
            if (!touchStartX || !touchStartY) return;

            const touchEndX = e.changedTouches[0].clientX;
            const touchEndY = e.changedTouches[0].clientY;
            const deltaX = touchStartX - touchEndX;
            const deltaY = touchStartY - touchEndY;

            // Check if horizontal swipe is more significant than vertical
            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
                if (deltaX > 0) {
                    navigateGallery('next');
                } else {
                    navigateGallery('prev');
                }
            }

            touchStartX = null;
            touchStartY = null;
        }, { passive: true });
    }

});