
import { useState, useEffect, useRef } from "react";
import Snow from "./snow.jsx";
import Countdown from "./countdown.jsx";
import Game from "./game.jsx";
import "./App.css";

const defaultWishes = [
  {
    icon: "🎄",
    title: "Baxt va quvonch",
    text: "Yangi yil har bir kuningizni baxt va quvonchga to‘ldirsin!"
  },
  {
    icon: "✨",
    title: "Orzular ro‘yobi",
    text: "Barcha ezgu orzularingiz yangi yilda amalga oshsin!"
  },
  {
    icon: "❤️",
    title: "Mehr va muhabbat",
    text: "Oilaviy tinchlik, mehr va muhabbat doimo hamrohingiz bo‘lsin!"
  },
  {
    icon: "🏆",
    title: "Muvaffaqiyat",
    text: "Yangi yil sizga yangi imkoniyatlar va katta yutuqlar olib kelsin!"
  }
];

const decorations = [
  "❄️", "🎁", "❄️", "🎀", "✨",
  "🎁", "❄️", "🎊", "🎁", "❄️"
];

export default function App() {
  const [showGreeting, setShowGreeting] = useState(false);
  const celebrationRef = useRef(null);

  // MUSIQA
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef(null);

  const [myWishes, setMyWishes] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("newyear-wishes") || "[]"
      );
    } catch {
      return [];
    }
  });

  const [name, setName] = useState("");
  const [wishText, setWishText] = useState("");
  const [celebrationActive, setCelebrationActive] = useState(false);

  // Tilaklarni saqlash
  useEffect(() => {
    localStorage.setItem(
      "newyear-wishes",
      JSON.stringify(myWishes)
    );
  }, [myWishes]);

  // MUSIQANI YOQISH VA O'CHIRISH
  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
    } else {
      try {
        await audio.play();
        setMusicPlaying(true);
      } catch (error) {
        console.log("Musiqani ishga tushirib bo'lmadi:", error);
      }
    }
  }

  // Musiqa holatini kuzatish
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePause = () => setMusicPlaying(false);
    const handlePlay = () => setMusicPlaying(true);

    audio.addEventListener("pause", handlePause);
    audio.addEventListener("play", handlePlay);

    return () => {
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("play", handlePlay);
    };
  }, []);

  // Qorbobo va Qorqiz animatsiyasi
  useEffect(() => {
    const section = celebrationRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCelebrationActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // SALYUT ANIMATSIYASI
  useEffect(() => {
    if (!showGreeting) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    Object.assign(canvas.style, {
      position: "fixed",
      inset: "0",
      width: "100%",
      height: "100%",
      pointerEvents: "none",
      zIndex: "99999"
    });

    document.body.appendChild(canvas);

    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    const colors = [
      "#ff3838",
      "#ffd700",
      "#00e5ff",
      "#ff69b4",
      "#8aff80",
      "#ffffff",
      "#bd7bff"
    ];

    let particles = [];
    let animationId;
    let running = true;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener("resize", resize);

    function createFirework() {
      const x = Math.random() * width;
      const y = height * (0.15 + Math.random() * 0.45);
      const color = colors[
        Math.floor(Math.random() * colors.length)
      ];

      const count = 65 + Math.floor(Math.random() * 35);

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        const speed = 2 + Math.random() * 5;

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color,
          size: 2 + Math.random() * 2
        });
      }
    }

    let lastBurst = 0;
    const startTime = performance.now();

    function animate(now) {
      if (!running) return;

      ctx.clearRect(0, 0, width, height);

      if (now - lastBurst > 450) {
        createFirework();
        lastBurst = now;
      }

      particles = particles.filter((p) => p.alpha > 0.02);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035;
        p.vx *= 0.99;
        p.vy *= 0.99;
        p.alpha -= 0.012;

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;

      if (now - startTime < 5000) {
        animationId = requestAnimationFrame(animate);
      } else {
        running = false;
        canvas.remove();
      }
    }

    animationId = requestAnimationFrame(animate);

    return () => {
      running = false;
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      canvas.remove();
    };
  }, [showGreeting]);

  // Yangi tilak qo'shish
  function addWish(e) {
    e.preventDefault();

    if (!name.trim() || !wishText.trim()) return;

    setMyWishes((previous) => [
      ...previous,
      {
        id: Date.now(),
        name: name.trim(),
        text: wishText.trim()
      }
    ]);

    setName("");
    setWishText("");
  }

  // Tilakni o'chirish
  function deleteWish(id) {
    setMyWishes((previous) =>
      previous.filter((wish) => wish.id !== id)
    );
  }

  function toggleGreeting() {
    setShowGreeting((previous) => !previous);
  }

  return (
    <>
      <Snow />

      {/* FON MUSIQASI */}
      <audio
        ref={audioRef}
        src="/music/newyear.mp3"
        loop
        preload="auto"
      />

      {/* MUSIQANI BOSHQARISH TUGMASI */}
      <button
        className="music-button"
        onClick={toggleMusic}
        type="button"
        aria-label={
          musicPlaying
            ? "Musiqani o'chirish"
            : "Musiqani yoqish"
        }
      >
        {musicPlaying
          ? "🔊 Musiqani o'chirish"
          : "🎵 Musiqani yoqish"}
      </button>

      <main className="container py-5 content">

        <h1 className="text-center display-3 title">
          Yangi yil muborak, 2027!
        </h1>

        <p className="text-center lead mb-5">
          Yangi yilgacha qolgan vaqt:
        </p>

        <Countdown />

        <h2 className="text-center mt-5 mb-3">
          Qorbobo bilan o'ynang 🎅
        </h2>

        <Game />

        {/* YANGI YIL TILAKLARI */}
        <section className="wishes-section">

          <div className="section-heading">
            <span>❄️ ✨ ❄️</span>
            <h2>Yangi yil tilaklari</h2>
            <p>Yangi yil sizga faqat yaxshiliklar olib kelsin!</p>
          </div>

          <div className="wishes-grid">
            {defaultWishes.map((wish, index) => (
              <div
                className="wish-card"
                key={index}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="wish-icon">{wish.icon}</div>
                <h3>{wish.title}</h3>
                <p>{wish.text}</p>
              </div>
            ))}
          </div>

        </section>

        {/* QORBOBO VA QORQIZ */}
        <section
          className={`celebration-scene ${
            celebrationActive ? "celebration-active" : ""
          }`}
          ref={celebrationRef}
        >

          <div className="scene-title">
            <h2>🎅 Bayram sehrlari! ❄️</h2>
            <p>Qorbobo va Qorqiz sizni tabriklash uchun kelishdi!</p>
          </div>

          <div className="characters">

            <div className="character santa">
              <div className="character-emoji">🎅</div>
              <h3>Qorbobo</h3>
              <p>Sizga sovg'alar!</p>
            </div>

            <div className="character snow-maiden">
              <div className="character-emoji">👸🏻</div>
              <h3>Qorqiz</h3>
              <p>Bayram muborak!</p>
            </div>

          </div>

          <div className="firework firework-one">🎆</div>
          <div className="firework firework-two">🎇</div>
          <div className="firework firework-three">✨</div>

          <div className="falling-decorations">
            {decorations.map((item, index) => (
              <span
                key={index}
                style={{
                  left: `${8 + index * 9}%`,
                  animationDelay: `${index * 0.35}s`
                }}
              >
                {item}
              </span>
            ))}
          </div>

        </section>

        {/* SHAXSIY BAYRAM TABRIGI */}
        <section className="greeting-section">

          <div className="greeting-content">

            <div className="greeting-icon">🎁</div>

            <h2>Yangi yil tabrigini oching!</h2>

            <p>
              Siz uchun maxsus tayyorlangan bayram tabrigi bor.
            </p>

            <button
              className="greeting-button"
              onClick={toggleGreeting}
            >
              {showGreeting
                ? "Tabrikni yopish ✨"
                : "Tabrikni ochish 🎉"}
            </button>

            {showGreeting && (
              <div className="greeting-message">

                <div className="greeting-stars">✨ 🎄 ✨</div>

                <h3>Yangi yil muborak!</h3>

                <p>
                  Kirib kelayotgan 2027-yil barchamizga tinchlik,
                  sog‘lik, baxt va omad olib kelsin!
                  Har bir kunimiz unutilmas lahzalarga,
                  qalbimiz esa quvonchga to‘lsin.
                  Barcha orzularimiz amalga oshsin!
                </p>

                <div className="greeting-stars">🎁 ❄️ 🎆</div>

              </div>
            )}

          </div>

          {/* TILAK QO'SHISH FORMASI */}
          <div className="wish-form-container">

            <h2>💌 O'z tilagingizni yozing</h2>

            <p className="form-description">
              Yangi yil uchun o'z ezgu tilaklaringizni qoldiring!
            </p>

            <form className="wish-form" onSubmit={addWish}>

              <label>Ismingiz</label>

              <input
                type="text"
                placeholder="Ismingizni kiriting..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={40}
                required
              />

              <label>Tilagingiz</label>

              <textarea
                placeholder="Yangi yil tilagingizni yozing..."
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
                maxLength={500}
                rows={4}
                required
              />

              <button type="submit" className="wish-submit">
                ✨ Tilakni qo'shish
              </button>

            </form>

            <div className="my-wishes">

              <h3>🌟 Bizning tilaklarimiz</h3>

              {myWishes.length === 0 ? (
                <p className="empty-wishes">
                  Hali tilaklar yo'q. Birinchi bo'lib o'z tilagingizni yozing!
                </p>
              ) : (

                <div className="my-wishes-grid">

                  {myWishes.map((wish) => (
                    <div className="my-wish-card" key={wish.id}>

                      <div className="my-wish-icon">💙</div>

                      <h4>{wish.name}</h4>

                      <p>{wish.text}</p>

                      <button
                        type="button"
                        className="delete-wish"
                        onClick={() => deleteWish(wish.id)}
                      >
                        🗑️ O'chirish
                      </button>

                    </div>
                  ))}

                </div>

              )}

            </div>

          </div>

        </section>

        <footer className="newyear-footer">
          <p>🎄 Yangi yil muborak! 🎄</p>
          <span>© 2027 | Barcha ezgu tilaklar siz uchun!</span>
        </footer>

      </main>
    </>
  );
}
