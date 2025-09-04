// Utility function for debouncing
function debounce(func, wait) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

// Filter Functionality with Animation
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');
const aboutItems = document.querySelectorAll('.about-item');
const searchInput = document.getElementById('search-input');
const clearSearch = document.getElementById('clear-search');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.getAttribute('data-category');
    
    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    // Filter and animate items
    portfolioItems.forEach((item, index) => {
      if (category === 'all' || item.getAttribute('data-category') === category) {
        item.style.display = 'block';
        setTimeout(() => {
          item.classList.add('visible');
        }, index * 100); // Staggered animation
      } else {
        item.style.display = 'none';
        item.classList.remove('visible');
      }
    });
  });
});

// Search Functionality with Debouncing
const filterVideos = debounce(() => {
  const searchTerm = searchInput.value.toLowerCase().trim();
  portfolioItems.forEach((item, index) => {
    const category = item.getAttribute('data-category').toLowerCase();
    const title = item.querySelector('h3').textContent.toLowerCase();
    if (searchTerm === '' || category.includes(searchTerm) || title.includes(searchTerm)) {
      item.style.display = 'block';
      setTimeout(() => {
        item.classList.add('visible');
      }, index * 100);
    } else {
      item.style.display = 'none';
      item.classList.remove('visible');
    }
  });
  // Reset filter buttons when searching
  filterButtons.forEach(btn => btn.classList.remove('active'));
  filterButtons[0].classList.add('active'); // Set 'All' as active
}, 300);

// Clear Search Functionality
clearSearch.addEventListener('click', () => {
  searchInput.value = '';
  filterVideos(); // Reset to show all videos
});

// Attach debounced search handler
searchInput.addEventListener('input', filterVideos);

// Lightbox Functionality
portfolioItems.forEach(item => {
  const video = item.querySelector('video');
  video.addEventListener('click', () => {
    const videoUrl = video.getAttribute('src');
    openLightbox(videoUrl);
  });
});

function openLightbox(videoUrl) {
  const lightbox = document.getElementById('lightbox');
  const video = document.getElementById('lightbox-video');
  video.src = videoUrl;
  lightbox.classList.add('active');
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  const video = document.getElementById('lightbox-video');
  video.pause();
  video.src = '';
  lightbox.classList.remove('active');
}

// Initial animation for portfolio and about items
document.addEventListener('DOMContentLoaded', () => {
  portfolioItems.forEach((item, index) => {
    setTimeout(() => {
      item.classList.add('visible');
    }, index * 100);
  });
  aboutItems.forEach((item, index) => {
    setTimeout(() => {
      item.classList.add('visible');
    }, index * 100 + 200); // Staggered with delay
  });
});
