// Unconfigured resource buttons stay visible without opening a non-anonymous destination.
document.querySelectorAll('a[data-review-resource]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (link.getAttribute('aria-disabled') === 'true') event.preventDefault();
  });
});
