
window.onscroll = function () {
    const nav = document.getElementById('mainNav');
    const brand = document.getElementById('brandLogo');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
        nav.style.color = '#1e293b';
        brand.style.color = '#0056b3';
    } else {
        nav.classList.remove('scrolled');
        nav.style.color = 'white';
        brand.style.color = 'white';
    }
};
