const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.getAttribute('data-filter');

    // Toggle active state on buttons
    filterButtons.forEach(btn => {
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');

    // Show/hide project cards
    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      const isVisible = filter === 'all' || category === filter;
      card.style.display = isVisible ? 'block' : 'none';
    });
  });
});
