import React, { useEffect, useState } from "react";

export default function Portfolio() {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setGlitch(false), 1200);
    setGlitch(true);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="font-sans text-white bg-neutral-900 min-h-screen scroll-smooth">
      {/* HERO SECTION */}
      <section className="relative h-screen w-full overflow-hidden">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover opacity-60"
          src="https://assets.videvo.net/animations/motion-background.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-4">
          <h1 className={`text-5xl font-bold mb-4 relative ${glitch ? 'glitch' : ''}`}>XmaiL</h1>
          <p className="text-xl max-w-2xl">
            Montażysta wideo | Vlogi | Gameplay | Reklamy | Short-form
          </p>
          <a href="#portfolio" className="mt-8 px-6 py-3 rounded-2xl bg-[#ffd400] text-black font-semibold">
            Zobacz portfolio
          </a>
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-black/20 to-black/60" />
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-20 px-6 max-w-4xl mx-auto text-center opacity-0 animate-fadeIn">
        <h2 className="text-3xl font-bold mb-6">O mnie</h2>
        <p className="text-lg leading-relaxed">
          Mam 17 lat, działam jako montażysta 3 lata przez które nabyłem masę doświadczenia.
          Montowałem vlogi, gameplay'e, shoty, funny moments oraz reklamy. Poza montażem tworzę
          muzykę, tworze własne kawałki, robię mix/master oraz co nieco tworzę beaty.
        </p>
      </section>

      {/* PORTFOLIO SECTION */}
      <section id="portfolio" className="py-20 px-6 max-w-6xl mx-auto text-center opacity-0 animate-fadeIn">
        <h2 className="text-3xl font-bold mb-10">Wybrane projekty</h2>

        <div className="grid gap-10 md:grid-cols-2">
          <iframe className="w-full aspect-video rounded-xl" src="https://www.youtube.com/embed/_xnqUcq6xiQ" allowFullScreen></iframe>
          <iframe className="w-full aspect-video rounded-xl" src="https://www.youtube.com/embed/n0XRtkOKqWI" allowFullScreen></iframe>
          <iframe className="w-full aspect-video rounded-xl" src="https://www.youtube.com/embed/cVugc4-KMxY" allowFullScreen></iframe>
          <iframe className="w-full aspect-video rounded-xl" src="https://www.youtube.com/embed/eHuzzSwsm6Y" allowFullScreen></iframe>
        </div>

        <a
          href="https://www.youtube.com/playlist?list=PLsbPCHPnxgTBH1LVNYnHszi7JwCYBcl_k"
          target="_blank"
          className="inline-block mt-10 px-8 py-4 rounded-2xl bg-[#ffd400] text-black font-semibold"
        >
          Zobacz więcej
        </a>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 px-6 text-center opacity-0 animate-fadeIn">
        <h2 className="text-3xl font-bold mb-6">Kontakt</h2>
        <p className="mb-4">Skontaktuj się ze mną poprzez social media:</p>
        <div className="flex justify-center gap-6 text-4xl">
          <a href="https://open.spotify.com/artist/1zw7v4MEvRKJOfvBo7e3jO?si=-Kc3fsE3QreelXCNuUk8zA" target="_blank" className="transition-transform hover:scale-125">
            <img style={{filter: 'drop-shadow(0 0 8px #ffd400)'}} src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/spotify.svg" className="w-9 h-9" />
          </a>
          <a href="https://www.youtube.com/@xmailtenziom" target="_blank" className="transition-transform hover:scale-125">
            <img style={{filter: 'drop-shadow(0 0 8px #ffd400)'}} src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/youtube.svg" className="w-9 h-9" />
          </a>
          <a href="https://www.instagram.com/roberto._vx" target="_blank" className="transition-transform hover:scale-125">
            <img style={{filter: 'drop-shadow(0 0 8px #ffd400)'}} src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/instagram.svg" className="w-9 h-9" />
          </a>
          <a href="https://www.tiktok.com/@mlody.xmail" target="_blank" className="transition-transform hover:scale-125">
            <img style={{filter: 'drop-shadow(0 0 8px #ffd400)'}} src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/tiktok.svg" className="w-9 h-9" />
          </a>
          <a href="https://discord.gg/zpw9TV7Nz4" target="_blank" className="transition-transform hover:scale-125">
            <img style={{filter: 'drop-shadow(0 0 8px #ffd400)'}} src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/discord.svg" className="w-9 h-9" />
          </a>
        </div>
      </section>

      <style jsx>{`
        .glitch {
          position: relative;
          color: white;
        }
        .glitch::before, .glitch::after {
          content: 'XmaiL';
          position: absolute;
          left: 0;
          width: 100%;
          opacity: 0.8;
        }
        .glitch::before {
          animation: glitchTop 0.3s infinite linear alternate-reverse;
          clip: rect(0, 9999px, 35%, 0);
          color: #ffea00;
        }
        .glitch::after {
          animation: glitchBottom 0.3s infinite linear alternate-reverse;
          clip: rect(60%, 9999px, 100%, 0);
          color: #ff00ff;
        }

        @keyframes glitchTop {
          0% { transform: translate(0, -2px) skewX(-1deg); }
          50% { transform: translate(-2px, 2px) skewX(1deg); }
          100% { transform: translate(0, -2px) skewX(-1deg); }
        }
        @keyframes glitchBottom {
          0% { transform: translate(0, 2px) skewX(1deg); }
          50% { transform: translate(2px, -2px) skewX(-1deg); }
          100% { transform: translate(0, 2px) skewX(1deg); }
        }

        .animate-fadeIn {
          animation: fadeIn 1s forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
