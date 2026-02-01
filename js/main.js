/**
 * Portfolio Bento Grid - Main JavaScript
 * Author: aguspurwanto
 * License: AG Web Store
 */

"use strict";

// ===========================
// SMOOTH SCROLL FUNCTIONALITY
// ===========================

/**
 * Initialize smooth scrolling for anchor links
 */
function initSmoothScroll() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((anchor) => {
    anchor.addEventListener("click", handleSmoothScroll);
  });
}

/**
 * Handle smooth scroll behavior
 * @param {Event} event - Click event
 */
function handleSmoothScroll(event) {
  event.preventDefault();

  const targetId = this.getAttribute("href");
  const targetElement = document.querySelector(targetId);

  if (targetElement) {
    targetElement.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

// ===========================
// PROFILE IMAGE ANIMATION
// ===========================

/**
 * Add floating animation to profile image
 */
function initProfileAnimation() {
  const profileImage = document.querySelector(".profile-image");

  if (profileImage) {
    profileImage.classList.add("float-animation");
  }
}

// ===========================
// LAZY LOADING FOR IMAGES
// ===========================

/**
 * Initialize lazy loading for images
 */
function initLazyLoading() {
  const images = document.querySelectorAll("img[data-src]");

  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver(handleImageIntersection);

    images.forEach((img) => imageObserver.observe(img));
  } else {
    // Fallback for older browsers
    images.forEach(loadImage);
  }
}

/**
 * Handle image intersection
 * @param {Array} entries - Intersection observer entries
 * @param {IntersectionObserver} observer - Observer instance
 */
function handleImageIntersection(entries, observer) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      loadImage(entry.target);
      observer.unobserve(entry.target);
    }
  });
}

/**
 * Load image from data-src attribute
 * @param {HTMLImageElement} img - Image element
 */
function loadImage(img) {
  const src = img.getAttribute("data-src");
  if (src) {
    img.src = src;
    img.removeAttribute("data-src");
  }
}

// ===========================
// SCROLL TO TOP FUNCTIONALITY
// ===========================

/**
 * Show/hide scroll to top button based on scroll position
 */
function handleScrollButton() {
  const scrollButton = document.getElementById("scrollToTop");

  if (!scrollButton) return;

  if (window.pageYOffset > 300) {
    scrollButton.classList.add("show");
  } else {
    scrollButton.classList.remove("show");
  }
}

/**
 * Scroll to top of page
 */
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// ===========================
// ANALYTICS TRACKING
// ===========================

/**
 * Track project card clicks
 * @param {string} projectName - Name of the project
 */
function trackProjectClick(projectName) {
  // Analytics tracking can be implemented here
  console.log(`Project clicked: ${projectName}`);

  // Example: Google Analytics
  // if (typeof gtag !== 'undefined') {
  //     gtag('event', 'project_click', {
  //         'project_name': projectName
  //     });
  // }
}

/**
 * Track social media link clicks
 * @param {string} platform - Social media platform name
 */
function trackSocialClick(platform) {
  console.log(`Social link clicked: ${platform}`);

  // Example: Google Analytics
  // if (typeof gtag !== 'undefined') {
  //     gtag('event', 'social_click', {
  //         'platform': platform
  //     });
  // }
}

// ===========================
// FORM VALIDATION (if needed)
// ===========================

/**
 * Validate email format
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ===========================
// INITIALIZATION
// ===========================

/**
 * Initialize all functionality when DOM is ready
 */
function init() {
  initSmoothScroll();
  initProfileAnimation();
  initLazyLoading();

  // Add scroll event listener for scroll button
  window.addEventListener("scroll", handleScrollButton);

  // Add event listeners for project cards
  const projectButtons = document.querySelectorAll(".project-overlay-btn");
  projectButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      const projectName = btn
        .closest(".project-card")
        .querySelector("h4").textContent;
      trackProjectClick(projectName);
    });
  });

  // Add event listeners for social links
  const socialLinks = document.querySelectorAll(".social-link");
  socialLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const platform = link.querySelector("span").textContent;
      trackSocialClick(platform);
    });
  });
}

// ===========================
// EVENT LISTENERS
// ===========================

// Wait for DOM to be fully loaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  // DOM is already ready
  init();
}

// Handle page visibility changes
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    console.log("Page is hidden");
  } else {
    console.log("Page is visible");
  }
});

// ===========================
// EXPORT FOR TESTING
// ===========================

// Export functions for testing (if using modules)
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    validateEmail,
    trackProjectClick,
    trackSocialClick,
  };
}
