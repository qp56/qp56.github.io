// Miso streicheln: Er lacht, und das I fuellt sich.
{
  const alle = s => [...document.querySelectorAll(s)];
  const stand = (o, k, wert) => o.querySelectorAll(k).forEach(e => e.style.setProperty("--l", wert));
  const kurz = (o, klasse, ms) => { const u = o.uhren ??= {}; o.classList.add(klasse); clearTimeout(u[klasse]); u[klasse] = setTimeout(() => o.classList.remove(klasse), ms); };
  const freut = o => kurz(o, "froh", 1700), sagt = o => kurz(o, "zeigt", 2600);

  function hand(hund, streicht) {                       // hin und her streichen oder tippen, beides zaehlt
    let x = null, weg = 0;
    hund.addEventListener("pointermove", e => { if (x !== null) weg += Math.abs(e.clientX - x); x = e.clientX; if (weg > 26) { weg = 0; streicht(); } });
    hund.addEventListener("pointerleave", () => { x = null; });
    hund.addEventListener("click", streicht);
  }

  const start = document.querySelector(".start"); let innig = .42;
  hand(start.querySelector(".miso"), () => { freut(start); innig = Math.min(1, innig + .05); stand(start, ".I .du", innig); });

  // Solange es keinen Link in den App Store gibt, antwortet Miso selbst
  alle("button.laden").forEach(k => k.addEventListener("click", () => { const o = k.closest("section"); sagt(o); freut(o); }));
}
