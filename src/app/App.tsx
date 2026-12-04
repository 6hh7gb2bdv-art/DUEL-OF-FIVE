import { useState, type CSSProperties } from "react";
import { ELEMENTS, type ElementId } from "../game/elements";

type Screen = "home" | "duel";

function ElementArtwork({
  element,
  className = "",
}: {
  element: (typeof ELEMENTS)[number];
  className?: string;
}) {
  return (
    <span
      className={`element-art element-art--${element.id} ${className}`}
      style={{ "--element-color": element.color } as CSSProperties}
      aria-hidden="true"
    >
      <span className="element-fallback">
        <span className="element-feature" />
        <span className="element-eyes">
          <i />
          <i />
        </span>
        <span className="element-mouth" />
      </span>
      <img
        src={`/assets/elements/${element.id}.webp`}
        alt=""
        onLoad={(event) => event.currentTarget.parentElement?.classList.add("has-asset")}
        onError={(event) => {
          event.currentTarget.hidden = true;
        }}
      />
    </span>
  );
}

function UnknownArtwork() {
  return (
    <span className="unknown-art" aria-hidden="true">
      <span />
      <i>?</i>
    </span>
  );
}

function BrandDots() {
  return (
    <span className="brand-dots" aria-hidden="true">
      {ELEMENTS.map((element) => (
        <i key={element.id} style={{ backgroundColor: element.color }} />
      ))}
    </span>
  );
}

