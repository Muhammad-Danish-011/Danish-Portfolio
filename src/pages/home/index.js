import React from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Typewriter from "typewriter-effect";
import { introdata, meta } from "../../content_option";
import { Link } from "react-router-dom";
import ElasticIdCard from "./ElasticIdCard";

export const Home = () => {
  return (
    <HelmetProvider>
      <section id="home" className="home-section">
        <Helmet>
          <meta charSet="utf-8" />
          <title>{meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <div className="home-container">
          {/* ==================== LEFT: Content ==================== */}
          <div className="home-content">
            <span className="home-greeting">Welcome to my portfolio</span>

            <h2 className="home-title">{introdata.title}</h2>

            <h1 className="home-typewriter">
              <Typewriter
                options={{
                  strings: [
                    introdata.animated.first,
                    introdata.animated.second,
                    introdata.animated.third,
                  ],
                  autoStart: true,
                  loop: true,
                  deleteSpeed: 10,
                  delay: 50,
                }}
              />
            </h1>

            <p className="home-description">{introdata.description}</p>

            <div className="home-buttons">
              <Link to="/portfolio" className="btn-primary">
                <i className="fas fa-folder-open"></i>
                My Portfolio
              </Link>
              <Link to="/contact" className="btn-secondary">
                <i className="fas fa-paper-plane"></i>
                Contact Me
              </Link>
            </div>

            <div className="home-tech-stack">
              <span className="tech-label">Tech Stack:</span>
              <div className="tech-tags">
                <span className="tech-tag">.NET</span>
                <span className="tech-tag">Next.js</span>
                <span className="tech-tag">React</span>
                <span className="tech-tag">Azure</span>
                <span className="tech-tag">TypeScript</span>
                <span className="tech-tag">SQL</span>
              </div>
            </div>
          </div>

          {/* ==================== RIGHT: Elastic ID Card ==================== */}
          <div className="home-id-card">
            <ElasticIdCard />
          </div>
        </div>

        {/* ==================== Floating Stats ==================== */}
        <div className="floating-stats">
          <div className="stat-card">
            <span className="stat-number">3+</span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">15+</span>
            <span className="stat-label">Projects</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">9</span>
            <span className="stat-label">Live Deployments</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">Azure</span>
            <span className="stat-label">Cloud Expert</span>
          </div>
        </div>
      </section>

      <style>{`
        .home-section {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 0 4rem;              /* ✅ top/bottom 0, card se attach */
          position: relative;
          overflow: hidden;
          /* ✅ Dark bg taake card match kare */
          background: radial-gradient(
            ellipse at 70% 20%,
            rgba(30, 41, 59, 0.4) 0%,
            transparent 60%
          );
        }

        /* Ambient glows */
        .home-section::before {
          content: '';
          position: absolute;
          width: 700px;
          height: 700px;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.12), transparent 70%);
          top: -250px;
          right: -200px;
          border-radius: 50%;
          pointer-events: none;
        }

        .home-section::after {
          content: '';
          position: absolute;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(139, 92, 246, 0.1), transparent 70%);
          bottom: -150px;
          left: -150px;
          border-radius: 50%;
          pointer-events: none;
        }

        /* ✅ MAIN FLEX — content left, card right */
        .home-container {
          display: flex;
          align-items: flex-start;      /* ✅ top align */
          justify-content: space-between;
          gap: 3rem;
          max-width: 1500px;
          margin: 0 auto;
          width: 100%;
          position: relative;
          z-index: 1;
          padding-top: 2rem;
        }

        /* ==================== LEFT CONTENT ==================== */
        .home-content {
          flex: 1 1 55%;                 /* ✅ controlled width */
          max-width: 720px;
          padding-top: 2rem;
          min-width: 0;
        }

        .home-greeting {
          display: inline-block;
          background: rgba(59, 130, 246, 0.1);
          color: #60a5fa;
          padding: 0.4rem 1.2rem;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 500;
          margin-bottom: 1.2rem;
          border: 1px solid rgba(59, 130, 246, 0.2);
          animation: fadeIn 0.8s ease;
        }

        .home-title {
          font-size: 2rem;
          font-weight: 500;
          color: var(--text-color);
          opacity: 0.85;
          margin-bottom: 0.5rem;
        }

        .home-typewriter {
          font-size: 3rem;
          font-weight: 700;
          min-height: 4.5rem;
          margin-bottom: 1.2rem;
          background: linear-gradient(135deg, #60a5fa, #a78bfa, #f472b6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .home-description {
          color: var(--text-color);
          opacity: 0.7;
          font-size: 1.05rem;
          line-height: 1.75;
          max-width: 620px;
          margin-bottom: 2rem;
        }

        /* Buttons */
        .home-buttons {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 2rem;
        }

        .btn-primary,
        .btn-secondary {
          padding: 0.8rem 2.2rem;
          border-radius: 10px;
          font-size: 1rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
        }

        .btn-primary {
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          color: #fff;
          border: none;
          box-shadow: 0 4px 15px rgba(59, 130, 246, 0.3);
        }

        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 30px rgba(59, 130, 246, 0.5);
          color: #fff;
        }

        .btn-secondary {
          background: transparent;
          color: var(--text-color);
          border: 1px solid rgba(255, 255, 255, 0.15);
        }

        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.05);
          transform: translateY(-3px);
          border-color: rgba(59, 130, 246, 0.4);
          color: var(--text-color);
        }

        /* Tech Stack */
        .home-tech-stack {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .tech-label {
          color: var(--text-color);
          opacity: 0.5;
          font-size: 0.875rem;
          font-weight: 500;
        }

        .tech-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
        }

        .tech-tag {
          background: rgba(59, 130, 246, 0.08);
          color: #60a5fa;
          padding: 0.3rem 0.9rem;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 500;
          border: 1px solid rgba(59, 130, 246, 0.15);
          transition: all 0.3s ease;
        }

        .tech-tag:hover {
          background: rgba(59, 130, 246, 0.15);
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(59, 130, 246, 0.2);
        }

        /* ==================== RIGHT: ID CARD ==================== */
        .home-id-card {
          flex: 0 0 420px;                /* ✅ fixed width */
          position: relative;
          display: flex;
          justify-content: center;
          align-items: flex-start;        /* ✅ top align — lanyard top se nikle */
          padding-top: 0;
          margin-top: -1rem;              /* ✅ lanyard top edge se attach feel */
          background: transparent;
        }

        /* ==================== STATS ==================== */
        .floating-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          max-width: 1000px;
          margin: 3rem auto 2rem;         /* ✅ bottom margin */
          width: 100%;
          position: relative;
          z-index: 1;
        }

        .stat-card {
          background: var(--bg-color);
          padding: 1.5rem;
          border-radius: 12px;
          text-align: center;
          border: 1px solid rgba(255, 255, 255, 0.06);
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .stat-card:hover {
          transform: translateY(-8px);
          border-color: rgba(59, 130, 246, 0.3);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .stat-number {
          display: block;
          font-size: 2.2rem;
          font-weight: 700;
          background: linear-gradient(135deg, #60a5fa, #a78bfa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.25rem;
        }

        .stat-label {
          color: var(--text-color);
          opacity: 0.6;
          font-size: 0.875rem;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* ==================== RESPONSIVE ==================== */
        @media (max-width: 1300px) {
          .home-container {
            gap: 2rem;
          }
          .home-id-card {
            flex: 0 0 380px;
          }
        }

        @media (max-width: 1100px) {
          .home-id-card {
            flex: 0 0 340px;
          }
          .home-typewriter {
            font-size: 2.5rem;
          }
        }

        @media (max-width: 992px) {
          .home-section {
            padding: 0 2rem;
          }

          .home-container {
            flex-direction: column-reverse;
            text-align: center;
            gap: 3rem;
            padding-top: 4rem;
          }

          .home-content {
            max-width: 100%;
            padding-top: 0;
          }

          .home-description {
            margin-left: auto;
            margin-right: auto;
          }

          .home-buttons,
          .home-tech-stack {
            justify-content: center;
          }

          .home-id-card {
            flex: 0 0 auto;
            width: 100%;
            max-width: 400px;
            margin: 0 auto -1rem auto;
          }

          .floating-stats {
            grid-template-columns: repeat(2, 1fr);
          }

          .home-typewriter {
            font-size: 2.2rem;
          }
        }

        @media (max-width: 576px) {
          .home-section {
            padding: 0 1.25rem;
          }

          .home-container {
            padding-top: 3rem;
          }

          .home-title {
            font-size: 1.4rem;
          }

          .home-typewriter {
            font-size: 1.6rem;
            min-height: 3rem;
          }

          .home-id-card {
            max-width: 320px;
          }

          .floating-stats {
            grid-template-columns: 1fr 1fr;
            gap: 0.75rem;
            margin-top: 2rem;
          }

          .stat-card {
            padding: 1rem;
          }

          .stat-number {
            font-size: 1.5rem;
          }

          .home-buttons {
            flex-direction: column;
            align-items: center;
          }

          .btn-primary,
          .btn-secondary {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </HelmetProvider>
  );
};