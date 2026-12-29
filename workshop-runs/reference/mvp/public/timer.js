const status = document.querySelector('#status');
const clock = document.querySelector('#clock');
const start = document.querySelector('#start');
const stop = document.querySelector('#stop');
const refresh = document.querySelector('#refresh');
const error = document.querySelector('#error');
const history = document.querySelector('#history');
const empty = document.querySelector('#empty');
let active = null;
let ready = false;

function duration(milliseconds) {
  const seconds = Math.max(0, Math.floor(milliseconds / 1000));
  return [Math.floor(seconds / 3600), Math.floor(seconds % 3600 / 60), seconds % 60]
    .map(value => String(value).padStart(2, '0')).join(':');
}

function updateClock() {
  clock.textContent = duration(active ? Date.now() - active.startMs : 0);
}

async function api(path, method = 'GET') {
  const response = await fetch(path, { method });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Could not update the timer.');
  return result;
}

async function load() {
  const [state, result] = await Promise.all([api('/api/state'), api('/api/history')]);
  active = state.active;
  status.textContent = active ? 'Timing session in progress' : 'Timer is idle';
  history.replaceChildren(...result.sessions.map(session => {
    const item = document.createElement('li');
    item.textContent = `${new Date(session.startMs).toLocaleString()} · ${duration(session.stopMs - session.startMs)}`;
    return item;
  }));
  empty.hidden = result.sessions.length !== 0;
  updateClock();
  ready = true;
}

async function update(action) {
  start.disabled = stop.disabled = refresh.disabled = true;
  error.textContent = '';
  try {
    if (action) await api(`/api/${action}`, 'POST');
  } catch (problem) {
    error.textContent = problem.message;
  }
  try {
    await load();
  } catch {
    ready = false;
    status.textContent = 'Timer unavailable';
    error.textContent = 'Could not load the timer. Use Refresh state to try again.';
  }
  start.disabled = !ready || Boolean(active);
  stop.disabled = !ready || !active;
  refresh.disabled = false;
  refresh.hidden = ready;
}

start.addEventListener('click', () => update('start'));
stop.addEventListener('click', () => update('stop'));
refresh.addEventListener('click', () => update());
setInterval(updateClock, 250);
await update();
