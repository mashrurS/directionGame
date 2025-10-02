const directions = [
    { name: 'North', angle: 0 },
    { name: 'North-East', angle: 45 },
    { name: 'East', angle: 90 },
    { name: 'South-East', angle: 135 },
    { name: 'South', angle: 180 },
    { name: 'South-West', angle: 225 },
    { name: 'West', angle: 270 },
    { name: 'North-West', angle: 315 },
  ];
  
  let currentDirection = null;
  let score = 0;
  let rounds = 0;
  
  const arrow = document.getElementById('arrow');
  const optionsDiv = document.getElementById('options');
  const feedback = document.getElementById('feedback');
  const scoreDisplay = document.getElementById('score');
  const playAgainBtn = document.getElementById('play-again');
  
  function getRandomDirection() {
    return directions[Math.floor(Math.random() * directions.length)];
  }
  
  function generateOptions(correct) {
    const allNames = directions.map(d => d.name);
    const wrongOptions = allNames
      .filter(name => name !== correct)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
  
    const allOptions = [...wrongOptions, correct].sort(() => 0.5 - Math.random());
    return allOptions;
  }
  
  function showNewRound() {
    if (rounds >= 10) {
      feedback.textContent = `🎉 Game Over! Final Score: ${score} / 10`;
      optionsDiv.innerHTML = '';
      playAgainBtn.classList.remove('hidden');
      return;
    }
  
    feedback.textContent = '';
    currentDirection = getRandomDirection();
  
    // Rotate the arrow
    arrow.style.transform = `translate(-50%, -50%) rotate(${currentDirection.angle}deg)`;
  
    const options = generateOptions(currentDirection.name);
    optionsDiv.innerHTML = '';
  
    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.textContent = opt;
      btn.onclick = () => checkAnswer(opt);
      optionsDiv.appendChild(btn);
    });
  }
  
  function checkAnswer(selected) {
    rounds++;
    if (selected === currentDirection.name) {
      score++;
      feedback.textContent = '✅ Correct!';
    } else {
      feedback.textContent = `❌ Nope! It was ${currentDirection.name}`;
    }
  
    scoreDisplay.textContent = score;
  
    // Disable all buttons
    const buttons = optionsDiv.querySelectorAll('button');
    buttons.forEach(btn => (btn.disabled = true));
  
    // Wait and move to next
    setTimeout(showNewRound, 1500);
  }
  
  playAgainBtn.onclick = () => {
    rounds = 0;
    score = 0;
    scoreDisplay.textContent = score;
    playAgainBtn.classList.add('hidden');
    showNewRound();
  };
  
  // Start the game
  showNewRound();
  