// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', function() {
      mobileNav.classList.toggle('active');
      
      // Animate hamburger menu
      const hamburgers = mobileMenuBtn.querySelectorAll('.hamburger');
      hamburgers.forEach((hamburger, index) => {
        if (mobileNav.classList.contains('active')) {
          if (index === 0) hamburger.style.transform = 'rotate(45deg) translate(5px, 5px)';
          if (index === 1) hamburger.style.opacity = '0';
          if (index === 2) hamburger.style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
          hamburger.style.transform = 'none';
          hamburger.style.opacity = '1';
        }
      });
    });
  }
});

// Smooth Scrolling for Navigation Links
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
      
      // Close mobile menu if open
      const mobileNav = document.getElementById('mobile-nav');
      if (mobileNav && mobileNav.classList.contains('active')) {
        mobileNav.classList.remove('active');
        
        // Reset hamburger menu
        const hamburgers = document.querySelectorAll('.hamburger');
        hamburgers.forEach(hamburger => {
          hamburger.style.transform = 'none';
          hamburger.style.opacity = '1';
        });
      }
    }
  });
});

// Active Navigation Link Highlighting
window.addEventListener('scroll', function() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const scrollPos = window.scrollY + 100;
  
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    
    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
});

// Animated Counter for Stats
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  
  const timer = setInterval(() => {
    start += increment;
    element.textContent = Math.floor(start);
    
    if (start >= target) {
      element.textContent = target+"+";
      clearInterval(timer);
    }
  }, 16);
}

// Intersection Observer for Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Animate stats counters
      if (entry.target.classList.contains('stats')) {
        const statNumbers = entry.target.querySelectorAll('.stat-number');
        statNumbers.forEach(stat => {
          const target = parseInt(stat.getAttribute('data-target'));
          animateCounter(stat, target);
        });
      }
      
      // Add fade-in animation to cards
      if (entry.target.classList.contains('academic-card') ||
          entry.target.classList.contains('facility-card') ||
          entry.target.classList.contains('gallery-item')) {
        entry.target.style.opacity = '0';
        entry.target.style.transform = 'translateY(30px)';
        entry.target.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, 100);
      }
    }
  });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
  const elementsToObserve = document.querySelectorAll('.stats, .academic-card, .facility-card, .gallery-item');
  elementsToObserve.forEach(el => observer.observe(el));
});

// WhatsApp Contact Form
function sendWhatsAppMessage(event) {
  event.preventDefault();
  
  const name = document.getElementById('name').value.trim();
  const number = document.getElementById('number').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('address').value.trim();
  
  if (!name || !number || !subject || !message) {
    alert('कृपया सर्व फील्ड भरा / Please fill all fields');
    return;
  }
  
  // Validate phone number
  if (!/^[0-9]{10}$/.test(number)) {
    alert('कृपया वैध फोन नंबर टाका / Please enter a valid 10-digit phone number');
    return;
  }
  
  const whatsappMessage = encodeURIComponent(
    `नमस्कार! मी ${name} आहे.\n` +
    `फोन नंबर: ${number}\n` +
    `विषय: ${subject}\n` +
    `संदेश: ${message}\n\n` +
    `चंगळामाता आश्रमशाळा बद्दल अधिक माहिती हवी आहे.`
  );
  
  const whatsappNumber = '919823350175';
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
  
  window.open(whatsappURL, '_blank');
  
  // Reset form
  document.getElementById('name').value = '';
  document.getElementById('number').value = '';
  document.getElementById('subject').value = '';
  document.getElementById('address').value = '';
}

// Scroll to Top Button
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  border: none;
  cursor: pointer;
  display: none;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  box-shadow: 0 4px 15px rgba(59, 130, 246, 0.3);
  transition: all 0.3s ease;
  z-index: 1000;
`;

document.body.appendChild(scrollToTopBtn);

// Show/hide scroll to top button
window.addEventListener('scroll', function() {
  if (window.scrollY > 300) {
    scrollToTopBtn.style.display = 'flex';
  } else {
    scrollToTopBtn.style.display = 'none';
  }
});

// Scroll to top functionality
scrollToTopBtn.addEventListener('click', function() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Add hover effect to scroll to top button
scrollToTopBtn.addEventListener('mouseenter', function() {
  this.style.transform = 'translateY(-3px)';
  this.style.boxShadow = '0 6px 20px rgba(59, 130, 246, 0.4)';
});

scrollToTopBtn.addEventListener('mouseleave', function() {
  this.style.transform = 'translateY(0)';
  this.style.boxShadow = '0 4px 15px rgba(59, 130, 246, 0.3)';
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', function() {
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll('.floating-shapes .shape');
  
  parallaxElements.forEach((element, index) => {
    const speed = 0.5 + (index * 0.1);
    element.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// Loading Animation
window.addEventListener('load', function() {
  document.body.classList.add('loaded');
  
  // Add CSS for loading animation
  const style = document.createElement('style');
  style.textContent = `
    body:not(.loaded) {
      overflow: hidden;
    }
    
    body:not(.loaded)::before {
      content: '';
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
      z-index: 9999;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    body:not(.loaded)::after {
      content: '🎓';
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 4rem;
      z-index: 10000;
      animation: bounce 1s infinite;
    }
    
    body.loaded::before,
    body.loaded::after {
      display: none;
    }
  `;
  document.head.appendChild(style);
});

// Form Validation Enhancement
document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('.contact-form');
  const inputs = form.querySelectorAll('input, select, textarea');
  
  inputs.forEach(input => {
    input.addEventListener('blur', function() {
      validateField(this);
    });
    
    input.addEventListener('input', function() {
      if (this.classList.contains('error')) {
        validateField(this);
      }
    });
  });
  
  function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Remove existing error styling
    field.classList.remove('error');
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
      existingError.remove();
    }
    
    // Validation rules
    if (field.hasAttribute('required') && !value) {
      isValid = false;
      errorMessage = 'हे फील्ड आवश्यक आहे / This field is required';
    } else if (field.type === 'tel' && field.id === 'number') {
      if (!/^[0-9]{10}$/.test(value)) {
        isValid = false;
        errorMessage = 'कृपया वैध 10 अंकी फोन नंबर टाका / Please enter valid 10-digit phone number';
      }
    }
    
    if (!isValid) {
      field.classList.add('error');
      const errorDiv = document.createElement('div');
      errorDiv.className = 'error-message';
      errorDiv.textContent = errorMessage;
      errorDiv.style.cssText = 'color: #ef4444; font-size: 0.875rem; margin-top: 0.25rem;';
      field.parentNode.appendChild(errorDiv);
    }
    
    return isValid;
  }
});

// Add error styling to CSS
const errorStyle = document.createElement('style');
errorStyle.textContent = `
  .form-group input.error,
  .form-group select.error,
  .form-group textarea.error {
    border-color: #ef4444;
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
  }
`;
document.head.appendChild(errorStyle);