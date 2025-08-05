// Modern Portfolio - Main JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const header = document.querySelector('header');
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links a');
    const backToTopBtn = document.querySelector('.back-to-top');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const skillLevels = document.querySelectorAll('.skill-level');
    const contactForm = document.getElementById('contactForm');
    
    // Initialize the page
    initPage();
    
    // Event Listeners
    window.addEventListener('scroll', handleScroll);
    menuBtn.addEventListener('click', toggleMenu);
    navLinksItems.forEach(item => item.addEventListener('click', closeMenu));
    backToTopBtn.addEventListener('click', scrollToTop);
    filterBtns.forEach(btn => btn.addEventListener('click', filterProjects));
    if (contactForm) contactForm.addEventListener('submit', handleFormSubmit);
    
    // Functions
    function initPage() {
        // Animate skill bars on page load
        setTimeout(() => {
            skillLevels.forEach(skill => {
                const width = skill.style.width;
                skill.style.width = '0';
                setTimeout(() => {
                    skill.style.width = width;
                }, 100);
            });
        }, 500);
        
        // Set active nav link based on current section
        setActiveNavLink();
        
        // Check if back to top button should be visible
        toggleBackToTopBtn();
        
        // Initialize GitHub links hover effect
        initGitHubLinks();
    }
    
    function handleScroll() {
        // Add shadow to header on scroll
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Update active nav link on scroll
        setActiveNavLink();
        
        // Toggle back to top button visibility
        toggleBackToTopBtn();
    }
    
    function toggleMenu() {
        menuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    }
    
    function closeMenu() {
        menuBtn.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }
    
    function setActiveNavLink() {
        // Get current scroll position
        const scrollPosition = window.scrollY + 100;
        
        // Find the current section
        document.querySelectorAll('section').forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remove active class from all links
                navLinksItems.forEach(item => item.classList.remove('active'));
                
                // Add active class to current section link
                const activeLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }
    
    function toggleBackToTopBtn() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }
    
    function scrollToTop(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    function filterProjects(e) {
        const filter = e.target.getAttribute('data-filter');
        
        // Update active filter button
        filterBtns.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        
        // Filter projects
        projectCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }
    
    // GitHub profile link hover effect
    function initGitHubLinks() {
        const githubLinks = document.querySelectorAll('a[href*="github.com/KSPRAO"]');
        
        githubLinks.forEach(link => {
            link.addEventListener('mouseenter', function() {
                this.querySelector('i.fab.fa-github')?.classList.add('fa-spin');
            });
            
            link.addEventListener('mouseleave', function() {
                this.querySelector('i.fab.fa-github')?.classList.remove('fa-spin');
            });
        });
    }
    
    function handleFormSubmit(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const formValues = Object.fromEntries(formData.entries());
        
        // Simple validation
        let isValid = true;
        const requiredFields = ['name', 'email', 'subject', 'message'];
        
        requiredFields.forEach(field => {
            const input = document.getElementById(field);
            if (!formValues[field].trim()) {
                isValid = false;
                input.classList.add('error');
            } else {
                input.classList.remove('error');
            }
        });
        
        if (!isValid) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // In a real application, you would send the form data to a server here
        // For this demo, we'll just show a success message
        alert('Thank you for your message! In a real application, this would be sent to a server.');
        contactForm.reset();
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') !== '#') {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Typing effect for hero section
    const heroTitle = document.querySelector('.hero-content h1');
    if (heroTitle) {
        const text = heroTitle.innerHTML;
        heroTitle.innerHTML = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };
        
        setTimeout(typeWriter, 500);
    }
});