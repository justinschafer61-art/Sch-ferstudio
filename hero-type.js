(() => {
  const title = document.getElementById('studio-hero-headline');
  const pref = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!title || pref.matches || title.getBoundingClientRect().bottom <= 0) return;
  const lines = [...title.querySelectorAll('[data-type-line]')];
  if (!lines.length) return;
  const sequence = lines.map(line => {
    const chars = [];
    const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
    const texts = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) texts.push(node);
    for (const text of texts) {
      const fragment = document.createDocumentFragment();
      for (const part of text.nodeValue.split(/(\s+)/u)) {
        if (!part) continue;
        if (/^\s+$/u.test(part)) {
          fragment.append(document.createTextNode(part));
          continue;
        }
        const word = document.createElement('span');
        word.className = 'hero-type-word';
        for (const char of part) {
          const glyph = document.createElement('span');
          glyph.className = 'hero-type-char';
          glyph.textContent = char;
          word.append(glyph);
          chars.push(glyph);
        }
        fragment.append(word);
      }
      text.replaceWith(fragment);
    }
    return chars;
  }).filter(line => line.length);
  if (!sequence.length) return;
  title.classList.add('is-typing');
  let caret, timer, lineIndex = 0, charIndex = 0;
  function showAll() {
    clearTimeout(timer);
    caret?.classList.remove('is-caret');
    title.classList.remove('is-typing');
  }
  function typeNext() {
    if (pref.matches) return showAll();
    const line = sequence[lineIndex];
    const glyph = line[charIndex++];
    caret?.classList.remove('is-caret');
    glyph.classList.add('is-written','is-caret');
    caret = glyph;
    if (charIndex < line.length) {
      timer = setTimeout(typeNext,[50,57,65,52,71][charIndex % 5]);
    } else if (lineIndex + 1 < sequence.length) {
      lineIndex++;
      charIndex = 0;
      timer = setTimeout(typeNext,315);
    } else {
      timer = setTimeout(showAll,240);
    }
  }
  pref.addEventListener?.('change',({matches}) => { if (matches) showAll(); });
  timer = setTimeout(typeNext,95);
})();
