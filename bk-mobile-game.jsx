import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;

// Chubby Man Component
const ChubbyMan = ({ direction, isHead = true, index = 0 }) => {
  const buttScale = isHead ? 1 : 1 + (index * 0.08);
  
  const getRotation = () => {
    if (direction.x === 1) return 0;
    if (direction.x === -1) return 180;
    if (direction.y === -1) return -90;
    if (direction.y === 1) return 90;
    return 0;
  };

  if (isHead) {
    return (
      <svg 
        viewBox="0 0 40 40" 
        style={{ 
          transform: `rotate(${getRotation()}deg)`,
          width: '100%',
          height: '100%'
        }}
      >
        <ellipse cx="20" cy="22" rx="12" ry="14" fill="#FDBF6F" />
        <circle cx="20" cy="8" r="8" fill="#FFE0BD" />
        <ellipse cx="20" cy="3" rx="6" ry="3" fill="#8B4513" />
        <circle cx="17" cy="7" r="1.5" fill="#333" />
        <circle cx="23" cy="7" r="1.5" fill="#333" />
        <path d="M 16 11 Q 20 14 24 11" stroke="#333" strokeWidth="1.5" fill="none" />
        <circle cx="14" cy="10" r="2" fill="#FFB6C1" opacity="0.6" />
        <circle cx="26" cy="10" r="2" fill="#FFB6C1" opacity="0.6" />
        <ellipse cx="8" cy="20" rx="4" ry="6" fill="#FFE0BD" />
        <ellipse cx="32" cy="20" rx="4" ry="6" fill="#FFE0BD" />
        <ellipse cx="14" cy="35" rx="4" ry="5" fill="#4169E1" />
        <ellipse cx="26" cy="35" rx="4" ry="5" fill="#4169E1" />
        <ellipse cx="20" cy="20" rx="10" ry="8" fill="#FF6B6B" />
      </svg>
    );
  }

  return (
    <svg 
      viewBox="0 0 40 40" 
      style={{ 
        transform: `rotate(${getRotation()}deg) scale(${Math.min(buttScale, 2)})`,
        width: '100%',
        height: '100%'
      }}
    >
      <ellipse cx="20" cy="20" rx="14" ry="16" fill="#4169E1" />
      <path d="M 20 8 Q 20 20 20 32" stroke="#3155A8" strokeWidth="2" fill="none" />
      <ellipse cx="13" cy="20" rx="8" ry="12" fill="#5179E1" opacity="0.5" />
      <ellipse cx="27" cy="20" rx="8" ry="12" fill="#5179E1" opacity="0.5" />
      <rect x="6" y="6" width="28" height="4" fill="#8B4513" rx="1" />
      <rect x="17" y="5" width="6" height="6" fill="#FFD700" rx="1" />
    </svg>
  );
};

// Burger Component
const Burger = () => (
  <svg viewBox="0 0 40 40" style={{ width: '100%', height: '100%' }}>
    <ellipse cx="20" cy="10" rx="16" ry="8" fill="#F4A460" />
    <ellipse cx="20" cy="10" rx="14" ry="6" fill="#DEB887" />
    <ellipse cx="14" cy="8" rx="2" ry="1" fill="#FFF8DC" />
    <ellipse cx="22" cy="6" rx="2" ry="1" fill="#FFF8DC" />
    <ellipse cx="26" cy="9" rx="2" ry="1" fill="#FFF8DC" />
    <path d="M 4 16 Q 10 14 15 17 Q 20 14 25 17 Q 30 14 36 16 L 36 18 Q 30 16 25 19 Q 20 16 15 19 Q 10 16 4 18 Z" fill="#32CD32" />
    <ellipse cx="20" cy="20" rx="15" ry="3" fill="#FF6347" />
    <ellipse cx="20" cy="25" rx="16" ry="5" fill="#8B4513" />
    <ellipse cx="20" cy="24" rx="14" ry="4" fill="#A0522D" />
    <path d="M 5 22 L 8 28 L 15 22 L 20 28 L 25 22 L 32 28 L 35 22" fill="#FFD700" />
    <ellipse cx="20" cy="32" rx="16" ry="6" fill="#F4A460" />
    <ellipse cx="20" cy="33" rx="14" ry="4" fill="#DEB887" />
  </svg>
);

