/* ==========================================================================
   Mathan Dental Clinic - Interactive Application Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize functions
    initNavbar();
    initThemeToggle();
    initLiveTimings();
    initTestimonialsCarousel();
    initBookingSystem();
    initScrollObserver();
    initLightbox();
    initGallerySlider();
});

/* --------------------------------------------------------------------------
   1. Navbar & Mobile Menu Control
   -------------------------------------------------------------------------- */
function initNavbar() {
    const menuToggleBtn = document.getElementById('menuToggleBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (menuToggleBtn && navMenu) {
        menuToggleBtn.addEventListener('click', () => {
            menuToggleBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Toggle hamburger animation
            const spans = menuToggleBtn.querySelectorAll('span');
            if (menuToggleBtn.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggleBtn.classList.remove('active');
                navMenu.classList.remove('active');
                
                const spans = menuToggleBtn.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
}

/* --------------------------------------------------------------------------
   2. Light / Dark Theme Switcher
   -------------------------------------------------------------------------- */
function initThemeToggle() {
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    
    // Check local storage for preference, fallback to system
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', initialTheme);
    
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }
}

/* --------------------------------------------------------------------------
   3. Live timings & Clinic Status Checker (IST Converter)
   -------------------------------------------------------------------------- */
function initLiveTimings() {
    function updateStatus() {
        const liveStatusText = document.getElementById('liveStatusText');
        const liveStatusContainer = document.getElementById('liveStatusContainer');
        
        if (!liveStatusText || !liveStatusContainer) return;
        
        // Get Indian Standard Time (IST - UTC + 5:30)
        const d = new Date();
        const utc = d.getTime() + (d.getTimezoneOffset() * 60000);
        const istDate = new Date(utc + (3600000 * 5.5));
        
        const day = istDate.getDay(); // 0 = Sunday, 1 = Monday...
        const hours = istDate.getHours();
        const minutes = istDate.getMinutes();
        const currentTimeInMins = (hours * 60) + minutes;
        
        // Convert clinic times to minutes
        const morningOpen = (9 * 60) + 30;  // 9:30 AM
        const morningClose = (13 * 60) + 30; // 1:30 PM
        const eveningOpen = (16 * 60) + 30;  // 4:30 PM
        const eveningClose = (20 * 60) + 30; // 8:30 PM
        
        // Reset classes
        liveStatusContainer.className = 'live-status-box';
        
        if (day === 0) {
            // Sunday
            liveStatusText.textContent = "🔴 CLOSED NOW - We open tomorrow at 9:30 AM. Book online to reserve a slot.";
            liveStatusContainer.classList.add('closed');
        } else {
            // Mon - Sat
            const isMorningHours = (currentTimeInMins >= morningOpen && currentTimeInMins < morningClose);
            const isEveningHours = (currentTimeInMins >= eveningOpen && currentTimeInMins < eveningClose);
            
            if (isMorningHours || isEveningHours) {
                liveStatusText.textContent = "🟢 OPEN NOW - Visit us or call to schedule an appointment.";
                liveStatusContainer.classList.add('open');
            } else {
                let nextSession = "";
                if (currentTimeInMins < morningOpen) {
                    nextSession = "today at 9:30 AM";
                } else if (currentTimeInMins >= morningClose && currentTimeInMins < eveningOpen) {
                    nextSession = "today at 4:30 PM";
                } else {
                    nextSession = "tomorrow at 9:30 AM";
                }
                liveStatusText.textContent = `🔴 CLOSED NOW - We open ${nextSession}. Book online to reserve a slot.`;
                liveStatusContainer.classList.add('closed');
            }
        }
    }
    
    updateStatus();
    // Refresh status indicator every 30 seconds
    setInterval(updateStatus, 30000);
}

/* --------------------------------------------------------------------------
   4. Reviews & Testimonials Carousel
   -------------------------------------------------------------------------- */
function initTestimonialsCarousel() {
    const track = document.getElementById('reviewTrack');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    const prevBtn = document.getElementById('prevReviewBtn');
    const nextBtn = document.getElementById('nextReviewBtn');
    
    if (!track || dots.length === 0) return;
    
    let currentIndex = 0;
    const totalSlides = dots.length;
    let autoplayTimer;
    
    function slideTo(index) {
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;
        
        currentIndex = index;
        track.style.transform = `translateX(-${currentIndex * (100 / totalSlides)}%)`;
        
        // Update dots styling
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentIndex].classList.add('active');
    }
    
    function startAutoplay() {
        stopAutoplay();
        autoplayTimer = setInterval(() => {
            slideTo(currentIndex + 1);
        }, 6000);
    }
    
    function stopAutoplay() {
        if (autoplayTimer) clearInterval(autoplayTimer);
    }
    
    // Dot controls
    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.index);
            slideTo(index);
            startAutoplay(); // Reset timer
        });
    });
    
    // Prev/Next buttons
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            slideTo(currentIndex - 1);
            startAutoplay();
        });
        
        nextBtn.addEventListener('click', () => {
            slideTo(currentIndex + 1);
            startAutoplay();
        });
    }
    
    // Initialize auto slideshow
    startAutoplay();
}

