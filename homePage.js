const tooltip = document.getElementById('tooltip');

    document.querySelectorAll('.planet').forEach(planet => {
      planet.addEventListener('mouseenter', e => {
        tooltip.textContent = e.target.getAttribute('data-info');
        tooltip.style.display = 'block';
      });

      planet.addEventListener('mousemove', e => {
        tooltip.style.top = (e.clientY + 10) + 'px';
        tooltip.style.left = (e.clientX + 10) + 'px';
      });

      planet.addEventListener('mouseleave', () => {
        tooltip.style.display = 'none';
      });
    });

 // Zoom in/out effect on image click
document.querySelectorAll('.Image').forEach(image => {
  image.addEventListener('click', function (e) {
    const isZoomed = this.classList.contains('zoomed');

    // Remove zoom from all images
    document.querySelectorAll('.Image.zoomed').forEach(img => {
      img.classList.remove('zoomed');
    });
    document.body.classList.remove('no-scroll');

    // Apply zoom to clicked image if not already zoomed
    if (!isZoomed) {
      this.classList.add('zoomed');
      document.body.classList.add('no-scroll');
      e.stopPropagation(); // Prevent bubbling up to document
    }
  });
});

// Remove zoom if clicking outside of image
document.addEventListener('click', function (e) {
  if (e.target.classList.contains('zoomed')) {
    e.target.classList.remove('zoomed');
    document.body.classList.remove('no-scroll');
  }
});

