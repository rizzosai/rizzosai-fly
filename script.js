// Sample data for recipes and blog posts
const recipes = [
    {
        id: 1,
        title: "Mediterranean Stuffed Peppers",
        image: "https://images.unsplash.com/photo-1601672111036-3bbab2fe2271?w=400&h=300&fit=crop",
        cookTime: "45 min",
        difficulty: "Medium",
        servings: "4",
        description: "Colorful bell peppers stuffed with quinoa, feta cheese, and Mediterranean vegetables.",
        tags: ["vegetarian", "dinner", "mediterranean"],
        category: "dinner"
    },
    {
        id: 2,
        title: "Fluffy Pancakes with Berry Compote",
        image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop",
        cookTime: "20 min",
        difficulty: "Easy",
        servings: "3",
        description: "Light and airy pancakes served with a homemade mixed berry compote and maple syrup.",
        tags: ["breakfast", "sweet", "berries"],
        category: "breakfast"
    },
    {
        id: 3,
        title: "Thai Green Curry Chicken",
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=300&fit=crop",
        cookTime: "35 min",
        difficulty: "Medium",
        servings: "4",
        description: "Aromatic and spicy Thai green curry with tender chicken and fresh vegetables.",
        tags: ["spicy", "dinner", "thai"],
        category: "dinner"
    },
    {
        id: 4,
        title: "Chocolate Lava Cake",
        image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=300&fit=crop",
        cookTime: "25 min",
        difficulty: "Hard",
        servings: "2",
        description: "Decadent individual chocolate cakes with a molten chocolate center.",
        tags: ["dessert", "chocolate", "romantic"],
        category: "dessert"
    },
    {
        id: 5,
        title: "Asian Fusion Salad Bowl",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
        cookTime: "15 min",
        difficulty: "Easy",
        servings: "2",
        description: "Fresh and vibrant salad with mixed greens, edamame, and sesame ginger dressing.",
        tags: ["vegetarian", "lunch", "healthy"],
        category: "lunch"
    },
    {
        id: 6,
        title: "Homemade Sourdough Bread",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop",
        cookTime: "6 hours",
        difficulty: "Hard",
        servings: "8",
        description: "Artisanal sourdough bread with a crispy crust and tangy, chewy interior.",
        tags: ["bread", "breakfast", "artisanal"],
        category: "breakfast"
    }
];

const blogPosts = [
    {
        id: 1,
        title: "10 Essential Kitchen Tools Every Home Cook Needs",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
        date: "March 15, 2025",
        excerpt: "Discover the must-have kitchen tools that will transform your cooking experience and help you create restaurant-quality meals at home.",
        category: "tips"
    },
    {
        id: 2,
        title: "The Art of Meal Planning: Save Time and Money",
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop",
        date: "March 10, 2025",
        excerpt: "Learn how strategic meal planning can revolutionize your weekly routine while reducing food waste and grocery expenses.",
        category: "lifestyle"
    },
    {
        id: 3,
        title: "Seasonal Cooking: Making the Most of Spring Produce",
        image: "https://images.unsplash.com/photo-1516594915697-90bfb4b0c7ba?w=400&h=300&fit=crop",
        date: "March 5, 2025",
        excerpt: "Explore the vibrant flavors of spring with fresh asparagus, peas, and early herbs in these seasonal recipe inspirations.",
        category: "seasonal"
    }
];

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const filterTags = document.querySelectorAll('.filter-tag');
const recipesGrid = document.getElementById('recipesGrid');
const blogGrid = document.getElementById('blogGrid');

// State
let currentFilter = 'all';
let searchQuery = '';

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    renderRecipes();
    renderBlogPosts();
    initializeSearch();
    initializeFilters();
    initializeForms();
});

// Navigation functionality
function initializeNavigation() {
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        // Animate hamburger bars
        const bars = hamburger.querySelectorAll('.bar');
        bars.forEach((bar, index) => {
            if (navMenu.classList.contains('active')) {
                if (index === 0) bar.style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                if (index === 1) bar.style.opacity = '0';
                if (index === 2) bar.style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            }
        });
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const bars = hamburger.querySelectorAll('.bar');
            bars.forEach(bar => {
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            });
        });
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Search functionality
function initializeSearch() {
    const performSearch = () => {
        searchQuery = searchInput.value.toLowerCase();
        renderRecipes();
    };

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Real-time search
    searchInput.addEventListener('input', function() {
        setTimeout(performSearch, 300); // Debounce search
    });
}

