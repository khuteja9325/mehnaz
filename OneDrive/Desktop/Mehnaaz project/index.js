
function openSideNav() {
    document.getElementById("sideNav").style.width = "100%";
  }
  
  function closeSideNav() {
    document.getElementById("sideNav").style.width = "0";
  }
document.addEventListener('DOMContentLoaded', () => {
    const abayaSection = document.getElementById('abaya-section');
    const abayaTitle = document.querySelector('.animated-title');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                abayaTitle.style.animation = 'fadeInSlide 0.8s ease-in-out forwards';
            }
        });
    }, { threshold: 0.5 });

    observer.observe(abayaSection);
});           

document.addEventListener('DOMContentLoaded', () => {
    const hijabSection = document.getElementById('Hijab');
    const hijabTitle = document.querySelector('.hijab-text');
    const featureItems = document.querySelectorAll('.features-list li');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {                                                                            
            if (entry.isIntersecting) {
                // Trigger title animation
                hijabTitle.style.animation = 'fadeInSlideDown 1s ease-out forwards';

                // Trigger feature list animations
                featureItems.forEach((item, index) => {
                    item.style.animationDelay = `${0.3 + index * 0.2}s`; // Apply staggered delay
                    item.style.animation = 'fadeInSlideUp 0.8s ease-in-out forwards';
                });
            }
        });
    }, { threshold: 0.5 });

    observer.observe(hijabSection);
});

function showPopup(id) {
    document.getElementById(id).style.opacity = "1";
    document.getElementById(id).style.visibility = "visible";
}

function hidePopup(id) {
    document.getElementById(id).style.opacity = "0";
    document.getElementById(id).style.visibility = "hidden";
}
 
document.addEventListener("DOMContentLoaded", function() {
    const reviewsContainer = document.querySelector('.reviews-container');
    const dots = document.querySelectorAll('.reviews-dots .dot');
    
    function updateDots() {
      if (!reviewsContainer || dots.length === 0) return;
      
      // Get one review card to compute its width.
      const card = document.querySelector('.review-item');
      if (!card) return;
      
      // Get the width of one review card.
      const cardWidth = card.offsetWidth;
      // Define the gap between cards (ensure this matches your CSS)
      const gap = 10;
      // Get the current horizontal scroll position
      const scrollLeft = reviewsContainer.scrollLeft;
      
      // Calculate the current index by dividing scrollLeft by (cardWidth + gap)
      const index = Math.round(scrollLeft / (cardWidth + gap));
      
      // Clamp the index to a valid range
      const activeIndex = Math.min(Math.max(index, 0), dots.length - 1);
      
      // Update the active dot class
      dots.forEach((dot, i) => {
        if (i === activeIndex) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }
    
    // Update dots whenever the container is scrolled or resized
    reviewsContainer.addEventListener('scroll', updateDots);
    window.addEventListener('resize', updateDots);
    
    // Initial update on load
    updateDots();
  });