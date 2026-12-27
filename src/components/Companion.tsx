import React, { useEffect, useState } from 'react';
import { COMPANION_QUOTES } from '../data/portfolioData';
import { sfx } from '../utils/sound';

export const Companion: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [bubbleOpen, setBubbleOpen] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.45);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!bubbleOpen) return;
    const t = window.setTimeout(() => setBubbleOpen(false), 4500);
    return () => window.clearTimeout(t);
  }, [bubbleOpen, quoteIdx]);

  const handlePoke = () => {
    sfx.playSnap();
    if (!bubbleOpen) {
      setBubbleOpen(true);
    } else {
      setQuoteIdx((prev) => (prev + 1) % COMPANION_QUOTES.length);
    }
  };

  return (
    <div className={`companion${visible ? ' is-on' : ''}`}>
      {bubbleOpen && (
        <div className="bubble companion__bubble" role="status">
          <p>“{COMPANION_QUOTES[quoteIdx]}”</p>
        </div>
      )}
      <button
        type="button"
        className="companion__btn magnetic-target"
        aria-label="Cycle Kunj studio note"
        onClick={handlePoke}
      >
        <img src="/assets/kunj-portrait.png" alt="Mini Kunj Avatar" />
      </button>
    </div>
  );
};
