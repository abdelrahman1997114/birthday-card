fetch('data.json')
  .then(response => response.json())
  .then(data => {
    const targetDate = new Date(data.birthdayDate);
    const countdownEl = document.getElementById("countdown");
    const contentEl = document.getElementById("content");
    const photo2 = document.getElementById("photo2");
    const specialMessage = document.getElementById("specialMessage");

    function updateCountdown() {
      const now = new Date();
      const timeDiff = targetDate - now;

      if (timeDiff <= 0) {
        countdownEl.classList.add("hidden");
        contentEl.classList.remove("hidden");

        const today = new Date().toISOString().slice(5, 10);
        const birthday = data.birthdayDate.slice(5, 10);
        if (today === birthday) {
          photo2.classList.remove("hidden");
          specialMessage.classList.remove("hidden");
        }
      } else {
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDiff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((timeDiff / (1000 * 60)) % 60);
        const seconds = Math.floor((timeDiff / 1000) % 60);

        countdownEl.innerHTML =
          `${days} يوم - ${hours} ساعة - ${minutes} دقيقة - ${seconds} ثانية`;

        requestAnimationFrame(updateCountdown);
      }
    }

    updateCountdown();
  });
