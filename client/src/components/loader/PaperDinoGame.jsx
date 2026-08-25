import React, { useRef, useEffect, useState } from 'react';
import { RotateCcw, Play, Zap, CheckCircle2 } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const PaperDinoGame = ({ onRetryConnection, onProceedOffline }) => {
  const { isLive, retryFetch } = usePortfolio();
  const canvasRef = useRef(null);
  const [gameState, setGameState] = useState('idle'); // 'idle' | 'playing' | 'gameover'
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('__archival_dino_hi') || '0', 10);
  });

  const engineRef = useRef({
    state: 'idle', // 'idle' | 'playing' | 'gameover'
    dino: {
      x: 50,
      y: 139,
      w: 32,
      h: 36,
      vy: 0,
      jumpForce: -11.5,
      gravity: 0.62,
      isGrounded: true,
      legFrame: 0,
      animTimer: 0
    },
    obstacles: [],
    clouds: [
      { x: 100, y: 30, speed: 0.5 },
      { x: 340, y: 50, speed: 0.35 },
      { x: 520, y: 22, speed: 0.6 }
    ],
    groundOffset: 0,
    score: 0,
    speed: 4.8,
    obstacleTimer: 0,
    gracePeriod: 40 // frames before first obstacle
  });

  const jump = () => {
    const engine = engineRef.current;
    if (engine.state === 'idle' || engine.state === 'gameover') {
      resetGame();
      return;
    }
    if (engine.dino.isGrounded) {
      engine.dino.vy = engine.dino.jumpForce;
      engine.dino.isGrounded = false;
    }
  };

  const resetGame = () => {
    const engine = engineRef.current;
    engine.dino.y = 175 - 36;
    engine.dino.vy = 0;
    engine.dino.isGrounded = true;
    engine.obstacles = [];
    engine.score = 0;
    engine.speed = 4.8;
    engine.obstacleTimer = 0;
    engine.gracePeriod = 45;
    engine.state = 'playing';
    setGameState('playing');
    setScore(0);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const W = 620;
    const H = 220;
    canvas.width = W;
    canvas.height = H;

    const GROUND_Y = 175;

    const spawnObstacle = () => {
      const isDouble = Math.random() > 0.55;
      const w = isDouble ? 32 : 18;
      const h = isDouble ? 34 : 32;
      engineRef.current.obstacles.push({
        x: W + 20,
        y: GROUND_Y - h,
        w,
        h,
        type: isDouble ? 'double' : 'single'
      });
    };

    const drawDino = (d, frame) => {
      ctx.fillStyle = '#1c1b18';

      // Body & Head
      ctx.fillRect(d.x + 10, d.y + 6, 16, 20); // body
      ctx.fillRect(d.x + 14, d.y, 16, 12);     // head
      ctx.fillRect(d.x + 22, d.y + 2, 8, 8);   // snout

      // Eye (Paper negative cutout)
      ctx.fillStyle = '#ede7d5';
      ctx.fillRect(d.x + 17, d.y + 3, 3, 3);

      // Back & Tail
      ctx.fillStyle = '#1c1b18';
      ctx.fillRect(d.x + 4, d.y + 12, 8, 12);
      ctx.fillRect(d.x, d.y + 16, 6, 8); // tail

      // Little arms
      ctx.fillRect(d.x + 24, d.y + 13, 6, 3);
      ctx.fillRect(d.x + 28, d.y + 15, 2, 4);

      // Running Legs animation
      if (d.isGrounded) {
        if (frame === 0) {
          ctx.fillRect(d.x + 11, d.y + 26, 4, 10);
          ctx.fillRect(d.x + 11, d.y + 34, 6, 2);
          ctx.fillRect(d.x + 20, d.y + 26, 4, 6);
        } else {
          ctx.fillRect(d.x + 11, d.y + 26, 4, 6);
          ctx.fillRect(d.x + 20, d.y + 26, 4, 10);
          ctx.fillRect(d.x + 20, d.y + 34, 6, 2);
        }
      } else {
        // Tucked jump legs
        ctx.fillRect(d.x + 12, d.y + 26, 4, 6);
        ctx.fillRect(d.x + 18, d.y + 26, 4, 6);
      }
    };

    const drawCactus = (obs) => {
      ctx.fillStyle = '#22201c';
      if (obs.type === 'single') {
        ctx.fillRect(obs.x + 6, obs.y, 6, obs.h);
        ctx.fillRect(obs.x, obs.y + 10, 6, 3);
        ctx.fillRect(obs.x, obs.y + 4, 3, 9);
        ctx.fillRect(obs.x + 12, obs.y + 14, 6, 3);
        ctx.fillRect(obs.x + 15, obs.y + 8, 3, 9);
      } else {
        ctx.fillRect(obs.x + 4, obs.y, 6, obs.h);
        ctx.fillRect(obs.x, obs.y + 10, 4, 3);
        ctx.fillRect(obs.x, obs.y + 6, 3, 7);
        ctx.fillRect(obs.x + 18, obs.y + 4, 6, obs.h - 4);
        ctx.fillRect(obs.x + 24, obs.y + 12, 6, 3);
        ctx.fillRect(obs.x + 27, obs.y + 8, 3, 7);
      }
    };

    const loop = () => {
      const engine = engineRef.current;
      ctx.clearRect(0, 0, W, H);

      // 1. Draw Clouds
      engine.clouds.forEach((c) => {
        if (engine.state === 'playing') {
          c.x -= c.speed;
          if (c.x < -50) c.x = W + Math.random() * 60;
        }
        ctx.fillStyle = 'rgba(28, 27, 24, 0.12)';
        ctx.fillRect(c.x, c.y, 36, 8);
        ctx.fillRect(c.x + 8, c.y - 6, 20, 6);
      });

      // 2. Torn Horizon Line
      ctx.strokeStyle = '#2b2823';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      for (let i = 0; i < W; i += 12) {
        const jitter = Math.sin((i + engine.groundOffset) * 0.08) * 1.2;
        ctx.lineTo(i, GROUND_Y + jitter);
      }
      ctx.lineTo(W, GROUND_Y);
      ctx.stroke();

      // Fiber texture dots
      ctx.fillStyle = 'rgba(43, 40, 35, 0.22)';
      for (let i = 0; i < W; i += 32) {
        const dotX = (i - (engine.groundOffset % 32) + W) % W;
        ctx.fillRect(dotX, GROUND_Y + 7, 3, 1.5);
      }

      // 3. Update & Draw Dino
      if (engine.state === 'playing') {
        engine.dino.vy += engine.dino.gravity;
        engine.dino.y += engine.dino.vy;

        if (engine.dino.y >= GROUND_Y - engine.dino.h) {
          engine.dino.y = GROUND_Y - engine.dino.h;
          engine.dino.vy = 0;
          engine.dino.isGrounded = true;
        }

        engine.dino.animTimer++;
        if (engine.dino.animTimer % 6 === 0) {
          engine.dino.legFrame = engine.dino.legFrame === 0 ? 1 : 0;
        }

        engine.groundOffset += engine.speed;
        engine.score += 0.15;
        const currentIntScore = Math.floor(engine.score);
        setScore(currentIntScore);

        if (currentIntScore > highScore) {
          setHighScore(currentIntScore);
          localStorage.setItem('__archival_dino_hi', currentIntScore.toString());
        }

        engine.speed = 4.8 + Math.min(5, currentIntScore * 0.007);

        if (engine.gracePeriod > 0) {
          engine.gracePeriod--;
        } else {
          engine.obstacleTimer++;
          if (engine.obstacleTimer > Math.max(55, 105 - Math.floor(engine.speed * 4))) {
            if (Math.random() > 0.3) {
              spawnObstacle();
              engine.obstacleTimer = 0;
            }
          }
        }
      }

      drawDino(engine.dino, engine.dino.legFrame);

      // 4. Update & Draw Obstacles
      for (let i = engine.obstacles.length - 1; i >= 0; i--) {
        const obs = engine.obstacles[i];
        if (engine.state === 'playing') {
          obs.x -= engine.speed;
        }
        drawCactus(obs);

        // Accurate Collision Check
        if (engine.state === 'playing') {
          const pad = 6;
          if (
            engine.dino.x + pad < obs.x + obs.w - pad &&
            engine.dino.x + engine.dino.w - pad > obs.x + pad &&
            engine.dino.y + pad < obs.y + obs.h &&
            engine.dino.y + engine.dino.h > obs.y + pad
          ) {
            engine.state = 'gameover';
            setGameState('gameover');
          }
        }

        if (obs.x < -60) {
          engine.obstacles.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    loop();

    const handleKey = (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        jump();
      }
    };

    window.addEventListener('keydown', handleKey);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('keydown', handleKey);
    };
  }, [highScore]);

  return (
    <div className="paper-dino-wrapper">
      {/* Game Header HUD */}
      <div className="dino-hud-row">
        <div className="dino-tagline">
          <Zap size={13} style={{ color: '#8a6230' }} />
          <span>ARCHIVAL PAPER RUNNER // OFFLINE MINI-GAME</span>
        </div>
        <div className="dino-scores">
          <span className="dino-hi">HI {String(highScore).padStart(5, '0')}</span>
          <span className="dino-current">{String(score).padStart(5, '0')}</span>
        </div>
      </div>

      {/* Interactive Game Canvas */}
      <div 
        className="dino-canvas-box"
        onClick={jump}
      >
        <canvas ref={canvasRef} className="dino-canvas" />

        {/* Overlay Prompts */}
        {gameState === 'idle' && (
          <div className="dino-overlay-prompt">
            <p className="dino-prompt-title">Press [SPACE], [↑], or Click to Jump</p>
            <span className="dino-prompt-sub">Run along the physical paper sheet</span>
          </div>
        )}

        {gameState === 'gameover' && (
          <div className="dino-overlay-prompt is-gameover">
            <p className="dino-gameover-title">INK SPLOTCH // GAME OVER</p>
            <button
              type="button"
              className="dino-restart-btn"
              onClick={(e) => {
                e.stopPropagation();
                resetGame();
              }}
            >
              <RotateCcw size={14} />
              <span>Try Again</span>
            </button>
          </div>
        )}
      </div>

      {/* Bottom Action Triggers */}
      <div className="dino-actions-row">
        <button
          type="button"
          className="dino-action-btn primary-reconnect"
          onClick={() => {
            onRetryConnection?.();
            retryFetch?.();
          }}
        >
          <RotateCcw size={14} />
          <span>Reconnect Database</span>
        </button>

        {isLive && (
          <div className="dino-live-badge">
            <CheckCircle2 size={13} color="#2e7d32" />
            <span>Database Connected</span>
          </div>
        )}

        <button
          type="button"
          className="dino-action-btn secondary-proceed"
          onClick={onProceedOffline}
        >
          <span>{isLive ? 'Unfold Portfolio →' : 'Open Monograph (Offline)'}</span>
          <Play size={13} />
        </button>
      </div>
    </div>
  );
};
