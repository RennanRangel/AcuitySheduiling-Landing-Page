import {
  BriefcaseBusiness,
  Camera,
  ChevronDown,
  ThumbsUp,
  Play,
} from "lucide-react";
import { footerColumns } from "../data/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <div className="footer__language">
          <select aria-label="Idioma">
            <option>Português</option>
            <option>English</option>
          </select>
          <ChevronDown aria-hidden="true" size={18} />
        </div>
        <span className="logo">acuityscheduling</span>
      </div>
      {footerColumns.map((col) => (
        <div key={col.title}>
          <h4>{col.title}</h4>
          {col.links.map((l) => (
            <a key={l} href="#">
              {l}
            </a>
          ))}
        </div>
      ))}
      <div className="footer__social" aria-label="Redes sociais">
        <a href="#" aria-label="Instagram">
          <Camera size={20} />
        </a>
        <a href="#" aria-label="Facebook">
          <ThumbsUp size={20} />
        </a>
        <a href="#" aria-label="LinkedIn">
          <BriefcaseBusiness size={20} />
        </a>
        <a href="#" aria-label="YouTube">
          <Play size={20} />
        </a>
      </div>
    </footer>
  );
}
