const pairs = [
    { old: "leverage synergies", real: "we make stuff people actually share." },
    { old: "drive omnichannel engagement", real: "we get people to stop scrolling." },
    { old: "optimise your funnel", real: "we make people want to buy the thing." },
    { old: "build thought leadership", real: "we say something worth reading." },
    { old: "circle back next quarter", real: "we ship this week." }
  ];

  let i = 0;
  const oldEl = document.getElementById('buzzOld');
  const newEl = document.getElementById('buzzNew');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReduced) {
    setInterval(() => {
      i = (i + 1) % pairs.length;
      oldEl.style.opacity = 0;
      newEl.style.opacity = 0;
      setTimeout(() => {
        oldEl.textContent = pairs[i].old;
        newEl.textContent = pairs[i].real;
        oldEl.style.opacity = 1;
        newEl.style.opacity = 1;
      }, 220);
    }, 3400);

    oldEl.style.transition = 'opacity 0.2s ease';
    newEl.style.transition = 'opacity 0.2s ease';
  }
