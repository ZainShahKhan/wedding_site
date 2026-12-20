// Intersection Observer for "reveal" animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
            // Stop observing after first animation
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Target elements for animation
document.querySelectorAll('.animate-reveal, .animate-slide-up').forEach(el => {
    observer.observe(el);
});

// Parallax Effect for Floral Frame
document.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;

    // Calculate normalized mouse coordinates (-1 to 1)
    // Assuming a standard screen size, but we can make it responsive
    const moveX = (x / window.innerWidth) - 0.5;
    const moveY = (y / window.innerHeight) - 0.5;

    document.documentElement.style.setProperty('--mouse-x', moveX);
    document.documentElement.style.setProperty('--mouse-y', moveY);
});

// Countdown Logic
/**
 * Target Date: January 24, 2027, 20:00:00 (8:00 PM)
 * Month index: 0 = January, 1 = February, ..., 11 = December
 */
const targetDate = new Date(2027, 0, 24, 20, 0, 0).getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    const countdownElement = document.getElementById('countdown');
    if (!countdownElement) return;

    if (distance < 0) {
        countdownElement.innerHTML = "The Celebration has Begun!";
        return;
    }

    // Time calculations
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update inner HTML with a clean, structured layout
    countdownElement.innerHTML = `
        <div class="flex flex-col items-center">
            <span class="text-4xl md:text-6xl">${days}</span>
            <span class="text-xs uppercase tracking-widest">Days</span>
        </div>
        <div class="flex flex-col items-center">
            <span class="text-4xl md:text-6xl">${hours}</span>
            <span class="text-xs uppercase tracking-widest">Hrs</span>
        </div>
        <div class="flex flex-col items-center">
            <span class="text-4xl md:text-6xl">${minutes}</span>
            <span class="text-xs uppercase tracking-widest">Min</span>
        </div>
        <div class="flex flex-col items-center">
            <span class="text-4xl md:text-6xl">${seconds}</span>
            <span class="text-xs uppercase tracking-widest">Sec</span>
        </div>
    `;
}

// Initial call and interval
updateCountdown();
setInterval(updateCountdown, 1000);
