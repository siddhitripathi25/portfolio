let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });

    /*==================== sticky navbar ====================*/
    let header = document.querySelector('header');

    header.classList.toggle('sticky', window.scrollY > 100);

    /*==================== remove toggle icon and navbar when click navbar link (scroll) ====================*/
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

/*==================== scroll reveal ====================*/
ScrollReveal({
    // reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200
});

ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });

/*==================== typed js ====================*/
const typed = new Typed('.multiple-text', {
    strings: ['Frontend Developer', 'YouTuber', 'Blogger'],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});

/*==================== custom cursor ====================*/
const cursor = document.createElement('div');
cursor.classList.add('cursor');
document.body.appendChild(cursor);

const cursor2 = document.createElement('div');
cursor2.classList.add('cursor2');
document.body.appendChild(cursor2);

// Optimize cursor with transform and requestAnimationFrame
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;
let cursor2X = 0, cursor2Y = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    // Lead cursor (fast)
    cursorX += (mouseX - cursorX) * 0.1;
    cursorY += (mouseY - cursorY) * 0.1;
    cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;

    // Trail cursor (smooth lag)
    cursor2X += (mouseX - cursor2X) * 0.2;
    cursor2Y += (mouseY - cursor2Y) * 0.2;
    cursor2.style.transform = `translate(${cursor2X}px, ${cursor2Y}px)`;

    requestAnimationFrame(animateCursor);
}

animateCursor();

/*==================== vanilla tilt ====================*/
VanillaTilt.init(document.querySelectorAll(".portfolio-box, .skill-box"), {
    max: 25,
    speed: 400
});

/*==================== theme switcher ====================*/
let themeSwitcher = document.querySelector('.theme-switch-wrapper');
let themeTrigger = document.querySelector('.theme-switch-trigger');

themeTrigger.onclick = () => {
    themeSwitcher.classList.toggle('active');
}

// Use addEventListener for scroll to avoid overwriting logic
window.addEventListener('scroll', () => {
    themeSwitcher.classList.remove('active');

    // Skills Animation
    let skillsSection = document.querySelector('.skills');
    if (skillsSection && window.scrollY >= skillsSection.offsetTop - 300) {
        document.querySelectorAll('.circle').forEach(circle => {
            let percent = circle.getAttribute('data-percent');
            let svgCircle = circle.querySelector('svg circle:nth-child(2)');
            // 440 is the circumference (2 * pi * 70 approx)
            svgCircle.style.strokeDashoffset = 440 - (440 * percent) / 100;
        });
    }
});

function setTheme(color) {
    document.documentElement.style.setProperty('--main-color', color);
}

/*==================== particles js ====================*/
particlesJS("particles-js", {
    "particles": {
        "number": {
            "value": 100, // Increased density
            "density": {
                "enable": true,
                "value_area": 800
            }
        },
        "color": {
            "value": "#0ef"
        },
        "shape": {
            "type": "circle",
            "stroke": {
                "width": 0,
                "color": "#000000"
            },
            "polygon": {
                "nb_sides": 5
            }
        },
        "opacity": {
            "value": 0.5,
            "random": false,
            "anim": {
                "enable": false,
                "speed": 1,
                "opacity_min": 0.1,
                "sync": false
            }
        },
        "size": {
            "value": 4, // Slightly larger particles
            "random": true,
            "anim": {
                "enable": false,
                "speed": 40,
                "size_min": 0.1,
                "sync": false
            }
        },
        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#0ef",
            "opacity": 0.4,
            "width": 1
        },
        "move": {
            "enable": true,
            "speed": 6,
            "direction": "none",
            "random": false,
            "straight": false,
            "out_mode": "out",
            "bounce": false,
            "attract": {
                "enable": false,
                "rotateX": 600,
                "rotateY": 1200
            }
        }
    },
    "interactivity": {
        "detect_on": "window", // Changed to window for full screen detection
        "events": {
            "onhover": {
                "enable": true,
                "mode": "repulse"
            },
            "onclick": {
                "enable": true,
                "mode": "push"
            },
            "resize": true
        },
        "modes": {
            "grab": {
                "distance": 400,
                "line_linked": {
                    "opacity": 1
                }
            },
            "bubble": {
                "distance": 400,
                "size": 40,
                "duration": 2,
                "opacity": 8,
                "speed": 3
            },
            "repulse": {
                "distance": 100, // Reduced distance for tighter, faster "scatter" feel
                "duration": 0.4
            },
            "push": {
                "particles_nb": 4
            },
            "remove": {
                "particles_nb": 2
            }
        }
    },
    "retina_detect": true
});