const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
const navMenu = document.querySelector('.nav-menu');

mobileNavToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = mobileNavToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.className = 'fas fa-times';
    } else {
        icon.className = 'fas fa-bars';
    }
});

document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileNavToggle.querySelector('i');
        icon.className = 'fas fa-bars';
    });
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav') && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        const icon = mobileNavToggle.querySelector('i');
        icon.className = 'fas fa-bars';
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form form');
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            showNotification('Message sent successfully!', 'success');
            
            this.reset();
        });
    }
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            
            if (email) {
                showNotification('Subscribed to newsletter!', 'success');
                
                this.reset();
            }
        });
    }
});

function showNotification(message, type = 'info') {
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#27AE60' : '#3498DB'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    });
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.coffee-card, .event-card, .testimonial-card, .location-card');
    
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const addToCartButtons = document.querySelectorAll('.coffee-card .btn-primary');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.coffee-card');
            const productName = card.querySelector('h3').textContent;
            const price = card.querySelector('.price').textContent;
            
            showNotification(`${productName} added to cart!`, 'success');
            
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const eventButtons = document.querySelectorAll('.event-card .btn-primary');
    
    eventButtons.forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.event-card');
            const eventName = card.querySelector('h3').textContent;
            
            showNotification(`Registered for ${eventName}!`, 'success');
            
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const searchIcon = document.querySelector('.nav-actions .fa-search');
    
    if (searchIcon) {
        searchIcon.addEventListener('click', function() {
            const searchOverlay = document.createElement('div');
            searchOverlay.className = 'search-overlay';
            searchOverlay.innerHTML = `
                <div class="search-content">
                    <div class="search-header">
                        <h3>Search</h3>
                        <button class="search-close">&times;</button>
                    </div>
                    <div class="search-input-container">
                        <input type="text" placeholder="Search for coffee, events, or anything..." class="search-input">
                        <button class="search-submit">
                            <i class="fas fa-search"></i>
                        </button>
                    </div>
                    <div class="search-suggestions">
                        <h4>Popular Searches</h4>
                        <div class="suggestion-tags">
                            <span class="suggestion-tag">Ethiopian Coffee</span>
                            <span class="suggestion-tag">Latte Art</span>
                            <span class="suggestion-tag">Coffee Workshop</span>
                            <span class="suggestion-tag">Cold Brew</span>
                        </div>
                    </div>
                </div>
            `;
            
            searchOverlay.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.8);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            
            const searchContent = searchOverlay.querySelector('.search-content');
            searchContent.style.cssText = `
                background: white;
                padding: 2rem;
                border-radius: 12px;
                width: 90%;
                max-width: 600px;
                transform: scale(0.9);
                transition: transform 0.3s ease;
            `;
            
            document.body.appendChild(searchOverlay);
            
            setTimeout(() => {
                searchOverlay.style.opacity = '1';
                searchContent.style.transform = 'scale(1)';
            }, 100);
            
            const searchInput = searchOverlay.querySelector('.search-input');
            searchInput.focus();
            
            const closeBtn = searchOverlay.querySelector('.search-close');
            closeBtn.addEventListener('click', () => {
                searchOverlay.style.opacity = '0';
                searchContent.style.transform = 'scale(0.9)';
                setTimeout(() => searchOverlay.remove(), 300);
            });
            
            searchOverlay.addEventListener('click', (e) => {
                if (e.target === searchOverlay) {
                    searchOverlay.style.opacity = '0';
                    searchContent.style.transform = 'scale(0.9)';
                    setTimeout(() => searchOverlay.remove(), 300);
                }
            });
            
            const searchSubmit = searchOverlay.querySelector('.search-submit');
            searchSubmit.addEventListener('click', () => {
                const query = searchInput.value.trim();
                if (query) {
                    showNotification(`Searching for: ${query}`, 'info');
                    searchOverlay.remove();
                }
            });
            
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    searchSubmit.click();
                }
            });
        });
    }
});

