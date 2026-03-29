// Academic Proposal Website - Interactive Features

class AcademicProposal {
    constructor() {
        this.init();
    }

    init() {
        this.initAOS();
        this.initNavbar();
        this.initCounters();
        this.initTimeline();
        this.initNetworkGraph();
        this.initScrollAnimations();
        this.initSmoothScrolling();
        this.initProgressBars();
        this.initTechTooltips();
        this.initContactForms();
    }

    // Initialize AOS (Animate On Scroll)
    initAOS() {
        AOS.init({
            duration: 1000,
            easing: 'ease-in-out-cubic',
            once: true,
            offset: 100,
            delay: 100
        });
    }

    // Initialize Navbar Effects
    initNavbar() {
        const navbar = document.querySelector('.navbar');
        const sections = document.querySelectorAll('section[id]');
        
        // Navbar background change on scroll
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('navbar-dark');
            } else {
                navbar.classList.remove('navbar-dark');
            }
            
            // Update active nav link
            this.updateActiveNavLink(sections);
        });

        // Smooth scroll for navigation links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                if (targetId.startsWith('#')) {
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        targetElement.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            });
        });
    }

    // Update active navigation link
    updateActiveNavLink(sections) {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // Initialize animated counters
    initCounters() {
        const counters = document.querySelectorAll('.counter');
        const observerOptions = {
            threshold: 0.7
        };

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

    // Animate individual counter
    animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };

        updateCounter();
    }

    // Initialize timeline animations
    initTimeline() {
        const progressBars = document.querySelectorAll('.timeline-progress .progress-bar');
        const observerOptions = {
            threshold: 0.5
        };

        const progressObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBar = entry.target;
                    const width = progressBar.getAttribute('data-width');
                    setTimeout(() => {
                        progressBar.style.width = width;
                    }, 500);
                    progressObserver.unobserve(progressBar);
                }
            });
        }, observerOptions);

        progressBars.forEach(bar => {
            progressObserver.observe(bar);
        });
    }

    // Initialize Network Graph (D3.js)
    initNetworkGraph() {
        const networkContainer = document.getElementById('network-graph');
        if (!networkContainer) return;

        // Sample network data
        const nodes = [
            { id: "client", name: "Academic Profile", group: 1, size: 30 },
            { id: "ai", name: "AI Development", group: 2, size: 25 },
            { id: "web", name: "Web Development", group: 3, size: 25 },
            { id: "network", name: "Network Analysis", group: 4, size: 20 },
            { id: "research", name: "Research", group: 5, size: 25 },
            { id: "pawan", name: "Pawan A.", group: 6, size: 15 },
            { id: "vinuja", name: "Vinuja S.", group: 6, size: 15 },
            { id: "automation", name: "Automation", group: 2, size: 20 },
            { id: "design", name: "UI/UX Design", group: 7, size: 20 }
        ];

        const links = [
            { source: "client", target: "ai", value: 8 },
            { source: "client", target: "web", value: 10 },
            { source: "client", target: "network", value: 6 },
            { source: "ai", target: "automation", value: 7 },
            { source: "web", target: "design", value: 8 },
            { source: "ai", target: "research", value: 6 },
            { source: "pawan", target: "ai", value: 9 },
            { source: "pawan", target: "automation", value: 8 },
            { source: "vinuja", target: "web", value: 8 },
            { source: "vinuja", target: "design", value: 9 },
            { source: "network", target: "research", value: 7 }
        ];

        const width = networkContainer.clientWidth;
        const height = 500;

        const svg = d3.select("#network-graph")
            .append("svg")
            .attr("width", width)
            .attr("height", height);

        const simulation = d3.forceSimulation(nodes)
            .force("link", d3.forceLink(links).id(d => d.id).distance(100))
            .force("charge", d3.forceManyBody().strength(-300))
            .force("center", d3.forceCenter(width / 2, height / 2))
            .force("collision", d3.forceCollide().radius(d => d.size + 5));

        const link = svg.append("g")
            .selectAll("line")
            .data(links)
            .enter().append("line")
            .attr("stroke", "#999")
            .attr("stroke-opacity", 0.6)
            .attr("stroke-width", d => Math.sqrt(d.value));

        const node = svg.append("g")
            .selectAll("circle")
            .data(nodes)
            .enter().append("circle")
            .attr("r", d => d.size)
            .attr("fill", d => d3.schemeCategory10[d.group])
            .attr("stroke", "#fff")
            .attr("stroke-width", 2)
            .call(d3.drag()
                .on("start", dragstarted)
                .on("drag", dragged)
                .on("end", dragended));

        const label = svg.append("g")
            .selectAll("text")
            .data(nodes)
            .enter().append("text")
            .text(d => d.name)
            .attr("font-size", 12)
            .attr("font-family", "Inter, sans-serif")
            .attr("text-anchor", "middle")
            .attr("dy", 4);

        simulation.on("tick", () => {
            link
                .attr("x1", d => d.source.x)
                .attr("y1", d => d.source.y)
                .attr("x2", d => d.target.x)
                .attr("y2", d => d.target.y);

            node
                .attr("cx", d => d.x)
                .attr("cy", d => d.y);

            label
                .attr("x", d => d.x)
                .attr("y", d => d.y);
        });

        function dragstarted(event, d) {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            d.fx = d.x;
            d.fy = d.y;
        }

        function dragged(event, d) {
            d.fx = event.x;
            d.fy = event.y;
        }

        function dragended(event, d) {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
        }

        // Network controls
        document.getElementById('reset-network').addEventListener('click', () => {
            simulation.alphaTarget(0.3).restart();
        });

        document.getElementById('toggle-labels').addEventListener('click', () => {
            const labels = document.querySelectorAll('#network-graph text');
            labels.forEach(label => {
                label.style.display = label.style.display === 'none' ? 'block' : 'none';
            });
        });
    }

    // Initialize scroll animations
    initScrollAnimations() {
        const animatedElements = document.querySelectorAll('[data-aos]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('aos-animate');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animatedElements.forEach(element => {
            observer.observe(element);
        });
    }

    // Initialize smooth scrolling
    initSmoothScrolling() {
        // Add smooth scrolling to all anchor links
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
    }

    // Initialize progress bars
    initProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBar = entry.target;
                    const width = progressBar.getAttribute('data-width') || '100%';
                    setTimeout(() => {
                        progressBar.style.width = width;
                    }, 300);
                    observer.unobserve(progressBar);
                }
            });
        }, { threshold: 0.5 });

        progressBars.forEach(bar => {
            observer.observe(bar);
        });
    }

    // Initialize technology tooltips
    initTechTooltips() {
        const techItems = document.querySelectorAll('.tech-item');
        
        techItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                const tooltip = item.querySelector('::after');
                if (tooltip) {
                    tooltip.style.opacity = '1';
                    tooltip.style.visibility = 'visible';
                }
            });

            item.addEventListener('mouseleave', () => {
                const tooltip = item.querySelector('::after');
                if (tooltip) {
                    tooltip.style.opacity = '0';
                    tooltip.style.visibility = 'hidden';
                }
            });
        });
    }

    // Initialize contact forms
    initContactForms() {
        const contactButtons = document.querySelectorAll('.action-buttons .btn');
        
        contactButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                
                if (button.textContent.includes('Schedule Consultation')) {
                    this.openSchedulingModal();
                } else if (button.textContent.includes('Download Proposal')) {
                    this.downloadProposal();
                } else if (button.textContent.includes('Live Chat')) {
                    this.openLiveChat();
                }
            });
        });
    }

    // Open scheduling modal
    openSchedulingModal() {
        // Create modal for scheduling consultation
        const modal = document.createElement('div');
        modal.className = 'modal fade';
        modal.innerHTML = `
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Schedule Consultation</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <p>Contact us to schedule your consultation:</p>
                        <ul>
                            <li><strong>Email:</strong> ppaawwaann1113@gmail.com</li>
                            <li><strong>Phone:</strong> 070 6822208</li>
                            <li><strong>Alternative:</strong> saviibae50@gmail.com</li>
                        </ul>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        const modalInstance = new bootstrap.Modal(modal);
        modalInstance.show();
        
        modal.addEventListener('hidden.bs.modal', () => {
            document.body.removeChild(modal);
        });
    }

    // Download proposal
    downloadProposal() {
        // Create a simple download functionality
        const link = document.createElement('a');
        link.href = '#'; // In a real implementation, this would point to the actual PDF
        link.download = 'Academic-Profile-Website-Proposal.pdf';
        link.click();
        
        // Show notification
        this.showNotification('Proposal download started!', 'success');
    }

    // Open live chat
    openLiveChat() {
        this.showNotification('Live chat feature coming soon! Please contact us via email or phone.', 'info');
    }

    // Show notification
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
        notification.style.cssText = 'top: 100px; right: 20px; z-index: 9999; min-width: 300px;';
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        document.body.appendChild(notification);
        
        // Auto-dismiss after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 5000);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AcademicProposal();
});

// Additional utility functions
window.addEventListener('load', () => {
    // Add loaded class to body for CSS transitions
    document.body.classList.add('loaded');
    
    // Remove preloader if exists
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 300);
        }, 500);
    }
});

// Handle window resize for network graph
window.addEventListener('resize', () => {
    const networkGraph = document.getElementById('network-graph');
    if (networkGraph && networkGraph.querySelector('svg')) {
        // Redraw network graph on resize
        const svg = networkGraph.querySelector('svg');
        svg.setAttribute('width', networkGraph.clientWidth);
    }
});