function ScorePips() {
  return (
    <div className="score-pips" aria-label="0 point sur 3">
      <i />
      <i />
      <i />
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [selectedElement, setSelectedElement] = useState<ElementId | null>(null);
  const [rulesOpen, setRulesOpen] = useState(false);
  const selected = ELEMENTS.find((element) => element.id === selectedElement) ?? null;

  const openDuel = () => {
    setSelectedElement(null);
    setScreen("duel");
  };

  const returnHome = () => {
    setSelectedElement(null);
    setScreen("home");
  };

  if (screen === "duel") {
    return (
      <main className="app-shell">
        <div className="app-frame duel-frame">
          <header className="duel-topbar">
            <button className="back-button puffy-button" onClick={returnHome} type="button">
              <span aria-hidden="true">←</span>
              <span>Accueil</span>
            </button>
            <div className="round-indicator">
              <span className="round-dots" aria-hidden="true">
                <i />
                <i />
              </span>
              <span>MANCHE 1</span>
              <b>•</b>
              <span>Premier à 3 points</span>
            </div>
          </header>

          <section className="duel-content" aria-labelledby="duel-title">
            <div className="duel-heading">
              <h1 className="duel-title" id="duel-title">
                À toi de jouer !
              </h1>
              <p className="duel-intro">Choisis ton élément, l’IA va choisir le sien.</p>
            </div>

            <div className="arena" aria-label="Arène du duel">
              <div className="player-column">
                <article className="player-card player-card--human">
                  <div className="player-card-heading">
                    <span>TOI</span>
                    <strong className="score-badge score-badge--human">0</strong>
                  </div>
                  <div className={`player-slot ${selected ? "player-slot--selected" : ""}`}>
                    {selected ? (
                      <ElementArtwork element={selected} className="slot-art" />
                    ) : (
                      <span className="slot-question">?</span>
                    )}
                  </div>
                  <p className="slot-caption">{selected ? selected.name : "Choisis ton élément"}</p>
                </article>
                <ScorePips />
              </div>

              <span className="versus-badge" aria-label="contre">
                VS
              </span>

              <div className="player-column">
                <article className="player-card player-card--ai">
                  <div className="player-card-heading">
                    <span>IA</span>
                    <strong className="score-badge score-badge--ai">0</strong>
                  </div>
                  <div className="ai-slot">
                    <UnknownArtwork />
                  </div>
                  <p className="slot-caption slot-caption--ai">En attente</p>
                </article>
                <ScorePips />
              </div>
            </div>

            <section className="element-selector" aria-labelledby="selector-title">
              <h2 id="selector-title">CHOISIS TON ÉLÉMENT</h2>
              <div className="element-capsules">
                {ELEMENTS.map((element) => {
                  const active = selectedElement === element.id;
                  return (
                    <button
                      aria-pressed={active}
                      className={`element-capsule element-capsule--${element.id}${active ? " is-selected" : ""}`}
                      key={element.id}
                      onClick={() => setSelectedElement(element.id)}
                      style={{ "--element-color": element.color } as CSSProperties}
                      type="button"
                    >
                      <span className="capsule-art-well">
                        <ElementArtwork element={element} className="capsule-art" />
                      </span>
                      <span className="capsule-name">{element.name}</span>
                      <span className="capsule-label">{element.label}</span>
                      <span className="capsule-check" aria-hidden="true">
                        ✓
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            <div className="duel-action-area">
              <button
                className="primary-button puffy-button"
                disabled={!selectedElement}
                type="button"
                title="La validation de manche sera raccordée dans la phase suivante."
              >
                <span>VALIDER MON CHOIX</span>
                <span className="button-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </div>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <div className="app-frame home-frame">
        <header className="home-topbar">
          <div className="brand-lockup" aria-label="Duel of Five">
            <BrandDots />
            <span>DUEL OF FIVE</span>
          </div>
          <button
            className="preview-chip puffy-pill puffy-button"
            onClick={() => setRulesOpen(true)}
            type="button"
            aria-haspopup="dialog"
            aria-expanded={rulesOpen}
          >
            PREVIEW
          </button>
        </header>

        {rulesOpen && (
          <div
            className="rules-overlay"
            role="presentation"
            onClick={() => setRulesOpen(false)}
          >
            <section
              className="rules-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="rules-title"
              onClick={(event) => event.stopPropagation()}
            >
              <h2 id="rules-title">Règles du jeu</h2>
              <p>
                Choisis un élément parmi les cinq : chacun en bat deux et perd contre
                deux autres.
              </p>
              <p>
                Le même élément des deux côtés donne une égalité : aucun point
                n’est marqué.
              </p>
              <p>
                Le premier joueur à atteindre 3 points remporte le duel.
              </p>
              <button
                className="primary-button puffy-button rules-close"
                onClick={() => setRulesOpen(false)}
                type="button"
              >
                Compris
              </button>
            </section>
          </div>
        )}
        <section className="home-content" aria-labelledby="home-title">
          <div className="showcase" aria-label="Les cinq éléments">
            <div className="showcase-stage">
              {ELEMENTS.map((element) => (
                <div
                  className={`showcase-character showcase-character--${element.id}`}
                  key={element.id}
                >
                  <ElementArtwork element={element} className="showcase-art" />
                </div>
              ))}
            </div>
            <div className="showcase-shelf" />
            <div className="showcase-shadow" />
          </div>

          <div className="home-copy">
            <p className="home-kicker">
              <span>•</span> LE DUEL DES CINQ ÉLÉMENTS <span>•</span>
            </p>
            <h1 className="home-title" id="home-title">
              <span>Lis ton adversaire.</span>
              <strong>Choisis ton élément.</strong>
            </h1>
            <p className="home-subtitle">
              Cinq forces. Un adversaire. À toi d’avoir le dernier mot.
            </p>
          </div>

          <section className="mode-section" aria-labelledby="mode-title">
            <div className="section-heading">
              <span>MODE DE JEU</span>
              <span>1 DISPONIBLE</span>
            </div>
            <div className="mode-card">
              <span className="mode-emblem" aria-hidden="true">
                <span className="mode-emblem-ring" />
                <BrandDots />
              </span>
              <span className="mode-copy">
                <span className="mode-overline">SOLO · CONTRE IA</span>
                <strong id="mode-title">Duel classique</strong>
                <span className="mode-description">Choix simultanés · Premier à 3 points</span>
              </span>
              <span className="mode-arrow" aria-hidden="true">
                ➜
              </span>
            </div>
            <button
              className="primary-button puffy-button home-cta"
              onClick={openDuel}
              type="button"
            >
              <span>Jouer contre l’IA</span>
              <span className="button-arrow" aria-hidden="true">
                ➜
              </span>
            </button>
          </section>
        </section>

        <footer className="home-footer" aria-label="Les cinq éléments">
          <span>IGNIS</span>
          <i>•</i>
          <span>AQUA</span>
          <i>•</i>
          <span>TERRA</span>
          <i>•</i>
          <span>FULGUR</span>
          <i>•</i>
          <span>SYLVA</span>
        </footer>
      </div>
    </main>
  );
}
