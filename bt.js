// Redirect back to pro.html section_workout
function goBack() {
    window.location.href = "pro.html#workout";
  }
  
  // Track which days are unlocked and completed
  const unlockedDays = [1]; // Day 1 starts unlocked
  
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', function () {
      const day = parseInt(this.getAttribute('data-day'));
  
      // Check if the day is unlocked
      if (!unlockedDays.includes(day)) return;
  
      // Switch active tab and content
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.workout-day').forEach(day => day.classList.remove('active'));
  
      this.classList.add('active');
      document.querySelector(`.workout-day[data-day="${day}"]`).classList.add('active');
    });
  });
  
  // Video completion tracking
  document.querySelectorAll('iframe').forEach((video, index) => {
    video.addEventListener('ended', function () {
      const day = index + 1;
  
      // Mark the day as completed
      const tab = document.querySelector(`.tab[data-day="${day}"]`);
      tab.classList.remove('active');
      tab.classList.add('completed');
  
      // Unlock the next day
      const nextDay = day + 1;
      if (nextDay <= 7) {
        const nextTab = document.querySelector(`.tab[data-day="${nextDay}"]`);
        nextTab.classList.remove('locked');
        nextTab.removeAttribute('disabled');
        unlockedDays.push(nextDay);
      }
    });
  });
  