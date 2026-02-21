import { RefObject, useEffect } from "react";
import { MotionOptions } from "./types";

export const useBouncingMotion = (
  ballRef: RefObject<HTMLDivElement | null>,
  containerRef: RefObject<HTMLDivElement | null>,
  options: MotionOptions = {}
) => {
  useEffect(() => {
    const ball = ballRef.current;
    const container = containerRef.current;
    if (!ball || !container) return;

    let x = options.startX ?? 50;
    let y = options.startY ?? 50;

    // Set dx/dy depending on options
    let dx = options.onlyVertical ? 0 : options.velocityX ?? 1;
    let dy = options.velocityY ?? 1;

    const animate = () => {
      if (!ball || !container) return;

      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;
      const ballWidth = ball.offsetWidth;
      const ballHeight = ball.offsetHeight;

      // Horizontal bounce only if allowed
      if (!options.onlyVertical) {
        if (x <= 0 || x + ballWidth >= containerWidth) dx = -dx;
      }

      // Vertical bounce always
      if (y <= 0 || y + ballHeight >= containerHeight) dy = -dy;

      x += dx;
      y += dy;

      ball.style.transform = `translate(${x}px, ${y}px)`;

      requestAnimationFrame(animate);
    };

    animate();
  }, [
    ballRef,
    containerRef,
    options.startX,
    options.startY,
    options.velocityX,
    options.velocityY,
    options.onlyVertical,
  ]);
};