// Burger King Restaurant Background
const BKBackground = () => (
  <svg 
    viewBox="0 0 560 560" 
    style={{ 
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%'
    }}
    preserveAspectRatio="none"
  >
    <defs>
      <pattern id="tiles" width="56" height="56" patternUnits="userSpaceOnUse">
        <rect width="56" height="56" fill="#D4A574"/>
        <rect width="28" height="28" fill="#C4956A"/>
        <rect x="28" y="28" width="28" height="28" fill="#C4956A"/>
      </pattern>
    </defs>
    <rect width="560" height="560" fill="url(#tiles)" />
    
    <rect x="0" y="0" width="560" height="120" fill="#4A2C2A" />
    <rect x="0" y="80" width="560" height="40" fill="#5D3A38" />
    <line x1="0" y1="90" x2="560" y2="90" stroke="#4A2C2A" strokeWidth="2" />
    <line x1="0" y1="100" x2="560" y2="100" stroke="#6B4442" strokeWidth="1" />
    <line x1="0" y1="110" x2="560" y2="110" stroke="#4A2C2A" strokeWidth="2" />
    
    <g transform="translate(220, 10)">
      <rect x="0" y="0" width="120" height="60" rx="5" fill="#EC1C24" />
      <rect x="3" y="3" width="114" height="54" rx="4" fill="#F5A623" />
      <ellipse cx="60" cy="18" rx="35" ry="10" fill="#EC1C24" />
      <ellipse cx="60" cy="42" rx="35" ry="10" fill="#EC1C24" />
      <text x="60" y="36" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#EC1C24" fontFamily="Arial Black">BK</text>
    </g>
    
    <rect x="20" y="15" width="80" height="50" fill="#222" rx="3" />
    <rect x="23" y="18" width="74" height="44" fill="#111" rx="2" />
    <text x="60" y="35" textAnchor="middle" fontSize="8" fill="#F5A623" fontFamily="Arial">WHOPPER</text>
    <text x="60" y="48" textAnchor="middle" fontSize="8" fill="#FFF" fontFamily="Arial">$5.99</text>
    
    <rect x="460" y="15" width="80" height="50" fill="#222" rx="3" />
    <rect x="463" y="18" width="74" height="44" fill="#111" rx="2" />
    <text x="500" y="35" textAnchor="middle" fontSize="8" fill="#F5A623" fontFamily="Arial">COMBO</text>
    <text x="500" y="48" textAnchor="middle" fontSize="8" fill="#FFF" fontFamily="Arial">$8.99</text>
    
    <g transform="translate(10, 140)">
      <rect x="0" y="0" width="60" height="100" rx="5" fill="#EC1C24" />
      <rect x="5" y="5" width="50" height="90" rx="3" fill="#D41920" />
      <line x1="10" y1="30" x2="50" y2="30" stroke="#B5161C" strokeWidth="2" />
      <line x1="10" y1="55" x2="50" y2="55" stroke="#B5161C" strokeWidth="2" />
      <line x1="10" y1="80" x2="50" y2="80" stroke="#B5161C" strokeWidth="2" />
    </g>
    
    <g transform="translate(490, 140)">
      <rect x="0" y="0" width="60" height="100" rx="5" fill="#EC1C24" />
      <rect x="5" y="5" width="50" height="90" rx="3" fill="#D41920" />
      <line x1="10" y1="30" x2="50" y2="30" stroke="#B5161C" strokeWidth="2" />
      <line x1="10" y1="55" x2="50" y2="55" stroke="#B5161C" strokeWidth="2" />
      <line x1="10" y1="80" x2="50" y2="80" stroke="#B5161C" strokeWidth="2" />
    </g>
    
    <g transform="translate(70, 170)">
      <rect x="0" y="0" width="50" height="40" fill="#5D3A38" rx="3" />
      <rect x="2" y="2" width="46" height="36" fill="#7D4A48" rx="2" />
    </g>
    
    <g transform="translate(440, 170)">
      <rect x="0" y="0" width="50" height="40" fill="#5D3A38" rx="3" />
      <rect x="2" y="2" width="46" height="36" fill="#7D4A48" rx="2" />
    </g>
    
    <rect x="150" y="480" width="260" height="80" fill="#5D3A38" />
    <rect x="150" y="480" width="260" height="15" fill="#7D4A48" />
    
    <rect x="200" y="460" width="40" height="30" fill="#333" rx="3" />
    <rect x="205" y="465" width="30" height="15" fill="#4A4" />
    
    <rect x="320" y="460" width="40" height="30" fill="#333" rx="3" />
    <rect x="325" y="465" width="30" height="15" fill="#4A4" />
    
    <rect x="0" y="480" width="100" height="40" fill="#F5A623" />
    <text x="50" y="505" textAnchor="middle" fontSize="10" fill="#4A2C2A" fontWeight="bold" fontFamily="Arial">TRAY RETURN</text>
    
    <rect x="460" y="480" width="100" height="60" fill="#777" />
    <rect x="470" y="490" width="25" height="40" fill="#EC1C24" rx="3" />
    <rect x="500" y="490" width="25" height="40" fill="#0066CC" rx="3" />
    <rect x="530" y="490" width="25" height="40" fill="#F5A623" rx="3" />
    
    <ellipse cx="140" cy="5" rx="30" ry="8" fill="#FFF9E6" opacity="0.9" />
    <ellipse cx="280" cy="5" rx="30" ry="8" fill="#FFF9E6" opacity="0.9" />
    <ellipse cx="420" cy="5" rx="30" ry="8" fill="#FFF9E6" opacity="0.9" />
    
    <ellipse cx="140" cy="80" rx="60" ry="40" fill="#FFF9E6" opacity="0.1" />
    <ellipse cx="280" cy="80" rx="60" ry="40" fill="#FFF9E6" opacity="0.1" />
    <ellipse cx="420" cy="80" rx="60" ry="40" fill="#FFF9E6" opacity="0.1" />
    
    <g transform="translate(120, 25)">
      <polygon points="15,25 0,10 5,10 10,0 15,10 20,0 25,10 30,10" fill="#F5A623" />
    </g>
    <g transform="translate(400, 25)">
      <polygon points="15,25 0,10 5,10 10,0 15,10 20,0 25,10 30,10" fill="#F5A623" />
    </g>
  </svg>
);

