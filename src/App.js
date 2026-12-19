import { useEffect, useState } from "react";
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

function Home() { return <main className="home-page"><div className="ambient ambient-one" /><div className="ambient ambient-two" /><nav className="topbar"><div className="brand"><span className="brand-mark"><Heart size={15} fill="currentColor" /></span> for kittuu</div><span className="date-note"></span></nav><section className="hero-wrap"><FadeIn className="hero-copy"><div className="eyebrow"><Sparkles size={15} /> today is all about you</div><h1>Happy Birthday,<br /><em>Kittuu.</em></h1><p className="hero-lede">For Ishu — the girl with the warmest heart, the loveliest laugh, and a very special place in someone’s heart.</p><Link to="/question" className="primary-button" data-testid="surprise-page-link">I have something for you <ArrowRight size={18} /></Link><p className="tiny-note">promise, it is worth the click <span>♡</span></p></FadeIn><FadeIn delay={.15} className="hero-art"><div className="halo" /><div className="hero-photo-frame"><img src="/cat-img/birthday-cat.jpg" alt="Pink birthday balloons" /><div className="photo-sticker">made<br />with love <Heart size={17} fill="currentColor" /></div></div><div className="floating-heart heart-a">♥</div><div className="floating-heart heart-b">♡</div></FadeIn></section><footer className="footer"><span>for my favourite human</span><Heart size={14} fill="currentColor" /><span>with all my heart</span></footer></main>; }

function Question() {
  const navigate = useNavigate();
  const [yes, setYes] = useState(false);

  return (
    <Shell>
      <div className="flow-content">
        <BackLink />

        <div className="question-row">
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

          <div className="question-cats">
            <img src="/cat-img/cat-kitty.gif" alt="Cat with heart" />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {yes && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="love-modal" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <span className="modal-float float-one">♡</span>
              <span className="modal-float float-two">✦</span>
              <span className="modal-float float-three">♡</span>
              <div className="modal-icon"><Heart size={27} fill="currentColor" /></div>
              <div className="modal-sparkle-line">✦　♡　✦</div>
              <h2>I knew it...</h2>
              <p>I love you soo muchh from the bottom of my heart.</p>
              <button className="primary-button" onClick={() => navigate("/cake")} data-testid="next-cake-button">
                Next page <ArrowRight size={17} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Shell>
  );
}
function NoPage() { return <Shell><div className="flow-content"><BackLink /><FadeIn><div className="eyebrow centered">hmm... interesting choice</div><h1 className="page-title">Okay, but first...</h1><p className="page-subtitle">Here are some cats to help you reconsider.</p><div className="no-cat-grid">{cats.map(([image, text], i) => <div className="no-cat-card" key={image}><img src={image} alt={`Cat reminder ${i + 1}`} /><p>{text}</p></div>)}</div><Link to="/question" className="outline-button retry-button" data-testid="try-again-button">I changed my mind <Heart size={16} /></Link></FadeIn></div></Shell>; }

function CakePage() {
  const [blown, setBlown] = useState(0);
  const [photo, setPhoto] = useState(null);
  const [showWish, setShowWish] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [typedMessage, setTypedMessage] = useState("");
  const candles = [0, 1, 2, 3, 4];
  const allBlown = blown === candles.length;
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
  }, [letterOpen]);

  const openLetter = () => {
    setShowWish(false);
    setLetterOpen(true);
    window.setTimeout(() => document.getElementById("final-message").showModal(), 350);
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
            <button className="primary-button" onClick={() => setBlown(blown + 1)} data-testid="blow-candle-button">
              <Wind size={17} /> Blow candle {blown + 1} of 5
            </button>
          )}
          {letterOpen && (
            <button className="primary-button" onClick={() => document.getElementById("final-message").showModal()}>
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

      <dialog id="final-message" className="final-dialog">
        <div className="dialog-content letter-card">
          <button className="dialog-close" onClick={() => document.getElementById("final-message").close()} data-testid="close-final-message">×</button>
          <div className="letter-topper"><span>♡</span><small>FOR MY BEAUTIFUL BIRTHDAY GIRL</small><span>♡</span></div>
          <div className="photo-upload">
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

export default function App() { return <BrowserRouter><Routes><Route path="/" element={<Intro />} /><Route path="/birthday" element={<Home />} /><Route path="/question" element={<Question />} /><Route path="/no-thank-you" element={<NoPage />} /><Route path="/cake" element={<CakePage />} /></Routes></BrowserRouter>; }