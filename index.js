function playGame(playerChoice) {
  const choices = ['rock', 'paper', 'scissors'];
  const computerChoice = choices[Math.floor(Math.random() * 3)];
  let result = '';

  
  if (playerChoice === computerChoice) {
    result = "It's a Tie!";
  } 
  else if (
    (playerChoice === 'rock' && computerChoice === 'scissors') ||
    (playerChoice === 'paper' && computerChoice === 'rock') ||
    (playerChoice === 'scissors' && computerChoice === 'paper')
  ) {
    result = 'You Win!';
  } 
  else {
    result = 'You Lose!';
  }

  document.getElementById('playerDisplay').textContent = `PLAYER: ${playerChoice.toUpperCase()}`;
  document.getElementById('computerDisplay').textContent = `COMPUTER: ${computerChoice.toUpperCase()}`;
  document.getElementById('resultDisplay').textContent = result;

  const resultDisplay = document.getElementById('resultDisplay');
  if (result === 'You Win!') {
    resultDisplay.style.color = 'green';
  } else if (result === 'You Lose!') {
    resultDisplay.style.color = 'red';
  } else {
    resultDisplay.style.color = 'gold';
  }
}
