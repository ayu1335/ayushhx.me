const themeKey = "ayushhx-theme";

export const themeScript = `(() => {
  let preference;
  try { preference = localStorage.getItem("${themeKey}"); } catch {}
  const dark = preference === "dark" ||
    (preference !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
})();`;

function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  try {
    localStorage.setItem(themeKey, dark ? "dark" : "light");
  } catch {
    // The toggle still works when storage is unavailable.
  }
}

let audioContext: AudioContext | undefined;
let switchClick: AudioBuffer | undefined;
let activeReveal: { transition: ViewTransition; dark: boolean } | undefined;

async function playSwitchClick() {
  if (!window.AudioContext) return;

  audioContext ??= new AudioContext();
  const audio = audioContext;
  if (audio.state !== "running") await audio.resume();

  if (!switchClick) {
    const { sampleRate } = audio;
    switchClick = audio.createBuffer(
      1,
      Math.ceil(sampleRate * 0.05),
      sampleRate,
    );
    const samples = switchClick.getChannelData(0);

    for (let index = 0; index < samples.length; index++) {
      const time = index / sampleRate;
      const release = Math.max(0, time - 0.008);
      const snap = (Math.random() * 2 - 1) * Math.exp(-850 * time) * 0.16;
      const housing =
        Math.sin(2 * Math.PI * 380 * release) * Math.exp(-190 * release) * 0.14;
      samples[index] = snap + housing;
    }
  }

  const source = audio.createBufferSource();
  source.buffer = switchClick;
  source.connect(audio.destination);
  source.start();
}

export function toggleTheme() {
  void playSwitchClick().catch(() => {});
  const root = document.documentElement;
  const dark = !(activeReveal?.dark ?? root.classList.contains("dark"));
  activeReveal?.transition.skipTransition();
  activeReveal = undefined;

  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.remove("bat-transition");
    applyTheme(dark);
    return;
  }

  root.classList.add("bat-transition");
  const transition = document.startViewTransition(() => {
    if (activeReveal?.transition === transition) applyTheme(dark);
  });
  activeReveal = { transition, dark };
  const finish = () => {
    if (activeReveal?.transition === transition) {
      activeReveal = undefined;
      root.classList.remove("bat-transition");
    }
  };
  void transition.finished.then(finish, finish);
}
