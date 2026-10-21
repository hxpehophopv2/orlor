import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../components/Header';
import TableOfContents from '../components/TableOfContents';

export default function SubjectLayout() {
  const { pathname } = useLocation();
  // Theme classes live in index.css; contents keeps header/sidebar/main in the same grid flow.
  const theme = pathname.startsWith('/int191') ? 'int191-theme' : pathname.startsWith('/int144') ? 'int144-theme' : pathname.startsWith('/int182') ? 'int182-theme' : '';
  return (
    <div className={theme} style={{ display: 'contents' }}>
      <Header />
      <div className="overlay" id="overlay"></div>
      <div className="layout">
        <TableOfContents />
        <Outlet />
      </div>
    </div>
  );
}
