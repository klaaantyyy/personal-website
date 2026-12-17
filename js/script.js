/* ==================== 
   Burger Menu 
   ==================== */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  burger.classList.toggle('active');
  burger.setAttribute('aria-expanded', isOpen);
});

// Закрываем меню при клике на ссылку
document.querySelectorAll('.nav__link').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    burger.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
  });
});

/* ==================== 
   Email Validation 
   ==================== */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputs = {
  name: document.querySelector('input[name="name"]'),
  email: document.querySelector('input[name="email"]'),
  message: document.querySelector('textarea[name="message"]')
};

const errors = {
  name: document.getElementById('errorName'),
  email: document.getElementById('errorEmail'),
  message: document.getElementById('errorMessage')
};

const formMessage = document.getElementById('formMessage');
const submitBtn = document.getElementById('submitBtn');

function clearError(field) {
  errors[field].textContent = '';
  inputs[field].classList.remove('error');
}

function showError(field, text) {
  errors[field].textContent = text;
  inputs[field].classList.add('error');
}

function validateField(field) {
  const value = inputs[field].value.trim();

  if (!value) {
    showError(field, 'Это поле обязательно для заполнения');
    return false;
  }

  if (field === 'email') {
    if (!EMAIL_REGEX.test(value)) {
      showError(field, 'Введите корректный email (например: имя@домен.ru)');
      return false;
    }
  }

  clearError(field);
  return true;
}

// Валидация при потере фокуса
Object.keys(inputs).forEach((field) => {
  inputs[field].addEventListener('blur', () => validateField(field));
  inputs[field].addEventListener('input', () => {
    if (inputs[field].value.trim()) clearError(field);
  });
});

/* ==================== 
   Form Submit 
   ==================== */
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const isNameValid = validateField('name');
  const isEmailValid = validateField('email');
  const isMessageValid = validateField('message');

  if (!isNameValid || !isEmailValid || !isMessageValid) {
    // Прокрутка к первому полю с ошибкой
    const firstError = document.querySelector('.error');
    if (firstError) firstError.focus();
    return;
  }

  // Имитация отправки
  const btnText = submitBtn.textContent;
  submitBtn.textContent = 'Отправляется...';
  submitBtn.disabled = true;

  setTimeout(() => {
    formMessage.textContent = 'Спасибо! Ваша заявка отправлена. Я свяжусь с вами в ближайшее время.';
    formMessage.style.color = '#22C55E';
    submitBtn.textContent = btnText;
    submitBtn.disabled = false;
    document.getElementById('contactForm').reset();
  }, 1500);
});

/* ==================== 
   Reveal on Scroll 
   ==================== */
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -60px 0px'
};

const revealTargets = document.querySelectorAll(
  '.service-card, .portfolio-item, .feature, .about__text p'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

revealTargets.forEach((el) => {
  el.classList.add('reveal-target');
  observer.observe(el);
});

// Показать элементы, которые уже попадают в зону видимости при загрузке
function revealInitiallyVisible() {
  revealTargets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60 && rect.bottom >= 0) {
      el.classList.add('revealed');
      observer.unobserve(el);
    }
  });
}

revealInitiallyVisible();
window.addEventListener('load', revealInitiallyVisible);

/* ==================== 
   Portfolio Slider 
   ==================== */
(function initPortfolioSlider() {
  const track = document.querySelector('.portfolio-slider__track');
  const slides = document.querySelectorAll('.portfolio-slider__slide');
  const prevBtn = document.querySelector('.portfolio-slider__btn--prev');
  const nextBtn = document.querySelector('.portfolio-slider__btn--next');
  const dotsContainer = document.querySelector('.portfolio-slider__dots');

  if (!track || slides.length === 0) return;

  let current = 0;
  const dots = [];

  // Создаём точки навигации
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'portfolio-slider__dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Слайд ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
    dots.push(dot);
  });

  function goToSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    current = index;
    updateSlider();
  }

  function nextSlide() {
    goToSlide(current + 1);
  }

  function prevSlide() {
    goToSlide(current - 1);
  }

  function updateSlider() {
    track.style.transform = `translateX(-${current * 100}%)`;

    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === current);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });
  }

  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  // Поддержка swipe на мобильных
  let startX = 0;
  track.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextSlide() : prevSlide();
    }
  }, { passive: true });

  // Автопрокрутка каждые 6 секунд
  let autoplay = setInterval(nextSlide, 6000);

  // Останавливаем автопрокрутку при наведении
  track.addEventListener('mouseenter', () => clearInterval(autoplay));
  track.addEventListener('mouseleave', () => {
    autoplay = setInterval(nextSlide, 6000);
  });
})();
