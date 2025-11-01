
document.addEventListener('DOMContentLoaded', function () {
    // Step card animation
    const stepCards = document.querySelectorAll('.step-card');

    const stepObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 200);
            }
        });
    }, { threshold: 0.1 });

    stepCards.forEach(card => {
        stepObserver.observe(card);
    });

    // Button hover effects
    const buttons = document.querySelectorAll('.cta-button, .secondary-button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-3px)';
        });

        button.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
        });
    });

    // Testimonial slider (mouse drag)
    const testimonialContainer = document.querySelector('.testimonial-container');
    let isDown = false;
    let startX;
    let scrollLeft;

    testimonialContainer.addEventListener('mousedown', (e) => {
        isDown = true;
        testimonialContainer.classList.add('active');
        startX = e.pageX - testimonialContainer.offsetLeft;
        scrollLeft = testimonialContainer.scrollLeft;
    });

    testimonialContainer.addEventListener('mouseleave', () => {
        isDown = false;
        testimonialContainer.classList.remove('active');
    });

    testimonialContainer.addEventListener('mouseup', () => {
        isDown = false;
        testimonialContainer.classList.remove('active');
    });

    testimonialContainer.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - testimonialContainer.offsetLeft;
        const walk = (x - startX) * 2;
        testimonialContainer.scrollLeft = scrollLeft - walk;
    });

    // Header scroll effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
            header.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });
});