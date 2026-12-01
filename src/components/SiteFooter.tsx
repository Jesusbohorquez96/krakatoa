import { ExternalLink, Facebook, Instagram, MessageCircle } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-socials">
        <a
          href="https://wa.me/573208561344"
          target="_blank"
          rel="noreferrer"
          aria-label="Krakatoa en WhatsApp"
        >
          <MessageCircle size={14} /> WhatsApp
        </a>
        <a
          href="https://www.instagram.com/krakatoaparrilla/"
          target="_blank"
          rel="noreferrer"
          aria-label="Krakatoa en Instagram"
        >
          <Instagram size={14} /> Instagram
        </a>
        <a
          href="https://www.facebook.com/krakatoaparrilla"
          target="_blank"
          rel="noreferrer"
          aria-label="Krakatoa en Facebook"
        >
          <Facebook size={14} /> Facebook
        </a>
      </div>
      <p className="footer-credit">
        Creado por{' '}
        <a href="https://code-river.netlify.app/" target="_blank" rel="noreferrer">
          Code Rivers Apps <ExternalLink size={11} />
        </a>
      </p>
    </footer>
  );
}
