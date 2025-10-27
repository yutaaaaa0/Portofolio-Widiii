// 3D Scroll Animation
const elements = document.querySelectorAll('.scroll-element');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        }
    });
});
elements.forEach(el => observer.observe(el));