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
      const { openCutaway } = await import('./how-it-works.js?v=a0578126');
      openCutaway(page, c, library ? null : () => read(c), symbol);
    };
    return b;
  }
  let current;
  return {
    library(root) {
      if (!types.length) return;
      root.classList.add('hi-enabled');
      for (const card of root.querySelectorAll('.component-card')) {
        const c = libraryPart(card.dataset.add || card.dataset.type);
        if (!supported(c)) continue;
        const wrapper = document.createElement('div');
        wrapper.className = 'hi-card';
        card.replaceWith(wrapper);
        wrapper.append(card, button(c, true));
      }
    },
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
