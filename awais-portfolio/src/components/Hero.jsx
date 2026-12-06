import React, { useEffect, useState } from 'react';
import { Download, ArrowRight, Sparkles, Brain, Cpu, Database, Network } from 'lucide-react';

const phrases = [
  'Machine Learning Developer',
  'Artificial Intelligence Enthusiast',
  'Computer Vision Developer',
  'AI Application Developer',
  'Full-Stack Developer'
];
export default function Hero() {
  const [typingText, setTypingText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    let charIndex = 0;
    let deleting = false;
    let timer;
    const current = phrases[phraseIndex];

    const tick = () => {
      if (!deleting) {
        charIndex += 1;
        setTypingText(current.slice(0, charIndex));
        if (charIndex >= current.length) {
          deleting = true;
          timer = setTimeout(tick, 1800);
          return;
        }
      } else {
        charIndex -= 1;
        setTypingText(current.slice(0, charIndex));
        if (charIndex <= 0) {
          deleting = false;
          setPhraseIndex(prev => (prev + 1) % phrases.length);
          timer = setTimeout(tick, 350);
          return;
        }
      }
      timer = setTimeout(tick, deleting ? 35 : 80);
    };

    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [phraseIndex]);

  return (
    <section id="home" className="hero">
      <div className="hero-bg-grid" aria-hidden="true"></div>
      <div className="hero-orb orb-one" aria-hidden="true"></div>
      <div className="hero-orb orb-two" aria-hidden="true"></div>
      <div className="hero-orb orb-three" aria-hidden="true"></div>

      <div className="container hero-shell">
        <div className="hero-copy">
          <div className="status-pill">
            <span className="status-dot"></span>
            Available for AI &amp; ML Opportunities
          </div>

          <span className="eyebrow">Hello, I am</span>
          <h1 className="hero-title">Muhammad<br />Awais</h1>

          <div className="typing-line" aria-live="polite" aria-label={`Role: ${typingText}`}>
            <span className="typing-prefix">Specialized in&nbsp;</span>
            <span className="typing-text">{typingText}</span>
            <span className="cursor" aria-hidden="true">|</span>
          </div>

          <p className="lead">
            I am a Computer Engineering student passionate about
            Artificial Intelligence, Machine Learning and Computer
            Vision. I build intelligent applications and practical
            software solutions using Python, modern AI frameworks
            and full-stack technologies.
          </p>

          <div className="hero-actions">
            <a className="primary-button" href="/resume.pdf" target="_blank" rel="noreferrer">
              <Download size={18} /> Download Resume
            </a>
            <a className="secondary-button" href="#projects">
              View Featured Work <ArrowRight size={18} />
            </a>
          </div>

          <div className="social-row">
            <a href="https://github.com/awaiskhan123-bot" target="_blank" rel="noreferrer" aria-label="GitHub profile">
              <i className="fa-brands fa-github" aria-hidden="true"></i>
            </a>
            <a href="https://www.linkedin.com/in/awais-arifdi-50b015398" target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
              <i className="fa-brands fa-linkedin-in" aria-hidden="true"></i>
            </a>
            <a href="mailto:awaisafridi810@gmail.com" aria-label="Send direct email">
              <i className="fa-solid fa-envelope" aria-hidden="true"></i>
            </a>
          </div>

          <div className="hero-metrics">
            <div className="metric-card glass-panel">
              <strong>10+</strong>
              <span>Shipped Projects</span>
            </div>
            <div className="metric-card glass-panel">
              <strong>2+ yrs</strong>
              <span>Applied Engineering</span>
            </div>
            <div className="metric-card glass-panel">
              <strong>15+</strong>
              <span>Core Technologies</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="profile-frame">
            <div className="glow-ring" aria-hidden="true"></div>
            <img src="/images/awais.jpg" alt="Muhammad Awais — Machine Learning Engineer" width="400" height="400" />

            {/* Floating Floating AI Technology Cards */}
            <div className="floating-badge badge-top-left glass-panel" aria-hidden="true">
              <Brain size={16} className="badge-icon-purple" />
              <span>Deep Learning &amp; CNNs</span>
            </div>

            <div className="floating-badge badge-bottom-right glass-panel" aria-hidden="true">
              <Cpu size={16} className="badge-icon-cyan" />
              <span>FastAPI &amp; REST Microservices</span>
            </div>
          </div>

          <div className="hero-tech-badges" aria-hidden="true">
            <span className="tech-badge"><i className="fa-brands fa-python"></i> Python</span>
            <span className="tech-badge"><Network size={14} /> TensorFlow</span>
            <span className="tech-badge"><Cpu size={14} /> FastAPI</span>
            <span className="tech-badge"><i className="fa-brands fa-react"></i> React</span>
            <span className="tech-badge"><Database size={14} /> OpenCV</span>
          </div>
        </div>
      </div>
    </section>
  );
}
