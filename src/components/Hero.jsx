import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [text1, setText1] = useState("");
  const [text2, setText2] = useState("");
  const [showCursor1, setShowCursor1] = useState(true);
  
  const fullText1 = "It's nice to";
  const fullText2 = "meet you.";

  useEffect(() => {
    let i = 0;
    let j = 0;

    const type2 = () => {
      if (j < fullText2.length) {
        setText2(fullText2.substring(0, j + 1));
        j++;
        setTimeout(type2, 100);
      }
    };

    const type1 = () => {
      if (i < fullText1.length) {
        setText1(fullText1.substring(0, i + 1));
        i++;
        setTimeout(type1, 100);
      } else {
        setShowCursor1(false);
        setTimeout(type2, 100);
      }
    };

    const timer = setTimeout(type1, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <header className="header">
      <div className="container d-flex align-items-center justify-content-center">
        <div className="header-content text-center reveal-on-scroll in-view">
          <p className="header-eyebrow">Welcome to our Studio!</p>
          <h2>
            <span className="type-text">{text1}</span>
            {showCursor1 && <span className="type-cursor">|</span>}
            <br />
            <em>
              <span className="type-text-2">{text2}</span>
              {!showCursor1 && <span className="type-cursor-2">|</span>}
            </em>
          </h2>
          <button type="button" className="btn btn-primary mt-3">Tell me More</button>
        </div>
      </div>
    </header>
  );
};

export default Hero;
