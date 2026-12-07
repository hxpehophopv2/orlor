import React, { useEffect, useState, useRef } from "react";
import { Routes, Route, Navigate, useLocation, Link } from "react-router-dom";
import Home from "./pages/Home";
import SubjectLayout from "./layouts/SubjectLayout";
import Class1 from "./pages/Class1";
import Class2 from "./pages/Class2";
import Class3 from "./pages/Class3";
import Class4 from "./pages/Class4";
import Class5 from "./pages/Class5";
import INT134_Set1 from "./pages/INT134_Set1";
import INT134_Set2 from "./pages/INT134_Set2";
import INT134_Set3 from "./pages/INT134_Set3";
import INT134_Set4 from "./pages/INT134_Set4";
import INT182_Class1 from "./pages/INT182_Class1";
import INT182_Class2 from "./pages/INT182_Class2";
import INT182_Class3 from "./pages/INT182_Class3";
import INT182_Class4 from "./pages/INT182_Class4";
import INT182_Class5 from "./pages/INT182_Class5";
import INT182_Class6 from "./pages/INT182_Class6";
import INT182_Class7 from "./pages/INT182_Class7";
import INT182_Class8 from "./pages/INT182_Class8";
import INT182_Class9 from "./pages/INT182_Class9";
import INT182_Class10 from "./pages/INT182_Class10";
import INT182_Class11 from "./pages/INT182_Class11";
import INT182_Class12 from "./pages/INT182_Class12";
import INT182_Class13 from "./pages/INT182_Class13";
import INT182_CheatSheet from "./pages/INT182_CheatSheet";
import INT144_Class1 from "./pages/INT144_Class1";
import INT144_Class2 from "./pages/INT144_Class2";
import INT144_Class3 from "./pages/INT144_Class3";
import INT144_Class4 from "./pages/INT144_Class4";
import INT144_Class5 from "./pages/INT144_Class5";
import INT191_Class6 from "./pages/INT191_Class6";
import INT191_Class7 from "./pages/INT191_Class7";
import INT191_Class8 from "./pages/INT191_Class8";
import INT191_Class9 from "./pages/INT191_Class9";
import INT191_Class10 from "./pages/INT191_Class10";
import INT161_Stub from "./pages/INT161_Stub";
import INT161_Class1 from "./pages/INT161_Class1";
import INT161_Class2 from "./pages/INT161_Class2";
import INT161_Class3 from "./pages/INT161_Class3";
import INT161_Class4 from "./pages/INT161_Class4";
import INT161_Class6 from "./pages/INT161_Class6";
import INT161_Class7 from "./pages/INT161_Class7";
import INT161_Class8 from "./pages/INT161_Class8";
import INT161_Class9 from "./pages/INT161_Class9";
import INT161_Class12 from "./pages/INT161_Class12";
import INT161_Class13 from "./pages/INT161_Class13";
import INT161_Class14 from "./pages/INT161_Class14";
import INT161_Class15 from "./pages/INT161_Class15";
import INT161_LabExam from "./pages/INT161_LabExam";
import INT161_Walkthrough from "./pages/INT161_Walkthrough";
import INT161_Simulation from "./pages/INT161_Simulation";
import INT161_Class5 from "./pages/INT161_Class5";
import { INT161_CLASSES } from "./data/int161";
import { CHANGELOG } from "./data/changelog";
import Changelog from "./pages/Changelog";
import { useI18n } from "./context/I18nContext";
import gsap from "gsap";
import LoadingScreen from "./components/LoadingScreen";
import PageReveal from "./components/PageReveal";
import { SetProvider } from "./context/SetContext";
import "./index.css";
import "./progress.css";

// Classes with a real page; the rest render INT161_Stub.
const INT161_PAGES = { 1: <INT161_Class1 />, 2: <INT161_Class2 />, 3: <INT161_Class3 />, 4: <INT161_Class4 />, 5: <INT161_Class5 />, 6: <INT161_Class6 />, 7: <INT161_Class7 />, 8: <INT161_Class8 />, 9: <INT161_Class9 />, 12: <INT161_Class12 />, 13: <INT161_Class13 />, 14: <INT161_Class14 />, 15: <INT161_Class15 /> };

