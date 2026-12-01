import { ArrowRight, Clock3, Flame, MapPin, Sparkles } from 'lucide-react';

type HeroSectionProps = {
  onScrollToMenu: () => void;
};

export function HeroSection({ onScrollToMenu }: HeroSectionProps) {
  return (
    <section className="hero-section" id="inicio">
      <div className="hero-copy">
        <div className="eyebrow">
          <span /> Sabor que despierta los sentidos
        </div>
        <h1>
          Fuego en la parrilla.
          <br />
          <em>Actitud en cada mordida.</em>
        </h1>
        <p className="hero-description">
          Hamburguesas artesanales, ingredientes honestos y el espíritu de un
          volcán en erupción.
        </p>
        <div className="hero-actions">
          <button className="button button-primary" onClick={onScrollToMenu}>
            Ver el menú <ArrowRight size={17} />
          </button>
        </div>
        <div className="hero-meta">
          <span>
            <Clock3 size={16} /> Abierto hoy · 5:00 PM — 11:00 PM
          </span>
          <span>
            <MapPin size={16} /> Tame, Arauca
          </span>
        </div>
      </div>
      <div
        className="hero-art"
        aria-label="Ilustración de una hamburguesa en llamas"
      >
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="hero-stamp">
          <Flame size={28} />
          <span>
            100%<small>ARTESANAL</small>
          </span>
        </div>
        <div className="burger-illustration">
          <div className="burger-flame flame-left">
            <Flame size={74} />
          </div>
          <div className="bun bun-top">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="lettuce" />
          <div className="patty patty-top" />
          <div className="cheese" />
          <div className="patty" />
          <div className="lettuce lettuce-bottom" />
          <div className="bun bun-bottom" />
        </div>
        <div className="hero-note">
          <Sparkles size={14} /> Directo del fuego
        </div>
      </div>
    </section>
  );
}
