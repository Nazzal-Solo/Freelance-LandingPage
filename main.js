// Plans Data Array
const plans = [
    {
        id: 'landing-portfolio',
        name: 'Landing / Portfolio Website',
        summary: 'Simple single-page sites for portfolios, landing pages, and campaigns',
        priceRange: 'Starting from $500 - $1,500',
        badge: 'Starter',
        features: [
            'Responsive single-page layout',
            'Modern UI + animations',
            'Sections: Hero, About, Services, Contact, etc.',
            'Performance + SEO basics',
            'Deployment included (Netlify/Vercel)'
        ],
        fullFeatures: [
            'Fully responsive design (mobile, tablet, desktop)',
            'Modern UI/UX with smooth animations',
            'Custom sections: Hero, About, Services, Portfolio, Contact',
            'SEO optimization (meta tags, structured data)',
            'Fast loading times and performance optimization',
            'Contact form integration',
            'Social media integration',
            'Deployment to Netlify/Vercel with custom domain setup',
            'Basic analytics setup',
            '1 month of support for minor fixes'
        ],
        deliveryTime: '1-2 weeks',
        included: [
            'Responsive design',
            'Modern animations',
            'SEO basics',
            'Deployment',
            '1 month support'
        ],
        notIncluded: [
            'Backend functionality',
            'Database integration',
            'User authentication',
            'Payment processing'
        ]
    },
    {
        id: 'frontend-app',
        name: 'Frontend App',
        summary: 'Advanced UI apps using modern frameworks like React, Next.js, TypeScript',
        priceRange: 'Starting from $1,500 - $4,000',
        badge: 'Recommended',
        features: [
            'React / Next.js / TypeScript UI',
            'Reusable components',
            'State management if needed',
            'API integration (frontend side)',
            'Authentication UI (if required)',
            'Deployment + optimization'
        ],
        fullFeatures: [
            'React, Next.js, or Vue.js application',
            'TypeScript for type safety',
            'Reusable component library',
            'State management (Redux, Zustand, or Context API)',
            'API integration with external services',
            'Authentication UI (login, signup, password reset)',
            'Form validation and error handling',
            'Responsive design with mobile-first approach',
            'Performance optimization (code splitting, lazy loading)',
            'SEO optimization (for Next.js)',
            'Deployment to Vercel/Netlify with CI/CD',
            '2 months of support and bug fixes'
        ],
        deliveryTime: '2-4 weeks',
        included: [
            'Modern framework setup',
            'Component library',
            'State management',
            'API integration',
            'Deployment',
            '2 months support'
        ],
        notIncluded: [
            'Backend development',
            'Database design',
            'Server-side logic',
            'Third-party API costs'
        ]
    },
    {
        id: 'fullstack-app',
        name: 'Full-Stack App',
        summary: 'Complete system with backend, database, and full functionality',
        priceRange: 'Starting from $3,000 - $8,000',
        badge: 'Popular',
        features: [
            'Full MERN/PERN stack',
            'Database design',
            'REST APIs',
            'Auth (JWT / OAuth)',
            'Admin dashboard',
            'Role management',
            'Deployment + environment setup'
        ],
        fullFeatures: [
            'Full-stack application (MERN/PERN stack)',
            'Custom database design and schema',
            'RESTful API development',
            'JWT authentication or OAuth integration',
            'User roles and permissions system',
            'Admin dashboard with analytics',
            'File upload and storage',
            'Email notifications',
            'Real-time features (if needed)',
            'API documentation',
            'Environment setup and configuration',
            'Deployment to cloud (AWS, Heroku, DigitalOcean)',
            'Database backups and security',
            '3 months of support and maintenance'
        ],
        deliveryTime: '4-8 weeks',
        included: [
            'Full-stack development',
            'Database design',
            'Authentication system',
            'Admin dashboard',
            'API documentation',
            'Deployment',
            '3 months support'
        ],
        notIncluded: [
            'Third-party service costs',
            'Domain and hosting (setup included)',
            'Advanced analytics',
            'Long-term maintenance beyond 3 months'
        ]
    },
    {
        id: 'advanced-platform',
        name: 'Advanced Platform / System',
        summary: 'Enterprise-level platform with complex features and scalability',
        priceRange: 'Starting from $8,000 - $20,000+',
        badge: 'Enterprise',
        features: [
            'Multi-dashboard platform',
            'Complex roles & permissions',
            'Scalable backend architecture',
            'Advanced analytics / reports',
            'Third-party integrations',
            'Long-term support option',
            'Phased delivery timeline'
        ],
        fullFeatures: [
            'Enterprise-grade platform architecture',
            'Multiple dashboards (admin, user, manager, etc.)',
            'Advanced role-based access control (RBAC)',
            'Scalable microservices architecture (if needed)',
            'Advanced analytics and reporting system',
            'Third-party API integrations (payment, email, SMS, etc.)',
            'Real-time notifications and updates',
            'Advanced search and filtering',
            'Data export and import functionality',
            'Comprehensive admin panel',
            'API rate limiting and security',
            'Automated testing and CI/CD pipeline',
            'Cloud deployment with auto-scaling',
            'Database optimization and caching',
            'Security audits and compliance',
            'Phased delivery with milestones',
            '6+ months of support and maintenance',
            'Optional: Long-term partnership for updates'
        ],
        deliveryTime: '8-16 weeks (phased)',
        included: [
            'Enterprise architecture',
            'Multi-dashboard system',
            'Advanced RBAC',
            'Analytics & reporting',
            'Third-party integrations',
            'Phased delivery',
            '6+ months support'
        ],
        notIncluded: [
            'Third-party service subscriptions',
            'Infrastructure costs',
            'Ongoing maintenance beyond support period',
            'Custom enterprise features (negotiable)'
        ]
    }
];

