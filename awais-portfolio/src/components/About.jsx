
import React, { useRef, useEffect, useState } from 'react';
import {
  Brain,
  Eye,
  Bot,
  Code2,
  Database,
  Cpu,
  GraduationCap,
  Compass,
  CheckCircle,
  ShieldCheck,
  Workflow,
  Lightbulb
} from 'lucide-react';

function CountUp({ target, suffix = '' }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const ran = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !ran.current) {
        ran.current = true;

        const duration = 1200;
        const start = performance.now();

        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);

          setValue(
            Math.round(target * (1 - Math.pow(1 - p, 3)))
          );

          if (p < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
        io.disconnect();
      }
    }, { threshold: 0.3 });

    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  return <strong ref={ref}>{value}{suffix}</strong>;
}

const interests = [
  { icon: Brain, label: 'Machine Learning' },
  { icon: Eye, label: 'Computer Vision' },
  { icon: Bot, label: 'Agentic AI & LLMs' },
  { icon: Code2, label: 'Full-Stack Engineering' },
  { icon: Database, label: 'Data Science ' }
];


const pillars = [
  {
    icon: ShieldCheck,
    title: 'Intelligent & Reliable AI',
    desc: 'Developing machine learning models and computer vision solutions focused on accuracy, reliability and real-world impact.'
  },
  {
    icon: Workflow,
    title: 'AI-Powered Development',
    desc: 'Building complete applications by integrating Python, FastAPI, React and machine learning models into practical solutions.'
  },
  {
    icon: Lightbulb,
    title: 'Innovation & Learning',
    desc: 'Exploring deep learning, generative AI, multimodal systems and emerging technologies to solve complex challenges.'
  }
];

export default function About() {
  return (
    <section id="about" className="section-shell reveal-on-scroll">
      <div className="container">

        {/* Section Heading */}
        <div className="section-heading">
          <span className="eyebrow">ABOUT ME</span>
          <h2>More Than Just Code. Building Intelligent Solutions.</h2>
          <p className="section-desc">
            A Computer Engineering student passionate about Machine
            Learning, Artificial Intelligence and practical innovation.
          </p>
        </div>

        {/* Main About Layout */}
        <div className="about-layout">

          {/* Left Profile Column */}
          <aside className="about-panel">

            <div className="about-profile-card glass-panel">

              <div className="about-image-wrap">
                <img
                  src="/images/awais.jpg"
                  alt="Muhammad Awais"
                  width="320"
                  height="400"
                  loading="lazy"
                />

                <div className="about-edu-tag glass-panel">
                  <GraduationCap size={16} />
                  <span>BZU Computer Engineering '27</span>
                </div>
              </div>

              <div className="about-profile-info">
                <span className="about-status">
                  <span className="status-dot"></span>
                  AI & ML Enthusiast
                </span>

                <h3>Muhammad Awais</h3>

                <p>
                  Machine Learning Engineer | AI & Web Developer
                </p>

                <div className="about-profile-location">
                  <span>Multan, Pakistan</span>
                  <span>·</span>
                  <span>2023 – 2027</span>
                </div>
              </div>

            </div>

          </aside>

          {/* Right Content Column */}
          <div className="about-content">

            <div className="about-intro glass-panel">

              <span className="about-content-label">
                <Brain size={15} />
                MY BACKGROUND
              </span>

              <h3>
                Building Intelligent Solutions with
                <span> Machine Learning & AI.</span>
              </h3>


              <p className="about-lead">
                I am a Computer Engineering undergraduate at
                Bahauddin Zakariya University (2023–2027),
                based in Multan, Pakistan, passionate about
                Artificial Intelligence, Machine Learning,
                and building intelligent software solutions.
              </p>

              <p>
                My interests include Machine Learning, Computer
                Vision, predictive analytics, deep learning,
                and AI-powered applications. I enjoy developing
                practical solutions that address real-world
                challenges through intelligent technologies.
              </p>

              <div className="about-philosophy">
                <CheckCircle size={18} />

                <p>
                  <strong>My Engineering Philosophy:</strong>
                  Engineering intelligent solutions that combine
                  Artificial Intelligence, innovation and practical
                  problem-solving to transform complex challenges
                  into meaningful real-world impact.
                </p>

              </div>

            </div>

            {/* Areas of Interest */}
            <div className="about-interests">

              <div className="about-subheading">
                <Compass size={17} />
                <h3>Areas of Interest</h3>
              </div>

              <div className="interests-tags">
                {interests.map(({ icon: Icon, label }) => (
                  <span key={label} className="interest-tag">
                    <Icon size={15} />
                    {label}
                  </span>
                ))}
              </div>

            </div>

            {/* Engineering Pillars */}
            <div className="about-pillars-grid">

              {pillars.map((pillar) => {
                const Icon = pillar.icon;

                return (
                  <div
                    key={pillar.title}
                    className="pillar-card glass-panel"
                  >
                    <div className="pillar-icon-wrap">
                      <Icon size={19} />
                    </div>

                    <h4>{pillar.title}</h4>

                    <p>{pillar.desc}</p>
                  </div>
                );
              })}

            </div>

            {/* Statistics */}
            <div className="about-stats">

              <div className="stat-card glass-panel">
                <CountUp target={10} suffix="+" />
                <span>AI Projects</span>
              </div>

              <div className="stat-card glass-panel">
                <CountUp target={2} suffix="+" />
                <span>Years of Building</span>
              </div>

              <div className="stat-card glass-panel">
                <CountUp target={15} suffix="+" />
                <span>Tools & Frameworks</span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
