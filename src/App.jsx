import { useEffect } from "react";
import { Route, Routes, Navigate, useParams } from "react-router-dom";

import MinimalPortfolio from "./components/MinimalPortfolio";
import BlogPage from "./components/BlogPage";
import BlogPostPage from "./components/BlogPostPage";
import "./assets/css/index.css";

// Old multi-page URLs (/projects, /experience, …) now jump to the matching section
const SECTION_ALIASES = { skills: "skills", experience: "experience", projects: "projects", education: "skills", contact: "skills" };

const LegacyRedirect = () => {
  const { section } = useParams();
  const target = SECTION_ALIASES[section];
  return <Navigate to={target ? `/#${target}` : "/"} replace />;
};

const ScrollToHash = () => {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);
  return null;
};

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<><MinimalPortfolio /><ScrollToHash /></>} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/blog/:slug" element={<BlogPostPage />} />
      <Route path="/:section" element={<LegacyRedirect />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