const searchStyles = document.createElement('style');
searchStyles.textContent = `
    .search-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
    }
    
    .search-header h3 {
        margin: 0;
        color: #2C3E50;
    }
    
    .search-close {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: #666;
        padding: 0;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: background-color 0.3s ease;
    }
    
    .search-close:hover {
        background-color: #f0f0f0;
    }
    
    .search-input-container {
        display: flex;
        gap: 0.5rem;
        margin-bottom: 1.5rem;
    }
    
    .search-input {
        flex: 1;
        padding: 0.75rem;
        border: 2px solid #E5E5E5;
        border-radius: 8px;
        font-size: 1rem;
        transition: border-color 0.3s ease;
    }
    
    .search-input:focus {
        outline: none;
        border-color: #D4A574;
    }
    
    .search-submit {
        background: #D4A574;
        color: white;
        border: none;
        padding: 0.75rem 1rem;
        border-radius: 8px;
        cursor: pointer;
        transition: background-color 0.3s ease;
    }
    
    .search-submit:hover {
        background: #B8860B;
    }
    
    .search-suggestions h4 {
        color: #666;
        margin-bottom: 1rem;
        font-size: 0.875rem;
        text-transform: uppercase;
        letter-spacing: 0.05em;
    }
    
    .suggestion-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
    }
    
    .suggestion-tag {
        background: #f0f0f0;
        color: #666;
        padding: 0.5rem 1rem;
        border-radius: 20px;
        font-size: 0.875rem;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .suggestion-tag:hover {
        background: #D4A574;
        color: white;
    }
`;

document.head.appendChild(searchStyles);

document.addEventListener('DOMContentLoaded', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    initMap();
    initNumberAnimations();
    initMobileFeatures();
});

function initNumberAnimations() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const text = target.textContent;
                const numericValue = parseInt(text.replace(/[^\d]/g, ''));
                animateNumber(target, 0, numericValue, 800);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

function animateNumber(element, start, end, duration) {
    const startTime = performance.now();
    const originalText = element.textContent;
    const suffix = originalText.replace(/[\d,]/g, '');
    
    function updateNumber(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.floor(start + (end - start) * progress);
        const formatted = current.toLocaleString();
        
        element.textContent = formatted + suffix;
        
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        }
    }
    
    requestAnimationFrame(updateNumber);
}

function initMap() {
    const mapContainer = document.getElementById('map');
    if (!mapContainer) {
        return;
    }
    
    try {
        const defaultCenter = [40.7128, -74.0060];
        
        const map = L.map('map').setView(defaultCenter, 12);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);
        
        const locations = [
            {
                position: [40.7128, -74.0060],
                title: 'Downtown Flagship',
                address: '123 Main Street, Downtown District',
                phone: '(555) 123-4567',
                hours: 'Mon-Sun: 6:00 AM - 10:00 PM',
                features: ['WiFi', 'Outdoor Seating', 'Drive-Thru']
            },
            {
                position: [40.7589, -73.9851],
                title: 'University Branch',
                address: '456 College Avenue, University District',
                phone: '(555) 987-6543',
                hours: 'Mon-Sun: 5:30 AM - 11:00 PM',
                features: ['Study Areas', '24/7 WiFi', 'Group Rooms']
            },
            {
                position: [40.7505, -73.9934],
                title: 'Riverside Café',
                address: '789 River Walk, Riverside Park',
                phone: '(555) 456-7890',
                hours: 'Mon-Sun: 7:00 AM - 9:00 PM',
                features: ['River View', 'Pet Friendly', 'Events Space']
            }
        ];
        
        const coffeeIcon = L.divIcon({
            html: `
                <div style="
                    background: #E89C5F;
                    border: 3px solid #B8860B;
                    border-radius: 50%;
                    width: 40px;
                    height: 40px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 20px;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.3);
                ">
                    <i class="fas fa-coffee"></i>
                </div>
            `,
            className: 'custom-coffee-icon',
            iconSize: [40, 40],
            iconAnchor: [20, 20]
        });
        
        locations.forEach(location => {
            const marker = L.marker(location.position, { icon: coffeeIcon })
                .addTo(map)
                .bindPopup(createPopupContent(location));
            
            marker.on('click', () => {
                marker.openPopup();
            });
        });
        
        const bounds = L.latLngBounds(locations.map(loc => loc.position));
        map.fitBounds(bounds, { padding: [20, 20] });
        
        const coffeeShopsControl = L.Control.extend({
            onAdd: function() {
                const container = L.DomUtil.create('div', 'leaflet-bar leaflet-control');
                container.innerHTML = `
                    <a href="#" title="Show All Coffee Shops" style="
                        display: block;
                        width: 30px;
                        height: 30px;
                        line-height: 30px;
                        text-align: center;
                        background: white;
                        color: #333;
                        text-decoration: none;
                        font-weight: bold;
                    ">☕</a>
                `;
                
                container.onclick = function(e) {
                    e.preventDefault();
                    map.fitBounds(bounds, { padding: [20, 20] });
                };
                
                return container;
            }
        });
        
        map.addControl(new coffeeShopsControl({ position: 'topright' }));
        
    } catch (error) {
        showMapFallback();
    }
}

