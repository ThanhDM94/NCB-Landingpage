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
  initScrollProgress();
  initHeaderScroll();
  initMobileDrawer();
  initRestaurantCatalog();
  initTextEffects();
  initScrollReveal();
  initScrollParallax();
  initHeroBannerCarousel();
  initRestaurantFilters();
  initRestaurantModal();
  initFaqAccordion();
  initCardTiersScroll();
  initActiveNav();
});

/* ==========================================================================
   0. SCROLL PROGRESS BAR & SCROLL-DRIVEN PARALLAX
   ========================================================================== */
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress-bar';
  bar.setAttribute('aria-hidden', 'true');
  document.body.prepend(bar);

  let ticking = false;
  const updateProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    bar.style.width = `${progress}%`;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateProgress);
      ticking = true;
    }
  }, { passive: true });
  updateProgress();
}

function initScrollParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const heroSection = document.querySelector('.hero-section');
  const heroBg = document.querySelector('.hero-bg-container');
  const heroText = document.querySelector('.hero-text-block');
  const tiersSection = document.querySelector('.card-tiers-section');
  const tiersBgImg = document.querySelector('.card-tiers-bg img');

  let ticking = false;
  const updateParallax = () => {
    const scrollY = window.scrollY;

    if (heroSection && heroBg) {
      const heroHeight = heroSection.offsetHeight;
      if (scrollY <= heroHeight) {
        const progress = scrollY / Math.max(heroHeight, 1);
        heroBg.style.transform = `translate3d(0, ${scrollY * 0.22}px, 0)`;
        if (heroText) {
          if (scrollY > 2) {
            heroText.style.transition = 'none';
            heroText.style.transform = `translate3d(0, ${scrollY * 0.1}px, 0)`;
            heroText.style.opacity = `${Math.max(0.2, 1 - progress * 0.85)}`;
          } else {
            heroText.style.transition = '';
            heroText.style.transform = '';
            heroText.style.opacity = '';
          }
        }
      }
    }

    if (tiersSection && tiersBgImg) {
      const rect = tiersSection.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const offset = (rect.top / window.innerHeight) * -36;
        tiersBgImg.style.transform = `translate3d(0, ${offset}px, 0) scale(1.08)`;
      }
    }

    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });
  updateParallax();
}

/* ==========================================================================
   0.5. TEXT EFFECTS (WORD REVEAL & METRIC COUNT-UP)
   ========================================================================== */
