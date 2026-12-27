import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "THE SYSTEM", to: "/system" },
  { label: "DRIVER APP", to: "/driver" },
  { label: "FLEET ADMIN", to: "/admin" },
  { label: "PARTNERS", to: "/partner" },
  { label: "SCORING", to: "/scoring" },
  { label: "FAQ", to: "/faq" },
];

export function Header() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="site-header">
      <div className="site-nav">
        <Link to="/" className="brand-lockup" aria-label="Drive Pulse home" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" alt="Drive Pulse" className="brand-mark-img" />
          <span className="brand-name">DRIVE<span>PULSE</span><small>DRIVER INTELLIGENCE</small></span>
        </Link>

        <div className="nav-center hidden lg:flex">
          <span className="nav-index">01—06</span>
          {links.map((item, index) => (
            <Link to={item.to} key={item.label} aria-current={isActive(item.to) ? "page" : undefined} className={`nav-link ${isActive(item.to) ? "nav-link-active" : ""}`} onClick={() => setOpen(false)}>
              <span className="nav-link-number">0{index + 1}</span>{item.label}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <Link to="/download" className="nav-download">GET THE APP <ArrowUpRight size={15} strokeWidth={2.5} /></Link>
          <button
            className="nav-menu lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-navigation" className="mobile-menu lg:hidden">
          {links.map((item, index) => (
            <Link to={item.to} key={item.label} aria-current={isActive(item.to) ? "page" : undefined} onClick={() => setOpen(false)}><span>0{index + 1}</span>{item.label}<ArrowUpRight size={16} /></Link>
          ))}
          <Link to="/download" className="mobile-download" onClick={() => setOpen(false)}>DOWNLOAD THE APP <ArrowUpRight size={16} /></Link>
        </nav>
      )}
    </header>
  );
}
