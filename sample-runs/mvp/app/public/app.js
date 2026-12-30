// Task Timer page: shows the current session and the history from the server,
// sends Start and Stop, and ticks the elapsed time from the server's times.
// Page states: loading, idle, running, busy and unreachable.

const REQUEST_TIMEOUT_MS = 10_000;
const TICK_MS = 250;
const UNREACHABLE_TEXT = 'Cannot reach the server.';

const elements = {
  status: document.getElementById('status-line'),
  elapsed: document.getElementById('elapsed-line'),
  start: document.getElementById('start-button'),
  stop: document.getElementById('stop-button'),
  message: document.getElementById('message-line'),
  retry: document.getElementById('retry-button'),
  historySuffix: document.getElementById('history-suffix'),
  historyEmpty: document.getElementById('history-empty'),
  historyList: document.getElementById('history-list')
};

// The last state the server sent, with the browser's monotonic time at receipt.
let known = null;
let tickTimer = null;

function pad(number) {
  return String(number).padStart(2, '0');
}

function formatDuration(milliseconds) {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${hours}:${pad(minutes)}:${pad(seconds)}`;
}

function formatDateTime(milliseconds) {
  const date = new Date(milliseconds);
  const day = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  return `${day} ${time}`;
}

function currentElapsedMs() {
  const { running, serverNow, receivedAt } = known;
  return serverNow + (performance.now() - receivedAt) - running.startedAt;
}

function showElapsed(suffix = '') {
  elements.elapsed.textContent = `Elapsed ${formatDuration(currentElapsedMs())}${suffix}`;
  elements.elapsed.hidden = false;
}

function stopTicking() {
  if (tickTimer !== null) {
    clearInterval(tickTimer);
    tickTimer = null;
  }
}

function startTicking() {
  stopTicking();
  showElapsed();
  tickTimer = setInterval(() => showElapsed(), TICK_MS);
}

function renderHistory(history, isLastKnown) {
  elements.historySuffix.textContent = isLastKnown ? ' (last known)' : '';
  elements.historyList.replaceChildren(
    ...history.map((session) => {
      const item = document.createElement('li');
      const times = document.createElement('span');
      times.className = 'session-times';
      const startPart = document.createElement('span');
      startPart.className = 'time-part';
      startPart.textContent = formatDateTime(session.startedAt);
      const stopPart = document.createElement('span');
      stopPart.className = 'time-part';
      stopPart.textContent = ` to ${formatDateTime(session.stoppedAt)}`;
      times.append(startPart, stopPart);
      const duration = document.createElement('span');
      duration.className = 'session-duration';
      duration.textContent = `Duration ${formatDuration(session.durationMs)}`;
      item.append(times, duration);
      return item;
    })
  );
  elements.historyEmpty.hidden = history.length > 0;
}

function setButtons({ canStart, canStop }) {
  elements.start.disabled = !canStart;
  elements.stop.disabled = !canStop;
}

// Moves focus to the status line before controls are disabled or hidden,
// so focus never rests on a disabled control.
function focusStatusLine() {
  elements.status.focus();
}

function showLoading({ moveFocus }) {
  stopTicking();
  if (moveFocus) {
    focusStatusLine();
  }
  setButtons({ canStart: false, canStop: false });
  elements.retry.hidden = true;
  elements.message.textContent = '';
  elements.status.textContent = 'Loading...';
}

function showBusy() {
  focusStatusLine();
  setButtons({ canStart: false, canStop: false });
  elements.message.textContent = '';
  elements.status.textContent = 'Working...';
}

function applyState(body) {
  known = {
    running: body.running,
    history: body.history,
    serverNow: body.serverNow,
    receivedAt: performance.now()
  };
  elements.retry.hidden = true;
  renderHistory(known.history, false);
  if (known.running) {
    elements.status.textContent = `Running since ${formatDateTime(known.running.startedAt)}`;
    setButtons({ canStart: false, canStop: true });
    startTicking();
  } else {
    stopTicking();
    elements.status.textContent = 'No session running';
    elements.elapsed.hidden = true;
    setButtons({ canStart: true, canStop: false });
  }
}

function focusEnabledButton() {
  if (!elements.stop.disabled) {
    elements.stop.focus();
  } else if (!elements.start.disabled) {
    elements.start.focus();
  }
}

function lastKnownStatus() {
  if (!known) {
    return 'Last known: nothing loaded yet';
  }
  if (known.running) {
    return `Last known: running since ${formatDateTime(known.running.startedAt)}`;
  }
  return 'Last known: no session running';
}

function showUnreachable(messageText = UNREACHABLE_TEXT) {
  stopTicking();
  elements.retry.hidden = false;
  elements.retry.focus();
  setButtons({ canStart: false, canStop: false });
  elements.status.textContent = lastKnownStatus();
  if (known?.running) {
    showElapsed(' (paused)');
  } else {
    elements.elapsed.hidden = true;
  }
  if (known) {
    renderHistory(known.history, true);
  } else {
    elements.historySuffix.textContent = '';
    elements.historyList.replaceChildren();
    elements.historyEmpty.hidden = true;
  }
  elements.message.textContent = messageText;
}

function hasState(body) {
  return Boolean(body) && 'running' in body && Array.isArray(body.history) && 'serverNow' in body;
}

// Sends one request. Returns { reachable: false } when there is no answer,
// otherwise the status and the parsed JSON body (or null).
async function callApi(method, requestPath) {
  let response;
  try {
    response = await fetch(requestPath, {
      method,
      cache: 'no-store',
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
    });
  } catch {
    return { reachable: false };
  }
  let body = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }
  return { reachable: true, status: response.status, body };
}

function reasonOf(reply) {
  return reply.body?.reason ?? `The server answered with status ${reply.status}.`;
}

async function loadState({ moveFocus }) {
  showLoading({ moveFocus });
  const reply = await callApi('GET', '/api/state');
  if (!reply.reachable) {
    showUnreachable();
    return;
  }
  if (reply.status !== 200 || !hasState(reply.body)) {
    showUnreachable(reasonOf(reply));
    return;
  }
  applyState(reply.body);
  if (moveFocus) {
    focusEnabledButton();
  }
}

async function sendAction(requestPath, focusAfterSuccess) {
  showBusy();
  const reply = await callApi('POST', requestPath);
  if (!reply.reachable) {
    showUnreachable();
    return;
  }
  if (reply.status === 200 && hasState(reply.body)) {
    applyState(reply.body);
    focusAfterSuccess().focus();
    return;
  }
  const reason = reasonOf(reply);
  if (hasState(reply.body)) {
    applyState(reply.body);
    focusEnabledButton();
  } else {
    await loadState({ moveFocus: true });
  }
  if (elements.retry.hidden) {
    elements.message.textContent = reason;
  }
}

elements.start.addEventListener('click', () => sendAction('/api/start', () => elements.stop));
elements.stop.addEventListener('click', () => sendAction('/api/stop', () => elements.start));
elements.retry.addEventListener('click', () => loadState({ moveFocus: true }));

loadState({ moveFocus: false });