function initTextEffects() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Tách từ cho các tiêu đề section (.section-title, .subpage-title) mà vẫn giữ span/br bên trong
  const titles = document.querySelectorAll('.section-title, .subpage-title');
  titles.forEach(title => {
    if (title.dataset.splitDone) return;
    title.dataset.splitDone = 'true';

    let wordIdx = 0;
    const processNode = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const parts = node.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const wrap = document.createElement('span');
            wrap.className = 'word-wrap';
            const inner = document.createElement('span');
            inner.className = 'word-inner';
            inner.style.setProperty('--word-delay', `${Math.min(wordIdx * 45, 550)}ms`);
            inner.textContent = part;
            wrap.appendChild(inner);
            frag.appendChild(wrap);
            wordIdx++;
          }
        });
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== 'BR') {
        if (node.classList.contains('text-shimmer')) {
          node.style.setProperty('--word-delay', `${Math.min(wordIdx * 45, 550)}ms`);
          wordIdx += 2;
          return;
        }
        Array.from(node.childNodes).forEach(processNode);
      }
    };

    Array.from(title.childNodes).forEach(processNode);

    if (!title.closest('.reveal, .reveal-left, .reveal-right, .reveal-scale')) {
      title.classList.add('text-revealed');
    }
  });

  // Hiệu ứng đếm số mượt mà cho các chỉ số nổi bật khi cuộn tới
  const countTargets = document.querySelectorAll('.bento-title, .section-tag, .step-heading');
  const countObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      if (el.dataset.counted) return;
      el.dataset.counted = 'true';

      const match = el.textContent.match(/\b(20|50|52)\b/);
      if (!match) {
        obs.unobserve(el);
        return;
      }

      const targetNum = parseInt(match[1], 10);
      const originalHTML = el.innerHTML;
      const token = match[1];
      const duration = 900;
      const start = performance.now();

      const tick = (now) => {
        const elapsed = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        const current = Math.max(1, Math.round(targetNum * eased));
        el.innerHTML = originalHTML.replace(token, current.toString());
        if (elapsed < 1) {
          requestAnimationFrame(tick);
        } else {
          el.innerHTML = originalHTML;
        }
      };

      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.4 });

  countTargets.forEach(el => countObserver.observe(el));
}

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
      title: 'Tinh hoa ẩm thực<br><span class="text-shimmer">Trọn vị đặc quyền</span>',
      desc: 'Khám phá hành trình ẩm thực đa sắc tại hệ thống nhà hàng được NCB tuyển chọn, nhận ưu đãi trực tiếp và tận hưởng từng cuộc hẹn thêm phần trọn vẹn.',
      btnText: 'Khám phá nhà hàng',
      btnLink: '#nha-hang',
      image: 'assets/images/hero-bg.png'
    },
    {
      badge: 'HỆ THỐNG 50+ ĐỐI TÁC DANH TIẾNG',
      title: 'Nhà hàng tuyển chọn<br><span class="text-shimmer">Nâng tầm phong vị</span>',
      desc: 'Hội tụ các thương hiệu ẩm thực danh tiếng đạt sao Michelin, khách sạn 5 sao tại Hà Nội, TP.HCM & Đà Nẵng, mang đến trải nghiệm đỉnh cao cho quý khách.',
      btnText: 'Xem danh sách đối tác',
      btnLink: 'nha-hang.html',
      image: 'assets/images/restaurant-capella.png'
    },
    {
      badge: 'ƯU ĐÃI TRỰC TIẾP LÊN ĐẾN 20%',
      title: 'Trọn vị đặc quyền<br><span class="text-shimmer">Chiết khấu liền tay</span>',
      desc: 'Giảm trực tiếp 20% trên hóa đơn (tối đa 500.000 VNĐ) khi thanh toán bằng thẻ tín dụng và ghi nợ quốc tế NCB Visa vào mọi ngày trong tuần.',
      btnText: 'Xem chi tiết quyền lợi',
      btnLink: 'quyen-loi.html',
      image: 'assets/images/step-3-bento.png'
    }
  ];

  let currentSlide = 0;
  let slideInterval = null;
  let badgeTimer = null;
  let titleTimer = null;
  let descTimer = null;
  let progressTimer = null;
  const slideDuration = 6000; // 6 giây mỗi slide

  const bgImages = heroSection.querySelectorAll('.hero-bg-img');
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

    // Huỷ các timer chuyển cảnh đang chờ để tránh xung đột khi bấm nhanh
    clearTimeout(badgeTimer);
    clearTimeout(titleTimer);
    clearTimeout(descTimer);
    clearTimeout(progressTimer);

    // Chuyển đổi ảnh nền tương ứng với slide
    bgImages.forEach((img, i) => {
      img.classList.toggle('active', i === currentSlide);
    });

    // Cập nhật nội dung với hiệu ứng mượt mà (blur + fade + slide)
    if (badgeEl) {
      badgeEl.style.opacity = '0';
      badgeEl.style.transform = 'translateY(8px)';
      badgeTimer = setTimeout(() => {
        badgeEl.textContent = data.badge;
        badgeEl.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
        badgeEl.style.opacity = '1';
        badgeEl.style.transform = 'translateY(0)';
      }, 100);
    }
    if (titleEl) {
      titleEl.style.opacity = '0';
      titleEl.style.filter = 'blur(6px)';
      titleEl.style.transform = 'translateY(14px)';
      titleTimer = setTimeout(() => {
        titleEl.innerHTML = data.title;
        titleEl.style.transition = 'opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1), transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), filter 0.45s ease';
        titleEl.style.opacity = '1';
        titleEl.style.filter = 'blur(0)';
        titleEl.style.transform = 'translateY(0)';
      }, 150);
    }
    if (descEl) {
      descEl.style.opacity = '0';
      descEl.style.transform = 'translateY(10px)';
      descTimer = setTimeout(() => {
        descEl.textContent = data.desc;
        descEl.style.transition = 'opacity 0.45s ease 0.08s, transform 0.45s ease 0.08s';
        descEl.style.opacity = '1';
        descEl.style.transform = 'translateY(0)';
      }, 160);
    }
    if (btnEl) {
      btnEl.innerHTML = `<span>${data.btnText}</span><span class="arrow">→</span>`;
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
          progressTimer = setTimeout(() => {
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
   5. DANH SÁCH 52 NHÀ HÀNG ĐỐI TÁC & BỘ LỌC THEO DANH MỤC
   ========================================================================== */
const RESTAURANTS_DATA = [
  // Việt Nam (12)
  { category: 'vietnam', name: 'Backstage @ Capella Hanoi', location: 'HÀ NỘI • ẨM THỰC BẮC BỘ', address: '11 Lê Phụng Hiểu, Hoàn Kiếm, Hà Nội', image: 'assets/images/restaurant-capella.png', desc: 'Hương vị Bắc Bộ tinh tế trong không gian đậm cảm hứng nghệ thuật sân khấu opera cổ điển.' },
  { category: 'vietnam', name: 'Gia Restaurant', location: 'HÀ NỘI • ĐƯƠNG ĐẠI 1 SAO MICHELIN', address: '61 Văn Miếu, Đống Đa, Hà Nội', image: 'assets/images/step-2.png', desc: 'Tôn vinh cội nguồn ẩm thực Việt Nam qua hành trình tasting menu theo mùa đầy cảm xúc.' },
  { category: 'vietnam', name: 'Tầm Vị Hanoi', location: 'HÀ NỘI • MÂM CƠM BẮC 1 SAO MICHELIN', address: '4B Yên Thế, Văn Miếu, Đống Đa, Hà Nội', image: 'assets/images/step-1.png', desc: 'Tái hiện trọn vẹn không khí ấm cúng và phong vị tinh túy của mâm cơm gia đình truyền thống miền Bắc.' },
  { category: 'vietnam', name: 'Anan Saigon', location: 'TP.HCM • VIỆT ĐƯƠNG ĐẠI 1 SAO MICHELIN', address: '89 Tôn Thất Đạm, Bến Nghé, Quận 1, TP.HCM', image: 'assets/images/hero-bg.png', desc: 'Nơi bếp trưởng Peter Cường Franklin đưa ẩm thực đường phố Việt Nam lên đỉnh cao Fine Dining quốc tế.' },
  { category: 'vietnam', name: 'Madame Lân Đà Nẵng', location: 'ĐÀ NẴNG • ẨM THỰC MIỀN TRUNG', address: '04 Bạch Đằng, Hải Châu, Đà Nẵng', image: 'assets/images/restaurant-capella.png', desc: 'Không gian kiến trúc Hội An cổ kính bên sông Hàn cùng tinh hoa đặc sản miền Trung.' },
  { category: 'vietnam', name: 'Cục Gạch Quán', location: 'TP.HCM • ẨM THỰC VIỆT TRUYỀN THỐNG', address: '10 Đặng Tất, Tân Định, Quận 1, TP.HCM', image: 'assets/images/step-2.png', desc: 'Mâm cơm Việt dân dã thanh tao trong ngôi biệt thự cổ xanh mát giữa lòng Sài Gòn.' },
  { category: 'vietnam', name: 'Ngon Garden Hanoi', location: 'HÀ NỘI • TINH HOA BA MIỀN', address: '70 Nguyễn Du, Hai Bà Trưng, Hà Nội', image: 'assets/images/step-1.png', desc: 'Biệt thự Đông Dương bên hồ Thiền Quang phục vụ tinh hoa ẩm thực ba miền.' },
  { category: 'vietnam', name: 'La Badiane Hanoi', location: 'HÀ NỘI • GIAO THOA VIỆT - PHÁP', address: '10 Nam Ngư, Hoàn Kiếm, Hà Nội', image: 'assets/images/step-3-bento.png', desc: 'Sự kết hợp tài hoa giữa nguyên liệu Việt Nam đặc trưng và kỹ thuật chế biến Pháp.' },
  { category: 'vietnam', name: 'Cơm Niêu Sài Gòn', location: 'TP.HCM • CƠM NIÊU TRUYỀN THỐNG', address: '59 Hồ Xuân Hương, Quận 3, TP.HCM', image: 'assets/images/hero-bg.png', desc: 'Điểm hẹn quen thuộc của thực khách sành ăn với các món cơm niêu và đặc sản truyền thống.' },
  { category: 'vietnam', name: 'Hoa Túc Saigon', location: 'TP.HCM • ẨM THỰC VIỆT ĐƯƠNG ĐẠI', address: '74/7 Hai Bà Trưng, Bến Nghé, Quận 1, TP.HCM', image: 'assets/images/restaurant-capella.png', desc: 'Ẩm thực Việt Nam sáng tạo trong khuôn viên nhà máy thuốc phiện cổ đầy quyến rũ.' },
  { category: 'vietnam', name: 'Spices Garden @ Sofitel Metropole', location: 'HÀ NỘI • ẨM THỰC HÀ THÀNH 5 SAO', address: '15 Ngô Quyền, Hoàn Kiếm, Hà Nội', image: 'assets/images/step-2.png', desc: 'Trải nghiệm tinh hoa ẩm thực Hà Nội xưa và nay trong khách sạn di sản 5 sao danh tiếng.' },
  { category: 'vietnam', name: 'Thềm Xưa Restaurant', location: 'ĐÀ NẴNG • ĐẶC SẢN MIỀN TRUNG', address: '02 Nguyễn Thị Minh Khai, Hải Châu, Đà Nẵng', image: 'assets/images/step-1.png', desc: 'Hương vị cung đình và đặc sản xứ Quảng chuẩn mực dành cho các buổi tiếp khách sang trọng.' },

  // Nhật Bản (10)
  { category: 'japan', name: 'Hibana by Koki', location: 'HÀ NỘI • TEPPANYAKI 1 SAO MICHELIN', address: 'Tầng hầm Capella Hanoi, 11 Lê Phụng Hiểu, Hoàn Kiếm, Hà Nội', image: 'assets/images/step-1.png', desc: 'Đỉnh cao nghệ thuật Teppanyaki Nhật Bản kết hợp bò Wagyu Yaeyama Kyori thượng hạng.' },
  { category: 'japan', name: 'Akira Back @ JW Marriott Hanoi', location: 'HÀ NỘI • NHẬT BẢN ĐƯƠNG ĐẠI 5 SAO', address: 'Số 8 Đỗ Đức Dục, Nam Từ Liêm, Hà Nội', image: 'assets/images/hero-bg.png', desc: 'Ẩm thực Nhật Bản đương đại pha trộn nét sáng tạo quốc tế trong không gian 5 sao.' },
  { category: 'japan', name: 'Sushi Rei Saigon', location: 'TP.HCM • OMAKASE CAO CẤP', address: '10E1 Nguyễn Thị Minh Khai, Đa Kao, Quận 1, TP.HCM', image: 'assets/images/step-2.png', desc: 'Trải nghiệm Omakase chuẩn mực với hải sản tươi chuyển trực tiếp từ chợ Toyosu Nhật Bản.' },
  { category: 'japan', name: 'Azabu @ Hotel du Parc Hanoi', location: 'HÀ NỘI • KAISEKI & SUSHI', address: '84 Trần Nhân Tông, Hai Bà Trưng, Hà Nội', image: 'assets/images/step-3-bento.png', desc: 'Tinh hoa ẩm thực Kaiseki thanh tao và quầy sushi truyền thống chuẩn vị Tokyo.' },
  { category: 'japan', name: 'Sorae Restaurant & Lounge', location: 'TP.HCM • SUSHI & YAKITORI TRÊN CAO', address: 'Tầng 51 Bitexco, 36 Hồ Tùng Mậu, Quận 1, TP.HCM', image: 'assets/images/restaurant-capella.png', desc: 'Thưởng thức sushi, sashimi và yakitori thượng hạng với tầm nhìn toàn cảnh Sài Gòn về đêm.' },
  { category: 'japan', name: 'Izakaya by Koki', location: 'HÀ NỘI • IZAKAYA CAO CẤP', address: 'Capella Hanoi, 11 Lê Phụng Hiểu, Hoàn Kiếm, Hà Nội', image: 'assets/images/step-1.png', desc: 'Không gian Izakaya tinh tế kết hợp các món nướng than Binchotan và bộ sưu tập rượu Sake hiếm.' },
  { category: 'japan', name: 'Ussina Sky 77', location: 'TP.HCM • WAGYU Ủ TUYẾT NHẬT BẢN', address: 'Tầng 77 Landmark 81, Bình Thạnh, TP.HCM', image: 'assets/images/hero-bg.png', desc: 'Bò Wagyu ủ tuyết Snow Aging thượng hạng tại tầng 77 biểu tượng của thành phố.' },
  { category: 'japan', name: 'Kiyoshi Sushi & Grill', location: 'TP.HCM • OMAKASE & ROBATAYAKI', address: '17 Ngô Thời Nhiệm, Quận 3, TP.HCM', image: 'assets/images/step-2.png', desc: 'Không gian biệt lập riêng tư với nghệ thuật chế biến sushi và món nướng Robatayaki.' },
  { category: 'japan', name: 'Isshin Japanese Dining', location: 'HÀ NỘI • WASHOKU TRUYỀN THỐNG', address: '60 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội', image: 'assets/images/step-3-bento.png', desc: 'Phòng VIP kiểu Nhật ấm cúng, lý tưởng cho những buổi gặp gỡ đối tác và gia đình.' },
  { category: 'japan', name: 'Mikado Sushi @ InterContinental Danang', location: 'ĐÀ NẴNG • SUSHI & SAKE 5 SAO', address: 'Bán đảo Sơn Trà, Đà Nẵng', image: 'assets/images/restaurant-capella.png', desc: 'Ẩm thực Nhật Bản đỉnh cao hòa quyện cùng không gian nghỉ dưỡng bên vịnh biển Sơn Trà.' },

  // Quảng Đông (10)
  { category: 'canton', name: 'Tim Ho Wan Lotte Hanoi', location: 'HÀ NỘI • DIM SUM QUẢNG ĐÔNG', address: 'Tầng 36 Lotte Center, 54 Liễu Giai, Ba Đình, Hà Nội', image: 'assets/images/hero-bg.png', desc: 'Thiên đường dim sum trứ danh Hồng Kông với hương vị nguyên bản và tầm nhìn toàn cảnh thành phố.' },
  { category: 'canton', name: 'Long Triều (The Royal Pavilion)', location: 'TP.HCM • QUẢNG ĐÔNG 1 SAO MICHELIN', address: 'Tầng 4 The Reverie Saigon, 22-36 Nguyễn Huệ, Quận 1, TP.HCM', image: 'assets/images/restaurant-capella.png', desc: 'Tinh hoa ẩm thực Quảng Đông cung đình trong không gian xa hoa bậc nhất Sài Gòn.' },
  { category: 'canton', name: 'Crystal Jade Palace', location: 'TP.HCM • QUẢNG ĐÔNG THƯỢNG HẠNG', address: '2A-4A Tôn Đức Thắng, Bến Nghé, Quận 1, TP.HCM', image: 'assets/images/step-1.png', desc: 'Chuyên các món bào ngư, vi cá, vịt quay Bắc Kinh và dim sum thủ công chuẩn vị Hồng Kông.' },
  { category: 'canton', name: 'John Anthony Cantonese Grill', location: 'HÀ NỘI • VỊT QUAY & DIM SUM 5 SAO', address: 'JW Marriott Hanoi, Số 8 Đỗ Đức Dục, Hà Nội', image: 'assets/images/step-2.png', desc: 'Vịt quay lò củi trứ danh cùng các món dim sum hiện đại trong thiết kế sang trọng.' },
  { category: 'canton', name: 'Yu Chu @ InterContinental Saigon', location: 'TP.HCM • QUẢNG ĐÔNG & TỨ XUYÊN', address: 'Góc Hai Bà Trưng & Lê Duẩn, Quận 1, TP.HCM', image: 'assets/images/step-3-bento.png', desc: 'Mì kéo tay thủ công, dim sum tinh tế và thực đơn Quảng Đông chuẩn vị 5 sao.' },
  { category: 'canton', name: 'Ming Court @ Hotel du Parc', location: 'HÀ NỘI • DIM SUM & HẢI VỊ', address: '84 Trần Nhân Tông, Hai Bà Trưng, Hà Nội', image: 'assets/images/hero-bg.png', desc: 'Không gian phòng tiệc sang trọng phục vụ ẩm thực Trung Hoa truyền thống tinh xảo.' },
  { category: 'canton', name: 'Tung Garden Saigon', location: 'TP.HCM • ẨM THỰC QUẢNG ĐÔNG', address: '253 Nguyễn Văn Trỗi, Phú Nhuận, TP.HCM', image: 'assets/images/restaurant-capella.png', desc: 'Nổi tiếng với hơn 40 loại dim sum tươi mới mỗi ngày và các món quay truyền thống.' },
  { category: 'canton', name: 'Dim Tu Tac Đông Du', location: 'TP.HCM • DIM SUM & QUẢNG ĐÔNG', address: '55 Đông Du, Bến Nghé, Quận 1, TP.HCM', image: 'assets/images/step-1.png', desc: 'Kết hợp hài hòa giữa ẩm thực Quảng Đông truyền thống và phong cách phục vụ hiện đại.' },
  { category: 'canton', name: 'Golden Dragon @ Grand Mercure', location: 'ĐÀ NẴNG • DIM SUM & VỊT QUAY BẮC KINH', address: 'Lô A1 Đảo Xanh, Hải Châu, Đà Nẵng', image: 'assets/images/step-2.png', desc: 'Điểm hẹn ẩm thực Trung Hoa đẳng cấp 5 sao bên dòng sông Hàn thơ mộng.' },
  { category: 'canton', name: 'Ngọc Mai Đỏ @ Ruby Plaza', location: 'HÀ NỘI • ẨM THỰC TRUNG HOA CAO CẤP', address: '44 Lê Ngọc Hân, Hai Bà Trưng, Hà Nội', image: 'assets/images/step-3-bento.png', desc: 'Thực đơn hải vị thượng hạng và các món Hoa tuyển chọn phù hợp tiếp đãi đối tác.' },

  // Âu / Steakhouse (11)
  { category: 'western', name: 'The Monkey Gallery Dining', location: 'TP.HCM • ẨM THỰC ÂU ĐƯƠNG ĐẠI', address: '91 Mạc Thị Bưởi, Bến Nghé, Quận 1, TP.HCM', image: 'assets/images/step-3-bento.png', desc: 'Giao thoa nghệ thuật thị giác và ẩm thực Âu sáng tạo với những kỹ thuật chế biến tinh vi nhất.' },
  { category: 'western', name: 'Akuna Restaurant', location: 'TP.HCM • FINE DINING 1 SAO MICHELIN', address: 'Tầng 9 Le Méridien Saigon, 3C Tôn Đức Thắng, Quận 1, TP.HCM', image: 'assets/images/hero-bg.png', desc: 'Trải nghiệm phong vị ẩm thực duy mỹ độc đáo do bếp trưởng Sam Aisbett kiến tạo ven sông Sài Gòn.' },
  { category: 'western', name: 'La Maison 1888', location: 'ĐÀ NẴNG • PHÁP 1 SAO MICHELIN', address: 'InterContinental Danang Sun Peninsula Resort, Sơn Trà, Đà Nẵng', image: 'assets/images/restaurant-capella.png', desc: 'Biệt thự Pháp cổ bên biển với thực đơn Fine Dining đẳng cấp thế giới.' },
  { category: 'western', name: 'French Grill @ JW Marriott Hanoi', location: 'HÀ NỘI • STEAKHOUSE & PHÁP 5 SAO', address: 'Số 8 Đỗ Đức Dục, Nam Từ Liêm, Hà Nội', image: 'assets/images/step-1.png', desc: 'Bếp mở ấn tượng phục vụ bò Wagyu, gan ngỗng Pháp và bộ sưu tập vang thượng hạng.' },
  { category: 'western', name: 'Le Beaulieu @ Sofitel Metropole', location: 'HÀ NỘI • ẨM THỰC PHÁP CỔ ĐIỂN', address: '15 Ngô Quyền, Hoàn Kiếm, Hà Nội', image: 'assets/images/step-2.png', desc: 'Biểu tượng ẩm thực Pháp hơn một thế kỷ tại Hà Nội với hầm rượu vang danh tiếng.' },
  { category: 'western', name: 'El Gaucho Argentinian Steakhouse', location: 'TP.HCM • STEAKHOUSE ARGENTINA', address: '74/1 Hai Bà Trưng, Bến Nghé, Quận 1, TP.HCM', image: 'assets/images/step-3-bento.png', desc: 'Thịt bò nướng chuẩn Argentina kết hợp không gian ấm áp, lịch lãm đậm chất Âu.' },
  { category: 'western', name: 'Stoker Woodfired Grill & Bar', location: 'TP.HCM • DRY-AGED STEAK & WINE', address: '44 Mạc Thị Bưởi, Bến Nghé, Quận 1, TP.HCM', image: 'assets/images/hero-bg.png', desc: 'Bò ủ khô Dry-Aged nướng gỗ thơm lừng cùng những dòng vang và cocktail thủ công.' },
  { category: 'western', name: 'Grill 63 @ Lotte Hotel Hanoi', location: 'HÀ NỘI • STEAK & FINE DINING TRÊN CAO', address: 'Tầng 63 Lotte Center, 54 Liễu Giai, Ba Đình, Hà Nội', image: 'assets/images/restaurant-capella.png', desc: 'Nhà hàng steakhouse trên mây với tầm nhìn ngoạn mục bao trọn thủ đô Hà Nội.' },
  { category: 'western', name: 'Truffle Restaurant', location: 'TP.HCM • PHÁP THƯỢNG LƯU', address: 'Tầng 73 Landmark 81, Bình Thạnh, TP.HCM', image: 'assets/images/step-1.png', desc: 'Thưởng thức nấm Truffle đen quý hiếm và ẩm thực Pháp tinh tế ở độ cao kỷ lục.' },
  { category: 'western', name: 'Jacksons Steakhouse', location: 'HÀ NỘI • STEAKHOUSE & RƯỢU VANG', address: '23J Hai Bà Trưng, Hoàn Kiếm, Hà Nội', image: 'assets/images/step-2.png', desc: 'Bò nhập khẩu Úc, Mỹ nướng chuẩn độ chín cùng phòng VIP riêng tư khu vực trung tâm.' },
  { category: 'western', name: 'Olivia’s Prime Steakhouse', location: 'ĐÀ NẴNG • PRIME STEAK VEN SÔNG HÀN', address: '505 Trần Hưng Đạo, Sơn Trà, Đà Nẵng', image: 'assets/images/step-3-bento.png', desc: 'Bít tết hảo hạng nướng than củi và hải sản kiểu Âu bên bờ đông sông Hàn.' },

  // Hải sản (9)
  { category: 'seafood', name: 'Mỹ Hạnh Seafood Đà Nẵng', location: 'ĐÀ NẴNG • HẢI SẢN CAO CẤP VEN BIỂN', address: 'Lô 9-10 Hoàng Sa, Sơn Trà, Đà Nẵng', image: 'assets/images/restaurant-capella.png', desc: 'Hải sản tươi sống cao cấp đánh bắt trong ngày, không gian ngắm trọn vẹn vịnh biển Mỹ Khê.' },
  { category: 'seafood', name: 'Bé Mặn Seafood Đà Nẵng', location: 'ĐÀ NẴNG • HẢI SẢN TƯƠI SỐNG', address: 'Lô 8 Võ Nguyên Giáp, Sơn Trà, Đà Nẵng', image: 'assets/images/step-1.png', desc: 'Tôm hùm, cua hoàng đế và đặc sản biển Đà Nẵng tuyển chọn trực tiếp tại hồ.' },
  { category: 'seafood', name: 'Thế Giới Hải Sản Trần Hưng Đạo', location: 'HÀ NỘI • HẢI SẢN TUYỂN CHỌN', address: '75A Trần Hưng Đạo, Hoàn Kiếm, Hà Nội', image: 'assets/images/step-2.png', desc: 'Không gian kiến trúc đại dương sang trọng với hơn 100 loại hải sản tươi sống cao cấp.' },
  { category: 'seafood', name: 'Rạn Biển Signature', location: 'TP.HCM • HẢI SẢN CAO CẤP', address: '163 Trần Não, An Khánh, TP. Thủ Đức, TP.HCM', image: 'assets/images/hero-bg.png', desc: 'Phòng tiệc VIP đẳng cấp chuyên phục vụ hải sản nhập khẩu và đặc sản biển Việt Nam.' },
  { category: 'seafood', name: 'Ngọc Sương Bến Thuyền', location: 'TP.HCM • HẢI SẢN TRUYỀN THỐNG', address: '11 Nguyễn Văn Trỗi, Phú Nhuận, TP.HCM', image: 'assets/images/step-3-bento.png', desc: 'Thương hiệu hải sản lâu đời nổi tiếng với món gỏi cá và hải sản chế biến tinh tế.' },
  { category: 'seafood', name: 'Lobster Bay Saigon', location: 'TP.HCM • TÔM HÙM & HẢI SẢN ÂU', address: '10B Kỳ Đồng, Phường 9, Quận 3, TP.HCM', image: 'assets/images/restaurant-capella.png', desc: 'Tôm hùm Alaska, cua Cà Mau và sốt Cajun trứ danh trong không gian hiện đại.' },
  { category: 'seafood', name: 'Hải Sản Phố Liễu Giai', location: 'HÀ NỘI • HẢI SẢN TIỆC SANG TRỌNG', address: '48 Liễu Giai, Ba Đình, Hà Nội', image: 'assets/images/step-1.png', desc: 'Sức chứa lớn cùng hệ thống phòng riêng sang trọng dành cho tiệc đối tác và gia đình.' },
  { category: 'seafood', name: 'Cua Biển Đà Nẵng', location: 'ĐÀ NẴNG • HẢI SẢN MỸ KHÊ', address: 'Lô 10 Võ Nguyên Giáp, Sơn Trà, Đà Nẵng', image: 'assets/images/step-2.png', desc: 'Tọa lạc tại cung đường biển đẹp nhất Đà Nẵng với thực đơn hải sản đa dạng.' },
  { category: 'seafood', name: 'The Yacht Seafood @ Park Hyatt', location: 'TP.HCM • HẢI SẢN & CHAMPAGNE', address: '02 Công Trường Lam Sơn, Quận 1, TP.HCM', image: 'assets/images/hero-bg.png', desc: 'Hào Pháp, tôm hùm và champagne cao cấp tại trung tâm Quận 1.' }
];

function initRestaurantCatalog() {
  const grids = document.querySelectorAll('.restaurants-grid[data-catalog="full"]');
  if (!grids.length) return;

  const markup = RESTAURANTS_DATA.map((item, idx) => {
    const delayClass = `delay-${(idx % 4) + 1}`;
    return `
      <article class="restaurant-card reveal ${delayClass}" data-category="${item.category}" data-address="${item.address}">
        <div class="restaurant-thumb">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
          <span class="discount-tag">Giảm 20%</span>
        </div>
        <div class="restaurant-body">
          <span class="restaurant-location">${item.location}</span>
          <h3 class="restaurant-name">${item.name}</h3>
          <p class="restaurant-desc">${item.desc}</p>
          <a href="#" class="restaurant-link btn-open-modal">
            <span>Khám phá nhà hàng</span>
            <span class="arrow">→</span>
          </a>
        </div>
      </article>
    `;
  }).join('');

  grids.forEach(grid => {
    grid.innerHTML = markup;
  });
}

function initRestaurantFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const grid = document.querySelector('.restaurants-grid');
  const restaurantCards = Array.from(document.querySelectorAll('.restaurant-card'));
  const searchInput = document.querySelector('.search-input');

  if (!filterBtns.length || !restaurantCards.length) return;

  const limit = parseInt(grid?.getAttribute('data-limit') || '0', 10);
  let currentCategory = 'all';
  let searchQuery = '';

  function selectBalancedSample(cards, maxCount) {
    const order = ['vietnam', 'japan', 'canton', 'western', 'seafood'];
    const buckets = Object.fromEntries(order.map(cat => [cat, []]));
    cards.forEach(card => {
      const cat = card.getAttribute('data-category');
      if (buckets[cat]) buckets[cat].push(card);
    });

    const picked = new Set();
    let added = true;
    while (picked.size < maxCount && added) {
      added = false;
      for (const cat of order) {
        if (picked.size >= maxCount) break;
        const nextCard = buckets[cat].shift();
        if (nextCard) {
          picked.add(nextCard);
          added = true;
        }
      }
    }
    return picked;
  }

  function applyFilter(immediate = false) {
    const matching = restaurantCards.filter(card => {
      const category = card.getAttribute('data-category') || '';
      const name = (card.querySelector('.restaurant-name')?.textContent || '').toLowerCase();
      const location = (card.querySelector('.restaurant-location')?.textContent || '').toLowerCase();

      const matchesCategory = (currentCategory === 'all' || category.includes(currentCategory));
      const matchesSearch = (!searchQuery || name.includes(searchQuery) || location.includes(searchQuery));
      return matchesCategory && matchesSearch;
    });

    let visibleSet;
    if (limit > 0 && matching.length > limit) {
      visibleSet = (currentCategory === 'all' && !searchQuery)
        ? selectBalancedSample(matching, limit)
        : new Set(matching.slice(0, limit));
    } else {
      visibleSet = new Set(matching);
    }

    restaurantCards.forEach(card => {
      clearTimeout(card._filterTimer);
      if (visibleSet.has(card)) {
        card.style.display = 'flex';
        if (immediate) {
          card.style.transition = '';
          card.style.opacity = '';
          card.style.transform = '';
        } else {
          card.classList.add('revealed');
          card.classList.remove('scroll-out');
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          card._filterTimer = setTimeout(() => {
            card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 30);
        }
      } else {
        card.style.display = 'none';
      }
    });
  }

  if (limit > 0) {
    applyFilter(true);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-filter') || 'all';
      applyFilter(false);
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      applyFilter(false);
    });
  }
}

/* ==========================================================================
   6. MODAL CHI TIẾT NHÀ HÀNG & ĐẶT BÀN NHANH
   ========================================================================== */
function initRestaurantModal() {
  const modalOverlay = document.querySelector('.modal-overlay');
  const closeBtn = document.querySelector('.modal-close');

  if (!modalOverlay) return;

  const modalImg = modalOverlay.querySelector('.modal-image');
  const modalTag = modalOverlay.querySelector('.modal-tag');
  const modalTitle = modalOverlay.querySelector('.modal-title');
  const modalDesc = modalOverlay.querySelector('.modal-desc');
  const modalAddress = modalOverlay.querySelector('.modal-address');

  // Sử dụng event delegation để tối ưu bộ nhớ cho 52 thẻ nhà hàng
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.btn-open-modal');
    if (!trigger) return;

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
    const walk = (x - startX) * 1.5;
    trackWrapper.scrollLeft = scrollLeft - walk;
  });
}

/* ==========================================================================
   8. ACTIVE NAVIGATION LINK DETECTION
   ========================================================================== */
function initActiveNav() {
  const normalizePath = (path) => (path || 'index').split('/').pop().replace(/\.html$/i, '') || 'index';
  const currentRoute = normalizePath(window.location.pathname);
  const navLinks = document.querySelectorAll('.nav-item, .mobile-nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#')) return;

    const targetRoute = normalizePath(href);
    link.classList.toggle('active', targetRoute === currentRoute);
  });
}

/* ==========================================================================
   9. FAQ DROPDOWN ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      faqItems.forEach(other => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}
