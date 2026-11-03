// Mistri Bhai - Client-Side Hash Router
(function() {
  const routes = ['welcome', 'login', 'home', 'services', 'bookings', 'profile', 'settings', 'register'];
  const bottomNavRoutes = ['home', 'services', 'bookings', 'settings', 'profile'];
  
  function getRoute() {
    const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase().trim();
    return routes.includes(hash) ? hash : 'welcome';
  }

  function renderRoute() {
    const current = getRoute();
    
    // Toggle screens
    routes.forEach(route => {
      const el = document.getElementById('screen-' + route);
      if (el) {
        if (route === current) {
          el.classList.remove('hidden');
        } else {
          el.classList.add('hidden');
        }
      }
    });

    // Toggle and update bottom nav
    const bottomNav = document.getElementById('app-bottom-nav');
    if (bottomNav) {
      if (bottomNavRoutes.includes(current)) {
        bottomNav.style.display = 'block';
      } else {
        bottomNav.style.display = 'none';
      }
    }

    // Highlight active nav tab
    const tabs = document.querySelectorAll('.nav-tab');
    tabs.forEach(tab => {
      const path = tab.getAttribute('data-path');
      const icon = tab.querySelector('.material-symbols-outlined');
      const label = tab.querySelector('span:last-child');
      
      if (path === current) {
        tab.classList.remove('text-zinc-500', 'text-neutral-400');
        tab.classList.add('text-white', 'font-semibold');
        if (icon) {
          icon.style.fontVariationSettings = "'FILL' 1";
        }
      } else {
        tab.classList.remove('text-white', 'font-semibold');
        tab.classList.add('text-zinc-500');
        if (icon) {
          icon.style.fontVariationSettings = "'FILL' 0";
        }
      }
    });

    // Scroll to top on screen change
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', renderRoute);
  window.addEventListener('DOMContentLoaded', renderRoute);
  
  // Initial render
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    renderRoute();
  }
})();

