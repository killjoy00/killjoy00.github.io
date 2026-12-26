{
  // Five questions from the EZ Trivia question bank.
  const Q = [
    ['How many hearts does an octopus have?', ['One', 'Two', 'Three', 'Four'], 2, 'Two pump blood to the gills and one pumps it to the rest of the body.'],
    ['Which acid gives yogurt its characteristic tang?', ['Lactic acid', 'Citric acid', 'Acetic acid', 'Malic acid'], 0, 'Bacteria convert milk sugars into lactic acid, which lowers the pH and gives the tangy flavor.'],
    ['Who directed Parasite, the first non-English-language Best Picture winner?', ['Park Chan-wook', 'Bong Joon-ho', 'Kim Ki-duk', 'Lee Chang-dong'], 1, 'Parasite won four Academy Awards in 2020, including Best Director.'],
    ['What is a light year a measure of?', ['Time', 'Brightness', 'Mass', 'Distance'], 3, 'It is the distance light travels in one year, about 9.5 trillion kilometers.'],
    ['What is the capital of Namibia?', ['Gaborone', 'Windhoek', 'Lusaka', 'Maputo'], 1, "Windhoek is located on Namibia's central plateau."]
  ];
  const box = document.getElementById('quiz');
  let n = 0, score = 0;
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };

  function ask(focus) {
    const [q, answers, right, why] = Q[n];
    const bar = el('div', '', 'bar'), fill = el('i');
    fill.style.width = `${(n + 1) / Q.length * 100}%`; bar.append(fill);
    const h = el('h3', q); h.tabIndex = -1;
    const note = el('p'); note.setAttribute('aria-live', 'polite');
    const buttons = answers.map((a, i) => {
      const b = el('button', a); b.type = 'button';
      b.onclick = () => {
        buttons.forEach(x => { x.disabled = true; });
        buttons[right].className = 'yes';
        if (i === right) score++; else b.className = 'no';
        note.textContent = `${i === right ? 'Correct.' : `It's ${answers[right]}.`} ${why}`;
        const next = el('button', n + 1 < Q.length ? 'Next question' : 'See your score', 'next');
        next.type = 'button';
        next.onclick = () => { n++; n < Q.length ? ask(true) : done(); };
        box.append(next); next.focus({ preventScroll: true });
      };
      return b;
    });
    box.replaceChildren(el('p', `Question ${n + 1} of ${Q.length}`), bar, h, ...buttons, note);
    if (focus) h.focus({ preventScroll: true });
  }

  function done() {
    const big = el('p', `${score} of ${Q.length}`, 'big'); big.tabIndex = -1;
    const end = el('div', '', 'end');
    const again = el('button', 'Play again', 'next'); again.type = 'button';
    again.onclick = () => { n = score = 0; ask(true); };
    end.append(el('p', "The app has ten new questions every day. Get it, then see how today's score stacks up."), again);
    box.replaceChildren(big, end); big.focus({ preventScroll: true });
  }
  ask();
}
