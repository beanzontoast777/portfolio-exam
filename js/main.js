console.log("JavaScript is working!");

// JS-Driven Navigation
fetch('nav.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('nav-placeholder').innerHTML = data;
        
        // Highlight current page in nav after loading
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            if (link.getAttribute('href') === currentPage) {
                link.classList.add('active');
            }
        });
    });

// Project Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Get filter value
            const filterValue = button.getAttribute('data-filter');
            
            // Filter projects
            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Image Lightbox
const projectImages = document.querySelectorAll('.project-image img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeLightbox = document.querySelector('.close-lightbox');

if (projectImages.length > 0) {
    projectImages.forEach(img => {
        img.addEventListener('click', function(e) {
            e.stopPropagation();
            lightbox.style.display = 'block';
            lightboxImg.src = this.src;
        });
    });
}

if (closeLightbox) {
    closeLightbox.addEventListener('click', function() {
        lightbox.style.display = 'none';
    });
}

if (lightbox) {
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
        }
    });
}


// Contact Form Validation (only runs if form exists on the page)
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        
        // Reset error messages
        const nameError = document.getElementById('name-error');
        const emailError = document.getElementById('email-error');
        const messageError = document.getElementById('message-error');
        
        if (nameError) nameError.style.display = 'none';
        if (emailError) emailError.style.display = 'none';
        if (messageError) messageError.style.display = 'none';
        
        if (!name.value.trim()) {
            if (nameError) nameError.style.display = 'block';
            isValid = false;
        }
        
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value)) {
            if (emailError) emailError.style.display = 'block';
            isValid = false;
        }
        
        if (!message.value.trim()) {
            if (messageError) messageError.style.display = 'block';
            isValid = false;
        }
        
        if (isValid) {
            alert('Message sent!');
            contactForm.reset();
        }
    });
}
