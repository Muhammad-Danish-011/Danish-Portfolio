import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useAnimationFrame,
} from "framer-motion";
import "./ElasticIdCard.css";

export default function ElasticIdCard() {
  const containerRef = useRef(null);
  const cardRef = useRef(null);

  const [isFlipped, setIsFlipped] = useState(false);
  const [stageSize, setStageSize] = useState({ width: 1000, height: 700 });
  const [lanyardPath, setLanyardPath] = useState("");
  const [clipPos, setClipPos] = useState({ x: 0, y: 0 });

  const dragging = useRef(false);
  const pointerId = useRef(null);
  const grabOffset = useRef({ x: 0, y: 0 });

  const boundsRef = useRef({
    centerX: 0,
    restY: 320,
    cardHeight: 440,
  });

  /* Target position (pointer controlled) */
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(320);

  /* A slightly under-damped spring gives a believable lanyard bounce. */
  const cardX = useSpring(targetX, {
    stiffness: 145,
    damping: 17,
    mass: 0.9,
  });

  const cardY = useSpring(targetY, {
    stiffness: 145,
    damping: 17,
    mass: 0.9,
  });

  const restX = useMotionValue(0);
  const restY = useMotionValue(320);

  const dx = useTransform([cardX, restX], ([x, rx]) => x - rx);
  const dy = useTransform([cardY, restY], ([y, ry]) => y - ry);

  const rotateX = useTransform(
    dy,
    [-260, -100, 0, 100, 260],
    [18, 7, 0, -7, -18]
  );

  const rotateY = useTransform(
    dx,
    [-300, -100, 0, 100, 300],
    [-25, -9, 0, 9, 25]
  );

  /* The badge rolls with the pull, then settles back naturally. */
  const rotateZ = useTransform(
    dx,
    [-360, -180, 0, 180, 360],
    [-32, -16, 0, 16, 32]
  );

  /* Keep the card and lanyard aligned at every screen size. */
  useEffect(() => {
    const updatePosition = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const cardHeight = cardRef.current?.offsetHeight || 440;
      const centerX = rect.width / 2;
      const restYValue = Math.max(cardHeight / 2 + 24, rect.height * 0.48);
      setStageSize({ width: rect.width, height: rect.height });

      boundsRef.current = { centerX, restY: restYValue, cardHeight };
      restX.set(centerX);
      restY.set(restYValue);

      if (!dragging.current) {
        targetX.set(centerX);
        targetY.set(restYValue);
      }
    };

    updatePosition();
    const observer = new ResizeObserver(updatePosition);
    if (containerRef.current) observer.observe(containerRef.current);
    if (cardRef.current) observer.observe(cardRef.current);
    window.addEventListener("resize", updatePosition);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updatePosition);
    };
  }, [restX, restY, targetX, targetY]);

  /* One continuous fabric strap runs from the top anchor to the card clip. */
  useAnimationFrame(() => {
    const cx = cardX.get();
    const cy = cardY.get();
    const { centerX, cardHeight } = boundsRef.current;

    const anchorX = centerX;
    const anchorY = -10;
    const ropeX = cx;
    const ropeY = cy - cardHeight / 2 + 14;
    const distanceX = ropeX - anchorX;
    const distanceY = Math.max(0, ropeY - anchorY);
    const pull = Math.min(34, Math.abs(distanceX) * 0.075);
    const sag = Math.min(42, 12 + Math.abs(distanceX) * 0.10);

    const path = `M ${anchorX} ${anchorY}
      C ${anchorX + distanceX * 0.12 - pull * 0.25} ${anchorY + distanceY * 0.34 + sag},
        ${ropeX - distanceX * 0.12} ${ropeY - distanceY * 0.18 + sag * 0.25},
        ${ropeX} ${ropeY}`;

    setLanyardPath(path);
    setClipPos({ x: ropeX, y: ropeY });
  });

  /* Pointer Down — start dragging */
  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    const target = event.target;
    if (target instanceof Element && target.closest("button")) return;

    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();

    dragging.current = true;
    pointerId.current = event.pointerId;

    if (event.currentTarget.setPointerCapture) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    grabOffset.current = {
      x: event.clientX - rect.left - cardX.get(),
      y: event.clientY - rect.top - cardY.get(),
    };

    document.body.style.cursor = "grabbing";
  };

  /* Pointer Move — update target */
  const handlePointerMove = (event) => {
    if (!dragging.current) return;
    if (event.pointerId !== pointerId.current) return;
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();

    const nextX = event.clientX - rect.left - grabOffset.current.x;
    const nextY = event.clientY - rect.top - grabOffset.current.y;

    targetX.set(nextX);
    targetY.set(nextY);
  };

  /* Pointer Up — spring back */
  const releaseCard = (event) => {
    if (!dragging.current) return;

    dragging.current = false;
    pointerId.current = null;

    if (
      event?.currentTarget?.hasPointerCapture?.(event.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    document.body.style.cursor = "default";

    targetX.set(boundsRef.current.centerX);
    targetY.set(boundsRef.current.restY);
  };

  const handleDragStart = (event) => event.preventDefault();
  const handleFlipPointerDown = (event) => event.stopPropagation();
  const handleFlip = (event) => {
    event.stopPropagation();
    setIsFlipped((p) => !p);
  };

  return (
    <div
      ref={containerRef}
      className="elastic-container"
      onPointerMove={handlePointerMove}
    >
      <div className="ambient-glow" />

      {/* Lanyard SVG */}
      <svg
        className="lanyard-svg-layer"
        viewBox={`0 0 ${stageSize.width} ${stageSize.height}`}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="strapGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#111827" />
            <stop offset="22%" stopColor="#475569" />
            <stop offset="50%" stopColor="#94a3b8" />
            <stop offset="76%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          <filter
            id="strapShadow"
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
          >
            <feGaussianBlur in="SourceAlpha" stdDeviation="4" />
            <feOffset dx="0" dy="5" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.55" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d={lanyardPath}
          stroke="url(#strapGrad)"
          strokeWidth="11"
          fill="none"
          strokeLinecap="round"
          filter="url(#strapShadow)"
        />
        <path
          d={lanyardPath}
          stroke="rgba(226, 232, 240, 0.55)"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>

      {/* Metal Clip */}
      <div
        className="lanyard-clip"
        style={{
          left: `${clipPos.x}px`,
          top: `${clipPos.y}px`,
          transform: "translate(-50%, -100%)",
        }}
      >
        <div className="clip-metal">
          <div className="clip-hole" />
          <div className="clip-highlight" />
        </div>
        <div className="clip-ring" />
      </div>

      {/* Card */}
      <motion.div
        ref={cardRef}
        className="card-perspective-container"
        style={{
          left: cardX,
          top: cardY,
          x: "-50%",
          y: "-50%",
          rotateX,
          rotateY,
          rotateZ,
        }}
        onPointerDown={handlePointerDown}
        onPointerUp={releaseCard}
        onPointerCancel={releaseCard}
        onDragStart={handleDragStart}
      >
        <button
          type="button"
          className="flip-btn"
          onPointerDown={handleFlipPointerDown}
          onClick={handleFlip}
        >
          <span className="flip-icon">⟳</span>
          {isFlipped ? "Show front" : "Show back"}
        </button>

        <div className={`card-inner-3d ${isFlipped ? "is-flipped" : ""}`}>
          {/* ==================== FRONT ==================== */}
          <div className="card-face card-front">
            <div className="card-slot" />
            <div className="card-glare" />
            <div className="card-shine" />

            <div className="card-header-box">
              <div className="avatar-badge">MD</div>

              <div className="card-header-text">
                <div className="card-role-title">UNIVERSAL MOTORS</div>
                <div className="card-role-sub">SOLUTION ARCHITECT</div>
              </div>

              <div className="header-status-dot" />
            </div>

            <div className="image-frame">
              <img
                src="/pic.JPG"
                alt="Muhammad Danish"
                draggable={false}
                className="card-img"
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src =
                    "https://ui-avatars.com/api/?name=Muhammad+Danish&size=500&background=090d16&color=f4d58d&bold=true";
                }}
              />

              <div className="image-vignette" />
              <div className="image-border-glow" />
              <div className="image-tag">TECHNOLOGY • ENGINEERING</div>
            </div>

            <div className="card-details">
              <h3 className="card-user-name">Muhammad Danish</h3>

              <p className="card-user-position">Solution Architect  |  Software Engineer</p>

              <div className="card-user-location">
                <span className="location-pin">●</span>
                <span>Karachi, Pakistan</span>
              </div>

              <div className="card-contact-details">
                <div className="card-contact-row">
                  <span className="contact-icon">✉</span>
                  <span className="contact-value email-value">
                    softwareengineer.danish@gmail.com
                  </span>
                </div>

                <div className="card-contact-row">
                  <span className="contact-icon">☎</span>
                  <span className="contact-value">+92 322 8714966</span>
                </div>
              </div>

              <div className="card-footer-strip">
                <span className="id-tag">REACT  ·  NEXT.JS  ·  .NET  ·  AZURE</span>
                <span className="id-status">DIGITAL ID</span>
              </div>
            </div>
          </div>

          {/* ==================== BACK ==================== */}
          <div className="card-face card-back">
            <div className="card-slot" />

            <div className="back-brand">
              <span>MUHAMMAD DANISH</span>
            </div>

            <div className="back-magnetic-strip">
              <div className="magnetic-gloss" />
            </div>

            <div className="back-content">
              <p className="back-label">PROFESSIONAL PROFILE</p>

              <h3 className="back-name">Solution Architect</h3>

              <p className="back-tech-stack">
                Full-stack engineering, cloud architecture and application development
              </p>
              <p className="back-tech-list">React  •  Next.js  •  .NET  •  Python  •  Azure  •  SQL</p>

              <div className="back-qr-placeholder">
                <img
                  src="/qr.png"
                  alt="QR"
                  className="authentic-qr"
                  draggable={false}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=MuhammadDanish-SolutionArchitect";
                  }}
                />
              </div>

              <p className="back-verify">
                Scan to view professional information
              </p>

              <div className="back-contact">
                <span>softwareengineer.danish@gmail.com</span>
                <span>+92 322 8714966</span>
                <span>Karachi, Pakistan</span>
              </div>
            </div>

            <div className="card-footer-strip back-footer">
              <span>SOFTWARE ENGINEER</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}