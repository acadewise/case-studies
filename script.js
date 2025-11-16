document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 5px 30px rgba(0,0,0,0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        }
    });
    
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
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.case-study, .stat-card').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease-out';
        observer.observe(element);
    });
    
    const stats = document.querySelectorAll('.result-stat h3, .stat-card h3');
    const animateCount = (element) => {
        const target = element.textContent;
        const hasPercent = target.includes('%');
        const hasDollar = target.includes('$');
        const hasK = target.includes('K');
        const hasM = target.includes('M');
        const hasMo = target.includes('mo');
        
        let number = parseInt(target.replace(/[^0-9]/g, ''));
        if (!number) return;
        
        let current = 0;
        const increment = number / 40;
        const timer = setInterval(() => {
            current += increment;
            if (current >= number) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                let display = Math.floor(current);
                if (hasPercent) display += '%';
                if (hasDollar && hasK) display = '$' + display + 'K';
                else if (hasDollar && hasM) display = '$' + display + 'M';
                else if (hasDollar) display = '$' + display;
                else if (hasK) display += 'K';
                else if (hasM) display += 'M';
                else if (hasMo) display += 'mo';
                element.textContent = display;
            }
        }, 30);
    };
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCount(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    });
    
    stats.forEach(stat => statsObserver.observe(stat));
});
