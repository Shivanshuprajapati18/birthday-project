import { useEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { ArrowRight, ChevronLeft, Gift, Heart, Sparkles, Flame, Wind, Upload } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import "@/App.css";
import "@/modal-effects.css";

const cats = [
  ["https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=85", "No is not an option, but at least this cat understands."],
  ["https://images.unsplash.com/photo-1671723352429-8e9926250ba0?auto=format&fit=crop&w=800&q=85", "Even the birthday cat is waiting for your real answer."],
  ["https://images.pexels.com/photos/37606316/pexels-photo-37606316.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=800", "A tiny dramatic pause before you try again."],
];

const FadeIn = ({ children, delay = 0, className = "" }) => <motion.div className={className} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay }}>{children}</motion.div>;

function Shell({ children }) { return <div className="flow-page"><div className="ambient ambient-one" /><div className="ambient ambient-two" />{children}</div>; }
function BackLink() { return <Link to="/birthday" className="back-link" data-testid="back-home-link"><ChevronLeft size={16} /> back to the beginning</Link>; }

function Intro() { return <main className="intro-page"><div className="intro-orb intro-orb-one" /><div className="intro-orb intro-orb-two" /><div className="intro-content"><FadeIn><div className="intro-seal"><Heart size={24} fill="currentColor" /></div><h1>Hey <em>Kittuu...</em></h1><p>I have made something special just for you.</p><Link to="/birthday" className="intro-button" data-testid="special-surprise-button">Click here <ArrowRight size={18} /></Link></FadeIn></div><div className="intro-corner"><span>/</span> </div></main>; }

function Home() { return <main className="home-page"><div className="ambient ambient-one" /><div className="ambient ambient-two" /><nav className="topbar"><div className="brand"><span className="brand-mark"><Heart size={15} fill="currentColor" /></span> for kittuu</div><span className="date-note"></span></nav><section className="hero-wrap"><FadeIn className="hero-copy"><div className="eyebrow"><Sparkles size={15} /> today is all about you</div><h1>Happy Birthday,<br /><em>Kittuu.</em></h1><p className="hero-lede">For Ishu — The girl with the warmest heart, the loveliest laugh, and a very special place in someone’s heart.</p><Link to="/question" className="primary-button" data-testid="surprise-page-link">I have something for you <ArrowRight size={18} /></Link><p className="tiny-note">promise, it is worth the click <span>♡</span></p></FadeIn><FadeIn delay={.15} className="hero-art"><div className="halo" /><div className="hero-photo-frame"><img src="/cat-img/birthday-cat.jpg" alt="Pink birthday balloons" /><div className="photo-sticker">made<br />with love <Heart size={17} fill="currentColor" /></div></div><div className="floating-heart heart-a">♥</div><div className="floating-heart heart-b">♡</div></FadeIn></section><footer className="footer"><span>for my favourite human</span><Heart size={14} fill="currentColor" /><span>with all my heart</span></footer></main>; }

