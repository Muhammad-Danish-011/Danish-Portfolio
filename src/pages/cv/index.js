// src/pages/cv/index.js
import React, { useRef } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import {
  worktimeline,
  skills,
  featuredProjects,
  achievements,
  socialprofils,
  languages
} from "../../content_option";

export const CV = () => {
  const cvRef = useRef();
const downloadPDF = () => {
  const content = cvRef.current?.innerHTML;

  if (!content) {
    alert("Resume content is not available.");
    return;
  }

  const printWindow = window.open("", "_blank");

  if (!printWindow) {
    alert("Please allow popups to download the PDF.");
    return;
  }

  printWindow.document.open();

  printWindow.document.write(`
    <!DOCTYPE html>
    <html lang="en">

      <head>

        <meta charset="UTF-8" />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        />

        <title>Muhammad Danish Resume</title>

        <style>

          /* =====================================================
             RESET
          ===================================================== */

          *,
          *::before,
          *::after {
            box-sizing: border-box;
          }

          html,
          body {
            margin: 0 !important;
            padding: 0 !important;

            width: 100%;

            background: #ffffff;
            color: #111827;

            font-family:
              Arial,
              Helvetica,
              sans-serif;

            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }


          /* =====================================================
             A4
          ===================================================== */

          @page {
            size: A4 portrait;
            margin: 0 !important;
          }


          /* =====================================================
             BODY
             TOP = 0
             LEFT / RIGHT = 10mm
             BOTTOM = 3mm
          ===================================================== */

          body {
            margin: 0 !important;

            padding:
              0
              10mm
              3mm
              10mm !important;

            background: #ffffff !important;
          }


          /* =====================================================
             MAIN CV
          ===================================================== */

          .main-container {
            width: 100%;

            max-width: 190mm;

            margin: 0 auto !important;

            padding:
              2mm
              7mm
              2mm
              7mm !important;

            background: #ffffff !important;

            border-radius: 0 !important;

            box-shadow: none !important;
          }


          /* =====================================================
             HEADER
          ===================================================== */

          .header {
            margin-top: 0 !important;

            margin-bottom: 4mm !important;

            padding-top: 0 !important;

            padding-bottom: 3mm !important;

            border-bottom:
              1.5px solid #111827 !important;
          }


          .header h1 {
            margin:
              0 0 1.5mm 0 !important;

            padding: 0 !important;

            font-size:
              29px !important;

            line-height:
              1.02 !important;

            font-weight:
              900 !important;

            letter-spacing:
              0.2px;
          }


          .header p {
            margin: 0 !important;

            padding: 0 !important;

            font-size:
              11.5px !important;

            line-height:
              1.2 !important;

            font-weight:
              700 !important;

            letter-spacing:
              0.35px;

            color:
              #374151 !important;
          }


          .header .contact {
            display:
              flex !important;

            flex-wrap:
              wrap !important;

            align-items:
              center !important;

            gap:
              1.5mm 5mm !important;

            margin:
              2mm 0 0 0 !important;

            padding: 0 !important;

            font-size:
              8.8px !important;

            line-height:
              1.2 !important;

            color:
              #4b5563 !important;
          }


          /* =====================================================
             TWO COLUMN LAYOUT
          ===================================================== */

          .grid {
            display:
              grid !important;

            grid-template-columns:
              minmax(0, 0.88fr)
              minmax(0, 2.12fr) !important;

            column-gap:
              7mm !important;

            width:
              100% !important;

            margin: 0 !important;

            padding: 0 !important;

            align-items:
              start !important;
          }


          .sidebar,
          .main {
            display:
              block !important;

            width:
              auto !important;

            min-width:
              0 !important;

            margin: 0 !important;

            padding: 0 !important;
          }


          /* =====================================================
             SECTION HEADINGS
          ===================================================== */

          h3 {
            margin:
              0 0 1.8mm 0 !important;

            padding:
              0 0 1mm 0 !important;

            font-size:
              9.4px !important;

            line-height:
              1.1 !important;

            font-weight:
              800 !important;

            letter-spacing:
              0.35px;

            color:
              #111827 !important;

            border-bottom:
              1px solid #d1d5db !important;

            page-break-after:
              avoid !important;

            break-after:
              avoid !important;
          }


          /* =====================================================
             SIDEBAR
          ===================================================== */

          .sidebar > div {
            margin:
              0 0 3mm 0 !important;

            padding: 0 !important;

            page-break-inside:
              avoid !important;

            break-inside:
              avoid !important;
          }


          .sidebar p {
            margin: 0 !important;

            padding: 0 !important;

            font-size:
              8.8px !important;

            line-height:
              1.38 !important;

            color:
              #374151 !important;
          }


          .sidebar div {
            font-size:
              8.8px !important;

            line-height:
              1.38 !important;

            color:
              #374151 !important;
          }


          .sidebar strong {
            color:
              #111827 !important;

            font-weight:
              700 !important;
          }


          /* =====================================================
             SKILLS
          ===================================================== */

          .sidebar div[style*="lineHeight"] {
            font-size:
              8.6px !important;

            line-height:
              1.4 !important;
          }


          /* =====================================================
             WORK EXPERIENCE
          ===================================================== */

          .exp-block {
            margin:
              0 0 2.5mm 0 !important;

            padding: 0 !important;

            page-break-inside:
              avoid !important;

            break-inside:
              avoid !important;
          }


          /* Job title + date */

          .exp-block > div:first-child {
            display:
              flex !important;

            justify-content:
              space-between !important;

            align-items:
              flex-start !important;

            gap:
              4mm !important;
          }


          /* Job title */

          .exp-block strong {
            display:
              block !important;

            font-size:
              10.5px !important;

            line-height:
              1.15 !important;

            font-weight:
              700 !important;

            color:
              #111827 !important;
          }


          /* Company */

          .exp-block span {
            font-size:
              8.6px !important;

            line-height:
              1.2 !important;

            color:
              #4b5563 !important;
          }


          /* Date */

          .exp-block .date {
            flex-shrink:
              0 !important;

            white-space:
              nowrap !important;

            padding:
              0.7mm 2mm !important;

            border-radius:
              20px !important;

            background:
              #f3f4f6 !important;

            font-size:
              7px !important;

            color:
              #4b5563 !important;
          }


          /* Experience description */

          .exp-block > div:last-child {
            margin:
              1mm 0 0 0 !important;

            padding: 0 !important;

            font-size:
              8.5px !important;

            line-height:
              1.32 !important;

            color:
              #374151 !important;

            white-space:
              pre-line !important;
          }


          /* =====================================================
             PROJECTS
          ===================================================== */

          .projects-grid {
            display:
              grid !important;

            grid-template-columns:
              1fr 1fr !important;

            column-gap:
              4mm !important;

            row-gap:
              2mm !important;

            width:
              100% !important;

            margin: 0 !important;

            padding: 0 !important;
          }


          .projects-grid > div {
            min-width:
              0 !important;

            page-break-inside:
              avoid !important;

            break-inside:
              avoid !important;
          }


          .projects-grid strong {
            display:
              block !important;

            font-size:
              8.3px !important;

            line-height:
              1.15 !important;

            font-weight:
              700 !important;

            color:
              #111827 !important;
          }


          .projects-grid p {
            margin:
              0.5mm 0 0 0 !important;

            padding: 0 !important;

            font-size:
              7px !important;

            line-height:
              1.15 !important;

            color:
              #6b7280 !important;
          }


          .projects-grid a {
            display:
              inline-block !important;

            margin: 0 !important;

            font-size:
              6.6px !important;

            color:
              #374151 !important;

            text-decoration:
              none !important;
          }


          /* =====================================================
             PAGE BREAK CONTROL
          ===================================================== */

          .header,
          .exp-block,
          .sidebar > div,
          .projects-grid > div {
            page-break-inside:
              avoid !important;

            break-inside:
              avoid !important;
          }


          h1,
          h2,
          h3 {
            page-break-after:
              avoid !important;

            break-after:
              avoid !important;
          }


          /* =====================================================
             LINKS
          ===================================================== */

          a {
            color:
              #111827 !important;

            text-decoration:
              none !important;
          }


          /* =====================================================
             PRINT
          ===================================================== */

          @media print {

            html,
            body {
              margin:
                0 !important;

              padding:
                0
                10mm
                3mm
                10mm !important;

              width:
                100% !important;

              background:
                #ffffff !important;
            }


            .main-container {
              width:
                100% !important;

              max-width:
                190mm !important;

              margin:
                0 auto !important;

              padding:
                2mm
                7mm
                2mm
                7mm !important;

              background:
                #ffffff !important;

              box-shadow:
                none !important;
            }


            .header {
              margin-top:
                0 !important;

              margin-bottom:
                4mm !important;

              padding-top:
                0 !important;

              padding-bottom:
                3mm !important;
            }


            .header h1 {
              margin-top:
                0 !important;
            }


            .sidebar > div {
              margin-bottom:
                3mm !important;
            }


            .exp-block {
              margin-bottom:
                2.5mm !important;
            }


            .projects-grid {
              row-gap:
                2mm !important;
            }
          }

        </style>

      </head>


      <body>

        <div class="main-container">

          ${content}

        </div>


        <script>

          window.addEventListener("load", function () {

            setTimeout(function () {

              window.focus();

              window.print();

            }, 500);

          });


          window.addEventListener("afterprint", function () {

            setTimeout(function () {

              window.close();

            }, 500);

          });

        </script>

      </body>

    </html>
  `);

  printWindow.document.close();
};
  return (
    <HelmetProvider>
      <div style={{
        minHeight: "100vh",
        padding: "40px 20px",
        background: "#f3f4f6",
        display: "flex",
        justifyContent: "center"
      }}>
        <Helmet>
          <title>CV | Muhammad Danish</title>
        </Helmet>

        <div style={{ position: "relative", width: "100%", maxWidth: "900px" }}>
          
          <button
            onClick={downloadPDF}
            className="no-print"
            style={{
              position: "sticky",
              top: "20px",
              zIndex: 10,
              marginBottom: "20px",
              background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
              color: "white",
              border: "none",
              padding: "14px 32px",
              borderRadius: "12px",
              fontSize: "1rem",
              fontWeight: "600",
              cursor: "pointer",
              boxShadow: "0 4px 15px rgba(59,130,246,0.3)",
              width: "100%",
              maxWidth: "300px",
              display: "block",
              marginLeft: "auto",
              marginRight: "auto"
            }}
          >
            📄 Download PDF (muhammad_danish_resume.pdf)
          </button>

          <div
            ref={cvRef}
            style={{
              background: "#ffffff",
              padding: "40px 30px",
              borderRadius: "16px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              color: "#000000",
              fontFamily: "'Arial', 'Helvetica', sans-serif"
            }}
          >
            {/* ===== HEADER ===== */}
            <div className="header" style={{
              marginBottom: "25px",
              borderBottom: "2px solid #000",
              paddingBottom: "15px"
            }}>
              <h1 style={{ fontSize: "2.5rem", fontWeight: "900", margin: "0 0 4px 0" }}>
                MUHAMMAD DANISH
              </h1>
              <p style={{ fontSize: "1rem", fontWeight: "600", textTransform: "uppercase", color: "#333" }}>
                Full Stack Software Engineer
              </p>
              <div style={{
                display: "flex", gap: "20px", flexWrap: "wrap", fontSize: "0.8rem", color: "#555", fontWeight: "500", marginTop: "8px"
              }}>
                <span>📧 softwareengineer.danish@gmail.com</span>
                <span>📱 +92 322 8714966</span>
                <span>📍 Karachi, Pakistan</span>
              </div>
            </div>

            {/* ===== GRID LAYOUT ===== */}
            <div className="grid" style={{ display: "grid", gridTemplateColumns: "1fr 2.2fr", gap: "35px" }}>

              {/* LEFT SIDEBAR */}
              <div className="sidebar">
                <div>
                  <h3 style={{ fontSize: "0.9rem", fontWeight: "700", textTransform: "uppercase", borderBottom: "1px solid #ddd", paddingBottom: "5px" }}>
                    PROFILE
                  </h3>
                  <p style={{ fontSize: "0.8rem", lineHeight: "1.6", color: "#444" }}>
                    I am an experienced web developer with 3+ years of expertise in building user-friendly and efficient web applications using React, Next.js, Python (Flask/Django), Java (Spring Boot), Node.js, and C# (.NET). Delivered high-quality solutions across e-commerce, enterprise systems, and automation platforms. Skilled in JavaScript, Python, and Java, with strong knowledge of agile workflows.
                  </p>
                </div>

                <div>
                  <h3 style={{ fontSize: "0.9rem", fontWeight: "700", textTransform: "uppercase", borderBottom: "1px solid #ddd", paddingBottom: "5px" }}>
                    EDUCATION
                  </h3>
                  <div style={{ fontSize: "0.8rem", color: "#444" }}>
                    <strong>Bachelors in Software Engineering</strong><br/>
                    UNIVERSITY OF KARACHI (UBIT)<br/>
                    Jan 2019 - Dec 2022
                  </div>
                </div>

                <div>
                  <h3 style={{ fontSize: "0.9rem", fontWeight: "700", textTransform: "uppercase", borderBottom: "1px solid #ddd", paddingBottom: "5px" }}>
                    CERTIFICATIONS
                  </h3>
                  <div style={{ fontSize: "0.8rem", color: "#444" }}>
                    <strong>Cloud Native Solution Development</strong> (Emeritus) <br/> Feb 2023 - Jun 2023<br/>
                    <strong>Google Cloud Platform</strong> (Udemy) <br/> Oct 2023
                  </div>
                </div>

                <div>
                  <h3 style={{ fontSize: "0.9rem", fontWeight: "700", textTransform: "uppercase", borderBottom: "1px solid #ddd", paddingBottom: "5px" }}>
                    SKILLS
                  </h3>
                  <div style={{ fontSize: "0.8rem", color: "#444", lineHeight: "1.8" }}>
                    {skills.map((skill, i) => (
                      <span key={skill.name}>
                        {skill.name}
                        {i < skills.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 style={{ fontSize: "0.9rem", fontWeight: "700", textTransform: "uppercase", borderBottom: "1px solid #ddd", paddingBottom: "5px" }}>
                    LANGUAGES
                  </h3>
                  <div style={{ fontSize: "0.8rem", color: "#444", lineHeight: "1.6" }}>
                    {languages.map((lang, i) => (
                      <div key={i}><strong>{lang.name}</strong>: {lang.level}</div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 style={{ fontSize: "0.9rem", fontWeight: "700", textTransform: "uppercase", borderBottom: "1px solid #ddd", paddingBottom: "5px" }}>
                    ACHIEVEMENTS
                  </h3>
                  {achievements.map((ach, i) => (
                    <div key={i} style={{ marginBottom: "12px", fontSize: "0.8rem", color: "#444" }}>
                      <div style={{ fontWeight: "600" }}>{ach.title}</div>
                      <div style={{ fontSize: "0.7rem", color: "#777", fontStyle: "italic" }}>{ach.platform} · {ach.date}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT MAIN CONTENT */}
              <div className="main">
                <h3 style={{ fontSize: "0.9rem", fontWeight: "700", textTransform: "uppercase", borderBottom: "1px solid #ddd", paddingBottom: "5px", marginBottom: "12px" }}>
                  WORK EXPERIENCE
                </h3>

                {worktimeline.map((exp, i) => (
                  <div key={i} className="exp-block" style={{ marginBottom: "25px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <strong style={{ fontSize: "1rem", display: "block" }}>{exp.jobtitle}</strong>
                        <span style={{ color: "#555", fontSize: "0.9rem", fontWeight: "500" }}>{exp.where}</span>
                      </div>
                      <span style={{ color: "#666", fontSize: "0.75rem", background: "#f3f4f6", padding: "0 10px", borderRadius: "12px" }}>
                        {exp.date}
                      </span>
                    </div>
                    <div style={{ marginTop: "5px", fontSize: "0.85rem", color: "#444", lineHeight: "1.6", whiteSpace: "pre-line" }}>
                      {exp.description}
                    </div>
                  </div>
                ))}

                <h3 style={{ fontSize: "0.9rem", fontWeight: "700", textTransform: "uppercase", borderBottom: "1px solid #ddd", paddingBottom: "5px", marginTop: "15px", marginBottom: "12px" }}>
                  PROJECTS
                </h3>
                <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
                  {/* ✅ FIXED: Now showing ALL projects */}
                  {featuredProjects.map((proj, i) => (
                    <div key={i}>
                      <strong style={{ fontSize: "0.85rem", display: "block" }}>{proj.title}</strong>
                      <p style={{ margin: "2px 0 0 0", fontSize: "0.75rem", color: "#666", lineHeight: "1.4" }}>
                        {proj.tech.join(" · ")}
                      </p>
                      {proj.liveUrl && proj.liveUrl !== "#" && (
                        <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" style={{ color: "#2563eb", fontSize: "0.65rem", textDecoration: "none", fontWeight: "600" }}>
                          🔗 Live
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HelmetProvider>
  );
};