// Smooth scrolling for navigation links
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

// RSVP Form Handling
document.getElementById('rsvpForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const guests = document.getElementById('guests').value;
    const attending = document.querySelector('input[name="attending"]:checked').value;
    const dietary = document.getElementById('dietary').value;
    const message = document.getElementById('message').value;
    
    // Create a summary
    const formData = {
        name: name,
        email: email,
        phone: phone,
        guests: guests,
        attending: attending,
        dietary: dietary,
        message: message,
        timestamp: new Date().toLocaleString()
    };
    
    // Store in localStorage for demonstration
    let submissions = JSON.parse(localStorage.getItem('rsvpSubmissions')) || [];
    submissions.push(formData);
    localStorage.setItem('rsvpSubmissions', JSON.stringify(submissions));
    
    // Show success message
    alert(`Thank you, ${name}! Your RSVP has been submitted successfully.\n\nWe look forward to celebrating with you on our special day!`);
    
    // Reset form
    this.reset();
    
    // In a real application, you would send this data to a server
    console.log('Form Data:', formData);
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe event cards and story elements
document.querySelectorAll('.event-card, .story-text, .how-we-met, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Add active link styling
const style = document.createElement('style');
style.textContent = `
    .nav-links a.active {
        color: var(--primary-color);
        border-bottom: 2px solid var(--primary-color);
        padding-bottom: 5px;
    }
`;
document.head.appendChild(style);

console.log('Wedding website loaded successfully! 🎉');