function Question() {
  const navigate = useNavigate();
  const [yes, setYes] = useState(false);

  return (
    <Shell>
     <div className="flow-content" style={{ width: "min(1500px, 90%)" }}>
        <BackLink />

     <style>{`
  .qrow{display:flex;align-items:center;justify-content:space-between;gap:20px}
  .qrow .question-card{flex:0 1 680px;min-width:0;margin:0}
  .qrow .question-card h1{font-size:clamp(2.6rem,4.5vw,4.4rem)}
  .qside{display:flex;flex-direction:column;gap:50px;flex:0 0 250px}
  .qside img{width:230px;height:225px;object-fit:cover;border-radius:22px;border:4px solid #ffd6e3;box-shadow:0 8px 20px #c72c6b33;background:#fff}
  .qside img:nth-child(odd){transform:rotate(-4deg)}
  .qside img:nth-child(even){transform:rotate(4deg)}
  @media (max-width:1100px){
  .qrow{flex-direction:column;gap:18px}
  .qrow .question-card{order:2;flex:none;width:100%}
  .qside{flex:none;flex-direction:row;justify-content:center;gap:14px;width:100%}
  .qside:first-child{order:1}
  .qside:last-child{order:3}
  .qside img{width:calc(50% - 7px);max-width:170px;height:auto;aspect-ratio:1}
  .qside img:nth-child(odd){transform:rotate(-3deg)}
  .qside img:nth-child(even){transform:rotate(3deg)}
  .ymrow{display:flex;align-items:center;justify-content:center;gap:28px;width:min(1100px,96%);position:relative;z-index:1}
.ymrow .love-modal{flex:0 1 440px;min-width:0}
.ymside{display:flex;flex-direction:column;gap:22px;flex:0 0 190px}
.ymside img{width:190px;height:190px;object-fit:cover;border-radius:20px;border:4px solid #ffd6e3;box-shadow:0 8px 20px #0006;background:#fff}
.ymside img:nth-child(odd){transform:rotate(-4deg)}
.ymside img:nth-child(even){transform:rotate(4deg)}
.ymrow{display:flex;align-items:center;justify-content:center;gap:30px;width:min(1000px,96%);position:relative;z-index:1}
.ymrow .love-modal{flex:0 1 440px;min-width:0}
.ymside{flex:0 0 210px}
.ymside img{width:210px;height:260px;object-fit:cover;display:block;border-radius:22px;border:4px solid #ffd6e3;box-shadow:0 8px 20px #0006;background:#fff}
.ymside:first-child img{transform:rotate(-5deg)}
.ymside:last-child img{transform:rotate(5deg)}
@media (max-width:900px){
  .modal-backdrop{overflow-y:auto !important}
  .ymrow{flex-direction:column;gap:14px;margin:auto}
  .ymrow .love-modal{order:2;flex:none;width:100%}
  .ymside{flex:none}
  .ymside:first-child{order:1}
  .ymside:last-child{order:3}
  .ymside img{width:130px;height:130px}
}
}
}
`}</style>

<div className="qrow">
  <div className="qside">
    <img src="/cat-img/cat-kitty.gif" alt="cat 1" />
    <img src="/cat-img/cute-cat-cat-cute.gif" alt="cat 2" />
  </div>

  <FadeIn className="question-card">
    <div className="question-icon"><Heart size={29} fill="currentColor" /></div>
    <div className="eyebrow centered">a very important question</div>
    <h1>I love you <em>soo muchh!!</em>😻💘</h1>
    <h3 className="but-text">But</h3>
    <h2>Do you love me?🥹🥹</h2>
    <div className="choice-row">
      <button className="primary-button" onClick={() => setYes(true)} data-testid="yes-button">
        Yes, obviously <Heart size={17} fill="currentColor" />
      </button>
      <button className="outline-button" onClick={() => navigate("/no-thank-you")} data-testid="no-button">
        No <span>🥺</span>
      </button>
    </div>
  </FadeIn>

  <div className="qside">
    <img src="/cat-img/lovecat.png" alt="cat 3" />
    <img src="/cat-img/hello-kitty.gif" alt="cat 4" />
  </div>
</div>
</div>

  <AnimatePresence>
  {yes && (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ overflowY: "auto" }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "24px", width: "min(1000px, 96%)", margin: "auto", position: "relative", zIndex: 1 }}>

        <img
          src="/cat-img/cat-meme-cat-dance.gif"
          alt="cat left"
         style={{ width: "clamp(150px, 42vw, 210px)", height: "clamp(190px, 52vw, 260px)", objectFit: "cover", borderRadius: "22px", border: "4px solid #ffd6e3", boxShadow: "0 8px 20px #0006", background: "#fff", transform: "rotate(-5deg)" }}
        />

        <motion.div className="love-modal" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ flex: "0 1 440px", minWidth: "280px" }}>
          <span className="modal-float float-one">♡</span>
          <span className="modal-float float-two">✦</span>
          <span className="modal-float float-three">♡</span>
          <div className="modal-icon"><Heart size={27} fill="currentColor" /></div>
          <div className="modal-sparkle-line">✦　♡　✦</div>
          <h2>I knew it...</h2>
          <p>I love you soo muchh..😻💝❤️<br />I Love Youu More than yesterday, less than tomorrow, and always, always more than you know.🥺💗</p>
          <button className="primary-button" onClick={() => navigate("/cake")} data-testid="next-cake-button">
            Next page <ArrowRight size={17} />
          </button>
        </motion.div>

        <img
          src="/cat-img/besito-catlove.gif"
          alt="cat right"
       style={{ width: "clamp(150px, 42vw, 210px)", height: "clamp(190px, 52vw, 260px)", objectFit: "cover", borderRadius: "22px", border: "4px solid #ffd6e3", boxShadow: "0 8px 20px #0006", background: "#fff", transform: "rotate(5deg)" }}
        />

      </div>
    </motion.div>
  )}
