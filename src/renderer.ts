const incrementBtn = document.getElementById('increment')!;
const decrementBtn = document.getElementById('decrement')!;
const resetBtn = document.getElementById('reset')!;
const countEl = document.getElementById('count')!;

incrementBtn.addEventListener('click', async () => {
  const value = await (window as any).api.increment();
  countEl.textContent = value;
});

decrementBtn.addEventListener('click', async () => {
  const value = await (window as any).api.decrement();
  countEl.textContent = value;
});

resetBtn.addEventListener('click', async () => {
  const value = await (window as any).api.reset();
  countEl.textContent = value;
});