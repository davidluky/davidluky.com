const lessonCards = Array.from(document.querySelectorAll('[data-lesson]'), element => ({
  id: element.id,
  chapter: element.dataset.chapter,
  prompt: element.querySelector('.lesson-prompt').textContent.trim(),
  answer: element.querySelector('.model p').textContent.trim()
}));
const lessonSelect = document.getElementById('lesson-select');
const roundCard = document.getElementById('lesson-round');
const roundTimer = createTimer(roundCard.querySelector('[data-timer]'));
const roundPosition = document.getElementById('lesson-position');
const roundQuestion = document.getElementById('lesson-question');
const roundAnswer = document.getElementById('lesson-answer');
const roundDetails = document.getElementById('lesson-reveal');
const roundBack = document.getElementById('lesson-back');
const roundNext = document.getElementById('lesson-next');
const roundDone = document.getElementById('lesson-done');
const readLesson = document.getElementById('lesson-read');
let round = [];
let position = 0;

function showLessonQuestion() {
  const current = round[position];
  roundTimer.reset();
  roundCard.hidden = false;
  roundDetails.open = false;
  roundDone.hidden = true;
  roundBack.hidden = position === 0;
  roundNext.hidden = false;
  roundNext.textContent = position === round.length - 1 ? 'Concluir rodada' : 'Próxima pergunta';
  roundPosition.textContent = 'Cap. ' + current.chapter + ' · Pergunta ' + (position + 1) + ' de ' + round.length;
  roundQuestion.textContent = current.prompt;
  roundAnswer.textContent = current.answer;
  readLesson.href = '#' + current.id;
  roundQuestion.focus();
}

function startLessonRound(cards) {
  if (cards.length === 0) return;
  round = cards;
  position = 0;
  showLessonQuestion();
}

function openLessonLink() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target?.matches('.lesson-chapter, .lesson-card')) return;
  const chapter = target.closest('.lesson-chapter');
  chapter.open = true;
  target.open = true;
  requestAnimationFrame(() => target.scrollIntoView({block: 'start'}));
}

document.getElementById('lesson-shuffle').addEventListener('click', () => {
  const choice = lessonSelect.value;
  const pool = lessonCards.filter(card => choice === 'all' ? card.chapter !== '8' : card.chapter === choice);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  startLessonRound(pool.slice(0, 4));
});
document.querySelectorAll('[data-train]').forEach(button => {
  const card = lessonCards.find(item => item.id === button.dataset.train);
  if (!card) return;
  button.hidden = false;
  button.addEventListener('click', () => startLessonRound([card]));
});
roundBack.addEventListener('click', () => {
  if (position === 0) return;
  position--;
  showLessonQuestion();
});
roundNext.addEventListener('click', () => {
  if (position < round.length - 1) {
    position++;
    showLessonQuestion();
    return;
  }
  roundTimer.reset();
  roundNext.hidden = true;
  roundDone.hidden = false;
  roundDone.focus();
});
window.addEventListener('hashchange', openLessonLink);
document.getElementById('practice-picker').hidden = false;
openLessonLink();