</AnimatePresence>
    </Shell>
  );
}
function NoPage() {
 const row = { display: "flex", justifyContent: "center", gap: "clamp(12px, 4vw, 32px)", flexWrap: "nowrap", margin: "28px 0" };
const gif = { flex: "1 1 0", minWidth: 0, maxWidth: "170px", aspectRatio: "1", objectFit: "cover", borderRadius: "16px", border: "4px solid #ffd6e3", boxShadow: "0 8px 18px #9c2c5b2e" };
  return (
    <Shell>
      <div className="flow-content">
        <FadeIn>
        <div
  className="eyebrow centered"
  style={{
    textTransform: "none",
    letterSpacing: ".02em",
    fontFamily: "'Playfair Display', serif",
    fontStyle: "italic",
    fontWeight: 600,
    fontSize: "clamp(1.2rem, 4.5vw, 1.8rem)",
    lineHeight: 1.4,
    color: "#b20941",
    maxWidth: "520px",
    margin: "0 auto 8px",
    textAlign: "center",
  }}
>
  😭😭<br /> Merese pyaar nhi krtiii?? 💔
</div>
          <div style={row}>
            <img src="/cat-img/omg-cat.gif" alt="Crying cat" style={gif} />
            <img src="/cat-img/cat-holding-head-cat.gif" alt="head holding" style={gif} />
          </div>
         <h1 className="page-title" style={{ fontSize: "clamp(2rem, 7vw, 3.2rem)", margin: "10px 0" }}>
  How <em>daree youu!!</em> 😾
</h1>
          <div style={row}>
            <img src="/cat-img/cat-beats-cat-aggr-meme.gif" alt="cat beat" style={gif} />
            <img src="/cat-img/cute-cat-tiny-cat.gif" alt="cat sword" style={gif} />
          </div>
          <p style={{
  margin: "6px auto 26px",
  maxWidth: "440px",
  padding: "16px 22px",
  background: "#fff",
  border: "2px dashed #ff5b91",
  borderRadius: "18px",
  color: "#720d42",
  fontFamily: "'DM Sans', sans-serif",
  fontWeight: 700,
  fontSize: "clamp(1.1rem, 4.5vw, 1.45rem)",
  lineHeight: 1.5,
  boxShadow: "0 8px 20px #9c2c5b1f",
}}>
  Piche jaakr chup chaap <span style={{ color: "#e91e63", fontSize: "1.25em" }}>YES</span> daba 😤👉
</p>
          <Link to="/question" className="primary-button" data-testid="try-again-button">
            <ChevronLeft size={17} /> Go back
          </Link>
        </FadeIn>
      </div>
    </Shell>
  );
}

const BG_ID = "2zFdLDOADpw"; // instrumental wale video ka ID

function BgMusic() {
  const ref = useRef(null);
  const cmd = (func) =>
    ref.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args: [] }), "*");

  useEffect(() => {
    const start = () => cmd("playVideo");
    const pause = () => cmd("pauseVideo");
    const resume = () => cmd("playVideo");
    window.addEventListener("click", start, { once: true });
    window.addEventListener("pause-bg", pause);
    window.addEventListener("resume-bg", resume);
    return () => {
      window.removeEventListener("click", start);
      window.removeEventListener("pause-bg", pause);
      window.removeEventListener("resume-bg", resume);
    };
  }, []);

  return (
    <iframe
      ref={ref}
      title="bg-music"
      src={`https://www.youtube.com/embed/${BG_ID}?enablejsapi=1&loop=1&playlist=${BG_ID}`}
      allow="autoplay; encrypted-media"
      style={{ position: "fixed", bottom: 0, left: 0, width: "220px", height: "220px", opacity: 0.01, border: 0, pointerEvents: "none", zIndex: -1 }}
    />
  );
}

function playPop() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();

    // crack / paper burst
    const len = ctx.sampleRate * 0.25;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 800;
    const ng = ctx.createGain();
    ng.gain.value = 0.9;
    noise.connect(hp); hp.connect(ng); ng.connect(ctx.destination);
    noise.start();

    // bass thump
    const o = ctx.createOscillator();
    const og = ctx.createGain();
    o.frequency.setValueAtTime(220, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.12);
    og.gain.setValueAtTime(0.7, ctx.currentTime);
    og.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    o.connect(og); og.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 0.2);

    setTimeout(() => ctx.close(), 600);
  } catch {
    // audio not supported, ignore
  }
}

