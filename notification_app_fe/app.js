async function sendClientLog(level, msg, meta) {
  try {
    await fetch('/api/logs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ level, msg, meta })
    });
  } catch (e) {
    // fail silently; backend will handle persistence
  }
}

async function fetchTop() {
  const top = parseInt(document.getElementById('topN').value || '10', 10);
  await sendClientLog('info', 'ui.fetch.request', { top });
  const res = await fetch('/api/notifications?top=' + top, { headers: { 'x-access-code': 'QkbpxH' } });
  const data = await res.json();
  await sendClientLog('info', 'ui.fetch.response', { top, count: data.topN.length });
  render(data.topN);
}

function render(items) {
  const list = document.getElementById('list');
  list.innerHTML = '';
  if (!items || items.length === 0) {
    list.innerHTML = '<div>No priority unread notifications</div>';
    return;
  }
  items.forEach(n => {
    const el = document.createElement('div');
    el.className = 'note';
    el.innerHTML = `<strong>${n.title}</strong> <small>(${n.type})</small><div>weight: ${n.weight} • created: ${new Date(n.createdAt).toLocaleString()}</div>`;
    const btn = document.createElement('button');
    btn.textContent = 'Mark read';
    btn.className = 'btn';
    btn.onclick = async () => {
      await fetch('/api/notifications/mark-read', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-access-code': 'QkbpxH' }, body: JSON.stringify({ id: n.id }) });
      await sendClientLog('info', 'ui.mark_read', { id: n.id });
      fetchTop();
    };
    el.appendChild(btn);
    list.appendChild(el);
  });
}

document.getElementById('refresh').addEventListener('click', fetchTop);
window.addEventListener('load', () => { fetchTop(); });