/* --------------------------------------------------------------------------
   5. Offline Appointment booking Simulator (with Dashboard persistence)
   -------------------------------------------------------------------------- */
function initBookingSystem() {
    const bookingForm = document.getElementById('appointmentForm');
    const bookingDateInput = document.getElementById('bookingDate');
    const bookingSlotSelect = document.getElementById('bookingSlot');
    const bookingsList = document.getElementById('bookingsList');
    const noBookingsMsg = document.getElementById('noBookingsMsg');
    
    const bookingModal = document.getElementById('bookingModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalDetailsText = document.getElementById('modalDetailsText');
    
    if (!bookingForm || !bookingDateInput || !bookingSlotSelect) return;
    
    // Limit booking date range: Today to +60 Days
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    
    const minDateStr = `${yyyy}-${mm}-${dd}`;
    bookingDateInput.min = minDateStr;
    
    const maxDate = new Date(today.getTime() + (60 * 24 * 60 * 60 * 1000));
    const max_yyyy = maxDate.getFullYear();
    const max_mm = String(maxDate.getMonth() + 1).padStart(2, '0');
    const max_dd = String(maxDate.getDate()).padStart(2, '0');
    bookingDateInput.max = `${max_yyyy}-${max_mm}-${max_dd}`;
    
    // Time slots configuration
    const slots = [
        "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "01:00 PM",
        "04:30 PM", "05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM", "08:00 PM"
    ];
    
    // Load local appointments
    let savedBookings = JSON.parse(localStorage.getItem('clinicBookings')) || [];
    renderDashboard();
    
    // Listen date input changes to generate valid slot options
    bookingDateInput.addEventListener('change', () => {
        const dateVal = bookingDateInput.value;
        const selectedDate = new Date(dateVal);
        const day = selectedDate.getDay(); // 0 = Sunday
        const dateError = document.getElementById('dateError');
        
        bookingSlotSelect.innerHTML = '';
        
        if (day === 0) {
            // Disabled Sunday selection
            dateError.textContent = "Clinic is closed on Sundays. Please choose Mon-Sat.";
            dateError.classList.add('active');
            bookingDateInput.classList.add('invalid');
            bookingSlotSelect.disabled = true;
            bookingSlotSelect.innerHTML = '<option value="" disabled selected>Closed on Sundays...</option>';
            return;
        }
        
        dateError.classList.remove('active');
        bookingDateInput.classList.remove('invalid');
        bookingSlotSelect.disabled = false;
        
        // Generate Slots and check occupancy in local storage
        let optionsHtml = '<option value="" disabled selected>Choose slot...</option>';
        
        slots.forEach(slot => {
            // Check if slot is taken on this specific date
            const isTaken = savedBookings.some(b => b.date === dateVal && b.slot === slot);
            if (isTaken) {
                optionsHtml += `<option value="${slot}" disabled>${slot} (Occupied)</option>`;
            } else {
                optionsHtml += `<option value="${slot}">${slot}</option>`;
            }
        });
        
        bookingSlotSelect.innerHTML = optionsHtml;
    });
    
    // Handle Form Submission
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const fullName = document.getElementById('fullName').value.trim();
        const phoneNumber = document.getElementById('phoneNumber').value.trim();
        const serviceType = document.getElementById('serviceType').value;
        const bookingDate = bookingDateInput.value;
        const bookingSlot = bookingSlotSelect.value;
        
        // Custom validations
        let isValid = true;
        
        if (!fullName) {
            showError('fullNameError', 'fullName');
            isValid = false;
        } else {
            hideError('fullNameError', 'fullName');
        }
        
        const phoneRegex = /^[6-9][0-9]{9}$/;
        if (!phoneNumber || !phoneRegex.test(phoneNumber)) {
            showError('phoneError', 'phoneNumber');
            isValid = false;
        } else {
            hideError('phoneError', 'phoneNumber');
        }
        
        if (!serviceType) {
            showError('serviceError', 'serviceType');
            isValid = false;
        } else {
            hideError('serviceError', 'serviceType');
        }
        
        if (!bookingDate) {
            showError('dateError', 'bookingDate');
            isValid = false;
        } else {
            hideError('dateError', 'bookingDate');
        }
        
        if (!bookingSlot) {
            showError('slotError', 'bookingSlot');
            isValid = false;
        } else {
            hideError('slotError', 'bookingSlot');
        }
        
        if (!isValid) return;
        
        // Simulate Network Processing with spinner
        const submitBtn = document.getElementById('submitBtn');
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        setTimeout(() => {
            // Create booking object
            const bookingId = 'MDC-' + Math.floor(1000 + Math.random() * 9000);
            const newBooking = {
                id: bookingId,
                name: fullName,
                phone: phoneNumber,
                service: serviceType,
                date: bookingDate,
                slot: bookingSlot
            };
            
            // Save to state & localstorage
            savedBookings.push(newBooking);
            localStorage.setItem('clinicBookings', JSON.stringify(savedBookings));
            
            // Reset spinner & Form
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            bookingForm.reset();
            bookingSlotSelect.disabled = true;
            bookingSlotSelect.innerHTML = '<option value="" disabled selected>Select Date first...</option>';
            
            // Open Modal
            modalDetailsText.innerHTML = `
                <p><strong>Appointment ID:</strong> ${newBooking.id}</p>
                <p><strong>Patient Name:</strong> ${newBooking.name}</p>
                <p><strong>Consultant:</strong> Dr. Mathan Kumar</p>
                <p><strong>Procedure:</strong> ${newBooking.service}</p>
                <p><strong>Date & Time:</strong> ${formatFriendlyDate(newBooking.date)} at ${newBooking.slot}</p>
                <p><strong>Location:</strong> Above Riyas Pharmacy, Ganapathy, Coimbatore</p>
            `;
            
            bookingModal.classList.add('active');
            
            // Re-render Dashboard
            renderDashboard();
        }, 1200);
    });
    
    // Close Modal Control
    if (closeModalBtn && bookingModal) {
        closeModalBtn.addEventListener('click', () => {
            bookingModal.classList.remove('active');
        });
    }
    
    // Form validation helper tools
    function showError(errId, inputId) {
        document.getElementById(errId).classList.add('active');
        const element = document.getElementById(inputId);
        if (element.classList.contains('form-input') || element.classList.contains('form-select')) {
            element.classList.add('invalid');
        } else {
            // Wrappers e.g. Phone prefix
            element.parentElement.classList.add('invalid');
        }
    }
    
    function hideError(errId, inputId) {
        document.getElementById(errId).classList.remove('active');
        const element = document.getElementById(inputId);
        if (element.classList.contains('form-input') || element.classList.contains('form-select')) {
            element.classList.remove('invalid');
        } else {
            element.parentElement.classList.remove('invalid');
        }
    }
    
    // Helper to format date "yyyy-mm-dd" -> "Month Day, Year"
    function formatFriendlyDate(dateStr) {
        const dateObj = new Date(dateStr);
        return dateObj.toLocaleDateString('en-US', {
            weekday: 'short',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
    
    // Rendering booked listings in sidebar panel
    function renderDashboard() {
        if (!bookingsList || !noBookingsMsg) return;
        
        bookingsList.innerHTML = '';
        
        if (savedBookings.length === 0) {
            noBookingsMsg.style.display = 'block';
            bookingsList.style.display = 'none';
        } else {
            noBookingsMsg.style.display = 'none';
            bookingsList.style.display = 'flex';
            
            // Sort bookings by date and slot
            savedBookings.sort((a, b) => new Date(a.date) - new Date(b.date));
            
            savedBookings.forEach(booking => {
                const card = document.createElement('div');
                card.className = 'appointment-item-card';
                card.innerHTML = `
                    <div class="appt-details">
                        <h5>${booking.service}</h5>
                        <p>ID: ${booking.id} | ${booking.name}</p>
                    </div>
                    <div class="appt-meta">
                        <div class="appt-date">${booking.date.split('-').reverse().join('/')}</div>
                        <div class="appt-time">${booking.slot}</div>
                    </div>
                    <button class="delete-appt-btn" data-id="${booking.id}" title="Cancel Appointment">✕</button>
                `;
                
                // Cancellation logic
                card.querySelector('.delete-appt-btn').addEventListener('click', (e) => {
                    const idToCancel = e.target.dataset.id;
                    savedBookings = savedBookings.filter(b => b.id !== idToCancel);
                    localStorage.setItem('clinicBookings', JSON.stringify(savedBookings));
                    renderDashboard();
                });
                
                bookingsList.appendChild(card);
            });
        }
    }
}

/* --------------------------------------------------------------------------
   6. Scroll Intersection Observer for Active Nav highlight & entrance animations
   -------------------------------------------------------------------------- */
function initScrollObserver() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Intersection Observer to highlight current section
    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px',
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

/* --------------------------------------------------------------------------
   7. Gallery Lightbox Modal Overlay
   -------------------------------------------------------------------------- */
function initLightbox() {
    const galleryImages = document.querySelectorAll('.gallery-card .gallery-img');
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    
    if (galleryImages.length > 0 && lightboxModal && lightboxImg) {
        galleryImages.forEach(img => {
            img.closest('.gallery-card').addEventListener('click', () => {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                lightboxModal.classList.add('active');
                lightboxModal.setAttribute('aria-hidden', 'false');
            });
        });
        
        const closeLightbox = () => {
            lightboxModal.classList.remove('active');
            lightboxModal.setAttribute('aria-hidden', 'true');
        };
        
        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }
        
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) {
                closeLightbox();
            }
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
                closeLightbox();
            }
        });
    }
}

