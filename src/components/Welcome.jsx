// src/components/Welcome.jsx
import { useState, useEffect } from 'react';
import '../assets/css/style.css';

const Welcome = ({ setShowWelcome }) => {
  const text = "ようこそ矢野植物店";
  const [displayed, setDisplayed] = useState("");
  const [fade, setFade] = useState(false);

  useEffect(() => {
    let i = 0;
    const typing = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i === text.length) clearInterval(typing);
    }, 100);

    // フェードアウト開始までのタイマー
    const fadeTimer = setTimeout(() => setFade(true), 2500);
    // Welcome非表示切り替えタイマー
    const hideTimer = setTimeout(() => setShowWelcome(false), 3000);

    return () => {
      clearInterval(typing);
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [setShowWelcome]);

  return (
    <div className={`welcome-container ${fade ? 'fade-out' : ''}`}>
      <div className="welcome-screen">
        <p className="welcome-text">
          {displayed}
          <span className="cursor">_</span>
        </p>
      </div>
    </div>
  );
};

export default Welcome;
