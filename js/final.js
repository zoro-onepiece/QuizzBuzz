AOS.init();

// You can also pass an optional settings object
// below listed default settings
AOS.init({
  // Global settings:
   // Settings that can be overridden on per-element basis, by `data-aos-*` attributes:
  offset: 120, // offset (in px) from the original trigger point
  delay: 0, // values from 0 to 3000, with step 50ms
  duration: 700, // values from 0 to 3000, with step 50ms
  easing: 'ease', // default easing for AOS animations
  once: false, // whether animation should happen only once - while scrolling down
  mirror: false, // whether elements should animate out while scrolling past them
  anchorPlacement: 'top-bottom', // defines which position of the element regarding to window should trigger the animation

});

window.onload = function () {
  let duration = 60; // in seconds
  const timerDisplay = document.getElementById("timer");

  const countdown = setInterval(() => {
    const minutes = Math.floor(duration / 60);
    const seconds = duration % 60;

    timerDisplay.textContent = 
      `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

    duration--;

    if (duration < 0) {
      clearInterval(countdown);
      timerDisplay.textContent = "Time's up!";
      // Optionally: document.getElementById("quiz-form").submit();
    }
  }, 1000);
};