// Portfolio Projects Data
const portfolioProjects = [
    {
        title: 'E-Commerce Platform',
        description: 'Full-stack e-commerce solution with payment integration and admin dashboard.',
        tags: ['React', 'Node.js', 'MongoDB', 'Stripe']
    },
    {
        title: 'Task Management App',
        description: 'Collaborative task management tool with real-time updates and team features.',
        tags: ['Next.js', 'PostgreSQL', 'Socket.io']
    },
    {
        title: 'Portfolio Website',
        description: 'Modern portfolio website with smooth animations and responsive design.',
        tags: ['HTML', 'CSS', 'JavaScript']
    },
    {
        title: 'Analytics Dashboard',
        description: 'Data visualization dashboard with charts and real-time metrics.',
        tags: ['React', 'TypeScript', 'Chart.js', 'REST API']
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initializeDarkMode();
    initializeNavbar();
    initializeSmoothScroll();
    initializeIntersectionObserver();
    renderPortfolio();
    renderPlans();
    initializePlanDetails();
    initializeContactForm();
    handleHashRouting();
    initializeBackToTop();
});

// Dark Mode Toggle
function initializeDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // Apply saved theme
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
    }
    
    // Toggle dark mode
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark');
            const isDark = document.body.classList.contains('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    }
}

// Navbar scroll effect
function initializeNavbar() {
    const navbar = document.getElementById('navbar');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.querySelector('.nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

// Smooth scrolling for anchor links
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#home') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Update URL hash
                if (href !== '#plans') {
                    window.history.pushState(null, null, href);
                }
            }
        });
    });
}

// Intersection Observer for scroll animations
function initializeIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    // Also observe plan cards for animation
    const planCardsObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, observerOptions);
    
    // Observe plan cards after they're rendered
    setTimeout(() => {
        document.querySelectorAll('.plan-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            planCardsObserver.observe(card);
        });
    }, 100);
}

