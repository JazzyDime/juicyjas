/**
 * Juicyjas - Personal Link Hub
 * Pure Vanilla JavaScript
 * Infinite 3-Card Carousel without DOM Duplication
 */

document.addEventListener('DOMContentLoaded', () => {
  initInfiniteCarousel();
  initLinkPlaceholders();
});

function initInfiniteCarousel() {
  const stage = document.getElementById('carouselStage');
  if (!stage) return;

  const cards = Array.from(stage.querySelectorAll('.gallery-card'));
  if (cards.length !== 3) return;

  let currentIndex = 0; // Index of the card currently in the center (0, 1, or 2)
  let isAnimating = false;
  let autoPlayTimer = null;
  const AUTO_PLAY_DELAY = 3800; // ms between automatic slides

  // Helper to ensure autoplaying videos keep running
  const playAllVideos = () => {
    cards.forEach(card => {
      const video = card.querySelector('video');
      if (video && video.paused) {
        video.play().catch(() => {
          // Handled gracefully if browser holds autoplay until interaction
        });
      }
    });
  };

  // Initial slot layout setup
  const setupInitialLayout = () => {
    cards.forEach(card => {
      card.classList.remove('transitioning', 'is-center', 'is-left', 'is-right', 'is-wrapping-left', 'is-wrapping-right');
    });

    const leftIdx = (currentIndex - 1 + 3) % 3;
    const centerIdx = currentIndex;
    const rightIdx = (currentIndex + 1) % 3;

    cards[leftIdx].classList.add('is-left');
    cards[centerIdx].classList.add('is-center');
    cards[rightIdx].classList.add('is-right');

    playAllVideos();

    // One-time gesture listener to guarantee playback if browser policies defer unmuted/muted autoplay
    const unlockAutoplay = () => {
      playAllVideos();
      window.removeEventListener('touchstart', unlockAutoplay);
      window.removeEventListener('click', unlockAutoplay);
    };
    window.addEventListener('touchstart', unlockAutoplay, { passive: true, once: true });
    window.addEventListener('click', unlockAutoplay, { once: true });
  };

  setupInitialLayout();

  /**
   * Transition to the next slide (infinite loop forward)
   */
  const next = () => {
    if (isAnimating) return;
    isAnimating = true;

    const targetIndex = (currentIndex + 1) % 3;
    const currentLeftIdx = (currentIndex - 1 + 3) % 3;
    const currentCenterIdx = currentIndex;
    const currentRightIdx = (currentIndex + 1) % 3;

    const leftCard = cards[currentLeftIdx];
    const centerCard = cards[currentCenterIdx];
    const rightCard = cards[currentRightIdx];

    // Step 1: Smoothly slide center to left, right to center, and fade left card offscreen
    centerCard.classList.add('transitioning');
    rightCard.classList.add('transitioning');
    leftCard.classList.add('transitioning');

    centerCard.className = 'gallery-card transitioning is-left';
    rightCard.className = 'gallery-card transitioning is-center';
    leftCard.className = 'gallery-card transitioning is-wrapping-left';

    // Step 2: Teleport left card to the right side offscreen once faded, then slide it into position
    setTimeout(() => {
      leftCard.classList.remove('transitioning');
      leftCard.className = 'gallery-card is-wrapping-right';

      // Force DOM reflow before re-enabling transitions
      void leftCard.offsetHeight;

      leftCard.classList.add('transitioning');
      leftCard.className = 'gallery-card transitioning is-right';
    }, 180);

    // Step 3: Conclude transition
    setTimeout(() => {
      cards.forEach(card => card.classList.remove('transitioning'));
      currentIndex = targetIndex;
      isAnimating = false;
      playAllVideos();
    }, 460);
  };

  /**
   * Transition to the previous slide (infinite loop backward)
   */
  const prev = () => {
    if (isAnimating) return;
    isAnimating = true;

    const targetIndex = (currentIndex - 1 + 3) % 3;
    const currentLeftIdx = (currentIndex - 1 + 3) % 3;
    const currentCenterIdx = currentIndex;
    const currentRightIdx = (currentIndex + 1) % 3;

    const leftCard = cards[currentLeftIdx];
    const centerCard = cards[currentCenterIdx];
    const rightCard = cards[currentRightIdx];

    // Step 1: Smoothly slide center to right, left to center, and fade right card offscreen
    centerCard.classList.add('transitioning');
    leftCard.classList.add('transitioning');
    rightCard.classList.add('transitioning');

    centerCard.className = 'gallery-card transitioning is-right';
    leftCard.className = 'gallery-card transitioning is-center';
    rightCard.className = 'gallery-card transitioning is-wrapping-right';

    // Step 2: Teleport right card to the left side offscreen once faded, then slide it into position
    setTimeout(() => {
      rightCard.classList.remove('transitioning');
      rightCard.className = 'gallery-card is-wrapping-left';

      // Force DOM reflow before re-enabling transitions
      void rightCard.offsetHeight;

      rightCard.classList.add('transitioning');
      rightCard.className = 'gallery-card transitioning is-left';
    }, 180);

    // Step 3: Conclude transition
    setTimeout(() => {
      cards.forEach(card => card.classList.remove('transitioning'));
      currentIndex = targetIndex;
      isAnimating = false;
      playAllVideos();
    }, 460);
  };

  // Direct click on side cards to advance
  cards.forEach(card => {
    card.addEventListener('click', () => {
      if (card.classList.contains('is-left')) {
        restartTimer();
        prev();
      } else if (card.classList.contains('is-right')) {
        restartTimer();
        next();
      }
    });
  });

  // Autoplay Timer Management
  const startTimer = () => {
    stopTimer();
    autoPlayTimer = setInterval(next, AUTO_PLAY_DELAY);
  };

  const stopTimer = () => {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
  };

  const restartTimer = () => {
    stopTimer();
    startTimer();
  };

  startTimer();

  // Pause on hover
  stage.addEventListener('mouseenter', stopTimer);
  stage.addEventListener('mouseleave', startTimer);

  // Touch Swipe & Pointer Drag Gestures
  let startX = 0;
  let currentX = 0;
  let isDragging = false;

  const onDragStart = (e) => {
    stopTimer();
    isDragging = true;
    startX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
    currentX = startX;
  };

  const onDragMove = (e) => {
    if (!isDragging) return;
    currentX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
  };

  const onDragEnd = () => {
    if (!isDragging) return;
    isDragging = false;
    const diffX = currentX - startX;
    const SWIPE_THRESHOLD = 35; // px

    if (diffX < -SWIPE_THRESHOLD) {
      next();
    } else if (diffX > SWIPE_THRESHOLD) {
      prev();
    }
    startTimer();
  };

  stage.addEventListener('touchstart', onDragStart, { passive: true });
  stage.addEventListener('touchmove', onDragMove, { passive: true });
  stage.addEventListener('touchend', onDragEnd, { passive: true });

  stage.addEventListener('mousedown', onDragStart);
  window.addEventListener('mousemove', onDragMove);
  window.addEventListener('mouseup', onDragEnd);
}

function initLinkPlaceholders() {
  const interactiveLinks = document.querySelectorAll('.social-link-card, .btn-featured');

  interactiveLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const label = link.querySelector('.social-label, .btn-text')?.textContent?.trim() || 'Link';
      if (link.getAttribute('href') === '#') {
        e.preventDefault();
        console.log(`[Juicyjas Hub] Clicked: "${label}" (placeholder href="#")`);
      }
    });
  });
}
