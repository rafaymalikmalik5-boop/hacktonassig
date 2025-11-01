 const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    const bookBtns = document.querySelectorAll('.book-now-btn');
    const toastContainer = document.getElementById('toast-container');
    const cartBadge = document.querySelector('.cart-badge');
    let count = 0;

    bookBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        count++;
        cartBadge.style.display = 'flex';
        cartBadge.textContent = count;
        showToast(btn.dataset.package, btn.dataset.price);
      });
    });

    function showToast(name, price) {
      const toast = document.createElement('div');
      toast.classList.add('toast');
      toast.innerHTML = `
        <div><strong>Added to cart:</strong> ${name} - $${price}</div>
      `;
      toastContainer.appendChild(toast);
      setTimeout(() => toast.remove(), 3000);
    }