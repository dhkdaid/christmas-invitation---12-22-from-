const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const recipient = (params.get("to") || "My Dear Friend").trim().slice(0,40);
$("recipientOnEnvelope").textContent = recipient;
$("recipientOnCard").textContent = recipient;

const envelope = $("envelope");
const intro = $("intro");
const reveal = $("reveal");
const invitation = $("invitation");
let opened = false;
let soundOn = true;
let audioCtx = null;
let melodyTimer = null;

// A tiny original bell-like motif made with Web Audio; no external music file required.
function playChime() {
  if (!soundOn) return;
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime;
    [659.25, 783.99, 987.77, 783.99].forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now + i * .19);
      gain.gain.exponentialRampToValueAtTime(.11, now + i * .19 + .025);
      gain.gain.exponentialRampToValueAtTime(.0001, now + i * .19 + .65);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(now + i * .19); osc.stop(now + i * .19 + .7);
    });
  } catch (e) { /* Audio is optional; the invitation still works. */ }
}

function setSoundLabel() {
  $("soundToggle").textContent = soundOn ? "♫ SOUND ON" : "♫ SOUND OFF";
  $("soundToggle").setAttribute("aria-pressed", String(soundOn));
}
$("soundToggle").addEventListener("click", () => {
  soundOn = !soundOn;
  setSoundLabel();
  if (soundOn) playChime();
});
setSoundLabel();

$("openButton").addEventListener("click", () => {
  if (opened) return;
  opened = true;
  playChime();
  envelope.classList.add("opened");
  setTimeout(() => {
    intro.classList.add("hidden");
    reveal.classList.remove("hidden");
    window.scrollTo({top: document.body.scrollHeight, behavior:"smooth"});
  }, 900);
});

function revealCard() {
  if (invitation.classList.contains("hidden")) {
    reveal.classList.add("hidden");
    invitation.classList.remove("hidden");
    playChime();
    setTimeout(() => invitation.scrollIntoView({behavior:"smooth", block:"center"}), 80);
  }
}
const swipeZone = $("swipeZone");
let startY = null;
swipeZone.addEventListener("touchstart", e => { startY = e.touches[0].clientY; }, {passive:true});
swipeZone.addEventListener("touchend", e => {
  if (startY !== null && startY - e.changedTouches[0].clientY > 20) revealCard();
  startY = null;
}, {passive:true});
swipeZone.addEventListener("pointerdown", e => { startY = e.clientY; });
swipeZone.addEventListener("pointerup", e => {
  if (startY !== null && startY - e.clientY > 12) revealCard();
  startY = null;
});
swipeZone.addEventListener("click", revealCard);
swipeZone.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") revealCard(); });

$("backButton").addEventListener("click", () => {
  invitation.classList.add("hidden");
  reveal.classList.remove("hidden");
  window.scrollTo({top:0,behavior:"smooth"});
});
