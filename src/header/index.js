import React, { useState, useEffect } from "react";
import { VscGrabber, VscClose } from "react-icons/vsc";
import { 
  FaHome, 
  FaFolderOpen, 
  FaUser, 
  FaEnvelope,
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaGlobe,
  FaFileAlt
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { logotext, socialprofils } from "../content_option";
import Themetoggle from "../components/themetoggle";

const Headermain = () => {
  const [isActive, setActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleToggle = () => {
    setActive(!isActive);
    if (!isActive) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <>
      <header className={`site__header ${scrolled ? 'header__scrolled' : ''}`}>
        <div className="header__container">
          <Link className="nav_ac" to="/">
            <span className="logo__text">{logotext}</span>
          </Link>
          
          <div className="header__right">
            <Themetoggle />
            <button className="menu__button" onClick={handleToggle}>
              {isActive ? <VscClose /> : <VscGrabber />}
            </button>
          </div>
        </div>

        {/* Full Screen Menu */}
        <div className={`site__navigation ${isActive ? "menu__opend" : ""}`}>
          <div className="bg__menu"></div>
          <div className="menu__wrapper">
            <div className="menu__container">
              <ul className="the_menu">
                <li className="menu_item">
                  <Link onClick={handleToggle} to="/" className="menu__link">
                    <span className="menu__icon"><FaHome /></span>
                    <span className="menu__text">Home</span>
                  </Link>
                </li>
                <li className="menu_item">
                  <Link onClick={handleToggle} to="/portfolio" className="menu__link">
                    <span className="menu__icon"><FaFolderOpen /></span>
                    <span className="menu__text">Portfolio</span>
                  </Link>
                </li>
                <li className="menu_item">
                  <Link onClick={handleToggle} to="/about" className="menu__link">
                    <span className="menu__icon"><FaUser /></span>
                    <span className="menu__text">About</span>
                  </Link>
                </li>
                <li className="menu_item">
                  <Link onClick={handleToggle} to="/cv" className="menu__link">
                    <span className="menu__icon"><FaFileAlt /></span>
                    <span className="menu__text">Resume</span>
                  </Link>
                </li>
                <li className="menu_item">
                  <Link onClick={handleToggle} to="/contact" className="menu__link">
                    <span className="menu__icon"><FaEnvelope /></span>
                    <span className="menu__text">Contact</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="menu_footer">
            <div className="menu__social">
              <a href={socialprofils.facebook} target="_blank" rel="noopener noreferrer" className="social__link">
                <FaFacebookF />
              </a>
              <a href={socialprofils.github} target="_blank" rel="noopener noreferrer" className="social__link">
                <FaGithub />
              </a>
              <a href={socialprofils.linkedin} target="_blank" rel="noopener noreferrer" className="social__link">
                <FaLinkedinIn />
              </a>
              <a href={socialprofils.portfolio} target="_blank" rel="noopener noreferrer" className="social__link">
                <FaGlobe />
              </a>
            </div>
            <div className="menu__divider"></div>
            <p className="copyright">© {logotext}</p>
          </div>
        </div>
      </header>

      <style>{`
        /* ===== HEADER ===== */
        .site__header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 0.8rem 2rem;
          background: var(--bg-color);
          border-bottom: 1px solid var(--border-color);
          transition: all 0.3s ease;
        }

        .header__scrolled {
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }

        .header__container {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        /* ===== LOGO ===== */
        .nav_ac {
          display: flex;
          align-items: center;
          text-decoration: none;
          padding: 5px 0;
          position: relative;
          z-index: 1000;
        }

        .logo__text {
          font-size: 1.3rem;
          font-weight: 700;
          font-family: 'Marcellus', serif;
          color: var(--text-color);
          letter-spacing: 1px;
          transition: color 0.3s ease;
        }

        .logo__text:hover {
          color: #60a5fa;
        }

        /* ===== HEADER RIGHT ===== */
        .header__right {
          display: flex;
          align-items: center;
          gap: 12px;
          position: relative;
          z-index: 1000;
        }

        /* ===== MENU BUTTON ===== */
        .menu__button {
          background: transparent;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 8px 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 42px;
          min-height: 42px;
          color: var(--text-color);
        }

        .menu__button:hover {
          border-color: #60a5fa;
          background: rgba(59, 130, 246, 0.05);
        }

        .menu__button svg {
          width: 1.5rem;
          height: 1.5rem;
          transition: all 0.3s ease;
        }

        .menu__button:hover svg {
          color: #60a5fa;
        }

        /* ===== FULL SCREEN NAVIGATION ===== */
        .site__navigation {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          z-index: 9999;
          visibility: hidden;
          pointer-events: none;
          overflow: hidden;
        }

        .menu__opend {
          visibility: visible !important;
          pointer-events: all !important;
        }

        .bg__menu {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: var(--bg-color);
          transform: translateY(-100%);
          transition: transform 0.5s cubic-bezier(0.76, 0, 0.24, 1);
        }

        .menu__opend .bg__menu {
          transform: translateY(0);
        }

        .menu__wrapper {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 80px 0 120px 0;
          overflow-y: auto;
        }

        .menu__container {
          width: 100%;
          max-width: 600px;
          padding: 0 2rem;
        }

        .the_menu {
          list-style: none;
          padding: 0;
          margin: 0;
          text-align: center;
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.5s ease 0.1s;
        }

        .menu__opend .the_menu {
          opacity: 1;
          transform: translateY(0);
        }

        .menu_item {
          margin: 10px 0;
          opacity: 0;
          transform: translateX(-20px);
          transition: all 0.4s ease;
        }

        .menu__opend .menu_item {
          opacity: 1;
          transform: translateX(0);
        }

        .menu__opend .menu_item:nth-child(1) { transition-delay: 0.05s; }
        .menu__opend .menu_item:nth-child(2) { transition-delay: 0.1s; }
        .menu__opend .menu_item:nth-child(3) { transition-delay: 0.15s; }
        .menu__opend .menu_item:nth-child(4) { transition-delay: 0.2s; }
        .menu__opend .menu_item:nth-child(5) { transition-delay: 0.25s; }

        .menu__link {
          display: inline-flex;
          align-items: center;
          gap: 16px;
          padding: 12px 24px;
          color: var(--text-color);
          text-decoration: none;
          font-size: 2rem;
          font-weight: 500;
          font-family: 'Marcellus', serif;
          border-radius: 12px;
          transition: all 0.3s ease;
          position: relative;
        }

        .menu__link:hover {
          color: #60a5fa;
          background: rgba(59, 130, 246, 0.05);
          transform: translateX(8px);
        }

        .menu__link .menu__icon {
          font-size: 1.4rem;
          color: #60a5fa;
          opacity: 0.7;
          transition: all 0.3s ease;
        }

        .menu__link:hover .menu__icon {
          opacity: 1;
          transform: scale(1.1);
        }

        /* ===== MENU FOOTER ===== */
        .menu_footer {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 20px 2rem;
          background: var(--bg-color);
          border-top: 1px solid var(--border-color);
          text-align: center;
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.5s ease 0.2s;
        }

        .menu__opend .menu_footer {
          opacity: 1;
          transform: translateY(0);
        }

        .menu__social {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-bottom: 10px;
        }

        .social__link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: var(--bg-color);
          border: 1px solid var(--border-color);
          color: var(--text-color);
          font-size: 1rem;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .social__link:hover {
          background: rgba(59, 130, 246, 0.05);
          border-color: #60a5fa;
          color: #60a5fa;
          transform: translateY(-3px);
        }

        .menu__divider {
          width: 40px;
          height: 1px;
          margin: 10px auto;
          background: var(--border-color);
        }

        .copyright {
          color: var(--text-color);
          opacity: 0.4;
          font-size: 0.8rem;
          margin: 0;
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 768px) {
          .site__header {
            padding: 0.5rem 1rem;
          }
          .logo__text {
            font-size: 1.1rem;
          }
          .menu__link {
            font-size: 1.6rem;
            padding: 10px 20px;
          }
          .menu__link .menu__icon {
            font-size: 1.2rem;
          }
          .menu__button {
            min-width: 38px;
            min-height: 38px;
          }
          .menu__button svg {
            width: 1.3rem;
            height: 1.3rem;
          }
          .menu__wrapper {
            padding: 60px 0 100px 0;
          }
        }

        @media (max-width: 576px) {
          .site__header {
            padding: 0.4rem 0.8rem;
          }
          .logo__text {
            font-size: 0.95rem;
          }
          .menu__link {
            font-size: 1.3rem;
            padding: 8px 16px;
            gap: 12px;
          }
          .menu__link .menu__icon {
            font-size: 1rem;
          }
          .menu__button {
            min-width: 34px;
            min-height: 34px;
            padding: 6px 8px;
          }
          .menu__button svg {
            width: 1.1rem;
            height: 1.1rem;
          }
          .menu__wrapper {
            padding: 50px 0 80px 0;
          }
          .social__link {
            width: 36px;
            height: 36px;
            font-size: 0.85rem;
          }
        }
      `}</style>
    </>
  );
};

export default Headermain;