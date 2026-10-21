import React from "react";
import { useLocation, Link } from "react-router-dom";
import { useI18n } from "../context/I18nContext";
import { useSetContext } from "../context/SetContext";
import { INT191, INT191_CLASSES } from "../data/int191";
import { Circle, CheckCircle2, XCircle } from "lucide-react";

const toc2_th = [
  { href: "#intro", label: "บทนำ" },
  { href: "#seeing", label: "ดูโพรเซส" },
  { href: "#detaching", label: "หนีจาก Logout" },
  { href: "#signals", label: "Signals" },
  { href: "#systemd", label: "ส่งให้ systemd" },
  { href: "#quiz", label: "ทดสอบความเข้าใจ" },
  { href: "#cheatsheet", label: "Cheat Sheet" },
];
const toc2_en = [
  { href: "#intro", label: "Intro" },
  { href: "#seeing", label: "Seeing Processes" },
  { href: "#detaching", label: "Surviving Logout" },
  { href: "#signals", label: "Signals" },
  { href: "#systemd", label: "Deploying with systemd" },
  { href: "#quiz", label: "Self-Test Quiz" },
  { href: "#cheatsheet", label: "Cheat Sheet" },
];

const toc_int182_c1_th = [
  { href: "#intro", label: "บทนำ" },
  { href: "#ds-vs-de", label: "DS vs DE vs ML" },
  { href: "#pipeline", label: "Data Pipeline" },
  { href: "#bias", label: "Data Bias" },
  { href: "#bigdata", label: "5 V's of Big Data" },
  { href: "#quiz", label: "ทดสอบความเข้าใจ" },
];
const toc_int182_c1_en = [
  { href: "#intro", label: "Intro" },
  { href: "#ds-vs-de", label: "DS vs DE vs ML" },
  { href: "#pipeline", label: "Data Pipeline" },
  { href: "#bias", label: "Data Bias" },
  { href: "#bigdata", label: "5 V's of Big Data" },
  { href: "#quiz", label: "Self-Test Quiz" },
];

const toc_int144_c1_th = [
  { href: "#iterative", label: "Iterative & Incremental" },
  { href: "#manifesto", label: "Agile Manifesto" },
  { href: "#policies", label: "Policies & DSDM" },
  { href: "#principles", label: "12 Principles" },
  { href: "#heart", label: "Heart of Agile" },
  { href: "#methods", label: "Lightweight Methods" },
  { href: "#scrum", label: "What is Scrum" },
  { href: "#pillars", label: "Three Pillars" },
];
const toc_int144_c1_en = toc_int144_c1_th;
const toc_int144_c2_th = [
  { href: "#review", label: "Review" },
  { href: "#phases", label: "Scrum Phases" },
  { href: "#team", label: "Scrum Team" },
  { href: "#planning", label: "Planning Principles" },
  { href: "#backlogs", label: "Backlogs" },
  { href: "#events", label: "Scrum Events" },
  { href: "#inspect", label: "Inspect & Adapt" },
];
const toc_int144_c2_en = toc_int144_c2_th;
const toc_int144_c3_th = [
  { href: "#backlog", label: "Product Backlog" },
  { href: "#stories", label: "User Stories" },
  { href: "#pbi", label: "PBIs & DEEP" },
  { href: "#refinement", label: "Refinement & Splitting" },
  { href: "#fixed", label: "Fixed Date Release" },
  { href: "#moscow", label: "MoSCoW" },
  { href: "#case", label: "Case Study" },
];
const toc_int144_c3_en = toc_int144_c3_th;
const toc_int144_c4_th = [
  { href: "#sprint", label: "The Sprint" },
  { href: "#planning", label: "Sprint Planning" },
  { href: "#capacity", label: "Team Capacity" },
  { href: "#confidence", label: "Acquire Confidence" },
  { href: "#forecast", label: "Forecast" },
  { href: "#execution", label: "Sprint Execution" },
  { href: "#board", label: "Task Board & Daily Scrum" },
  { href: "#debt", label: "Technical Debt" },
];
const toc_int144_c4_en = toc_int144_c4_th;
const toc_int144_c5_th = [
  { href: "#values", label: "Scrum Values" },
  { href: "#working-team", label: "Working Team" },
  { href: "#scrum-team", label: "The Scrum Team" },
  { href: "#developers", label: "Developers" },
  { href: "#product-owner", label: "Product Owner" },
  { href: "#scrum-master", label: "ScrumMaster" },
  { href: "#roles", label: "Roles Side by Side" },
];
const toc_int144_c5_en = toc_int144_c5_th;

