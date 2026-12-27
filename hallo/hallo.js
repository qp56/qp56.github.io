// Die Seite hinter der Hundemarke auf Misos Ausweis. Wer die App hat, kommt hier gar nicht vorbei: Das iPhone oeffnet Miso dann direkt.
{
  // Sobald es Miso zum Laden gibt: hier den Link aus dem App Store eintragen. Dieselbe Stelle gibt es noch in dabei/.
  const STORE = "";
  const TEXTE = {
    de: { titel: "Miso will deinen Hund kennenlernen", sagt: "hallo. ich bin miso. darf ich an deinem hund riechen?", auf: "In Miso öffnen", laden: "Miso laden",
      neu: "Noch kein Miso? Hol dir deinen und komm danach hierher zurück. Dann lernen sich die beiden kennen.", bald: "Noch kein Miso? Er zieht bald in den App Store.",
      wo: "Miso wohnt auf dem iPhone. Scann den Code dort mit der Kamera.", fehlt: "da fehlt was. ich riech es.", h: "Der Code ist nicht vollständig", p: "Scann ihn noch einmal, oder lass dir den Link neu schicken." },
    en: { titel: "Miso wants to meet your dog", sagt: "hi. i’m miso. may i sniff your dog?", auf: "Open in Miso", laden: "Get Miso",
      neu: "No Miso yet? Get yours, then come back to this page. After that the two can meet.", bald: "No Miso yet? He is moving into the App Store soon.",
      wo: "Miso lives on iPhone. Scan the code there with the camera.", fehlt: "something is missing. i can smell it.", h: "The code is incomplete", p: "Scan it again, or ask for the link once more." },
    es: { titel: "Miso quiere conocer a tu perro", sagt: "hola. soy miso. ¿puedo oler a tu perro?", auf: "Abrir en Miso", laden: "Descargar Miso",
      neu: "¿Aún no tienes a Miso? Consigue el tuyo y vuelve a esta página. Así podrán conocerse.", bald: "¿Aún no tienes a Miso? Pronto se muda a la App Store.",
      wo: "Miso vive en el iPhone. Escanea el código allí con la cámara.", fehlt: "aquí falta algo. lo huelo.", h: "El código está incompleto", p: "Escanéalo otra vez o pide que te envíen el enlace de nuevo." },
  };
  // Himmel oben und unten, die Buchstaben dahinter, Knoepfe. Dieselben Farben wie in der App (Shared/Palette.swift).
  const FELL = {
    weiss: ["#8984e9", "#b3acf4", "#685ccc", "#5f4bc9"], karamell: ["#42a5b3", "#74bcc7", "#00526e", "#14758f"], fleck: ["#65af85", "#87c19f", "#0d613d", "#267a57"],
    klecks: ["#e68a69", "#ea9f83", "#9e3329", "#c24f3b"], fuchs: ["#1f768f", "#4a90a4", "#004066", "#14697f"], nacht: ["#ec964f", "#efa76a", "#9e421a", "#b35e12"],
  };
  const $ = id => document.getElementById(id), phone = /iPhone/.test(navigator.userAgent);
  const sprache = [...(navigator.languages ?? [navigator.language]), document.documentElement.lang].map(s => String(s).slice(0, 2)).find(s => TEXTE[s]) ?? "en", t = TEXTE[sprache];

  function start() {
    // Der Code steht hinter dem #. So verlaesst er das Handy nicht, auch nicht zu dem, der die Seite ausliefert. Das Fell steht dahinter, damit der richtige Hund dasitzt, ohne jemanden zu fragen.
    const [a, b] = location.hash.slice(1).split("."), code = (a ?? "").toUpperCase().replace(/[^A-Z0-9]/g, ""), fell = FELL[b] ? b : "weiss", da = code.length === 8;
    document.documentElement.lang = sprache; document.title = t.titel;
    const [oben, unten, wort, knopf] = FELL[fell], css = document.documentElement.style;
    css.setProperty("--oben", oben); css.setProperty("--unten", unten); css.setProperty("--wort", wort); css.setProperty("--miso", knopf);
    document.querySelector("meta[name=theme-color]").content = oben;
    $("hund").src = `/bilder/miso${fell === "weiss" ? "" : "-" + fell}.webp`;
    $("says").textContent = da ? t.sagt : t.fehlt;
    $("da").hidden = !da; $("lost").hidden = da;
    $("lost").querySelector("h2").textContent = t.h; $("lost").querySelector("p").textContent = t.p;
    $("open").textContent = t.auf; $("open").href = `miso://hallo/${code}?fell=${fell}`; $("open").hidden = !phone;
    $("laden").textContent = t.laden; $("laden").hidden = !phone || !STORE;
    $("hint").textContent = !phone ? t.wo : STORE ? t.neu : t.bald;
    // Der Link kommt mit in die Zwischenablage. Miso fragt nach dem Einzug, ob er ihn von dort nehmen darf.
    $("laden").onclick = async () => { try { await navigator.clipboard.writeText(`https://miso-pet.vercel.app/hallo/#${code}.${fell}`); } catch { /* dann eben zurueckkommen */ } location.href = STORE; };
  }
  addEventListener("hashchange", start);
  start();
}
