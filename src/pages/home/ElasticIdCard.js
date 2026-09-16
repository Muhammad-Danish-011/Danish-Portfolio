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

  const [isFlipped, setIsFlipped] = useState(false);
  const [lanyardPath, setLanyardPath] = useState("");
  const [clipPos, setClipPos] = useState({ x: 0, y: 0 });

  const dragging = useRef(false);
  const pointerId = useRef(null);
  const grabOffset = useRef({ x: 0, y: 0 });

  const boundsRef = useRef({
    centerX: 0,
    restY: 220,
  });

  /*
   * Target position controlled by pointer.
   * Spring position follows target with elastic movement.
   */
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(220);

  const cardX = useSpring(targetX, {
    stiffness: 180,
    damping: 14,
    mass: 1.15,
  });

  const cardY = useSpring(targetY, {
    stiffness: 180,
    damping: 14,
    mass: 1.15,
  });

  const restX = useMotionValue(0);
  const restY = useMotionValue(220);

  const dx = useTransform(
    [cardX, restX],
    ([x, rx]) => x - rx
  );

  const dy = useTransform(
    [cardY, restY],
    ([y, ry]) => y - ry
  );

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

  const rotateZ = useTransform(
    dx,
    [-300, -100, 0, 100, 300],
    [-11, -4, 0, 4, 11]
  );

  /*
   * Initialize card position
   */
  useEffect(() => {
    const updatePosition = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.width / 2;
      const restYValue = 220;

      boundsRef.current = {
        centerX,
        restY: restYValue,
      };

      restX.set(centerX);
      restY.set(restYValue);

      if (!dragging.current) {
        targetX.set(centerX);
        targetY.set(restYValue);
      }
    };

    updatePosition();

    window.addEventListener("resize", updatePosition);

    return () => {
      window.removeEventListener("resize", updatePosition);
    };
  }, [restX, restY, targetX, targetY]);

  /*
   * Elastic lanyard calculation
   */
  useAnimationFrame(() => {
    const cx = cardX.get();
    const cy = cardY.get();

    const ax = boundsRef.current.centerX;
    const ay = 0;

    /*
     * Card dimensions:
     * Desktop card height = 430px
     * Top slot is approximately 15px below card top.
     *
     * Card center - 215 = card top
     * Card top + 15 = slot position
     */
    const ropeX = cx;
    const ropeY = cy - 200;

    const distanceX = ropeX - ax;
    const distanceY = ropeY - ay;

    const distance = Math.sqrt(
      distanceX * distanceX + distanceY * distanceY
    );

    const horizontalStretch = Math.abs(distanceX);

    const sag = Math.min(
      12 + horizontalStretch * 0.22 + distance * 0.08,
      80
    );

    const cp1x = ax + distanceX * 0.18;
    const cp1y = ay + distanceY * 0.18 + sag;

    const cp2x = ax + distanceX * 0.82;
    const cp2y = ay + distanceY * 0.78 + sag * 0.45;

    const path = `
      M ${ax} ${ay}
      C ${cp1x} ${cp1y},
        ${cp2x} ${cp2y},
        ${ropeX} ${ropeY}
    `;

    setLanyardPath(path);
    setClipPos({
      x: ropeX,
      y: ropeY,
    });
  });

  /*
   * Start dragging
   */
  const handlePointerDown = (event) => {
    if (
      event.pointerType === "mouse" &&
      event.button !== 0
    ) {
      return;
    }

    const target = event.target;

    // Do not drag card when clicking flip button
    if (
      target instanceof Element &&
      target.closest("button")
    ) {
      return;
    }

    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();

    dragging.current = true;
    pointerId.current = event.pointerId;

    if (event.currentTarget.setPointerCapture) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    grabOffset.current = {
      x:
        event.clientX -
        rect.left -
        cardX.get(),

      y:
        event.clientY -
        rect.top -
        cardY.get(),
    };

    document.body.style.cursor = "grabbing";
  };

  /*
   * Move card
   */
  const handlePointerMove = (event) => {
    if (!dragging.current) return;

    if (event.pointerId !== pointerId.current) {
      return;
    }

    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();

    const nextX =
      event.clientX -
      rect.left -
      grabOffset.current.x;

    const nextY =
      event.clientY -
      rect.top -
      grabOffset.current.y;

    targetX.set(nextX);
    targetY.set(nextY);
  };

  /*
   * Release card and spring it back
   */
  const releaseCard = (event) => {
    if (!dragging.current) return;

    dragging.current = false;
    pointerId.current = null;

    if (
      event?.currentTarget?.hasPointerCapture?.(
        event.pointerId
      )
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId
      );
    }

    document.body.style.cursor = "default";

    targetX.set(boundsRef.current.centerX);
    targetY.set(boundsRef.current.restY);
  };

  const handleDragStart = (event) => {
    event.preventDefault();
  };

  const handleFlipPointerDown = (event) => {
    event.stopPropagation();
  };

  const handleFlip = (event) => {
    event.stopPropagation();
    setIsFlipped((previous) => !previous);
  };

  return (
    <div
      ref={containerRef}
      className="elastic-container"
      onPointerMove={handlePointerMove}
    >
      {/* Ambient background glow */}
      <div className="ambient-glow" />

      {/* =====================================================
          LANYARD
      ====================================================== */}
      <svg
        className="lanyard-svg-layer"
        viewBox="0 0 1000 680"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient
            id="strapGrad"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop
              offset="0%"
              stopColor="#020617"
            />
            <stop
              offset="35%"
              stopColor="#334155"
            />
            <stop
              offset="50%"
              stopColor="#cbd5e1"
            />
            <stop
              offset="65%"
              stopColor="#334155"
            />
            <stop
              offset="100%"
              stopColor="#020617"
            />
          </linearGradient>

          <filter
            id="strapShadow"
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
          >
            <feGaussianBlur
              in="SourceAlpha"
              stdDeviation="4"
            />

            <feOffset
              dx="0"
              dy="5"
            />

            <feComponentTransfer>
              <feFuncA
                type="linear"
                slope="0.55"
              />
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
          strokeWidth="18"
          fill="none"
          strokeLinecap="round"
          filter="url(#strapShadow)"
        />

        <path
          d={lanyardPath}
          stroke="rgba(147, 197, 253, 0.45)"
          strokeWidth="2"
          strokeDasharray="3 5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>

      {/* =====================================================
          METAL CLIP
      ====================================================== */}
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

      {/* =====================================================
          CARD
      ====================================================== */}
      <motion.div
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
        {/* Flip button */}
        <button
          type="button"
          className="flip-btn"
          onPointerDown={handleFlipPointerDown}
          onClick={handleFlip}
        >
          <span className="flip-icon">↻</span>
          {isFlipped ? "Front" : "Back"}
        </button>

        <div
          className={`card-inner-3d ${
            isFlipped ? "is-flipped" : ""
          }`}
        >
        {/* =================================================
    FRONT SIDE
================================================== */}
<div className="card-face card-front">
  <div className="card-slot" />

  <div className="card-glare" />
  <div className="card-shine" />

  {/* Header */}
  <div className="card-header-box">
    <div className="avatar-badge">MD</div>

    <div className="card-header-text">
      <div className="card-role-title">
        SOLUTION
      </div>

      <div className="card-role-sub">
        ARCHITECT
      </div>
    </div>

    <div className="header-status-dot" />
  </div>

  {/* Profile Image */}
  <div className="image-frame">
    <img
      src="/pic.jpg"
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

    <div className="image-tag">
      FULL STACK
    </div>
  </div>

  {/* User Details */}
  <div className="card-details">
    <h3 className="card-user-name">
      Muhammad Danish
    </h3>

    <p className="card-user-position">
   Software Engineer
    </p>

    <div className="card-user-location">
      <span className="location-pin">●</span>
      <span>Karachi, Pakistan</span>
    </div>

    {/* Contact Information */}
    <div className="card-contact-details">
      <div className="card-contact-row">
        <span className="contact-icon">✉</span>
        <span className="contact-value email-value">
          softwareengineer.danish@gmail.com
        </span>
      </div>

      <div className="card-contact-row">
        <span className="contact-icon">☎</span>
        <span className="contact-value">
          +92 322 8714966
        </span>
      </div>
    </div>

    {/* Footer */}
    <div className="card-footer-strip">
      <span className="id-tag">
        REACT · NEXT.JS · .NET
      </span>

      <span className="id-status">
        PROFESSIONAL
      </span>
    </div>
  </div>
</div>
          {/* =================================================
              BACK SIDE
          ================================================== */}
          <div className="card-face card-back">
            <div className="card-slot" />

            <div className="back-brand">
              <span>
                MUHAMMAD DANISH
              </span>
            </div>

            <div className="back-magnetic-strip">
              <div className="magnetic-gloss" />
            </div>

            <div className="back-content">
              <p className="back-label">
                PROFESSIONAL PROFILE
              </p>

              <h3 className="back-name">
              Software Engineer
              </h3>

              <p className="back-tech-stack">
                React · Next.js · .NET · Python · Azure
              </p>

              <div className="back-qr-placeholder">
                <img
                  src="/qr.png"
                  alt="Muhammad Danish authentic QR code"
                  className="authentic-qr"
                  draggable={false}
                />
              </div>

              <p className="back-verify">
                Scan to view professional information
              </p>

              <div className="back-contact">
                <span>
                  softwareengineer.danish@gmail.com
                </span>

                <span>
                  +92 322 8714966
                </span>

                <span>
                  Karachi, Pakistan
                </span>
              </div>
            </div>

            <div className="card-footer-strip back-footer">
              <span>
                SOFTWARE ENGINEER
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}