/* --------------------------------------------------------------------------
   8. Automated Gallery Image Tour Slider
   -------------------------------------------------------------------------- */
function initGallerySlider() {
    const track = document.getElementById('galleryTrack');
    const container = document.getElementById('gallerySliderContainer');
    const prevBtn = document.getElementById('prevGalleryBtn');
    const nextBtn = document.getElementById('nextGalleryBtn');
    
    if (!track || !container || !prevBtn || !nextBtn) return;
    
    const cards = Array.from(track.children);
    const cardCount = cards.length;
    if (cardCount === 0) return;
    
    let index = 0;
    let autoplayInterval;
    
    function getCardsPerPage() {
        const containerWidth = container.getBoundingClientRect().width;
        const cardWidth = 260;
        const gap = 20;
        return Math.floor((containerWidth + gap) / (cardWidth + gap)) || 1;
    }
    
    function slide(direction) {
        const cardsPerPage = getCardsPerPage();
        const maxIndex = cardCount - cardsPerPage;
        
        if (direction === 'next') {
            index++;
            if (index > maxIndex) {
                index = 0;
            }
        } else if (direction === 'prev') {
            index--;
            if (index < 0) {
                index = maxIndex;
            }
        }
        
        const cardWidth = 260; // Fixed width
        const gap = 20; // Fixed gap
        const offset = index * (cardWidth + gap);
        track.style.transform = `translateX(-${offset}px)`;
    }
    
    function startAutoplay() {
        stopAutoplay();
        autoplayInterval = setInterval(() => {
            slide('next');
        }, 1000);
    }
    
    function stopAutoplay() {
        if (autoplayInterval) clearInterval(autoplayInterval);
    }
    
    // Set up click actions for controls
    prevBtn.addEventListener('click', () => {
        slide('prev');
        startAutoplay(); // Reset interval
    });
    
    nextBtn.addEventListener('click', () => {
        slide('next');
        startAutoplay(); // Reset interval
    });
    
    // Pause on hover
    container.addEventListener('mouseenter', stopAutoplay);
    container.addEventListener('mouseleave', startAutoplay);
    
    // Responsive adjust
    window.addEventListener('resize', () => {
        // Adjust track transformation for new sizes
        const cardsPerPage = getCardsPerPage();
        const maxIndex = cardCount - cardsPerPage;
        if (index > maxIndex) {
            index = maxIndex;
        }
        slide('none');
    });
    
    // Start sliding tour
    startAutoplay();
}
