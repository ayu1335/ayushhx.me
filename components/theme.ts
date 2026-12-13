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

export function toggleTheme(button: HTMLButtonElement) {
  void playSwitchClick().catch(() => {
    // Audio availability is independent of the theme preference.
  });

  const root = document.documentElement;
  const dark = !(activeReveal?.dark ?? root.classList.contains("dark"));
  activeReveal?.transition.skipTransition();

  if (
    !document.startViewTransition ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    activeReveal = undefined;
    applyTheme(dark);
    return;
  }

  const bounds = button.getBoundingClientRect();
  const x = bounds.left + bounds.width / 2;
  const y = bounds.top + bounds.height / 2;
  const cornerDistance = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );
  // Move the antialiased edge past the farthest corner before swapping snapshots.
  const radius = cornerDistance + 24;
  const transition = document.startViewTransition(() => {
    if (activeReveal?.transition === transition) applyTheme(dark);
  });
  activeReveal = { transition, dark };

  void transition.ready
    .then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0 at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 580,
          easing: "cubic-bezier(0.25, 0.45, 0.55, 0.85)",
          fill: "backwards",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {
      // The reveal can be skipped when another toggle starts.
    });

  const finish = () => {
    if (activeReveal?.transition === transition) activeReveal = undefined;
  };
  void transition.finished.then(finish, finish);
}
