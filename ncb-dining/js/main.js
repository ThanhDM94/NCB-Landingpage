/**
 * NCB DINING - INTERACTION & ANIMATION CONTROLLER
 * Cung cấp toàn bộ logic tương tác cho Landing Page và các trang con:
 * 1. Header scroll tracking & Mobile Navigation Drawer
 * 2. IntersectionObserver cho Scroll-in & Scroll-out Animations
 * 3. Hero Carousel Slider (Auto-play, Progress Bar, Prev/Next)
 * 4. Card Tiers Carousel / Horizontal Dragging
 * 5. Bộ lọc danh mục nhà hàng (Cuisine Filter & Live Search)
 * 6. Modal Popup chi tiết nhà hàng & Đặt bàn nhanh
 * 7. Text Effect & Dynamic Active Menu State
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileDrawer();
  initScrollReveal();
  initHeroBannerCarousel();
  initRestaurantFilters();
  initRestaurantModal();
  initCardTiersScroll();
  initActiveNav();
});

/* ==========================================================================
   1. HEADER SCROLL & STICKY BEHAVIOR
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector('.header-wrapper');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Chạy ngay khi tải trang
}

/* ==========================================================================
   2. MOBILE DRAWER NAVIGATION
   ========================================================================== */
function initMobileDrawer() {
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const overlay = document.querySelector('.mobile-drawer-overlay');
  const closeBtns = document.querySelectorAll('.mobile-drawer-close, .mobile-nav-link');

  if (!toggleBtn || !drawer || !overlay) return;

  const openDrawer = () => {
    drawer.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', openDrawer);
  overlay.addEventListener('click', closeDrawer);
  closeBtns.forEach(btn => btn.addEventListener('click', closeDrawer));

  // Đóng khi nhấn phím Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });
}

/* ==========================================================================
   3. SCROLL-IN & SCROLL-OUT ANIMATIONS (INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if (!revealElements.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: [0, 0.2, 0.8, 1]
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const el = entry.target;
      
      if (entry.isIntersecting && entry.intersectionRatio > 0.15) {
        // Scroll-in: Phần tử hiển thị vào màn hình
        el.classList.add('revealed');
        el.classList.remove('scroll-out');
      } else if (!entry.isIntersecting && entry.boundingClientRect.top < 0) {
        // Scroll-out: Phần tử cuộn vượt quá màn hình phía trên
        el.classList.add('scroll-out');
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   4. HERO BANNER CAROUSEL (3 BANNERS, PROGRESS BAR, AUTO-PLAY)
   ========================================================================== */
function initHeroBannerCarousel() {
  const heroSection = document.querySelector('.hero-section');
  if (!heroSection) return;

  const slidesData = [
    {
      badge: 'NCB DINING · ĐẶC QUYỀN CHỦ THẺ',
      title: 'Tinh hoa ẩm thực<br>Trọn vị đặc quyền',
      desc: 'Khám phá hành trình ẩm thực đa sắc tại hệ thống nhà hàng được NCB tuyển chọn, nhận ưu đãi trực tiếp và tận hưởng từng cuộc hẹn thêm phần trọn vẹn.',
      btnText: 'Khám phá nhà hàng',
      btnLink: '#nha-hang'
    },
    {
      badge: 'HỆ THỐNG 50+ ĐỐI TÁC DANH TIẾNG',
      title: 'Nhà hàng tuyển chọn<br>Nâng tầm phong vị',
      desc: 'Hội tụ các thương hiệu ẩm thực danh tiếng đạt sao Michelin, khách sạn 5 sao tại Hà Nội, TP.HCM & Đà Nẵng, mang đến trải nghiệm đỉnh cao cho quý khách.',
      btnText: 'Xem danh sách đối tác',
      btnLink: 'nha-hang.html'
    },
    {
      badge: 'ƯU ĐÃI TRỰC TIẾP LÊN ĐẾN 20%',
      title: 'Trọn vị đặc quyền<br>Chiết khấu liền tay',
      desc: 'Giảm trực tiếp 20% trên hóa đơn (tối đa 500.000 VNĐ) khi thanh toán bằng thẻ tín dụng và ghi nợ quốc tế NCB Visa vào mọi ngày trong tuần.',
      btnText: 'Xem chi tiết quyền lợi',
      btnLink: 'quyen-loi.html'
    }
  ];

  let currentSlide = 0;
  let slideInterval = null;
  const slideDuration = 6000; // 6 giây mỗi slide

  const badgeEl = heroSection.querySelector('.hero-badge');
  const titleEl = heroSection.querySelector('.hero-title');
  const descEl = heroSection.querySelector('.hero-desc');
  const btnEl = heroSection.querySelector('.hero-cta-btn');
  const slideTabs = heroSection.querySelectorAll('.slide-tab');
  const prevBtn = heroSection.querySelector('.carousel-btn.prev');
  const nextBtn = heroSection.querySelector('.carousel-btn.next');

  function showSlide(index) {
    currentSlide = (index + slidesData.length) % slidesData.length;
    const data = slidesData[currentSlide];

    // Cập nhật nội dung với hiệu ứng mượt mà
    if (badgeEl) badgeEl.textContent = data.badge;
    if (titleEl) {
      titleEl.style.opacity = '0';
      titleEl.style.transform = 'translateY(12px)';
      setTimeout(() => {
        titleEl.innerHTML = data.title;
        titleEl.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        titleEl.style.opacity = '1';
        titleEl.style.transform = 'translateY(0)';
      }, 150);
    }
    if (descEl) descEl.textContent = data.desc;
    if (btnEl) {
      btnEl.innerHTML = `${data.btnText} <span class="arrow">→</span>`;
      btnEl.setAttribute('href', data.btnLink);
    }

    // Cập nhật trạng thái Active trên Tab chỉ báo
    slideTabs.forEach((tab, i) => {
      if (i === currentSlide) {
        tab.classList.add('active');
        const fill = tab.querySelector('.slide-tab-line-fill');
        if (fill) {
          fill.style.transition = 'none';
          fill.style.width = '0%';
          setTimeout(() => {
            fill.style.transition = `width ${slideDuration}ms linear`;
            fill.style.width = '100%';
          }, 30);
        }
      } else {
        tab.classList.remove('active');
        const fill = tab.querySelector('.slide-tab-line-fill');
        if (fill) {
          fill.style.transition = 'none';
          fill.style.width = '0%';
        }
      }
    });
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function startAutoPlay() {
    stopAutoPlay();
    slideInterval = setInterval(nextSlide, slideDuration);
  }

  function stopAutoPlay() {
    if (slideInterval) clearInterval(slideInterval);
  }

  // Sự kiện nút bấm
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoPlay(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoPlay(); });

  slideTabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      showSlide(i);
      startAutoPlay();
    });
  });

  // Tạm dừng khi rê chuột vào khu vực Hero
  heroSection.addEventListener('mouseenter', stopAutoPlay);
  heroSection.addEventListener('mouseleave', startAutoPlay);

  // Bắt đầu slide đầu tiên
  showSlide(0);
  startAutoPlay();
}