// Render Portfolio Projects
function renderPortfolio() {
    const portfolioGrid = document.getElementById('portfolioGrid');
    if (!portfolioGrid) return;

    portfolioGrid.innerHTML = portfolioProjects.map(project => `
        <div class="portfolio-card">
            <div class="portfolio-card-image">🚀</div>
            <div class="portfolio-card-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="portfolio-tags">
                    ${project.tags.map(tag => `<span class="portfolio-tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

// Render Plans
function renderPlans() {
    const plansGrid = document.getElementById('plansGrid');
    if (!plansGrid) return;

    // Map badge names to data attribute values
    const badgeMap = {
        'Starter': 'starter',
        'Recommended': 'recommended',
        'Popular': 'popular',
        'Enterprise': 'enterprise'
    };

    plansGrid.innerHTML = plans.map(plan => {
        const badgeAttr = badgeMap[plan.badge] || 'starter';
        const isRecommended = plan.badge === 'Recommended';
        
        // Format title to avoid lonely "/" - use non-breaking space after slash
        const formattedTitle = plan.name.replace(/ \/ /g, ' /\u00A0');
        
        // Always show exactly 4 preview features, pad if needed
        const previewFeatures = plan.features.slice(0, 4);
        while (previewFeatures.length < 4) {
            previewFeatures.push(' ');
        }
        
        return `
        <div class="plan-card${isRecommended ? ' is-recommended' : ''}">
            <div class="plan-badge" data-badge="${badgeAttr}">${plan.badge}</div>
            <h3 class="plan-title">${formattedTitle}</h3>
            <p class="plan-desc">${plan.summary}</p>
            <div class="plan-price">${plan.priceRange}</div>
            <ul class="plan-features">
                ${previewFeatures.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            <div class="plan-actions">
                <button class="btn-primary" onclick="showPlanDetails('${plan.id}')">See Details</button>
                <button class="btn-secondary" onclick="selectPlan('${plan.id}')">Start This Plan</button>
            </div>
        </div>
        `;
    }).join('');
}

// Show Plan Details Overlay
function showPlanDetails(planId) {
    const plan = plans.find(p => p.id === planId);
    if (!plan) return;

    const overlay = document.getElementById('planDetailsOverlay');
    const panel = document.getElementById('planDetailsPanel');
    const content = document.getElementById('planDetailsContent');
    const footer = document.getElementById('planDetailsFooter');
    const backdrop = document.getElementById('planDetailsBackdrop');
    
    if (!overlay || !content || !footer) return;

    // Prevent body scroll when overlay is open
    document.body.style.overflow = 'hidden';

    // Map badge names to data attribute values
    const badgeMap = {
        'Starter': 'starter',
        'Recommended': 'recommended',
        'Popular': 'popular',
        'Enterprise': 'enterprise'
    };
    const badgeAttr = badgeMap[plan.badge] || 'starter';

    // Render scrollable content
    content.innerHTML = `
        <div class="plan-details-header">
            <h2 class="plan-details-title">${plan.name}</h2>
            <span class="plan-details-badge" data-badge="${badgeAttr}">${plan.badge}</span>
        </div>
        <div class="plan-details-price">${plan.priceRange}</div>
        
        <div class="plan-details-grid">
            <div class="plan-details-section">
                <h3>Delivery Time</h3>
                <p>${plan.deliveryTime}</p>
            </div>
            
            <div class="plan-details-section">
                <h3>Full Features</h3>
                <ul class="plan-details-features">
                    ${plan.fullFeatures.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
        </div>

        <div class="plan-details-grid">
            <div class="plan-details-section">
                <h3>What's Included</h3>
                <ul class="plan-details-features">
                    ${plan.included.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>

            <div class="plan-details-section">
                <h3>Not Included</h3>
                <ul class="plan-details-features">
                    ${plan.notIncluded.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;

    // Render sticky footer with actions
    footer.innerHTML = `
        <div class="plan-details-actions">
            <button class="btn-primary" onclick="selectPlan('${plan.id}')">Choose This Plan</button>
            <button class="btn-secondary" onclick="closePlanDetails()">Back to Plans</button>
        </div>
    `;

    // Show overlay
    overlay.classList.remove('hidden');
    setTimeout(() => {
        overlay.classList.add('active');
    }, 10);

    // Close on backdrop click
    if (backdrop) {
        backdrop.onclick = closePlanDetails;
    }

    // Close on ESC key
    const handleEsc = (e) => {
        if (e.key === 'Escape') {
            closePlanDetails();
            document.removeEventListener('keydown', handleEsc);
        }
    };
    document.addEventListener('keydown', handleEsc);

    // Update URL hash
    window.history.pushState({ planId }, '', `#plan=${planId}`);
}

// Close Plan Details Overlay
function closePlanDetails() {
    const overlay = document.getElementById('planDetailsOverlay');
    if (!overlay) return;

    overlay.classList.remove('active');
    setTimeout(() => {
        overlay.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);

    // Update URL hash
    window.history.pushState(null, '', '#plans');
}

// Back to Plans (alias for closePlanDetails)
function backToPlans() {
    closePlanDetails();
    
    // Scroll to plans section
    setTimeout(() => {
        const plansSection = document.getElementById('plans');
        if (plansSection) {
            const offsetTop = plansSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }, 350);
}

// Select Plan (scrolls to contact and auto-fills)
function selectPlan(planId) {
    const plan = plans.find(p => p.id === planId);
    if (!plan) return;

    // Close overlay
    closePlanDetails();

    // Scroll to contact form after overlay closes
    setTimeout(() => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            const offsetTop = contactSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }, 350);

    // Auto-fill plan in dropdown
    setTimeout(() => {
        const planSelect = document.getElementById('plan');
        if (planSelect) {
            planSelect.value = planId;
        }
    }, 400);

    // Update URL hash
    window.history.pushState(null, null, '#contact');
}

// Initialize Plan Details (handle hash routing on load)
function initializePlanDetails() {
    // Populate plan dropdown
    const planSelect = document.getElementById('plan');
    if (planSelect) {
        plans.forEach(plan => {
            const option = document.createElement('option');
            option.value = plan.id;
            option.textContent = plan.name;
            planSelect.appendChild(option);
        });
    }
}

// Handle Hash Routing
function handleHashRouting() {
    // Check URL hash on load
    const checkHash = () => {
        const hash = window.location.hash;
        if (hash.startsWith('#plan=')) {
            const planId = hash.split('=')[1];
            setTimeout(() => {
                showPlanDetails(planId);
            }, 300);
        }
    };

    // Check on load
    if (document.readyState === 'complete') {
        checkHash();
    } else {
        window.addEventListener('load', checkHash);
    }

    // Handle browser back/forward
    window.addEventListener('popstate', (e) => {
        const hash = window.location.hash;
        if (hash.startsWith('#plan=')) {
            const planId = hash.split('=')[1];
            showPlanDetails(planId);
        } else {
            closePlanDetails();
        }
    });
}

// Contact Form Handler
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            plan: formData.get('plan'),
            description: formData.get('description')
        };

        // Show success message
        if (formMessage) {
            formMessage.textContent = `Thank you, ${data.name}! Your message has been received. I'll get back to you soon.`;
            formMessage.classList.add('success');
            formMessage.style.display = 'block';
        }

        // Reset form
        contactForm.reset();

        // Hide message after 5 seconds
        setTimeout(() => {
            if (formMessage) {
                formMessage.style.display = 'none';
                formMessage.classList.remove('success');
            }
        }, 5000);

        // In a real application, you would send this data to a server
        console.log('Form submitted:', data);
    });
}

// Back to Top Button
function initializeBackToTop() {
    const backToTopButton = document.getElementById('backToTop');
    if (!backToTopButton) return;

    // Show/hide button based on scroll position
    function toggleBackToTop() {
        if (window.scrollY > 300) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    }

    // Scroll to top when clicked
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Listen for scroll events
    window.addEventListener('scroll', toggleBackToTop);
    
    // Check initial scroll position
    toggleBackToTop();
}

// Make functions globally available for onclick handlers
window.showPlanDetails = showPlanDetails;
window.closePlanDetails = closePlanDetails;
window.backToPlans = backToPlans;
window.selectPlan = selectPlan;
