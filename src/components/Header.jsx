import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import { useI18n } from "../context/I18nContext";

const Header = () => {
  const { currentLang, changeLanguage, tHtml } = useI18n();
  const location = useLocation();

  return (
    <div className="topbar">
      <button className="menu-btn" id="menuBtn" aria-label="Toggle Menu">
        <Menu size={20} />
      </button>
      <div
        className="brand"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontSize: "1.1rem",
          fontWeight: 600,
          fontFamily: "monospace",
        }}
      >
        <Link to="/" style={{ color: "var(--orange)", textDecoration: "none" }}>
          ~
        </Link>
        {location.pathname
          .split("/")
          .filter(Boolean)
          .map((part, index, arr) => {
            const isINT182 = location.pathname.includes("/int182");
            const isINT144 = location.pathname.includes("/int144");
            const isINT191 = location.pathname.includes("/int191");
            const isINT161 = location.pathname.includes("/int161");
            const accentColor = isINT161
              ? "hsl(145, 65%, 55%)"
              : isINT191
              ? "hsl(262, 80%, 72%)"
              : isINT182
              ? "#f472b6"
              : isINT144
                ? "hsl(185, 70%, 55%)"
                : "#E95420";
            return (
              <React.Fragment key={index}>
                <span style={{ color: "rgba(255,255,255,0.3)" }}>/</span>
                {index === arr.length - 1 ? (
                  <span style={{ color: "#fff" }}>{part}</span>
                ) : (
                  <Link
                    to={`/${arr.slice(0, index + 1).join("/")}`}
                    style={{ color: accentColor, textDecoration: "none" }}
                  >
                    {part}
                  </Link>
                )}
              </React.Fragment>
            );
          })}
      </div>
    </div>
  );
};

export default Header;
