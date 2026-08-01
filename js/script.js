document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('.header');
    const btn = document.getElementById("submitBtn");
    const registerBtn = document.getElementById("registerBtn");
    const schoolsGrid = document.querySelector('.schools__grid');
    const dots = document.querySelectorAll('.school-dot');

    
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) { 
                header.classList.add('header--scrolled');
            } else {                   
                header.classList.remove('header--scrolled');
            }
        });
    }

   
    function throttle(fn, wait) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                fn.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, wait);
            }
        }
    }

    if (btn) {
        btn.addEventListener("click", () => {
            const isActive = btn.classList.toggle("hero__submit-btn--active");
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
    }

    
    if (registerBtn) {
        registerBtn.addEventListener("click", function(e) {
            
            const isActive = this.classList.toggle("header__register--active");
            this.setAttribute('aria-pressed', isActive ? 'true' : 'false');

     
            const registerSection = document.querySelector('#register') || document.querySelector('.hero__form-container');
            if (registerSection) {
                e.preventDefault();
                registerSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    
    if (schoolsGrid && dots.length > 0) {
        let isDown = false;
        let startX;
        let scrollLeft;

        schoolsGrid.addEventListener('touchstart', (e) => {
            isDown = true;
            startX = e.touches[0].pageX - schoolsGrid.offsetLeft;
            scrollLeft = schoolsGrid.scrollLeft;
        }, { passive: true });

        schoolsGrid.addEventListener('touchend', () => {
            isDown = false;
        });

        schoolsGrid.addEventListener('touchmove', (e) => {
            if (!isDown) return;
            const x = e.touches[0].pageX - schoolsGrid.offsetLeft;
            const walk = (x - startX) * 1.4; 
            schoolsGrid.scrollLeft = scrollLeft - walk;
        }, { passive: true });

        schoolsGrid.addEventListener('scroll', throttle(() => {
            const currentScroll = schoolsGrid.scrollLeft;
            const card = schoolsGrid.querySelector('.schools__card');
            if (!card) return;
            
            const cardWidth = card.offsetWidth + 15; 
            const index = Math.round(currentScroll / cardWidth);

            dots.forEach((dot, i) => {
                const isActive = i === index;
                dot.classList.toggle('active', isActive);
                dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });
        }, 50));
    }
});