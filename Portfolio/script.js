// Mobile Navigation Toggle
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('#navbar');

if (menuIcon && navbar) {
    menuIcon.addEventListener('click', () => {
        menuIcon.classList.toggle('fa-xmark');
        menuIcon.classList.toggle('fa-bars');
        navbar.classList.toggle('active');
    });

    // Close menu when clicking a link
    navbar.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
            navbar.classList.remove('active');
        });
    });
}

// Scroll Spy: Highlight active nav link on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    sections.forEach(sec => {
        const top = sec.offsetTop - 140;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');

        if (scrollY >= top && scrollY < top + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                const targetLink = document.querySelector(`.navbar a[href*="${id}"]`);
                if (targetLink) {
                    targetLink.classList.add('active');
                }
            });
        }
    });

    // Close mobile menu on scroll if open
    if (navbar && navbar.classList.contains('active')) {
        menuIcon.classList.remove('fa-xmark');
        menuIcon.classList.add('fa-bars');
        navbar.classList.remove('active');
    }
});

// Dynamic year in footer
const currentYearEl = document.querySelector('#current-year');
if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
}

// Interactive Contact Form Handling
const contactForm = document.querySelector('#contactForm');
const formFeedback = document.querySelector('#form-feedback');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.querySelector('#contact-name').value.trim();
        const email = document.querySelector('#contact-email').value.trim();
        const subject = document.querySelector('#contact-subject').value.trim();
        const message = document.querySelector('#contact-message').value.trim();

        if (formFeedback) {
            formFeedback.style.display = 'block';
            formFeedback.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thank you, <strong>${name}</strong>! Preparing your email to Collins...`;
        }

        // Open mailto with prefilled details
        const mailtoUrl = `mailto:yatorcollins44@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Hi Collins,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
        
        setTimeout(() => {
            window.location.href = mailtoUrl;
        }, 800);

        contactForm.reset();
    });
}