export default function ChubbyManGame() {
  const [man, setMan] = useState([{ x: 10, y: 10 }]);
  const [burger, setBurger] = useState({ x: 15, y: 15 });
  const [direction, setDirection] = useState({ x: 1, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [highScore, setHighScore] = useState(0);
  const [burgersEaten, setBurgersEaten] = useState(0);
  const [boardSize, setBoardSize] = useState(320);
  
  const gameRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0 });
  const directionRef = useRef(direction);

  // Keep direction ref in sync
  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  // Calculate responsive board size
  useEffect(() => {
    const calculateSize = () => {
      const maxWidth = Math.min(window.innerWidth - 32, 560);
      const maxHeight = window.innerHeight - 300;
      const size = Math.min(maxWidth, maxHeight, 560);
      setBoardSize(Math.max(size, 280));
    };

    calculateSize();
    window.addEventListener('resize', calculateSize);
    return () => window.removeEventListener('resize', calculateSize);
  }, []);

  const cellSize = boardSize / GRID_SIZE;

  const generateBurger = useCallback((currentMan) => {
    let newBurger;
    do {
      newBurger = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
    } while (currentMan.some(segment => segment.x === newBurger.x && segment.y === newBurger.y));
    return newBurger;
  }, []);

  const resetGame = () => {
    const initialMan = [{ x: 10, y: 10 }];
    setMan(initialMan);
    setBurger(generateBurger(initialMan));
    setDirection({ x: 1, y: 0 });
    setGameOver(false);
    setScore(0);
    setBurgersEaten(0);
    setIsPlaying(true);
  };

  const changeDirection = useCallback((newDir) => {
    const current = directionRef.current;
    if (newDir.x !== -current.x || newDir.y !== -current.y) {
      if (newDir.x !== current.x || newDir.y !== current.y) {
        setDirection(newDir);
      }
    }
  }, []);

  // Keyboard controls
  const handleKeyDown = useCallback((e) => {
    if (!isPlaying && !gameOver && e.key === ' ') {
      resetGame();
      return;
    }
    
    if (gameOver || !isPlaying) return;

    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        changeDirection({ x: 0, y: -1 });
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        changeDirection({ x: 0, y: 1 });
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        changeDirection({ x: -1, y: 0 });
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        changeDirection({ x: 1, y: 0 });
        break;
      default:
        break;
    }
  }, [gameOver, isPlaying, changeDirection]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Touch/Swipe controls
  const handleTouchStart = useCallback((e) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }, []);

  const handleTouchEnd = useCallback((e) => {
    if (!isPlaying || gameOver) return;

    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;
    const minSwipeDistance = 30;

    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      if (Math.abs(deltaX) > minSwipeDistance) {
        if (deltaX > 0) {
          changeDirection({ x: 1, y: 0 });
        } else {
          changeDirection({ x: -1, y: 0 });
        }
      }
    } else {
      if (Math.abs(deltaY) > minSwipeDistance) {
        if (deltaY > 0) {
          changeDirection({ x: 0, y: 1 });
        } else {
          changeDirection({ x: 0, y: -1 });
        }
      }
    }
  }, [isPlaying, gameOver, changeDirection]);

  // Prevent scrolling on touch
  useEffect(() => {
    const preventDefault = (e) => {
      if (gameRef.current && gameRef.current.contains(e.target)) {
        e.preventDefault();
      }
    };

    document.addEventListener('touchmove', preventDefault, { passive: false });
    return () => document.removeEventListener('touchmove', preventDefault);
  }, []);

  // Game loop
  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const gameLoop = setInterval(() => {
      setMan(currentMan => {
        const currentDir = directionRef.current;
        const newHead = {
          x: currentMan[0].x + currentDir.x,
          y: currentMan[0].y + currentDir.y
        };

        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
          setGameOver(true);
          setIsPlaying(false);
          setHighScore(prev => Math.max(prev, score));
          return currentMan;
        }

        if (currentMan.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          setIsPlaying(false);
          setHighScore(prev => Math.max(prev, score));
          return currentMan;
        }

        const newMan = [newHead, ...currentMan];

        if (newHead.x === burger.x && newHead.y === burger.y) {
          setScore(s => s + 10);
          setBurgersEaten(b => b + 1);
          setBurger(generateBurger(newMan));
        } else {
          newMan.pop();
        }

        return newMan;
      });
    }, INITIAL_SPEED);

    return () => clearInterval(gameLoop);
  }, [isPlaying, gameOver, burger, generateBurger, score]);

  // Button controls
  const handleDirectionClick = (newDir) => {
    if (!isPlaying || gameOver) return;
    changeDirection(newDir);
  };

  return (
    <div 
      className="flex flex-col items-center justify-start min-h-screen bg-gradient-to-b from-orange-800 to-red-900 p-2 sm:p-4 overflow-hidden"
      style={{ touchAction: 'none' }}
    >
      <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
        <span className="text-2xl sm:text-4xl">👑</span>
        <h1 className="text-xl sm:text-3xl font-bold text-yellow-400" style={{ fontFamily: 'Arial Black' }}>BURGER KING BUFFET</h1>
        <span className="text-2xl sm:text-4xl">👑</span>
      </div>
      <p className="text-orange-300 mb-1 sm:mb-2 text-xs sm:text-sm italic text-center">Have it YOUR way... straight to your behind!</p>
      
      {/* Score display - responsive grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-2 sm:mb-4 text-sm sm:text-lg w-full max-w-lg px-2">
        <div className="bg-red-800 px-2 py-1 sm:px-4 sm:py-2 rounded-lg shadow-md border-2 border-yellow-500 text-center">
          <span className="text-yellow-300 text-xs sm:text-base">Score: </span>
          <span className="font-bold text-white">{score}</span>
        </div>
        <div className="bg-red-800 px-2 py-1 sm:px-4 sm:py-2 rounded-lg shadow-md border-2 border-yellow-500 text-center">
          <span className="text-yellow-300 text-xs sm:text-base">🍔 </span>
          <span className="font-bold text-white">{burgersEaten}</span>
        </div>
        <div className="bg-red-800 px-2 py-1 sm:px-4 sm:py-2 rounded-lg shadow-md border-2 border-yellow-500 text-center">
          <span className="text-yellow-300 text-xs sm:text-base">🍑 </span>
          <span className="font-bold text-white">{burgersEaten > 0 ? `+${(burgersEaten * 8)}%` : '0%'}</span>
        </div>
        <div className="bg-red-800 px-2 py-1 sm:px-4 sm:py-2 rounded-lg shadow-md border-2 border-yellow-500 text-center">
          <span className="text-yellow-300 text-xs sm:text-base">Best: </span>
          <span className="font-bold text-white">{highScore}</span>
        </div>
      </div>

      {/* Game Board */}
      <div 
        ref={gameRef}
        className="relative rounded-lg shadow-2xl border-4 border-yellow-600 overflow-hidden"
        style={{ 
          width: boardSize, 
          height: boardSize,
          touchAction: 'none'
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <BKBackground />

        {/* Burger */}
        <div
          className="absolute"
          style={{
            left: burger.x * cellSize,
            top: burger.y * cellSize,
            width: cellSize,
            height: cellSize,
            zIndex: 10
          }}
        >
          <Burger />
        </div>

        {/* Man and his growing butt trail */}
        {[...man].reverse().map((segment, reverseIndex) => {
          const index = man.length - 1 - reverseIndex;
          return (
            <div
              key={index}
              className="absolute"
              style={{
                left: segment.x * cellSize,
                top: segment.y * cellSize,
                width: cellSize,
                height: cellSize,
                zIndex: 20 + (man.length - index)
              }}
            >
              <ChubbyMan 
                direction={direction} 
                isHead={index === 0}
                index={index}
              />
            </div>
          );
        })}

        {/* Start/Game Over overlay */}
        {(!isPlaying || gameOver) && (
          <div className="absolute inset-0 bg-black bg-opacity-80 flex flex-col items-center justify-center rounded-lg p-4" style={{ zIndex: 100 }}>
            {gameOver ? (
              <>
                <div className="text-4xl sm:text-5xl mb-2">🍑💥👑</div>
                <h2 className="text-xl sm:text-2xl font-bold text-yellow-400 mb-2">Pants Exploded!</h2>
                <p className="text-orange-300 mb-1 text-sm sm:text-base">Whoppers eaten: {burgersEaten}</p>
                <p className="text-orange-300 mb-4 text-sm sm:text-base">Final butt size: +{burgersEaten * 8}%</p>
              </>
            ) : (
              <>
                <div className="text-4xl sm:text-5xl mb-2">👑🍔👑</div>
                <div className="w-12 h-12 sm:w-16 sm:h-16 mb-2">
                  <ChubbyMan direction={{ x: 1, y: 0 }} isHead={true} />
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-yellow-400 mb-2 text-center">Welcome to Burger King!</h2>
                <p className="text-orange-300 text-xs sm:text-sm mb-2 text-center">Swipe or use buttons to move</p>
              </>
            )}
            <button
              onClick={resetGame}
              className="px-4 py-2 sm:px-6 sm:py-3 bg-yellow-500 hover:bg-yellow-400 active:bg-yellow-600 text-red-900 font-bold rounded-lg shadow-lg transform active:scale-95 transition-all border-2 border-red-800 text-sm sm:text-base"
              style={{ fontFamily: 'Arial Black' }}
            >
              {gameOver ? 'Order Again!' : 'Start Eating!'}
            </button>
          </div>
        )}
      </div>

      {/* Mobile Controls - D-pad style */}
      <div className="mt-4 sm:mt-6 relative" style={{ width: 160, height: 160 }}>
        {/* Up */}
        <button
          onClick={() => handleDirectionClick({ x: 0, y: -1 })}
          className="absolute bg-yellow-500 hover:bg-yellow-400 active:bg-yellow-600 text-red-900 rounded-lg shadow-md active:scale-95 transition-transform font-bold flex items-center justify-center"
          style={{ 
            width: 56, 
            height: 56, 
            left: 52, 
            top: 0,
            fontSize: 24
          }}
        >
          ▲
        </button>
        
        {/* Left */}
        <button
          onClick={() => handleDirectionClick({ x: -1, y: 0 })}
          className="absolute bg-yellow-500 hover:bg-yellow-400 active:bg-yellow-600 text-red-900 rounded-lg shadow-md active:scale-95 transition-transform font-bold flex items-center justify-center"
          style={{ 
            width: 56, 
            height: 56, 
            left: 0, 
            top: 52,
            fontSize: 24
          }}
        >
          ◀
        </button>
        
        {/* Center */}
        <div 
          className="absolute bg-red-700 rounded-full flex items-center justify-center border-4 border-yellow-500"
          style={{ 
            width: 48, 
            height: 48, 
            left: 56, 
            top: 56,
            fontSize: 20
          }}
        >
          👑
        </div>
        
        {/* Right */}
        <button
          onClick={() => handleDirectionClick({ x: 1, y: 0 })}
          className="absolute bg-yellow-500 hover:bg-yellow-400 active:bg-yellow-600 text-red-900 rounded-lg shadow-md active:scale-95 transition-transform font-bold flex items-center justify-center"
          style={{ 
            width: 56, 
            height: 56, 
            left: 104, 
            top: 52,
            fontSize: 24
          }}
        >
          ▶
        </button>
        
        {/* Down */}
        <button
          onClick={() => handleDirectionClick({ x: 0, y: 1 })}
          className="absolute bg-yellow-500 hover:bg-yellow-400 active:bg-yellow-600 text-red-900 rounded-lg shadow-md active:scale-95 transition-transform font-bold flex items-center justify-center"
          style={{ 
            width: 56, 
            height: 56, 
            left: 52, 
            top: 104,
            fontSize: 24
          }}
        >
          ▼
        </button>
      </div>

      <p className="mt-2 sm:mt-4 text-yellow-400 text-center text-xs sm:text-sm max-w-md px-4">
        Swipe on the game or use buttons! 🍔➡️🍑
      </p>
    </div>
  );
}