function App() {
  const { currentLang, loading } = useI18n();
  const location = useLocation();
  const [showToTop, setShowToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showProgress, setShowProgress] = useState(false);
  const [showBootScreen, setShowBootScreen] = useState(true);
  const progressTimeoutRef = useRef(null);

  // Initialize tooltips and IntersectionObserver when language or loading changes
  useEffect(() => {
    if (loading) return;

    // 1. Re-initialize Lucide icons
    if (window.lucide) {
      setTimeout(() => window.lucide.createIcons(), 10);
    }

    // 2. Initialize IntersectionObserver for Table of Contents
    const sections = document.querySelectorAll(".lesson");
    const navLinks = document.querySelectorAll(".toc a");

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + entry.target.id) {
              link.classList.add("active");
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach((sec) => observer.observe(sec));

    // 3. Mobile sidebar toggle
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");
    const menuBtn = document.getElementById("menuBtn");

    const showSidebar = () => {
      if (sidebar) sidebar.classList.add("show");
      if (overlay) overlay.classList.add("show");
    };
    const hideSidebar = () => {
      if (sidebar) sidebar.classList.remove("show");
      if (overlay) overlay.classList.remove("show");
    };

    if (menuBtn) menuBtn.addEventListener("click", showSidebar);
    if (overlay) overlay.addEventListener("click", hideSidebar);
    navLinks.forEach((l) => l.addEventListener("click", hideSidebar));

    // 4. Locked class pills in Header
    const lockedPills = document.querySelectorAll(
      ".class-pills .class-pill.locked",
    );
    const pillHandlers = [];
    lockedPills.forEach((p) => {
      p.dataset.orig = p.textContent;
      const handler = function (e) {
        e.preventDefault();
        clearTimeout(p._t);
        p.textContent = p.getAttribute("data-msg") || "Locked";
        p._t = setTimeout(function () {
          p.textContent = p.dataset.orig;
        }, 1800);
      };
      p.addEventListener("click", handler);
      pillHandlers.push({ p, handler });
    });

    return () => {
      observer.disconnect();
      if (menuBtn) menuBtn.removeEventListener("click", showSidebar);
      if (overlay) overlay.removeEventListener("click", hideSidebar);
      navLinks.forEach((l) => l.removeEventListener("click", hideSidebar));
      pillHandlers.forEach(({ p, handler }) =>
        p.removeEventListener("click", handler),
      );
    };
  }, [currentLang, loading, location.pathname]);

  // Scroll logic for ToTop and Progress
  useEffect(() => {
    const handleScroll = () => {
      setShowToTop(window.scrollY > 300);

      // Calculate progress
      const winScroll =
        document.body.scrollTop || document.documentElement.scrollTop;
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled = Math.round((winScroll / height) * 100);

      setScrollProgress(scrolled);
      setShowProgress(true);

      if (progressTimeoutRef.current) clearTimeout(progressTimeoutRef.current);
      progressTimeoutRef.current = setTimeout(() => {
        setShowProgress(false);
      }, 1500);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (progressTimeoutRef.current) clearTimeout(progressTimeoutRef.current);
    };
  }, []);

  if (loading) return null;

  return (
    <>
      {showBootScreen && (
        <LoadingScreen onComplete={() => setShowBootScreen(false)} />
      )}
      <SetProvider>
        <PageReveal ready={!showBootScreen}>
          <Routes>
            <Route path="/" element={<Home />} />
          <Route path="/changelog" element={<Changelog />} />
          <Route path="/int134" element={<SubjectLayout />}>
            <Route index element={<Navigate to="class1" replace />} />
            <Route path="class1" element={<Class1 />} />
            <Route path="class2" element={<Class2 />} />
            <Route path="class3" element={<Class3 />} />
            <Route path="class4" element={<Class4 />} />
            <Route path="class5" element={<Class5 />} />
            <Route path="set1" element={<INT134_Set1 />} />
            <Route path="set2" element={<INT134_Set2 />} />
            <Route path="set3" element={<INT134_Set3 />} />
            <Route path="set4" element={<INT134_Set4 />} />
          </Route>
          <Route path="/int182" element={<SubjectLayout />}>
            <Route index element={<Navigate to="class1" replace />} />
            <Route path="class1" element={<INT182_Class1 />} />
            <Route path="class2" element={<INT182_Class2 />} />
            <Route path="class3" element={<INT182_Class3 />} />
            <Route path="class4" element={<INT182_Class4 />} />
            <Route path="class5" element={<INT182_Class5 />} />
            <Route path="class6" element={<INT182_Class6 />} />
            <Route path="class7" element={<INT182_Class7 />} />
            <Route path="class8" element={<INT182_Class8 />} />
            <Route path="class9" element={<INT182_Class9 />} />
            <Route path="class10" element={<INT182_Class10 />} />
            <Route path="class11" element={<INT182_Class11 />} />
            <Route path="class12" element={<INT182_Class12 />} />
            <Route path="class13" element={<INT182_Class13 />} />
            <Route path="cheatsheet" element={<INT182_CheatSheet />} />
          </Route>
          <Route path="/int144" element={<SubjectLayout />}>
            <Route index element={<Navigate to="class1" replace />} />
            <Route path="class1" element={<INT144_Class1 />} />
            <Route path="class2" element={<INT144_Class2 />} />
            <Route path="class3" element={<INT144_Class3 />} />
            <Route path="class4" element={<INT144_Class4 />} />
            <Route path="class5" element={<INT144_Class5 />} />
          </Route>
          <Route path="/int161" element={<SubjectLayout />}>
            <Route index element={<Navigate to="class1" replace />} />
            {INT161_CLASSES.map((n) => (
              <Route key={n} path={`class${n}`} element={INT161_PAGES[n] ?? <INT161_Stub n={n} />} />
            ))}
            <Route path="lab-exam" element={<INT161_LabExam />} />
            <Route path="walkthrough" element={<INT161_Walkthrough />} />
            <Route path="simulation" element={<INT161_Simulation />} />
          </Route>
          <Route path="/int191" element={<SubjectLayout />}>
            <Route index element={<Navigate to="class6" replace />} />
            <Route path="class6" element={<INT191_Class6 />} />
            <Route path="class7" element={<INT191_Class7 />} />
            <Route path="class8" element={<INT191_Class8 />} />
            <Route path="class9" element={<INT191_Class9 />} />
            <Route path="class10" element={<INT191_Class10 />} />
          </Route>
          <Route
            path="*"
            element={
              <div style={{ padding: "20px" }}>
                Class not found or coming soon.
              </div>
            }
          />
        </Routes>
      </PageReveal>
      </SetProvider>

      {/* Global Footer */}
      <footer
        style={{
          textAlign: "center",
          padding: "16px 20px",
          color: "rgba(255,255,255,0.4)",
          fontSize: "0.85rem",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          background: "var(--aubergine-950)",
        }}
      >
        made by{" "}
        <a
          href="https://github.com/hxpehophopv2"
          target="_blank"
          rel="noreferrer"
          style={{
            color: "var(--pink)",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Hope/Wáng
        </a>{" "}
        prompting AI for days
        <Link to="/changelog" style={{ marginLeft: "16px", color: "inherit" }}>
          v{CHANGELOG[0].version}
        </Link>
      </footer>

      {/* Progress Indicator */}
      {location.pathname !== "/" && (
        <div className={`scroll-progress ${showProgress ? "visible" : ""}`}>
          {scrollProgress}%
        </div>
      )}

      <button
        id="toTop"
        className={showToTop ? "show" : ""}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="กลับขึ้นด้านบน"
      >
        <i data-lucide="arrow-up" className="icon-sm"></i>
      </button>
    </>
  );
}

export default App;