function createPopupContent(location) {
    return `
        <div class="map-popup">
            <h3>${location.title}</h3>
            <p><i class="fas fa-map-marker-alt"></i> ${location.address}</p>
            <p><i class="fas fa-phone"></i> ${location.phone}</p>
            <p><i class="fas fa-clock"></i> ${location.hours}</p>
            <div class="features">
                <strong>Features:</strong>
                ${location.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
            </div>
            <button class="btn btn-primary get-directions" onclick="getDirections(${location.position[0]}, ${location.position[1]})">
                <i class="fas fa-directions"></i> Get Directions
            </button>
        </div>
    `;
}

function getDirections(lat, lng) {
    const url = `https://www.openstreetmap.org/directions?from=&to=${lat},${lng}`;
    window.open(url, '_blank');
}

function showMapFallback() {
    const mapContainer = document.getElementById('map');
    if (mapContainer) {
        mapContainer.innerHTML = `
            <div class="map-fallback">
                <div class="fallback-content">
                    <i class="fas fa-map-marked-alt"></i>
                    <h3>Map Temporarily Unavailable</h3>
                    <p>Please use the location information below to find us.</p>
                    <div class="fallback-locations">
                        <div class="fallback-location">
                            <h4>Downtown Flagship</h4>
                            <p>123 Main Street, Downtown District</p>
                            <a href="https://www.openstreetmap.org" target="_blank" class="btn btn-primary">
                                <i class="fas fa-external-link-alt"></i> Open in OpenStreetMap
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}

function initMobileFeatures() {
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        initTouchGestures();
        initMobileNavigation();
        initMobileSearch();
    }
    
    window.addEventListener('resize', () => {
        const newIsMobile = window.innerWidth <= 768;
        if (newIsMobile !== isMobile) {
            location.reload();
        }
    });
}

function initTouchGestures() {
    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;
    
    document.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        endY = e.changedTouches[0].clientY;
        handleSwipe();
    });
    
    function handleSwipe() {
        const diffX = startX - endX;
        const diffY = startY - endY;
        
        if (Math.abs(diffX) > Math.abs(diffY)) {
            if (diffX > 50 && startX > 50) {
                closeMobileMenu();
            }
        }
    }
}

function initMobileNavigation() {
    const navMenu = document.querySelector('.nav-menu');
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav') && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    function closeMobileMenu() {
        navMenu.classList.remove('active');
        const icon = mobileNavToggle.querySelector('i');
        icon.className = 'fas fa-bars';
    }
}

function initMobileSearch() {
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('focus', () => {
            if (window.innerWidth <= 768) {
                searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }
}
