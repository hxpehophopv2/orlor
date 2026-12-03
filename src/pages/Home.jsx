import React from "react";
import { Link } from "react-router-dom";
import { useI18n } from "../context/I18nContext";
import { INT161_CLASSES } from "../data/int161";
import { INT182_CLASSES } from "../data/int182";
import { INT191_CLASSES } from "../data/int191";
import { Server, BookOpen, Users, Database, Lock, Globe, Network } from "lucide-react";

// [code, name, entry route, icon, accent token, classes en, classes th]
const COURSES = [
  ["INT134", "System Deployment", "/int134/class1", Server, "var(--orange-dark)", "5 classes, 4 sets", "5 คลาส 4 แบบฝึก"],
  ["INT144", "Agile Software Development", "/int144/class1", Users, "var(--int144-dark)", "5 classes", "5 คลาส"],
  ["INT161", "Basic Backend Development", "/int161/class1", Network, "var(--int161-dark)", `${INT161_CLASSES.length} classes`, `${INT161_CLASSES.length} คลาส`],
  ["INT182", "Data Science & AI", "/int182/class1", BookOpen, "var(--pink-dark)", `${5 + INT182_CLASSES.length} classes`, `${5 + INT182_CLASSES.length} คลาส`],
  ["INT191", "Relational Database Concepts and Design", "/int191/class6", Database, "var(--int191-dark)", `${INT191_CLASSES.length} classes`, `${INT191_CLASSES.length} คลาส`],
];

export default function Home() {
  const { currentLang, changeLanguage } = useI18n();
  const en = currentLang === "en";

  return (
    <main className="home">
      <button className="lang-btn" onClick={() => changeLanguage(en ? "th" : "en")}>
        <Globe size={16} aria-hidden="true" />
        {currentLang.toUpperCase()}
      </button>

      <h1 className="home-title" aria-label="OrLor">
        {[..."OrLor"].map((c, i) => (
          <span key={i} className="ch-wrap" aria-hidden="true"><span className="ch">{c}</span></span>
        ))}
      </h1>

      <ul className="course-list">
        {COURSES.map(([code, name, to, Icon, accent, a, b]) => (
          <li key={code}>
            <Link to={to} className="course-row" style={{ "--c": accent }}>
              <Icon size={20} aria-hidden="true" />
              <span className="code">{code}</span>
              <span className="name">{name}</span>
              <span className="count">{en ? a : b}</span>
            </Link>
          </li>
        ))}
        <li>
          <div className="course-row locked">
            <Lock size={20} aria-hidden="true" />
            <span className="name" style={{ gridColumn: "2 / 4" }}>{en ? "More courses soon" : "วิชาอื่นเร็วๆ นี้"}</span>
          </div>
        </li>
      </ul>
    </main>
  );
}