const toc_int182_c2_th = [
  { href: "#eda", label: "EDA คืออะไร?" },
  { href: "#datatypes", label: "ประเภทข้อมูล" },
  { href: "#boxplot", label: "ค่าเฉลี่ยและ Box Plot" },
  { href: "#ml", label: "ประเภทของ ML" },
  { href: "#regression", label: "สมการถดถอย" },
  { href: "#quiz", label: "ทดสอบความเข้าใจ" },
];
const toc_int182_c2_en = [
  { href: "#eda", label: "What is EDA?" },
  { href: "#datatypes", label: "Data Types" },
  { href: "#boxplot", label: "Stats & Box Plot" },
  { href: "#ml", label: "Machine Learning" },
  { href: "#regression", label: "Regression" },
  { href: "#quiz", label: "Self-Test Quiz" },
];

const toc_int182_c3_th = [
  { href: "#classifiers", label: "Classifier คืออะไร?" },
  { href: "#dt", label: "การแยกประเภท vs การทำนาย" },
  { href: "#entropy", label: "ความมั่ว (Entropy)" },
  { href: "#id3", label: "การทำงานของ ID3" },
  { href: "#quiz", label: "ทดสอบความเข้าใจ" },
];
const toc_int182_c3_en = [
  { href: "#classifiers", label: "What is a Classifier?" },
  { href: "#dt", label: "Classification vs Regression" },
  { href: "#entropy", label: "Entropy & Information Gain" },
  { href: "#id3", label: "How ID3 Works" },
  { href: "#quiz", label: "Self-Test Quiz" },
];

const toc_int182_c4_th = [
  { href: "#mba", label: "Market Basket Analysis" },
  { href: "#apriori", label: "Apriori Property" },
  { href: "#metrics", label: "Support & Confidence" },
  { href: "#lift", label: "Lift (ความแรงของกฎ)" },
  { href: "#3itemsets", label: "กฎสำหรับ 3-Itemsets" },
  { href: "#quiz", label: "ทดสอบความเข้าใจ" },
];
const toc_int182_c4_en = [
  { href: "#mba", label: "Market Basket Analysis" },
  { href: "#apriori", label: "Apriori Property" },
  { href: "#metrics", label: "Support & Confidence" },
  { href: "#lift", label: "Lift (Rule Strength)" },
  { href: "#3itemsets", label: "3-Itemsets Rules" },
  { href: "#quiz", label: "Self-Test Quiz" },
];

const toc_int182_c5_th = [
  { href: "#intro", label: "K-Means คืออะไร?" },
  { href: "#howitworks", label: "การทำงานของ K-Means" },
  { href: "#interactive", label: "Interactive K-Means" },
  { href: "#elbow", label: "Elbow Method & WCSS" },
  { href: "#kprototypes", label: "K-Prototypes & Data Scaling" },
  { href: "#quiz", label: "ทดสอบความเข้าใจ" },
];
const toc_int182_c5_en = [
  { href: "#intro", label: "What is K-Means?" },
  { href: "#howitworks", label: "How K-Means Works" },
  { href: "#interactive", label: "Interactive K-Means" },
  { href: "#elbow", label: "Elbow Method & WCSS" },
  { href: "#kprototypes", label: "K-Prototypes & Data Scaling" },
  { href: "#quiz", label: "Self-Test Quiz" },
];

const toc3_th = [
  { href: "#intro", label: "ภาพรวมวิชา" },
  { href: "#repos", label: "Repositories & Trust" },
  { href: "#service", label: "Service Processes" },
  { href: "#reachable", label: "3 Layer Reachability" },
  { href: "#blocks", label: "Server Blocks" },
  { href: "#limits", label: "ขีดจำกัด Static Web" },
  { href: "#quiz", label: "ทดสอบความเข้าใจ" },
  { href: "#cheatsheet", label: "Cheat Sheet" },
];
const toc3_en = [
  { href: "#intro", label: "Course Overview" },
  { href: "#repos", label: "Repositories & Trust" },
  { href: "#service", label: "Service Processes" },
  { href: "#reachable", label: "3-Layer Reachability" },
  { href: "#blocks", label: "Server Blocks" },
  { href: "#limits", label: "Static Web Limits" },
  { href: "#quiz", label: "Self-Test Quiz" },
  { href: "#cheatsheet", label: "Cheat Sheet" },
];

