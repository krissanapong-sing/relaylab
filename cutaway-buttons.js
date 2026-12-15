// Only the launch buttons load with the editor. Keep the SVG and state adapter lazy.
export function cutaways(page, types, libraryPart, read, symbol) {
  const supported = (c) => c && types.includes(c.type);
  function button(c, library) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'hi-open';
    b.dataset.how = c.type;
    b.textContent = 'How it works · หลักการทำงาน';
    b.onclick = async () => {
      const { openCutaway } = await import('./how-it-works.js?v=b470dade');
      openCutaway(page, c, library ? null : () => read(c), symbol);
    };
    return b;
  }
  let current;
  return {
    // Tawan (15 Dec): open it from Properties only; the library cards stay clean.
    // A part selected while the simulation is stopped opens in Try it mode.
    library() {},
    properties(c) {
      if (
        c === current ||
        (c &&
          c.id === current?.id &&
          c.type === current.type &&
          c.tag === current.tag &&
          page === 'motor')
      )
        return;
      current = c;
      const panel = document.getElementById('properties');
      document.getElementById('hi-inspect')?.remove();
      if (!supported(c)) return;
      const b = button(c, false);
      b.id = 'hi-inspect';
      panel.before(b);
    },
  };
}