function CakePage() {
  const [playing, setPlaying] = useState(false);
  const [blown, setBlown] = useState(0);
  const [photo, setPhoto] = useState(null);
  const [showWish, setShowWish] = useState(false);
 const SONG_ID = "cNGjD0VG4R8";
  const [letterOpen, setLetterOpen] = useState(false);
  const [typedMessage, setTypedMessage] = useState("");
  const dialogRef = useRef(null);
  const audioRef = useRef(null);
  const SONG_START_SECONDS = 95; // 1:53
  const candles = [0, 1, 2, 3, 4];
  const allBlown = blown === candles.length;
  const songRef = useRef(null);
const songCmd = (func) =>
  songRef.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args: [] }), "*");
  const message = `Happy Birthday to my prettiest girl, my favourite person, and the most beautiful part of my lifeee!! ❤️🎀

First of all, HAPPY BIRTHDAYYYYY, MY LOVE!! 🥹💗 I wish I could be there with you right now, celebrating your special day, seeing that beautiful smile on your face, and making a thousand little memories together. Even though I can't be physically beside you today, I hope you can feel all the love I'm sending you through this little letter.

I honestly don't even know where to begin because words will never be enough to explain how special you are to me. You're not just someone I talk to every day; you're someone who makes my ordinary days feel special. Your presence, your smile, your silly little talks, your mood swings, your cute behaviour, and even your random nonsense mean more to me than you could ever imagine. I love all those little things about you. 🥺💕

I wish you could see yourself through my eyes just once. Maybe then you'd understand how precious you are to me. You're beautiful in ways that go beyond your appearance. Your heart, your personality, your little habits, and the way you make me feel are things I'll always cherish. Never doubt your worth, okay? You deserve happiness, peace, success, endless love, and every beautiful thing this world has to offer.

I know we might be miles apart, and sometimes I wish distance wasn't a thing. I wish I could celebrate with you, make you laugh, surprise you with your favourite things, and tell you how much you mean to me while looking into your eyes. But until that day comes, I'll keep making sure that distance never makes you feel less loved. Because even through a screen, you're someone incredibly special to me. 🫂❤️

On your birthday, I want to wish you more than just happiness. I wish you a year full of beautiful surprises, peaceful nights, successful days, genuine smiles, and dreams coming true. I hope you never lose that little spark that makes you YOU.

Lastly, I just want to say that I hope this birthday makes you feel as special as you truly are. Never forget that someone out here is wishing you the biggest smile, the sweetest dreams, and the happiest life.

HAPPIEST BIRTHDAY ONCE AGAIN, MY PRINCESS!! 🎂💗

Keep smiling, keep shining, keep being the adorable person you are. May all your little wishes come true.

I LOVE YOU SOOOOO MUCHHHH!! MWAHHHHH 😭💋❤️

Forever sending you the warmest hugs, endless kisses, and all the love in my heart. 🥹🎀

HAPPY BIRTHDAY, MY FAVOURITE PERSON. ❤️`;
  const avatar = "/images/2.jpeg";
  const gallery = [
    "/images/1.jpeg",
    "/images/3.jpeg",
    "/images/4.jpeg",
  ];

  useEffect(() => {
    if (!allBlown) return;

    const colors = ["#ff5b91", "#ffd36b", "#fff1f5", "#e91e63", "#c77dff"];
   const shoot = () => {
  playPop();
  // left bottom
  confetti({ particleCount: 70, angle: 60, spread: 65, startVelocity: 55, origin: { x: 0, y: 1 }, colors });
  // right bottom
  confetti({ particleCount: 70, angle: 120, spread: 65, startVelocity: 55, origin: { x: 1, y: 1 }, colors });
};

    shoot();
    const t1 = window.setTimeout(shoot, 450);
    const t2 = window.setTimeout(shoot, 900);
    const t3 = window.setTimeout(() => setShowWish(true), 2600);

    return () => { [t1, t2, t3].forEach(window.clearTimeout); };
  }, [allBlown]);

  useEffect(() => {
    if (!letterOpen) return;
    setTypedMessage("");
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTypedMessage(message.slice(0, index));
      if (index >= message.length) window.clearInterval(timer);
    }, 32);
    return () => window.clearInterval(timer);
 }, [letterOpen, message]);

