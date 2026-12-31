import { ArrowUp } from "lucide-react";
import "./SiteFooter.css";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner container">
        <span className="eyebrow">End of transmission</span>
        <span className="site-footer-rule" aria-hidden="true" />
        <a className="site-footer-top eyebrow" href="/#home">
          Return to home <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
