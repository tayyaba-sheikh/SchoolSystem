// Scroll + Active Link Script...
const links = document.querySelectorAll('.navbar-nav .nav-link');

// Smooth scroll on click...
links.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            window.scrollTo({ top: target.offsetTop - 100, behavior: 'smooth' });
        }
        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Update active link when scrolling...
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 120;
    document.querySelectorAll('section').forEach(section => {
        if (scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight) {
            links.forEach(link =>
                link.classList.toggle('active', link.getAttribute('href') === `#${section.id}`)
            );
        }
    });
});

// Admission Form Submission...
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("admissionForm");
    const msg = document.getElementById("ackMsg");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            form.reset();
            msg.classList.remove("d-none");
            msg.scrollIntoView({ behavior: "smooth" });
        });
    }
});
