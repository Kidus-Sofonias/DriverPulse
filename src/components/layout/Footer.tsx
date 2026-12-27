import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link to="/" className="footer-brand"><img src="/favicon.svg" alt="Drive Pulse" className="brand-mark-img" /><span>DRIVE PULSE</span></Link>
        <p>Better signals.<br /><b>Safer miles.</b></p>
        <Link className="footer-cta" to="/download">GET THE APP <ArrowUpRight size={16} /></Link>
      </div>
      <div className="footer-bottom"><span>DRIVE PULSE · DRIVER INTELLIGENCE</span><span>BUILT FOR THE ROAD AHEAD</span><nav aria-label="Support and legal"><Link to="/privacy">PRIVACY</Link><Link to="/download#release">RELEASES</Link><a href="mailto:sofoniaskidus@gmail.com">CONTACT <ArrowUpRight size={13} /></a></nav></div>
    </footer>
  );
}
