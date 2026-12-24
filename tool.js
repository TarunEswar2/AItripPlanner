// Shared by every page in the design tool.

// Saves run one at a time, and only the newest settings are sent.
export function createSaver(file, getConfig, showStatus) {
  const name = file.split('/').pop();
  if (!['localhost', '127.0.0.1'].includes(location.hostname)) { // the hosted copy has nowhere to save
    showStatus('Try anything. Changes on this page are not saved.');
    return () => {};
  }
  let timer = 0;
  let queue = Promise.resolve();
  let dirty = false;
  function flush() {
    clearTimeout(timer);
    queue = queue.then(async () => {
      if (!dirty) return;
      dirty = false;
      try {
        const res = await fetch(file, { method: 'PUT', body: JSON.stringify(getConfig()), keepalive: true });
        if (!res.ok) throw new Error(res.status);
        if (!dirty) showStatus(`Saved to ${name}`);
      } catch {
        dirty = true;
        showStatus('Not saved. Check that start.bat is still running, then change any setting to retry.', true);
      }
    });
  }
  addEventListener('pagehide', flush);
  return function save() {
    dirty = true;
    showStatus('Saving');
    clearTimeout(timer);
    timer = setTimeout(flush, 300);
  };
}

// Typed numbers: click to edit, Enter or clicking away applies, Escape cancels.
export function typedNumbers({ limits, onCommit, onFocus }) {
  function commit(field) {
    const [min, max] = limits(field);
    const text = field.value.trim().replace(',', '.');
    const typed = +text;
    if (field.value === field.dataset.before) return;
    if (!text || !Number.isFinite(typed)) return void (field.value = field.dataset.before);
    const value = +Math.min(max, Math.max(min, typed)).toFixed(3);
    field.value = field.dataset.before = value;
    onCommit(field, value);
  }
  document.addEventListener('focusin', ({ target }) => {
    if (!target.matches('.number')) return;
    onFocus?.(target);
    target.dataset.before = target.value;
    target.select();
  });
  document.addEventListener('focusout', ({ target }) => target.matches('.number') && commit(target));
  document.addEventListener('keydown', event => {
    const { target, key } = event;
    if (!target.matches('.number') || (key !== 'Enter' && key !== 'Escape')) return;
    event.preventDefault();
    if (key === 'Escape') target.value = target.dataset.before;
    target.blur();
  });
}