const toc4_th = [
  { href: "#intro", label: "ภาพรวมวิชา" },
  { href: "#architecture", label: "3 Server Architecture" },
  { href: "#database", label: "ติดตั้ง MySQL" },
  { href: "#privilege", label: "Least Privilege" },
  { href: "#app", label: "Node.js App" },
  { href: "#service", label: "systemd Service" },
  { href: "#quiz", label: "ทดสอบความเข้าใจ" },
  { href: "#cheatsheet", label: "Cheat Sheet" },
];
const toc4_en = [
  { href: "#intro", label: "Course Overview" },
  { href: "#architecture", label: "3-Server Architecture" },
  { href: "#database", label: "MySQL Setup" },
  { href: "#privilege", label: "Least Privilege" },
  { href: "#app", label: "Node.js App" },
  { href: "#service", label: "systemd Service" },
  { href: "#quiz", label: "Self-Test Quiz" },
  { href: "#cheatsheet", label: "Cheat Sheet" },
];

const toc5_th = [
  { href: "#intro", label: "ภาพรวมวิชา" },
  { href: "#cors", label: "ปัญหา CORS" },
  { href: "#diagnose", label: "วิเคราะห์ CORS" },
  { href: "#fix-app", label: "Part 3: แก้ใน App" },
  { href: "#reverseproxy", label: "Reverse Proxy" },
  { href: "#rsync", label: "rsync และ Document Root" },
  { href: "#quiz", label: "ทดสอบความเข้าใจ" },
  { href: "#cheatsheet", label: "Cheat Sheet" },
];
const toc5_en = [
  { href: "#intro", label: "Course Overview" },
  { href: "#cors", label: "The CORS Problem" },
  { href: "#diagnose", label: "Diagnosing CORS" },
  { href: "#fix-app", label: "Part 3: Fix in App" },
  { href: "#reverseproxy", label: "Reverse Proxy" },
  { href: "#rsync", label: "rsync & Document Root" },
  { href: "#quiz", label: "Self-Test Quiz" },
  { href: "#cheatsheet", label: "Cheat Sheet" },
];

