document.addEventListener('DOMContentLoaded', function() {
  // Add terminal blinking cursor effect
  const typingElements = document.querySelectorAll('.typing-effect');
  typingElements.forEach(function(element) {
    element.classList.add('is-visible');
  });
  
  // Add glitch effect on hover for interactive elements
  const interactiveElements = document.querySelectorAll('.nav-link, .start-button, .submit-button, .nav-button');
  interactiveElements.forEach(function(element) {
    element.addEventListener('mouseover', function() {
      this.classList.add('glitch-effect');
    });
    
    element.addEventListener('mouseout', function() {
      this.classList.remove('glitch-effect');
    });
  });
  
  // Add sound effects for buttons (optional)
  const buttons = document.querySelectorAll('button, .start-button, .nav-button');
  buttons.forEach(function(button) {
    button.addEventListener('click', function() {
      playClickSound();
    });
  });
  
  function playClickSound() {
    // Create an audio element for the click sound
    const audio = new Audio('/assets/sounds/click.mp3');
    audio.volume = 0.5;
    audio.play().catch(function(error) {
      // Silently fail if audio can't be played (e.g., if file doesn't exist)
      console.log('Audio could not be played', error);
    });
  }
  
  // Terminal startup animation for the home page
  const terminalContent = document.querySelector('.terminal-content');
  if (terminalContent) {
    terminalContent.style.opacity = '0';
    setTimeout(function() {
      terminalContent.style.opacity = '1';
      terminalContent.style.transition = 'opacity 1.5s ease-in-out';
    }, 500);
  }
  
  // Add pulsing effect to the mission status indicator
  const statusElements = document.querySelectorAll('.status-active');
  statusElements.forEach(function(element) {
    setInterval(function() {
      element.style.opacity = element.style.opacity === '0.5' ? '1' : '0.5';
    }, 1000);
  });
});
