import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useI18n } from "../context/I18nContext";
import { COURSES } from "../data/courses";

// Previous and next page in sidebar order. Renders nothing when the path is not in a course list.
export default function PageNav() {
  const { pathname } = useLocation();
  const { currentLang } = useI18n();
  const en = currentLang === "en";
  const course = pathname.split("/")[1];
  const pages = COURSES[course] || [];
  const i = pages.findIndex(([slug]) => pathname === `/${course}/${slug}`);
  if (i < 0) return null;
  const link = ([slug, a, b], dir) => (
    <Link to={`/${course}/${slug}`} className={`page-nav-${dir}`}>
      <small>{dir === "prev" ? (en ? "Previous" : "ก่อนหน้า") : (en ? "Next" : "ถัดไป")}</small>
      {en ? a : b}
    </Link>
  );
  return (
    <nav className="page-nav" aria-label={en ? "Previous and next page" : "หน้าก่อนหน้าและถัดไป"}>
      {i > 0 ? link(pages[i - 1], "prev") : <span />}
      {i < pages.length - 1 ? link(pages[i + 1], "next") : <span />}
    </nav>
  );
}