/* ==========================================================================
   5. BỘ LỌC NHÀ HÀNG & TÌM KIẾM THEO TỪ KHÓA
   ========================================================================== */
function initRestaurantFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const restaurantCards = document.querySelectorAll('.restaurant-card');
  const searchInput = document.querySelector('.search-input');

  if (!filterBtns.length || !restaurantCards.length) return;

  let currentCategory = 'all';
  let searchQuery = '';

  function applyFilter() {
    restaurantCards.forEach(card => {
      const category = card.getAttribute('data-category') || '';
      const name = (card.querySelector('.restaurant-name')?.textContent || '').toLowerCase();
      const location = (card.querySelector('.restaurant-location')?.textContent || '').toLowerCase();

      const matchesCategory = (currentCategory === 'all' || category.includes(currentCategory));
      const matchesSearch = (!searchQuery || name.includes(searchQuery) || location.includes(searchQuery));

      if (matchesCategory && matchesSearch) {
        card.style.display = 'flex';
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
          card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 30);
      } else {
        card.style.display = 'none';
      }
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-filter') || 'all';
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      applyFilter();
    });
  }
}

/* ==========================================================================
   6. MODAL CHI TIẾT NHÀ HÀNG & ĐẶT BÀN NHANH
   ========================================================================== */
function initRestaurantModal() {
  const modalOverlay = document.querySelector('.modal-overlay');
  const closeBtn = document.querySelector('.modal-close');
  const detailTriggers = document.querySelectorAll('.btn-open-modal');

  if (!modalOverlay) return;

  const modalImg = modalOverlay.querySelector('.modal-image');
  const modalTag = modalOverlay.querySelector('.modal-tag');
  const modalTitle = modalOverlay.querySelector('.modal-title');
  const modalDesc = modalOverlay.querySelector('.modal-desc');
  const modalAddress = modalOverlay.querySelector('.modal-address');

  detailTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const card = trigger.closest('.restaurant-card');
      if (!card) return;

      const name = card.querySelector('.restaurant-name')?.textContent || 'Chi tiết nhà hàng';
      const tag = card.querySelector('.restaurant-location')?.textContent || 'Ẩm thực cao cấp';
      const desc = card.querySelector('.restaurant-desc')?.textContent || '';
      const img = card.querySelector('.restaurant-thumb img')?.getAttribute('src') || 'assets/images/restaurant-capella.png';
      const address = card.getAttribute('data-address') || 'Chi nhánh tuyển chọn đối tác của NCB Dining';

      if (modalTitle) modalTitle.textContent = name;
      if (modalTag) modalTag.textContent = tag;
      if (modalDesc) modalDesc.textContent = desc;
      if (modalImg) modalImg.src = img;
      if (modalAddress) modalAddress.textContent = address;

      modalOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeModal = () => {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('open')) {
      closeModal();
    }
  });
}

/* ==========================================================================
   7. CARD TIERS HORIZONTAL SCROLL & DRAG
   ========================================================================== */
function initCardTiersScroll() {
  const trackWrapper = document.querySelector('.tiers-track-wrapper');
  if (!trackWrapper) return;

  let isDown = false;
  let startX;
  let scrollLeft;

  trackWrapper.addEventListener('mousedown', (e) => {
    isDown = true;
    trackWrapper.classList.add('active');
    startX = e.pageX - trackWrapper.offsetLeft;
    scrollLeft = trackWrapper.scrollLeft;
  });

  trackWrapper.addEventListener('mouseleave', () => {
    isDown = false;
    trackWrapper.classList.remove('active');
  });

  trackWrapper.addEventListener('mouseup', () => {
    isDown = false;
    trackWrapper.classList.remove('active');
  });

  trackWrapper.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - trackWrapper.offsetLeft;
    const walk = (x - startX) * 1.5; // Tốc độ trượt
    trackWrapper.scrollLeft = scrollLeft - walk;
  });
}

/* ==========================================================================
   8. ACTIVE NAVIGATION LINK DETECTION
   ========================================================================== */
function initActiveNav() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-item, .mobile-nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && (href === currentPath || (currentPath === '' && href === 'index.html'))) {
      link.classList.add('active');
    } else if (href && !href.startsWith('#') && href !== currentPath) {
      link.classList.remove('active');
    }
  });
}
