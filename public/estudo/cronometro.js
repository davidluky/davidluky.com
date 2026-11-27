function createTimer(element) {
  const template = document.getElementById('timer-controls');
  element.append(template.content.cloneNode(true));
  const clock = element.querySelector('.clock');
  const toggle = element.querySelector('[data-toggle]');
  const resetButton = element.querySelector('[data-reset]');
  const status = element.querySelector('.timer-status');
  const fullTime = 180000;
  let remaining = fullTime;
  let deadline = 0;
  let interval;

  function render() {
    const seconds = Math.ceil(remaining / 1000);
    clock.textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  }
  function stop() {
    clearInterval(interval);
    deadline = 0;
  }
  function tick() {
    if (!deadline) return;
    remaining = Math.max(0, deadline - Date.now());
    render();
    if (remaining === 0) {
      stop();
      toggle.textContent = 'Repetir';
      status.textContent = 'Tempo encerrado.';
    }
  }
  function reset() {
    stop();
    remaining = fullTime;
    toggle.textContent = 'Começar';
    status.textContent = '';
    render();
  }
  toggle.addEventListener('click', () => {
    if (deadline) {
      tick();
      if (!deadline) return;
      stop();
      toggle.textContent = 'Continuar';
      status.textContent = 'Em pausa.';
      return;
    }
    if (!remaining) remaining = fullTime;
    deadline = Date.now() + remaining;
    toggle.textContent = 'Pausar';
    status.textContent = 'Cronômetro em andamento.';
    tick();
    interval = setInterval(tick, 180);
  });
  resetButton.addEventListener('click', reset);
  document.addEventListener('visibilitychange', tick);
  return {reset};
}
