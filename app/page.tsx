'use client';
import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Great_Vibes } from 'next/font/google'; // Romantic font import

// Initialize the font
const greatVibes = Great_Vibes({ 
  subsets: ['latin'], 
  weight: '400' 
});

// Define a type for our hearts to keep TypeScript happy
type Heart = {
  id: number;
  left: number;
  duration: number;
  delay: number;
  scale: number;
};

export default function Home() {
  const [yesPressed, setYesPressed] = useState(false);
  const [noBtnPosition, setNoBtnPosition] = useState({ top: 'auto', left: 'auto', position: 'static' });
  const [hoverCount, setHoverCount] = useState(0);
  const [hearts, setHearts] = useState<Heart[]>([]);

  // Fix: Generate hearts ONLY on the client-side to prevent hydration errors
  useEffect(() => {
    const newHearts = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: Math.random() * 5 + 5, // Slower, smoother float (5-10s)
      delay: Math.random() * 5,
      scale: Math.random() * 0.5 + 0.5 // Random sizes
    }));
    setHearts(newHearts);
  }, []);

  const pleadingPhrases = [
    "No 🙂",
    "Sachi baby ? 😲",
    "Aisa na karo cuttu 😨",
    "Pookie please...❤️",
    "Nooo :(((( 😔",
    "Mai Ro Dunga 😞",
    "Pweaasseeeeeee 🥺",
    "Ufff haa bol bhi do ab 🙄",
    "Dekho mai poochna bandh krdunga 😤",
    "Wifey pweeaasseeee 💝"
  ];

  const getPhrase = () => {
    return pleadingPhrases[Math.min(hoverCount, pleadingPhrases.length - 1)];
  };

  const handleYesClick = () => {
    setYesPressed(true);
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  const moveNoButton = () => {
    setHoverCount(hoverCount + 1);
    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 150);
    setNoBtnPosition({ top: `${y}px`, left: `${x}px`, position: 'absolute' });
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-pink-500 to-rose-400 overflow-hidden relative selection:bg-rose-500 selection:text-white">
      
      {/* Background Hearts (Client-side rendered only) */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="heart absolute bottom-[-10%] text-pink-200/40"
          style={{
            left: `${heart.left}vw`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            transform: `scale(${heart.scale})`
          }}
        >
          {/* SVG Heart Shape */}
          <svg width="50" height="50" viewBox="0 0 24 24" fill="currentColor">
             <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </div>
      ))}

      {/* Main Content */}
      <div className="z-10 flex flex-col items-center text-center w-full max-w-2xl p-4">
        {yesPressed ? (
          <>
            <div className={`${greatVibes.className} text-6xl md:text-8xl text-white drop-shadow-lg animate-bounce mb-8`}>
              Yay!!! I love you! ❤️
            </div>
            <img 
              src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif" 
              alt="bears kissing" 
              className="rounded-xl shadow-2xl border-4 border-white max-w-xs md:max-w-md"
            />
          </>
        ) : (
          <>
            <h1 className={`${greatVibes.className} text-6xl md:text-8xl text-white drop-shadow-xl mb-8`}>
              Dear Ahana, Will you be my Valentine?
            </h1>
            
            <img 
              className="h-[200px] rounded-xl shadow-lg border-4 border-white mb-10 transition-transform hover:scale-105" 
              src="https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.gif" 
              alt="bear with roses" 
            />

            <div className="flex flex-wrap justify-center gap-6 items-center w-full">
              {/* YES BUTTON */}
              <button
                className={`bg-purple-500 hover:bg-purple-600 text-white font-bold py-4 px-10 rounded-full 
                shadow-[0_4px_0_rgb(21,128,61)] active:shadow-[0_0px_0_rgb(21,128,61)] active:translate-y-[4px]
                transition-all duration-200 text-2xl hover:scale-110`}
                onClick={handleYesClick}
              >
                Yes 🥳
              </button>

              {/* NO BUTTON */}
              <button
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-10 rounded-full 
                shadow-[0_4px_0_rgb(185,28,28)] active:shadow-[0_0px_0_rgb(185,28,28)] active:translate-y-[4px]
                transition-all duration-100 text-xl whitespace-nowrap"
                style={{ 
                  //@ts-ignore
                  position: noBtnPosition.position, 
                  top: noBtnPosition.top, 
                  left: noBtnPosition.left,
                }}
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
              >
                {getPhrase()}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}