'use strict';

// استخدم أيقونات بدل الأرقام
const symbols = ['🎲','🎯','🎮','🕹️','🎳','🏀'];
let secretNumber = Math.floor(Math.random() * 6) + 1;
let score = 20;
let highscore = 0;

const displayMessage = message => document.querySelector('.message').textContent = message;
const numberDisplay = document.querySelector('.number');

document.querySelector('.check').addEventListener('click', function() {
  const guess = Number(document.querySelector('.guess').value);

  if (!guess) {
    displayMessage('⛔ No number!');
  } else if (guess < 1 || guess > 6) {
    displayMessage('🚫 Number must be 1-6!');
  } else if (guess === secretNumber) {
    displayMessage('🎉 Correct!');
    numberDisplay.textContent = symbols[secretNumber-1];
    numberDisplay.style.transform = 'scale(1.5)';
    document.body.style.background = 'linear-gradient(to right, #00b4d8, #6a0dad)';

    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }
  } else {
    if (score > 1) {
      displayMessage(guess > secretNumber ? '📈 Too high!' : '📉 Too low!');
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      displayMessage('💥 You lost!');
      document.querySelector('.score').textContent = 0;
      numberDisplay.textContent = symbols[secretNumber-1];
    }
  }
});

document.querySelector('.again').addEventListener('click', function() {
  score = 20;
  secretNumber = Math.floor(Math.random() * 6) + 1;
  displayMessage('Start guessing...');
  document.querySelector('.score').textContent = score;
  numberDisplay.textContent = '❓';
  numberDisplay.style.transform = 'scale(1)';
  document.querySelector('.guess').value = '';
  document.body.style.background = 'linear-gradient(to right, #6a0dad, #00b4d8)';
});
