import { useState, useRef, useCallback } from 'react';

/**
 * Swipe gesture hook for mobile card interactions
 */
export const useSwipe = ({ onSwipeLeft, onSwipeRight, threshold = 80 }) => {
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [swiping, setSwiping] = useState(false);
  const startX = useRef(0);
  const startY = useRef(0);
  const isHorizontal = useRef(null);

  const onTouchStart = useCallback((e) => {
    startX.current = e.touches[0].clientX;
    startY.current = e.touches[0].clientY;
    isHorizontal.current = null;
    setSwiping(true);
  }, []);

  const onTouchMove = useCallback((e) => {
    if (!swiping) return;

    const diffX = e.touches[0].clientX - startX.current;
    const diffY = e.touches[0].clientY - startY.current;

    // Determine direction on first significant move
    if (isHorizontal.current === null) {
      if (Math.abs(diffX) > 5 || Math.abs(diffY) > 5) {
        isHorizontal.current = Math.abs(diffX) > Math.abs(diffY);
      }
      return;
    }

    if (!isHorizontal.current) return;

    e.preventDefault();
    setSwipeOffset(diffX);
  }, [swiping]);

  const onTouchEnd = useCallback(() => {
    if (swipeOffset > threshold && onSwipeRight) {
      onSwipeRight();
    } else if (swipeOffset < -threshold && onSwipeLeft) {
      onSwipeLeft();
    }

    setSwipeOffset(0);
    setSwiping(false);
    isHorizontal.current = null;
  }, [swipeOffset, threshold, onSwipeLeft, onSwipeRight]);

  const swipeDirection = swipeOffset > 30 ? 'right' : swipeOffset < -30 ? 'left' : null;

  return {
    swipeOffset,
    swiping,
    swipeDirection,
    handlers: {
      onTouchStart,
      onTouchMove,
      onTouchEnd,
    },
  };
};