const playSong = () => {
  window.dispatchEvent(new Event("pause-bg"));
  songCmd("playVideo");
};
const stopSong = () => {
  songCmd("pauseVideo");
  window.dispatchEvent(new Event("resume-bg"));
};

  const openLetter = () => {
    setShowWish(false);
    setLetterOpen(true);
    playSong()
    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  };

  const closeLetter = () => {
    dialogRef.current?.close();
  };

  return (
    <Shell>
      <style>{`
        .wish-drop{position:fixed;top:0;left:0;right:0;bottom:0;z-index:30;display:grid;place-items:center;overflow:hidden;color:#fff3f7;background:radial-gradient(circle at 78% 18%,#e95f8e 0,transparent 28%),linear-gradient(145deg,#4e082d,#830e4b 54%,#c72c6b)}
        .wish-content{width:min(620px,90%);text-align:center}
        .wish-drop .eyebrow{justify-content:center;color:#ffc2d3}
        .wish-drop h2{margin:24px 0 16px;color:#fff7f9;font:600 clamp(2.8rem,8vw,5.4rem)/.95 'Playfair Display',serif;letter-spacing:-.05em}
        .wish-drop h2 em{color:#ff9fbd;font-style:italic}
        .wish-drop p{margin:0 auto 34px;max-width:420px;color:#f6c8d7;font-size:16px;line-height:1.8}
        .wish-drop .intro-button{border:0;cursor:pointer}
        .letter-card .letter-gallery{grid-template-columns:repeat(3,1fr)}
      `}</style>

      <div className="flow-content cake-flow">
        <BackLink />
        <FadeIn>
          <div className="eyebrow centered"><Gift size={15} /> one more little surprise</div>
          <h1 className="page-title">Make a wish,<br /><em>birthday girl.</em></h1>
          <p className="page-subtitle">Blow out each candle, one at a time.</p>
          <div className="ck-stage">
            <span className="ck-spark sp1">✦</span>
            <span className="ck-spark sp2">♡</span>
            <span className="ck-spark sp3">✦</span>
            <span className="ck-spark sp4">♡</span>

            <div className="ck-candles">
              {candles.map((candle) => (
                <div className={`ck-candle ${candle < blown ? "blown" : ""}`} key={candle}>
                  <span className="ck-flame"><Flame size={22} fill="currentColor" /></span>
                  <i />
                </div>
              ))}
            </div>

            <div className="ck-tier ck-top" />
            <div className="ck-tier ck-mid" />
            <div className="ck-tier ck-bottom"></div>
            <div className="ck-plate" />
          </div>
          {!allBlown && (
            <button className="primary-button" onClick={() => { setBlown(blown + 1);}} data-testid="blow-candle-button">
              <Wind size={17} /> Blow candle {blown + 1} of 5
            </button>
          )}
          {letterOpen && (
            <button className="primary-button" onClick={openLetter}>
              Read the letter again <Heart size={17} />
            </button>
          )}
        </FadeIn>
      </div>

      <AnimatePresence>
        {showWish && (
          <motion.div
            className="wish-drop"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="wish-content">
              <div className="intro-seal"><Sparkles size={24} /></div>
              <div className="eyebrow centered">your wish</div>
              <h2>May your wish <em>come true</em></h2>
              <p>I will always be by your side, Kittuu. In every wish, every year and every little moment.</p>
              <button className="intro-button" onClick={openLetter} data-testid="one-last-button">
                One Last but not the least <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

   
<iframe
  ref={songRef}
  title="song"
  src={`https://www.youtube.com/embed/${SONG_ID}?enablejsapi=1&start=${SONG_START_SECONDS}&loop=1&playlist=${SONG_ID}`}
  allow="autoplay; encrypted-media"
  style={{ position: "fixed", bottom: 0, left: 0, width: "220px", height: "220px", opacity: 0.01, border: 0, pointerEvents: "none", zIndex: -1 }}
/>
      <dialog
        id="final-message"
        className="final-dialog"
        ref={dialogRef}
        onClose={stopSong}
      >
        <div className="dialog-content letter-card">
          <button className="dialog-close" onClick={closeLetter} data-testid="close-final-message">×</button>
          <div className="letter-topper"><span>♡</span><small>FOR MY BEAUTIFUL BIRTHDAY GIRL</small><span>♡</span></div>
          <div className="photo-upload" style={{ width: "200px", height: "200px", borderWidth: "6px" }}>
  <img src={photo || avatar} alt="Birthday girl placeholder" />
</div>
          <h2>Happy Birthday, Kittuu!</h2>
          <p className="typed-letter" data-testid="typed-birthday-message">{typedMessage}<span className="typing-cursor">|</span></p>
          <span className="signature">with all my love ♡</span>

          <div className="letter-divider">✦　✦　✦</div>
          <div className="letter-gallery" data-testid="birthday-photo-gallery">
            {gallery.map((image, i) => <img src={image} alt={`Birthday memory ${i + 1}`} key={image} />)}
          </div>
        </div>
       

      </dialog>
      
    </Shell>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <BgMusic />
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/birthday" element={<Home />} />
        <Route path="/question" element={<Question />} />
        <Route path="/no-thank-you" element={<NoPage />} />
        <Route path="/cake" element={<CakePage />} />
      </Routes>
    </BrowserRouter>
  );
}