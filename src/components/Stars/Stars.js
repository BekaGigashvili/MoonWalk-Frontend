import React, { useRef, useEffect } from 'react';

const Stars = ({ count = 300, buttonClicked, onSpeedChange }) => {
  const canvasRef = useRef(null);
  const starsRef = useRef([]);
  const frameCount = useRef(0);
  const buttonClickedRef = useRef(buttonClicked);
  const maxSpeed = 15;
  const speedRef = useRef(0);
  const onSpeedChangeRef = useRef(onSpeedChange); // store callback in a ref

  // Keep buttonClickedRef updated
  useEffect(() => {
    buttonClickedRef.current = buttonClicked;
  }, [buttonClicked]);

  // Keep onSpeedChangeRef updated with latest prop
  useEffect(() => {
    onSpeedChangeRef.current = onSpeedChange;
  }, [onSpeedChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    const centerX = width / 2;
    const centerY = height / 2;
    let times = 1;
    let accelerating = true;
    const trailLength = 15;

    // Initialize stars once
    starsRef.current = Array.from({ length: count }, () => {
      const x = centerX + (Math.random() - 0.5) * width;
      const y = centerY + (Math.random() - 0.5) * height;
      return {
        x,
        y,
        size: Math.random() + 0.1,
        phase: Math.random() * Math.PI * 2,
        history: Array(trailLength).fill({ x, y }),
      };
    });

    let animationFrameId;

    const draw = () => {
      frameCount.current++;

      // Clear background
      ctx.fillStyle = 'black';
      ctx.fillRect(0, 0, width, height);

      starsRef.current.forEach((star) => {
        if (buttonClickedRef.current) {
          const dx = star.x - centerX;
          const dy = star.y - centerY;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const dirX = dx / dist;
          const dirY = dy / dist;

          star.x += dirX * speedRef.current;
          star.y += dirY * speedRef.current;

          // Acceleration & deceleration
          if (accelerating) {
            speedRef.current += 0.00003 * times * times;
            if (speedRef.current >= maxSpeed) {
              speedRef.current = maxSpeed;
              accelerating = false;
            }
          } else {
            speedRef.current -= 0.001;
            if (speedRef.current <= 0) {
              speedRef.current = 0;
              buttonClickedRef.current = false;
            }
          }

          // Call the latest onSpeedChange without re-running effect
          onSpeedChangeRef.current(speedRef.current);

          if (times < 2) {
            times += 0.0005;
          }

          // Reset if trail is out of bounds
          const trailOutOfBounds = star.history.every(pos =>
            pos.x < -trailLength ||
            pos.x > width + trailLength ||
            pos.y < -trailLength ||
            pos.y > height + trailLength
          );

          if (trailOutOfBounds) {
            star.x = centerX + (Math.random() - 0.5) * window.innerWidth / 2;
            star.y = centerY + (Math.random() - 0.5) * window.innerHeight / 2;
            star.history = Array(trailLength).fill({ x: star.x, y: star.y });
          }
        }

        // Add position to history
        star.history.push({ x: star.x, y: star.y });
        if (star.history.length > trailLength) {
          star.history.shift();
        }

        // Draw trail
        ctx.beginPath();
        for (let i = 0; i < star.history.length - 1; i++) {
          const pos = star.history[i];
          const nextPos = star.history[i + 1];
          const opacity = (i / star.history.length) * (buttonClickedRef.current ? 1 : (0.5 + 0.5 * Math.sin(frameCount.current * 0.05 + star.phase)));
          ctx.strokeStyle = `rgba(255, 255, 255, ${opacity.toFixed(3)})`;
          ctx.lineWidth = star.size;
          ctx.moveTo(pos.x, pos.y);
          ctx.lineTo(nextPos.x, nextPos.y);
        }
        ctx.stroke();

        // Draw star dot
        const lastPos = star.history[star.history.length - 1];
        const starOpacity = buttonClickedRef.current ? 1 : 0.5 + 0.5 * Math.sin(frameCount.current * 0.05 + star.phase);
        ctx.beginPath();
        ctx.arc(lastPos.x, lastPos.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${starOpacity.toFixed(3)})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [count]); // no onSpeedChange here

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        backgroundColor: 'black',
        overflow:'hidden'
      }}
    />
  );
};

export default Stars;