// Filter functionality
function initializeFilters() {
    filterTags.forEach(tag => {
        tag.addEventListener('click', function() {
            // Remove active class from all tags
            filterTags.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tag
            this.classList.add('active');
            
            // Update current filter
            currentFilter = this.dataset.filter;
            
            // Re-render recipes
            renderRecipes();
        });
    });
}

// Render recipes
function renderRecipes() {
    const filteredRecipes = recipes.filter(recipe => {
        const matchesSearch = !searchQuery || 
            recipe.title.toLowerCase().includes(searchQuery) ||
            recipe.description.toLowerCase().includes(searchQuery) ||
            recipe.tags.some(tag => tag.toLowerCase().includes(searchQuery));
        
        const matchesFilter = currentFilter === 'all' || 
            recipe.category === currentFilter ||
            recipe.tags.includes(currentFilter);
            
        return matchesSearch && matchesFilter;
    });

    recipesGrid.innerHTML = '';
    
    if (filteredRecipes.length === 0) {
        recipesGrid.innerHTML = '<p style="text-align: center; color: var(--text-light); font-size: 1.1rem;">No recipes found matching your criteria.</p>';
        return;
    }

    filteredRecipes.forEach(recipe => {
        const recipeCard = createRecipeCard(recipe);
        recipesGrid.appendChild(recipeCard);
    });
}

// Create recipe card
function createRecipeCard(recipe) {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    
    card.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.title}" />
        <div class="recipe-card-content">
            <h3>${recipe.title}</h3>
            <div class="recipe-meta">
                <span><i class="fas fa-clock"></i> ${recipe.cookTime}</span>
                <span><i class="fas fa-signal"></i> ${recipe.difficulty}</span>
                <span><i class="fas fa-users"></i> ${recipe.servings} servings</span>
            </div>
            <p class="recipe-description">${recipe.description}</p>
            <div class="recipe-tags">
                ${recipe.tags.map(tag => `<span class="recipe-tag">${tag}</span>`).join('')}
            </div>
        </div>
    `;

    // Add click event for future recipe detail page
    card.addEventListener('click', () => {
        // This would typically navigate to a recipe detail page
        console.log(`Clicked on recipe: ${recipe.title}`);
        // For now, we'll show an alert
        alert(`Recipe details for "${recipe.title}" would open here!`);
    });

    return card;
}

// Render blog posts
function renderBlogPosts() {
    blogPosts.forEach(post => {
        const blogCard = createBlogCard(post);
        blogGrid.appendChild(blogCard);
    });
}

// Create blog card
function createBlogCard(post) {
    const card = document.createElement('div');
    card.className = 'blog-card';
    
    card.innerHTML = `
        <img src="${post.image}" alt="${post.title}" />
        <div class="blog-card-content">
            <div class="blog-date">${post.date}</div>
            <h3>${post.title}</h3>
            <p class="blog-excerpt">${post.excerpt}</p>
            <a href="#" class="read-more">Read More →</a>
        </div>
    `;

    // Add click event for future blog detail page
    card.addEventListener('click', (e) => {
        if (e.target.classList.contains('read-more')) {
            e.preventDefault();
            console.log(`Clicked on blog post: ${post.title}`);
            alert(`Blog post "${post.title}" would open here!`);
        }
    });

    return card;
}

// Form handling
function initializeForms() {
    // Contact form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const message = this.querySelector('textarea').value;
            
            // Simple validation
            if (!name || !email || !message) {
                alert('Please fill in all fields.');
                return;
            }
            
            // Simulate form submission
            alert(`Thank you, ${name}! Your message has been sent. We'll get back to you at ${email} soon!`);
            this.reset();
        });
    }

    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            
            if (!email) {
                alert('Please enter your email address.');
                return;
            }
            
            // Simulate newsletter subscription
            alert(`Thank you! You've been subscribed to our newsletter at ${email}`);
            this.reset();
        });
    }
}

// Scroll animations (optional enhancement)
function initializeScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    // Observe recipe and blog cards for animation
    document.querySelectorAll('.recipe-card, .blog-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'var(--background-white)';
        header.style.backdropFilter = 'none';
    }
});

// Initialize scroll animations after content is loaded
setTimeout(initializeScrollAnimations, 100);