const TableOfContents = () => {
  const { tHtml, currentLang, changeLanguage } = useI18n();
  const { questionStatuses } = useSetContext();
  const location = useLocation();
  const isINT182 = location.pathname.startsWith("/int182");
  const isINT144 = location.pathname.startsWith("/int144");
  const isINT191 = location.pathname.startsWith("/int191");
  const int191Class = INT191_CLASSES.find((n) => location.pathname.includes(`/int191/class${n}`));
  const isInt144C1 = location.pathname.includes("/int144/class1");
  const isInt144C2 = location.pathname.includes("/int144/class2");
  const isInt144C3 = location.pathname.includes("/int144/class3");
  const isInt144C4 = location.pathname.includes("/int144/class4");
  const isInt144C5 = location.pathname.includes("/int144/class5");

  const isClass2 = location.pathname.includes("class2");
  const isClass3 = location.pathname.includes("class3");
  const isClass4 = location.pathname.includes("class4");
  const isClass5 = location.pathname.includes("class5");
  const isSet1 = location.pathname.includes("set1");
  const isSet2 = location.pathname.includes("set2");
  const isSet3 = location.pathname.includes("set3");
  const isSet4 = location.pathname.includes("set4");

  const toc2 = currentLang === "en" ? toc2_en : toc2_th;
  const toc3 = currentLang === "en" ? toc3_en : toc3_th;
  const toc4 = currentLang === "en" ? toc4_en : toc4_th;
  const toc5 = currentLang === "en" ? toc5_en : toc5_th;

  const isINT134 = location.pathname.includes("/int134");

  const renderNavLinks = () => (
    <div
      className="sidebar-nav-pills"
      style={{
        marginBottom: "24px",
        display: "flex",
        flexDirection: "column",
        gap: "8px",
      }}
    >
      <div className="toc-title" style={{ marginTop: 0 }}>
        Settings & Navigation
      </div>

      <div
        className="lang-switcher"
        style={{
          display: "flex",
          position: "relative",
          background: "var(--aubergine-950)",
          borderRadius: "24px",
          padding: "4px",
          marginBottom: "20px",
          boxShadow: "inset 0 2px 4px rgba(0,0,0,0.2)",
          border: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "4px",
            bottom: "4px",
            width: "calc(50% - 4px)",
            left: currentLang === "en" ? "4px" : "50%",
            background:
              "linear-gradient(135deg, var(--orange), var(--orange-dark)",
            borderRadius: "20px",
            transition: "left 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            boxShadow: "0 2px 8px rgba(234, 88, 12, 0.4)",
            zIndex: 1,
          }}
        />
        <button
          onClick={() => changeLanguage("en")}
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            color: currentLang === "en" ? "#fff" : "rgba(255,255,255,0.5)",
            padding: "8px 0",
            fontSize: "0.75rem",
            fontWeight: 700,
            cursor: "pointer",
            transition: "color 0.3s",
            zIndex: 2,
            position: "relative",
            outline: "none",
          }}
        >
          EN
        </button>
        <button
          onClick={() => changeLanguage("th")}
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            color: currentLang === "th" ? "#fff" : "rgba(255,255,255,0.5)",
            padding: "8px 0",
            fontSize: "0.75rem",
            fontWeight: 700,
            cursor: "pointer",
            transition: "color 0.3s",
            zIndex: 2,
            position: "relative",
            outline: "none",
          }}
        >
          TH
        </button>
      </div>

      <hr
        style={{
          border: 0,
          height: 1,
          background: "rgba(0,0,0,0.08)",
          margin: "4px 0 12px 0",
        }}
      />

      {isINT134 && (
        <>
          <Link
            to="/int134/class1"
            className={`class-pill ${location.pathname.includes("class1") ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
            dangerouslySetInnerHTML={tHtml("t_3")}
          />
          <Link
            to="/int134/class2"
            className={`class-pill ${location.pathname.includes("class2") ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
            dangerouslySetInnerHTML={tHtml("t_4")}
          />
          <Link
            to="/int134/class3"
            className={`class-pill ${location.pathname.includes("class3") ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
            dangerouslySetInnerHTML={tHtml("t_5")}
          />
          <Link
            to="/int134/class4"
            className={`class-pill ${location.pathname.includes("class4") ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
            dangerouslySetInnerHTML={tHtml("t_6")}
          />
          <Link
            to="/int134/class5"
            className={`class-pill ${location.pathname.includes("class5") ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
            dangerouslySetInnerHTML={tHtml("t_7")}
          />
          <Link
            to="/int134/set1"
            className={`class-pill ${location.pathname.includes("set1") ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {currentLang === "en" ? "Set 1: Processes" : "แบบฝึก 1: Processes"}
          </Link>
          <Link
            to="/int134/set2"
            className={`class-pill ${location.pathname.includes("set2") ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {currentLang === "en" ? "Set 2: Frontend" : "แบบฝึก 2: Frontend"}
          </Link>
          <Link
            to="/int134/set3"
            className={`class-pill ${location.pathname.includes("set3") ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {currentLang === "en" ? "Set 3: Backend" : "แบบฝึก 3: Backend"}
          </Link>
          <Link
            to="/int134/set4"
            className={`class-pill ${location.pathname.includes("set4") ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {currentLang === "en" ? "Set 4: Proxy" : "แบบฝึก 4: Proxy"}
          </Link>
        </>
      )}

      {isINT182 && (
        <>
          <Link
            to="/int182/class1"
            className={`class-pill ${location.pathname.includes("class1") ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {currentLang === "en" ? "Class 1: Intro to DS" : "คลาส 1: บทนำ DS"}
          </Link>
          <Link
            to="/int182/class2"
            className={`class-pill ${location.pathname.includes("class2") ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {currentLang === "en"
              ? "Class 2: EDA & Modeling"
              : "คลาส 2: EDA และสร้างโมเดล"}
          </Link>
          <Link
            to="/int182/class3"
            className={`class-pill ${location.pathname.includes("class3") ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {currentLang === "en"
              ? "Class 3: Decision Trees"
              : "คลาส 3: Decision Trees"}
          </Link>
          <Link
            to="/int182/class4"
            className={`class-pill ${location.pathname.includes("class4") ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {currentLang === "en"
              ? "Class 4: Association Rules"
              : "คลาส 4: Association Rules"}
          </Link>
          <Link
            to="/int182/class5"
            className={`class-pill ${location.pathname.includes("class5") ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {currentLang === "en" ? "Class 5: K-Means" : "คลาส 5: K-Means"}
          </Link>
        </>
      )}
      {isINT191 &&
        INT191_CLASSES.map((n) => (
          <Link
            key={n}
            to={`/int191/class${n}`}
            className={`class-pill ${int191Class === n ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {currentLang === "en" ? `Class ${n}: ` : `คลาส ${n}: `}
            {INT191[n].title}
          </Link>
        ))}
      {isINT144 && (
        <>
          <Link
            to="/int144/class1"
            className={`class-pill ${isInt144C1 ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {currentLang === "en"
              ? "Class 1: Agile & Scrum Concepts"
              : "คลาส 1: Agile และแนวคิด Scrum"}
          </Link>
          <Link
            to="/int144/class2"
            className={`class-pill ${isInt144C2 ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {currentLang === "en"
              ? "Class 2: Scrum Overview"
              : "คลาส 2: Scrum Overview"}
          </Link>
          <Link
            to="/int144/class3"
            className={`class-pill ${isInt144C3 ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {currentLang === "en"
              ? "Class 3: Product Backlog"
              : "คลาส 3: Product Backlog"}
          </Link>
          <Link
            to="/int144/class4"
            className={`class-pill ${isInt144C4 ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {currentLang === "en"
              ? "Class 4: Scrum Sprints"
              : "คลาส 4: Scrum Sprints"}
          </Link>
          <Link
            to="/int144/class5"
            className={`class-pill ${isInt144C5 ? "active" : ""}`}
            style={{
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {currentLang === "en"
              ? "Class 5: Scrum Values & Team"
              : "คลาส 5: Scrum Values & Team"}
          </Link>
        </>
      )}
    </div>
  );

  let tocTitle;
  let tocList;

  if (isINT191) {
    if (int191Class) {
      tocTitle =
        (currentLang === "en" ? `Class ${int191Class} · ` : `สารบัญคลาส ${int191Class} · `) +
        INT191[int191Class].title;
      tocList = INT191[int191Class].sections.map(([id, label]) => (
        <li key={id}>
          <a href={`#${id}`}>{label}</a>
        </li>
      ));
    }
  } else if (isINT144) {
    if (isInt144C1) {
      tocTitle =
        currentLang === "en"
          ? "Class 1 · Agile & Scrum Concepts"
          : "สารบัญคลาส 1 · Agile และแนวคิด Scrum";
      tocList = (
        currentLang === "en" ? toc_int144_c1_en : toc_int144_c1_th
      ).map((item) => (
        <li key={item.href}>
          <a href={item.href}>{item.label}</a>
        </li>
      ));
    } else if (isInt144C5) {
      tocTitle =
        currentLang === "en"
          ? "Class 5 · Scrum Values & Team"
          : "สารบัญคลาส 5 · Scrum Values & Team";
      tocList = (
        currentLang === "en" ? toc_int144_c5_en : toc_int144_c5_th
      ).map((item) => (
        <li key={item.href}>
          <a href={item.href}>{item.label}</a>
        </li>
      ));
    } else if (isInt144C4) {
      tocTitle =
        currentLang === "en"
          ? "Class 4 · Scrum Sprints"
          : "สารบัญคลาส 4 · Scrum Sprints";
      tocList = (
        currentLang === "en" ? toc_int144_c4_en : toc_int144_c4_th
      ).map((item) => (
        <li key={item.href}>
          <a href={item.href}>{item.label}</a>
        </li>
      ));
    } else if (isInt144C3) {
      tocTitle =
        currentLang === "en"
          ? "Class 3 · Product Backlog"
          : "สารบัญคลาส 3 · Product Backlog";
      tocList = (
        currentLang === "en" ? toc_int144_c3_en : toc_int144_c3_th
      ).map((item) => (
        <li key={item.href}>
          <a href={item.href}>{item.label}</a>
        </li>
      ));
    } else if (isInt144C2) {
      tocTitle =
        currentLang === "en"
          ? "Class 2 · Scrum Overview"
          : "สารบัญคลาส 2 · Scrum Overview";
      tocList = (
        currentLang === "en" ? toc_int144_c2_en : toc_int144_c2_th
      ).map((item) => (
        <li key={item.href}>
          <a href={item.href}>{item.label}</a>
        </li>
      ));
    }
  } else if (isINT182) {
    if (location.pathname.includes("class1")) {
      tocTitle =
        currentLang === "en"
          ? "Class 1 · Intro to DS & AI"
          : "สารบัญคลาส 1 · บทนำสู่ DS & AI";
      tocList = (
        currentLang === "en" ? toc_int182_c1_en : toc_int182_c1_th
      ).map((item) => (
        <li key={item.href}>
          <a href={item.href}>{item.label}</a>
        </li>
      ));
    } else if (location.pathname.includes("class2")) {
      tocTitle =
        currentLang === "en"
          ? "Class 2 · EDA & Modeling"
          : "สารบัญคลาส 2 · การสำรวจข้อมูลและสร้างโมเดล";
      tocList = (
        currentLang === "en" ? toc_int182_c2_en : toc_int182_c2_th
      ).map((item) => (
        <li key={item.href}>
          <a href={item.href}>{item.label}</a>
        </li>
      ));
    } else if (location.pathname.includes("class3")) {
      tocTitle =
        currentLang === "en"
          ? "Class 3 · Decision Trees"
          : "สารบัญคลาส 3 · Decision Trees";
      tocList = (
        currentLang === "en" ? toc_int182_c3_en : toc_int182_c3_th
      ).map((item) => (
        <li key={item.href}>
          <a href={item.href}>{item.label}</a>
        </li>
      ));
    } else if (location.pathname.includes("class4")) {
      tocTitle =
        currentLang === "en"
          ? "Class 4 · Association Rules"
          : "สารบัญคลาส 4 · กฎความสัมพันธ์";
      tocList = (
        currentLang === "en" ? toc_int182_c4_en : toc_int182_c4_th
      ).map((item) => (
        <li key={item.href}>
          <a href={item.href}>{item.label}</a>
        </li>
      ));
    } else if (location.pathname.includes("class5")) {
      tocTitle =
        currentLang === "en"
          ? "Class 5 · K-Means Clustering"
          : "สารบัญคลาส 5 · K-Means Clustering";
      tocList = (
        currentLang === "en" ? toc_int182_c5_en : toc_int182_c5_th
      ).map((item) => (
        <li key={item.href}>
          <a href={item.href}>{item.label}</a>
        </li>
      ));
    }
  } else {
    // Existing INT134 logic
    if (isClass5) {
      tocTitle =
        currentLang === "en"
          ? "Class 5 · Reverse Proxy + CORS"
          : "สารบัญคลาส 5 · Reverse Proxy + CORS";
      tocList = toc5.map((item) => (
        <li key={item.href}>
          <a href={item.href}>{item.label}</a>
        </li>
      ));
    } else if (isClass4) {
      tocTitle =
        currentLang === "en"
          ? "Class 4 · Backend + DBMS"
          : "สารบัญคลาส 4 · Backend + DBMS";
      tocList = toc4.map((item) => (
        <li key={item.href}>
          <a href={item.href}>{item.label}</a>
        </li>
      ));
    } else if (isClass3) {
      tocTitle =
        currentLang === "en"
          ? "Class 3 · Deploy Static Web"
          : "สารบัญคลาส 3 · Deploy Static Web";
      tocList = toc3.map((item) => (
        <li key={item.href}>
          <a href={item.href}>{item.label}</a>
        </li>
      ));
    } else if (isSet1) {
      tocTitle =
        currentLang === "en"
          ? "Set 1 · Service Management"
          : "แบบฝึก 1 · การจัดการบริการ";
      tocList = [
        {
          href: "#T1",
          label:
            currentLang === "en"
              ? "Q1: Identify Shell PPID"
              : "Q1: ค้นหา PPID ของ Shell",
          isQuestion: true,
          id: "T1",
        },
        {
          href: "#T2",
          label:
            currentLang === "en"
              ? "Q2: Identify Init Process"
              : "Q2: ค้นหา Init Process",
          isQuestion: true,
          id: "T2",
        },
        {
          href: "#T3",
          label:
            currentLang === "en"
              ? "Q3: Background Resilience"
              : "Q3: ความทนทานของ Background",
          isQuestion: true,
          id: "T3",
        },
        {
          href: "#T4",
          label:
            currentLang === "en"
              ? "Q4: Log Destinations"
              : "Q4: ปลายทางของ Log",
          isQuestion: true,
          id: "T4",
        },
        {
          href: "#T5",
          label:
            currentLang === "en"
              ? "Q5: Terminal Signals"
              : "Q5: Signals ของ Terminal",
          isQuestion: true,
          id: "T5",
        },
        {
          href: "#T6",
          label:
            currentLang === "en"
              ? "Q6: systemd Verification"
              : "Q6: ตรวจสอบ systemd",
          isQuestion: true,
          id: "T6",
        },
        {
          href: "#T7",
          label:
            currentLang === "en"
              ? "Q7: Network Listening"
              : "Q7: ตรวจสอบพอร์ตเครือข่าย",
          isQuestion: true,
          id: "T7",
        },
        {
          href: "#T8",
          label:
            currentLang === "en"
              ? "Q8: Load Averages"
              : "Q8: ค่าเฉลี่ยการประมวลผล",
          isQuestion: true,
          id: "T8",
        },
        {
          href: "#T9",
          label:
            currentLang === "en"
              ? "Q9: systemd Reload"
              : "Q9: อัปเดตไฟล์ systemd",
          isQuestion: true,
          id: "T9",
        },
        {
          href: "#T10",
          label:
            currentLang === "en" ? "Q10: Service Logs" : "Q10: ตรวจสอบ Log",
          isQuestion: true,
          id: "T10",
        },
        {
          href: "#T11",
          label:
            currentLang === "en"
              ? "Q11: Auto Restart"
              : "Q11: การเริ่มใหม่โดยอัตโนมัติ",
          isQuestion: true,
          id: "T11",
        },
        {
          href: "#T12",
          label:
            currentLang === "en"
              ? "Q12: Reboot Survival"
              : "Q12: การรอดจากการรีบูต",
          isQuestion: true,
          id: "T12",
        },
      ].map((item) => {
        if (item.isQuestion) {
          const status = questionStatuses[item.id] || "idle";
          let IconComponent = Circle;
          let iconColor = "rgba(255,255,255,0.2)"; // idle

          if (status === "correct") {
            IconComponent = CheckCircle2;
            iconColor = "var(--success)";
          }
          if (status === "incorrect") {
            IconComponent = XCircle;
            iconColor = "var(--fail)";
          }

          return (
            <li key={item.href}>
              <a
                href={item.href}
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <IconComponent
                  size={14}
                  color={iconColor}
                  style={{ flexShrink: 0 }}
                />
                <span>{item.label}</span>
              </a>
            </li>
          );
        }
        return (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        );
      });
    } else if (isSet2) {
      tocTitle =
        currentLang === "en"
          ? "Set 2 · Frontend Deploy"
          : "แบบฝึก 2 · การ Deploy Frontend";
      tocList = [
        {
          href: "#T1",
          label:
            currentLang === "en"
              ? "Q1: Package Sources"
              : "Q1: แหล่งที่มาของ Package",
          isQuestion: true,
          id: "T1",
        },
        {
          href: "#T2",
          label:
            currentLang === "en"
              ? "Q2: Boot Initialization"
              : "Q2: การเริ่มทำงานตอน Boot",
          isQuestion: true,
          id: "T2",
        },
        {
          href: "#T3",
          label:
            currentLang === "en"
              ? "Q3: Privilege Drops"
              : "Q3: การลดสิทธิ์การเข้าถึง",
          isQuestion: true,
          id: "T3",
        },
        {
          href: "#T4",
          label:
            currentLang === "en"
              ? "Q4: Network Boundaries"
              : "Q4: ขอบเขตของเครือข่าย",
          isQuestion: true,
          id: "T4",
        },
        {
          href: "#T5",
          label:
            currentLang === "en" ? "Q5: Firewall Rules" : "Q5: กฎของ Firewall",
          isQuestion: true,
          id: "T5",
        },
        {
          href: "#T6",
          label:
            currentLang === "en"
              ? "Q6: Server Selection"
              : "Q6: การเลือก Server Block",
          isQuestion: true,
          id: "T6",
        },
        {
          href: "#T7",
          label:
            currentLang === "en"
              ? "Q7: GPG Trust"
              : "Q7: ความน่าเชื่อถือของ GPG",
          isQuestion: true,
          id: "T7",
        },
        {
          href: "#T8",
          label:
            currentLang === "en"
              ? "Q8: Service Management Efficiency"
              : "Q8: ประสิทธิภาพการจัดการ Service",
          isQuestion: true,
          id: "T8",
        },
        {
          href: "#T9",
          label:
            currentLang === "en"
              ? "Q9: Port Listening States"
              : "Q9: สถานะการฟังพอร์ต",
          isQuestion: true,
          id: "T9",
        },
        {
          href: "#T10",
          label:
            currentLang === "en"
              ? "Q10: Safety First Testing"
              : "Q10: การทดสอบเพื่อความปลอดภัย",
          isQuestion: true,
          id: "T10",
        },
      ].map((item) => {
        if (item.isQuestion) {
          const status = questionStatuses[item.id] || "idle";
          let IconComponent = Circle;
          let iconColor = "rgba(255,255,255,0.2)"; // idle

          if (status === "correct") {
            IconComponent = CheckCircle2;
            iconColor = "var(--success)";
          }
          if (status === "incorrect") {
            IconComponent = XCircle;
            iconColor = "var(--fail)";
          }

          return (
            <li key={item.href}>
              <a
                href={item.href}
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <IconComponent
                  size={14}
                  color={iconColor}
                  style={{ flexShrink: 0 }}
                />
                <span>{item.label}</span>
              </a>
            </li>
          );
        }
        return (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        );
      });
    } else if (isSet3) {
      tocTitle =
        currentLang === "en"
          ? "Set 3 · Backend & DB"
          : "แบบฝึก 3 · Backend & DB";
      tocList = [
        {
          href: "#T1",
          label:
            currentLang === "en"
              ? "Q1: Immutable Dependencies"
              : "Q1: การจัดการ Dependencies",
          isQuestion: true,
          id: "T1",
        },
        {
          href: "#T2",
          label:
            currentLang === "en"
              ? "Q2: Environment Security"
              : "Q2: ความปลอดภัยของ Env",
          isQuestion: true,
          id: "T2",
        },
        {
          href: "#T3",
          label:
            currentLang === "en"
              ? "Q3: Systemd File Definitions"
              : "Q3: นิยามไฟล์ Systemd",
          isQuestion: true,
          id: "T3",
        },
        {
          href: "#T4",
          label:
            currentLang === "en"
              ? "Q4: Passing Environment Variables"
              : "Q4: การส่งค่า Environment",
          isQuestion: true,
          id: "T4",
        },
        {
          href: "#T5",
          label:
            currentLang === "en"
              ? "Q5: Systemd Substitution Rules"
              : "Q5: กฎการแทนค่าของ Systemd",
          isQuestion: true,
          id: "T5",
        },
        {
          href: "#T6",
          label:
            currentLang === "en"
              ? "Q6: Cross-Origin Resource Sharing"
              : "Q6: การตั้งค่า CORS",
          isQuestion: true,
          id: "T6",
        },
        {
          href: "#T7",
          label:
            currentLang === "en"
              ? "Q7: Pre-Flight Checks"
              : "Q7: การตรวจสอบก่อนใช้งาน",
          isQuestion: true,
          id: "T7",
        },
        {
          href: "#T8",
          label:
            currentLang === "en"
              ? "Q8: Password Escaping in URLs"
              : "Q8: การเข้ารหัสรหัสผ่านใน URL",
          isQuestion: true,
          id: "T8",
        },
        {
          href: "#T9",
          label:
            currentLang === "en"
              ? "Q9: Database Isolation"
              : "Q9: การแยกส่วนฐานข้อมูล",
          isQuestion: true,
          id: "T9",
        },
        {
          href: "#T10",
          label:
            currentLang === "en"
              ? "Q10: OS-level Authentication"
              : "Q10: การยืนยันตัวตนระดับ OS",
          isQuestion: true,
          id: "T10",
        },
      ].map((item) => {
        if (item.isQuestion) {
          const status = questionStatuses[item.id] || "idle";
          let IconComponent = Circle;
          let iconColor = "rgba(255,255,255,0.2)"; // idle

          if (status === "correct") {
            IconComponent = CheckCircle2;
            iconColor = "var(--success)";
          }
          if (status === "incorrect") {
            IconComponent = XCircle;
            iconColor = "var(--fail)";
          }

          return (
            <li key={item.href}>
              <a
                href={item.href}
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <IconComponent
                  size={14}
                  color={iconColor}
                  style={{ flexShrink: 0 }}
                />
                <span>{item.label}</span>
              </a>
            </li>
          );
        }
        return (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        );
      });
    } else if (isSet4) {
      tocTitle =
        currentLang === "en"
          ? "Set 4 · Reverse Proxy"
          : "แบบฝึก 4 · Reverse Proxy";
      tocList = [];
    } else if (isClass2) {
      tocTitle =
        currentLang === "en"
          ? "Class 2 · Managing Processes"
          : "สารบัญคลาส 2 · Managing Processes";
      tocList = toc2.map((item) => (
        <li key={item.href}>
          <a href={item.href}>{item.label}</a>
        </li>
      ));
    } else {
      tocTitle = <span dangerouslySetInnerHTML={tHtml("t_8")} />;
      tocList = (
        <>
          <li>
            <a href="#intro" dangerouslySetInnerHTML={tHtml("t_9")} />
          </li>
          <li>
            <a href="#anatomy" dangerouslySetInnerHTML={tHtml("t_10")} />
          </li>
          <li>
            <a href="#history" dangerouslySetInnerHTML={tHtml("t_11")} />
          </li>
          <li>
            <a href="#editing" dangerouslySetInnerHTML={tHtml("t_12")} />
          </li>
          <li>
            <a href="#bashrc" dangerouslySetInnerHTML={tHtml("t_13")} />
          </li>
          <li>
            <a href="#identity" dangerouslySetInnerHTML={tHtml("t_14")} />
          </li>
          <li>
            <a href="#ownership" dangerouslySetInnerHTML={tHtml("t_15")} />
          </li>
          <li>
            <a href="#users" dangerouslySetInnerHTML={tHtml("t_16")} />
          </li>
          <li>
            <a href="#packages" dangerouslySetInnerHTML={tHtml("t_17")} />
          </li>
          <li>
            <a href="#services" dangerouslySetInnerHTML={tHtml("t_18")} />
          </li>
          <li>
            <a href="#quiz" dangerouslySetInnerHTML={tHtml("t_19")} />
          </li>
          <li>
            <a href="#cheatsheet" dangerouslySetInnerHTML={tHtml("t_20")} />
          </li>
        </>
      );
    }
  }

  return (
    <aside className="sidebar" id="sidebar">
      {renderNavLinks()}
      <div className="toc-title">{tocTitle}</div>
      <ul className="toc" id="tocList">
        {tocList}
      </ul>
    </aside>
  );
};

export default TableOfContents;
