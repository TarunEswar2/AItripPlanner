// Turns the text of DECISION_LOG.md into [{ id, phase, tag, fields: [[name, text]] }].
export const parse = text => text.split(/^### /m).slice(1).map(entry => {
  const [head, ...lines] = entry.split(/\r?\n/);
  const [, id, phase, tag] = head.match(/^(D-\d+) \| Phase: (.+?) \| Tag: \[(.+?)\]/);
  const fields = [];
  for (const line of lines) {
    const field = line.match(/^\*\*(.+?):\*\* ?(.*)/);
    if (field) fields.push([field[1], field[2]]);
    else if (line && line !== '---') fields.at(-1)[1] += ` ${line}`;
  }
  return { id, phase, tag, fields };
});

const escape = text => text.replace(/[&<>"]/g, c => `&#${c.charCodeAt()};`);
export const inline = text => escape(text).replace(/`(.+?)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
