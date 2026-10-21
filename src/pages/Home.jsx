import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useI18n } from "../context/I18nContext";
import { Server, BookOpen, Users, Database, Lock, ArrowRight, Globe } from "lucide-react";

export default function Home() {
  const { currentLang, changeLanguage } = useI18n();
  const navigate = useNavigate();

  return (
    <main
      className=""
      style={{
        // 53px is approximately the height of the footer
        minHeight: "calc(100vh - 57px)",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
      }}
    >
      {/* Top Right Lang Toggle */}
      <div style={{ position: "absolute", top: "20px", right: "20px" }}>
        <button
          onClick={() => changeLanguage(currentLang === "en" ? "th" : "en")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "var(--card)",
            color: "var(--ink)",
            border: "1px solid var(--line)",
            padding: "8px 16px",
            borderRadius: "20px",
            cursor: "pointer",
            fontWeight: "500",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--orange)";
            e.currentTarget.style.color = "var(--orange)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--line)";
            e.currentTarget.style.color = "var(--ink)";
          }}
        >
          <Globe size={16} />
          {currentLang.toUpperCase()}
        </button>
      </div>

      {/* HERO */}
      <div className="hero" style={{ marginBottom: "2em" }}>
        <h1
          style={{
            fontSize: "clamp(3.5rem, 10vw, 6rem)",
            margin: "0",
            color: "var(--orange)",
          }}
        >
          OrLor
        </h1>
        <p className="lede" style={{ marginLeft: "1em" }}>
          {currentLang === "en"
            ? "Interactive study materials and technical guides for IT subjects. Choose your subject below to begin."
            : "สื่อการเรียนรู้เชิงโต้ตอบและคู่มือทางเทคนิคสำหรับวิชาไอที เลือกวิชาเรียนของคุณด้านล่างเพื่อเริ่มต้น"}
        </p>
      </div>

      {/* SUBJECT GRID */}
      <section
        className="lesson"
        style={{
          borderTop: "none",
          paddingTop: 0,
          maxWidth: "1000px",
          margin: "0 auto",
          width: "100%",
        }}
      >
        <div
          className="compare-grid"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
          }}
        >
          {/* INT134 */}
          <div
            className="compare-card"
            onClick={() => navigate("/int134/class1")}
            style={{
              cursor: "pointer",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              borderColor: "var(--line)",
              background: "var(--card)",
              display: "flex",
              flexDirection: "column",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--orange)";
              e.currentTarget.style.transform = "scale(1.02)";
              e.currentTarget.querySelector(".arrow-icon").style.transform =
                "translateX(4px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--line)";
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.querySelector(".arrow-icon").style.transform =
                "translateX(0)";
            }}
          >
            <h4
              style={{
                color: "var(--orange)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "1.2rem",
                marginBottom: "8px",
              }}
            >
              <Server size={24} /> INT134
            </h4>
            <div
              style={{
                fontWeight: "bold",
                marginBottom: "12px",
                color: "var(--ink)",
              }}
            >
              System Deployment
            </div>
            <p style={{ color: "var(--ink-soft)", flex: 1 }}>
              {currentLang === "en"
                ? "Learn Linux administration, networking, web servers, reverse proxies, and backend deployment."
                : "เรียนรู้การจัดการ Linux, เครือข่าย, เว็บเซิร์ฟเวอร์, reverse proxy และการ deploy ระบบ backend"}
            </p>
            <div
              style={{
                marginTop: "20px",
                display: "flex",
                alignItems: "center",
                color: "var(--orange)",
                fontWeight: "bold",
                fontSize: "0.9rem",
              }}
            >
              {currentLang === "en" ? "Enter Course" : "เข้าเรียน"}
              <ArrowRight
                className="arrow-icon"
                size={16}
                style={{ marginLeft: "6px", transition: "transform 0.3s ease" }}
              />
            </div>
          </div>

          {/* INT182 */}
          <div
            className="compare-card"
            onClick={() => navigate("/int182/class1")}
            style={{
              cursor: "pointer",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              borderColor: "var(--line)",
              background: "var(--card)",
              display: "flex",
              flexDirection: "column",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--pink)";
              e.currentTarget.style.transform = "scale(1.02)";
              e.currentTarget.querySelector(".arrow-icon").style.transform =
                "translateX(4px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--line)";
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.querySelector(".arrow-icon").style.transform =
                "translateX(0)";
            }}
          >
            <h4
              style={{
                color: "var(--pink)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "1.2rem",
                marginBottom: "8px",
              }}
            >
              <BookOpen size={24} /> INT182
            </h4>
            <div
              style={{
                fontWeight: "bold",
                marginBottom: "12px",
                color: "var(--ink)",
              }}
            >
              Data Science & AI
            </div>
            <p style={{ color: "var(--ink-soft)", flex: 1 }}>
              {currentLang === "en"
                ? "Learn the fundamentals of Data Science, Data Engineering, and Artificial Intelligence."
                : "เรียนรู้พื้นฐานวิทยาการข้อมูล, วิศวกรรมข้อมูล, และปัญญาประดิษฐ์"}
            </p>
            <div
              style={{
                marginTop: "20px",
                display: "flex",
                alignItems: "center",
                color: "var(--pink)",
                fontWeight: "bold",
                fontSize: "0.9rem",
              }}
            >
              {currentLang === "en" ? "Enter Course" : "เข้าเรียน"}
              <ArrowRight
                className="arrow-icon"
                size={16}
                style={{ marginLeft: "6px", transition: "transform 0.3s ease" }}
              />
            </div>
          </div>

          {/* INT144 */}
          <div
            className="compare-card"
            onClick={() => navigate("/int144/class1")}
            style={{
              cursor: "pointer",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              borderColor: "var(--line)",
              background: "var(--card)",
              display: "flex",
              flexDirection: "column",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--int144)";
              e.currentTarget.style.transform = "scale(1.02)";
              e.currentTarget.querySelector(".arrow-icon").style.transform =
                "translateX(4px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--line)";
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.querySelector(".arrow-icon").style.transform =
                "translateX(0)";
            }}
          >
            <h4
              style={{
                color: "var(--int144)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "1.2rem",
                marginBottom: "8px",
              }}
            >
              <Users size={24} /> INT144
            </h4>
            <div
              style={{
                fontWeight: "bold",
                marginBottom: "12px",
                color: "var(--ink)",
              }}
            >
              Agile Software Development
            </div>
            <p style={{ color: "var(--ink-soft)", flex: 1 }}>
              {currentLang === "en"
                ? "Learn Agile methodologies, Scrum framework, Sprints, and how high-performing teams build software iteratively."
                : "เรียนรู้หลักการ Agile กรอบงาน Scrum, Sprints และวิธีที่ทีมที่มีประสิทธิภาพสูงพัฒนาซอฟต์แวร์แบบวนซ้ำ"}
            </p>
            <div
              style={{
                marginTop: "20px",
                display: "flex",
                alignItems: "center",
                color: "var(--int144)",
                fontWeight: "bold",
                fontSize: "0.9rem",
              }}
            >
              {currentLang === "en" ? "Enter Course" : "เข้าเรียน"}
              <ArrowRight
                className="arrow-icon"
                size={16}
                style={{ marginLeft: "6px", transition: "transform 0.3s ease" }}
              />
            </div>
          </div>

          {/* INT191 */}
          <div
            className="compare-card"
            onClick={() => navigate("/int191/class6")}
            style={{
              cursor: "pointer",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              borderColor: "var(--line)",
              background: "var(--card)",
              display: "flex",
              flexDirection: "column",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--int191)";
              e.currentTarget.style.transform = "scale(1.02)";
              e.currentTarget.querySelector(".arrow-icon").style.transform =
                "translateX(4px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--line)";
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.querySelector(".arrow-icon").style.transform =
                "translateX(0)";
            }}
          >
            <h4
              style={{
                color: "var(--int191)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "1.2rem",
                marginBottom: "8px",
              }}
            >
              <Database size={24} /> INT191
            </h4>
            <div
              style={{
                fontWeight: "bold",
                marginBottom: "12px",
                color: "var(--ink)",
              }}
            >
              Relational Database Concepts and Design
            </div>
            <p style={{ color: "var(--ink-soft)", flex: 1 }}>
              {currentLang === "en"
                ? "Learn how to design relational databases: logical design, enhanced ER, and normalization."
                : "เรียนรู้การออกแบบฐานข้อมูลเชิงสัมพันธ์: logical design, enhanced ER และ normalization"}
            </p>
            <div
              style={{
                marginTop: "20px",
                display: "flex",
                alignItems: "center",
                color: "var(--int191)",
                fontWeight: "bold",
                fontSize: "0.9rem",
              }}
            >
              {currentLang === "en" ? "Enter Course" : "เข้าเรียน"}
              <ArrowRight
                className="arrow-icon"
                size={16}
                style={{ marginLeft: "6px", transition: "transform 0.3s ease" }}
              />
            </div>
          </div>

          {/* Next Subject (Teaser) */}
          <div
            className="compare-card"
            style={{
              opacity: 0.35,
              cursor: "not-allowed",
              background: "var(--paper-alt)",
              borderColor: "var(--line)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <h4
              style={{
                color: "var(--ink-soft)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "1.2rem",
                marginBottom: "8px",
              }}
            >
              <Lock size={24} />{" "}
              {currentLang === "en" ? "Next Subject" : "วิชาต่อไป"}
            </h4>
            <div
              style={{
                fontWeight: "bold",
                marginBottom: "12px",
                color: "var(--ink)",
              }}
            >
              {currentLang === "en" ? "Coming Soon" : "เร็วๆ นี้"}
            </div>
            <p style={{ color: "var(--ink-soft)", flex: 1 }}>
              {currentLang === "en"
                ? "New interactive study materials and quizzes are currently in development."
                : "สื่อการเรียนรู้แบบ Interactive และแบบทดสอบใหม่กำลังอยู่ในระหว่างการพัฒนา"}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
