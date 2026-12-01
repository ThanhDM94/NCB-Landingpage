/**
 * ==========================================================================
 * NCB LANDING PAGE — JAVASCRIPT INTERACTIONS & LOGIC
 * Ngân hàng TMCP Quốc Dân (National Citizen Bank)
 *
 * Chức năng chính:
 * 1. Mobile Menu Drawer Toggle
 * 2. Sticky Header blur & Scroll-out effects
 * 3. Floating Services Dock tabs
 * 4. Product Category Filter Tabs
 * 5. Interactive Financial Calculator (Công thức tính lãi & hiệu ứng nhảy số tự động)
 * 6. 3D Card Tilt & Mouse-Tracking (Góc nghiêng perspective & dải sáng phản chiếu)
 * 7. Kiểm tra Tài khoản số đẹp (Interactive Account Search)
 * 8. Scroll-in Reveal Animations (Intersection Observer)
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. MOBILE MENU DRAWER TOGGLE
     ========================================================================== */
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
      // Biến đổi icon hamburger
      mobileToggle.classList.toggle('is-active');
    });

    // Đóng drawer khi nhấn vào link bất kỳ
    mobileDrawer.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileToggle.classList.remove('is-active');
      });
    });
  }

  /* ==========================================================================
     2. STICKY HEADER & SCROLL BEHAVIOR
     ========================================================================== */
  const header = document.querySelector('.header-wrapper');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.style.background = 'rgba(0, 27, 55, 0.98)';
      header.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.3)';
    } else {
      header.style.background = 'rgba(0, 27, 55, 0.95)';
      header.style.boxShadow = 'none';
    }
  }, { passive: true });

  /* ==========================================================================
     3. FLOATING SERVICES DOCK (Chuyển tab dịch vụ nhanh)
     ========================================================================== */
  const dockItems = document.querySelectorAll('.dock-item');
  dockItems.forEach(item => {
    item.addEventListener('click', () => {
      dockItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      const href = item.getAttribute('data-href');
      if (href) {
        window.location.href = href;
      }
    });
  });

  /* ==========================================================================
     4. PRODUCT CATEGORIES FILTER TABS
     ========================================================================== */
  const categoryTabBtns = document.querySelectorAll('.category-tab-btn');
  categoryTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      categoryTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  /* ==========================================================================
     5. FINANCIAL CALCULATOR (Bảng ước tính kế hoạch tài chính tương tác)
     ========================================================================== */
  const depositSlider = document.getElementById('depositAmountSlider');
  const depositValueDisplay = document.getElementById('depositValueDisplay');
  const termSlider = document.getElementById('depositTermSlider');
  const termValueDisplay = document.getElementById('termValueDisplay');
  const interestResultDisplay = document.getElementById('interestResultDisplay');
  const interestRateDisplay = document.getElementById('interestRateDisplay');
  const calcModeBtns = document.querySelectorAll('.calc-mode-btn');

  let currentMode = 'savings'; // 'savings' | 'loan'
  const savingsAnnualRate = 0.065; // 6.5%/năm
  const loanAnnualRate = 0.089;    // 8.9%/năm

  // Hàm định dạng tiền tệ VND
  function formatVND(amount) {
    return new Intl.NumberFormat('vi-VN').format(Math.round(amount)) + ' VNĐ';
  }

  // Hàm hiệu ứng số đếm tăng dần mượt mà (Animated Number Counter)
  function animateCounter(element, startValue, endValue, duration = 400) {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Easing out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.round(startValue + (endValue - startValue) * easeProgress);
      element.textContent = formatVND(currentValue);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }

  // Cập nhật công thức tính toán
  let prevEstimatedValue = 32500000;

  function updateCalculator() {
    if (!depositSlider || !termSlider || !interestResultDisplay) return;

    const principal = parseFloat(depositSlider.value);
    const months = parseInt(termSlider.value);

    // Cập nhật text hiển thị cạnh slider
    if (depositValueDisplay) {
      depositValueDisplay.textContent = formatVND(principal);
    }
    if (termValueDisplay) {
      termValueDisplay.textContent = `${months} tháng`;
    }

    // Tính toán lãi suất hoặc trả góp
    let targetEstimated = 0;
    if (currentMode === 'savings') {
      // Tiền lãi = Tiền gửi * Lãi suất * (Số tháng / 12)
      targetEstimated = principal * savingsAnnualRate * (months / 12);
      if (interestRateDisplay) {
        interestRateDisplay.textContent = 'Lãi suất áp dụng: 6,5%/năm';
      }
    } else {
      // Ước tính số tiền thanh toán hàng tháng (gốc + lãi)
      const monthlyPrincipal = principal / months;
      const monthlyInterest = (principal * loanAnnualRate) / 12;
      targetEstimated = monthlyPrincipal + monthlyInterest;
      if (interestRateDisplay) {
        interestRateDisplay.textContent = 'Lãi suất vay ưu đãi: 8,9%/năm';
      }
    }

    // Kích hoạt hiệu ứng nhảy số
    animateCounter(interestResultDisplay, prevEstimatedValue, targetEstimated, 350);
    prevEstimatedValue = targetEstimated;
  }

  // Chuyển đổi chế độ Tính lãi tiết kiệm <-> Ước tính khoản vay
  calcModeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      calcModeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentMode = btn.dataset.mode;

      const heading = document.querySelector('.result-heading');
      if (heading) {
        heading.textContent = currentMode === 'savings' 
          ? 'Tiền lãi dự kiến nhận được' 
          : 'Số tiền thanh toán dự kiến / tháng';
      }
      updateCalculator();
    });
  });

  if (depositSlider && termSlider) {
    depositSlider.addEventListener('input', updateCalculator);
    termSlider.addEventListener('input', updateCalculator);
  }

  /* ==========================================================================
     6. 3D CARD TILT & MOUSE-TRACKING (Hiệu ứng thẻ ngân hàng nghiêng theo chuột)
     ========================================================================== */
  const tiltCard = document.querySelector('.credit-card-mockup');

  if (tiltCard) {
    tiltCard.addEventListener('mousemove', (e) => {
      const rect = tiltCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Tọa độ tương đối từ tâm thẻ (-1 đến 1)
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -10; // Góc nghiêng X (tối đa ±10 độ)
      const rotateY = ((x - centerX) / centerX) * 10;  // Góc nghiêng Y (tối đa ±10 độ)

      tiltCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;

      // Truyền tọa độ chuột vào CSS Variables để tạo dải sáng phản chiếu
      const percentX = (x / rect.width) * 100;
      const percentY = (y / rect.height) * 100;
      tiltCard.style.setProperty('--mouse-x', `${percentX}%`);
      tiltCard.style.setProperty('--mouse-y', `${percentY}%`);
    });

    tiltCard.addEventListener('mouseleave', () => {
      tiltCard.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      tiltCard.style.setProperty('--mouse-x', '50%');
      tiltCard.style.setProperty('--mouse-y', '50%');
    });
  }

  /* ==========================================================================
     7. TÌM KIẾM TÀI KHOẢN SỐ ĐẸP (Interactive Account Form)
     ========================================================================== */
  const accountSearchForm = document.getElementById('accountSearchForm');
  const accountInputField = document.getElementById('accountInputField');
  const accountFeedback = document.getElementById('accountSearchFeedback');

  if (accountSearchForm && accountInputField) {
    accountSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = accountInputField.value.trim();
      if (!query) {
        showFeedback('Vui lòng nhập ngày sinh hoặc dãy số bạn mong muốn!', 'error');
        return;
      }
      showFeedback(`🎉 Đang kiểm tra dãy số "${query}"... Có 12 số tài khoản phú quý phù hợp với bạn!`, 'success');
    });
  }

  function showFeedback(message, type) {
    if (!accountFeedback) return;
    accountFeedback.textContent = message;
    accountFeedback.style.display = 'block';
    accountFeedback.style.marginTop = '8px';
    accountFeedback.style.fontSize = '0.875rem';
    accountFeedback.style.color = type === 'error' ? 'var(--color-accent)' : '#059669';
  }

  /* ==========================================================================
     8. SCROLL REVEAL ANIMATIONS (Intersection Observer)
     ========================================================================== */
  const revealElements = document.querySelectorAll('.scroll-reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.15
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback cho trình duyệt cũ
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  /* ==========================================================================
     9. HERO 4-BANNER SCROLL SEQUENCE & MOUSE-TRACKING SPOTLIGHT
     - Cuộn chuột đổi tuần tự qua 4 banner sự kiện (01, 02, 03, 04)
     - Cuộn hết 4 banner mới chuyển sang Section tiếp theo (Container 400vh)
     - Quick Services ghim ở chân trang, căn giữa tuyệt đối, tự động ẩn mượt mà khi cuộn qua khỏi Hero
     - Rê chuột tạo quầng sáng Spotlight và hiệu ứng Parallax
     ========================================================================== */
  const heroContainer = document.getElementById('hero');
  const heroViewport = document.querySelector('.hero-sticky-viewport');
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroContents = document.querySelectorAll('.hero-banner-content');
  const stepBtns = document.querySelectorAll('.step-btn');
  const quickDock = document.getElementById('quickServicesDock');

  let currentBannerIdx = 0;

  function updateHeroScroll() {
    if (!heroContainer) return;
    const rect = heroContainer.getBoundingClientRect();
    const totalScroll = heroContainer.offsetHeight - window.innerHeight;
    if (totalScroll <= 0) return;

    // Tiến độ cuộn trong hero từ 0.0 đến 1.0
    const progress = Math.min(Math.max(-rect.top / totalScroll, 0), 1);

    // Xác định banner đang kích hoạt trong 4 banner (0, 1, 2, 3)
    const targetIdx = Math.min(Math.floor(progress * 4), 3);

    if (targetIdx !== currentBannerIdx) {
      currentBannerIdx = targetIdx;
      
      // Chuyển đổi slide ảnh nền
      heroSlides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentBannerIdx);
      });

      // Chuyển đổi nội dung sự kiện
      heroContents.forEach((content, i) => {
        content.classList.toggle('active', i === currentBannerIdx);
      });

      // Cập nhật trạng thái chỉ báo stepper
      stepBtns.forEach((btn, i) => {
        btn.classList.toggle('active', i === currentBannerIdx);
      });
    }

    // Xử lý Quick Services: Ghim ở đáy, khi cuộn gần hết Hero (> 0.90) thì mờ dần và biến mất
    if (quickDock) {
      if (progress > 0.90) {
        const fade = Math.max((1 - progress) / 0.10, 0);
        quickDock.style.opacity = fade.toFixed(2);
        quickDock.style.transform = `translateY(${((1 - fade) * 20).toFixed(1)}px)`;
        quickDock.style.pointerEvents = fade < 0.1 ? 'none' : 'auto';
      } else {
        quickDock.style.opacity = '1';
        quickDock.style.transform = 'translateY(0)';
        quickDock.style.pointerEvents = 'auto';
      }
    }
  }

  // Lắng nghe sự kiện scroll
  window.addEventListener('scroll', updateHeroScroll, { passive: true });
  updateHeroScroll(); // Khởi tạo ban đầu

  // Nhấp vào nút Stepper để cuộn mượt đến banner tương ứng
  stepBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      if (!heroContainer) return;
      const totalScroll = heroContainer.offsetHeight - window.innerHeight;
      // Vị trí cuộn cho từng slide (0%, 26%, 52%, 78%)
      const targetScroll = heroContainer.offsetTop + (idx * 0.26) * totalScroll;
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    });
  });

  // Mouse-tracking Spotlight & Parallax trên viewport của Hero
  if (heroViewport) {
    heroViewport.addEventListener('mousemove', (e) => {
      const rect = heroViewport.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      heroViewport.style.setProperty('--hero-mouse-x', `${x.toFixed(2)}%`);
      heroViewport.style.setProperty('--hero-mouse-y', `${y.toFixed(2)}%`);

      // Parallax tinh tế cho slide ảnh đang active
      const activeSlideImg = heroViewport.querySelector('.hero-slide.active .hero-bg-image');
      if (activeSlideImg) {
        const moveX = (x - 50) * -0.05;
        const moveY = (y - 50) * -0.05;
        activeSlideImg.style.transform = `scale(1.05) translate(${moveX.toFixed(2)}px, ${moveY.toFixed(2)}px)`;
      }
    });

    heroViewport.addEventListener('mouseleave', () => {
      heroViewport.style.setProperty('--hero-mouse-x', '50%');
      heroViewport.style.setProperty('--hero-mouse-y', '50%');
      const activeSlideImg = heroViewport.querySelector('.hero-slide.active .hero-bg-image');
      if (activeSlideImg) {
        activeSlideImg.style.transform = 'scale(1.02) translate(0px, 0px)';
      }
    });
  }

  /* ==========================================================================
     10. PROMOTIONAL CAROUSEL SLIDER (Banner khuyến mại tương tác)
     - Auto-play chuyển slide định kỳ 5 giây
     - Tạm dừng khi rê chuột vào banner
     - Hỗ trợ nút Mũi tên Previous / Next & Dấu chấm Dot Indicators
     - Hỗ trợ thao tác vuốt Touch Swipe trên điện thoại di động
     ========================================================================== */
  const carouselTrack = document.getElementById('promoCarouselTrack');
  const carouselPrev = document.getElementById('promoCarouselPrev');
  const carouselNext = document.getElementById('promoCarouselNext');
  const carouselDotsContainer = document.getElementById('promoCarouselDots');
  const carouselContainer = document.querySelector('.carousel-container');

  if (carouselTrack) {
    const slides = carouselTrack.querySelectorAll('.carousel-slide');
    const totalSlides = slides.length;
    let currentIndex = 0;
    let autoPlayTimer = null;

    // Tự động tạo các dot indicators tương ứng số lượng slide
    if (carouselDotsContainer && totalSlides > 1) {
      carouselDotsContainer.innerHTML = '';
      for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('button');
        dot.className = `carousel-dot ${i === 0 ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Xem banner ${i + 1}`);
        dot.addEventListener('click', () => {
          goToSlide(i);
        });
        carouselDotsContainer.appendChild(dot);
      }
    }

    function updateCarousel() {
      carouselTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
      if (carouselDotsContainer) {
        const dots = carouselDotsContainer.querySelectorAll('.carousel-dot');
        dots.forEach((dot, index) => {
          dot.classList.toggle('active', index === currentIndex);
        });
      }
    }

    function goToSlide(index) {
      currentIndex = (index + totalSlides) % totalSlides;
      updateCarousel();
      resetAutoplay();
    }

    function nextSlide() {
      goToSlide(currentIndex + 1);
    }

    function prevSlide() {
      goToSlide(currentIndex - 1);
    }

    if (carouselPrev) carouselPrev.addEventListener('click', prevSlide);
    if (carouselNext) carouselNext.addEventListener('click', nextSlide);

    // Auto-play
    function startAutoplay() {
      autoPlayTimer = setInterval(nextSlide, 5000);
    }

    function resetAutoplay() {
      if (autoPlayTimer) clearInterval(autoPlayTimer);
      startAutoplay();
    }

    startAutoplay();

    // Tạm dừng khi rê chuột vào carousel (hover)
    if (carouselContainer) {
      carouselContainer.addEventListener('mouseenter', () => {
        if (autoPlayTimer) clearInterval(autoPlayTimer);
      });
      carouselContainer.addEventListener('mouseleave', startAutoplay);
    }

    // Hỗ trợ Touch Swipe mượt mà cho Mobile
    let touchStartX = 0;
    let touchEndX = 0;

    carouselTrack.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carouselTrack.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const swipeDistance = touchStartX - touchEndX;
      if (swipeDistance > 40) {
        nextSlide(); // Vuốt sang trái -> Xem slide tiếp theo
      } else if (swipeDistance < -40) {
        prevSlide(); // Vuốt sang phải -> Quay lại slide trước
      }
    }, { passive: true });
  }

  /* ==========================================================================
     11. FAQ ACCORDION INTERACTION (Các trang con)
     ========================================================================== */
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.faq-item');
      if (parent) {
        const wasActive = parent.classList.contains('active');
        // Đóng các câu hỏi khác trong cùng danh sách
        const siblings = parent.parentElement.querySelectorAll('.faq-item');
        siblings.forEach(s => s.classList.remove('active'));
        if (!wasActive) {
          parent.classList.add('active');
        }
      }
    });
  });

  /* ==========================================================================
     12. BRANCH & ATM SEARCH FILTER (Trang Mạng lưới & ATM)
     ========================================================================== */
  const branchCitySelect = document.getElementById('branchCitySelect');
  const branchTypeSelect = document.getElementById('branchTypeSelect');
  const branchCards = document.querySelectorAll('.branch-card');

  function filterBranches() {
    if (!branchCards.length) return;
    const selectedCity = branchCitySelect ? branchCitySelect.value : 'all';
    const selectedType = branchTypeSelect ? branchTypeSelect.value : 'all';

    branchCards.forEach(card => {
      const city = card.getAttribute('data-city');
      const type = card.getAttribute('data-type');
      const matchCity = selectedCity === 'all' || city === selectedCity;
      const matchType = selectedType === 'all' || type === selectedType;

      card.style.display = (matchCity && matchType) ? 'flex' : 'none';
    });
  }

  if (branchCitySelect) branchCitySelect.addEventListener('change', filterBranches);
  if (branchTypeSelect) branchTypeSelect.addEventListener('change', filterBranches);

  /* ==========================================================================
     13. SUBPAGE CONSULTATION / REGISTRATION FORM SUBMIT
     ========================================================================== */
  const subpageForms = document.querySelectorAll('.consultation-form');
  subpageForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const feedback = form.querySelector('.form-feedback');
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      if (feedback) {
        feedback.style.display = 'block';
        feedback.style.color = '#059669';
        feedback.textContent = '✓ Cảm ơn Quý khách! Chuyên viên tư vấn NCB sẽ liên hệ lại trong vòng 15 phút.';
      }
      form.reset();
      setTimeout(() => {
        if (submitBtn) submitBtn.disabled = false;
      }, 3000);
    });
  });

});
