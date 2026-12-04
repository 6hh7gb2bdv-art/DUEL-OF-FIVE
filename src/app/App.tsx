import { useState, type CSSProperties } from "react";
import BlobMascot from "../components/BlobMascot";
import { ELEMENTS, type ElementId } from "../game/elements";

type Screen = "home" | "duel";

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [selectedElement, setSelectedElement] = useState<ElementId | null>(null);
  const [isLocked, setIsLocked] = useState(false);

  const openDuel = () => {
    setSelectedElement(null);
    setIsLocked(false);
    setScreen("duel");
  };

  const returnHome = () => {
    setScreen("home");
    setSelectedElement(null);
    setIsLocked(false);
  };

  if (screen === "duel") {
    const selected = ELEMENTS.find((element) => element.id === selectedElement);

    return (
      <main className="app-shell">
        <div className="app-frame duel-frame">
          <header className="topbar">
            <button className="back-button fluffy-surface" onClick={returnHome} type="button">
              <span aria-hidden="true">←</span>
              <span>Accueil</span>
            </button>
            <div className="brand-lockup" aria-label="Duel of Five">
              <span className="brand-dots" aria-hidden="true">
                {ELEMENTS.map((element) => (
                  <i key={element.id} style={{ backgroundColor: element.color }} />
                ))}
              </span>
              <span>DUEL OF FIVE</span>
            </div>
          </header>

          <section className="duel-content" aria-labelledby="duel-title">
            <div className="screen-kicker">
              <span className="kicker-dot" />
              MODE CLASSIQUE
            </div>
            <h1 className="duel-title" id="duel-title">
              Choisis ton <span>élément.</span>
            </h1>
            <p className="duel-intro">
              Cinq éléments. Deux joueurs. Un seul choix à faire.
            </p>

            <div className="opponent-strip fluffy-surface">
              <span className="opponent-orb" aria-hidden="true">
                <span />
              </span>
              <div>
                <span className="strip-label">DUEL EN LIGNE</span>
                <p>La recherche d’adversaire arrive bientôt.</p>
              </div>
              <span className="coming-chip">APERÇU</span>
            </div>

            <div className="element-section">
              <div className="section-heading">
                <span>TON ÉLÉMENT</span>
                <span className="selection-count">{selected ? "1 / 1" : "CHOISIS 1"}</span>
              </div>
              <div className="element-grid">
                {ELEMENTS.map((element) => {
                  const active = selectedElement === element.id;

                  return (
                    <button
                      aria-pressed={active}
                      className={`element-choice fluffy-surface${active ? " is-selected" : ""}`}
                      key={element.id}
                      onClick={() => {
                        setSelectedElement(element.id);
                        setIsLocked(false);
                      }}
                      style={{ "--element-color": element.color } as CSSProperties}
                      type="button"
                    >
                      <span className="choice-glow" />
                      <BlobMascot color={element.color} size="medium" />
                      <span className="choice-name">{element.name}</span>
                      <span className="choice-label">{element.label}</span>
                      {active && <span className="selected-mark" aria-label="Sélectionné">✓</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="duel-action-area">
              {isLocked && selected ? (
                <div className="locked-message fluffy-surface" role="status">
                  <BlobMascot color={selected.color} size="small" />
                  <div>
                    <strong>{selected.name} est verrouillé.</strong>
                    <span>Ce choix est enregistré dans cet aperçu local.</span>
                  </div>
                  <button
                    className="change-choice"
                    onClick={() => setIsLocked(false)}
                    type="button"
                  >
                    Modifier
                  </button>
                </div>
              ) : (
                <button
                  className="primary-button fluffy-surface"
                  disabled={!selectedElement}
                  onClick={() => setIsLocked(true)}
                  type="button"
                >
                  <span>{selectedElement ? "Verrouiller mon choix" : "Choisis un élément"}</span>
                  <span className="button-arrow" aria-hidden="true">→</span>
                </button>
              )}
              <p className="prototype-note">
                Prototype visuel : les choix simultanés et le matchmaking seront connectés ensuite.
              </p>
            </div>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <div className="app-frame home-frame">
        <header className="topbar">
          <div className="brand-lockup" aria-label="Duel of Five">
            <span className="brand-dots" aria-hidden="true">
              {ELEMENTS.map((element) => (
                <i key={element.id} style={{ backgroundColor: element.color }} />
              ))}
            </span>
            <span>DUEL OF FIVE</span>
          </div>
          <span className="beta-chip">BETA</span>
        </header>

        <section className="home-content" aria-labelledby="home-title">
          <div className="mascot-stage" aria-hidden="true">
            <div className="mascot-cloud mascot-cloud-left" />
            <div className="mascot-cloud mascot-cloud-right" />
            <div className="mascot-line">
              {ELEMENTS.map((element, index) => (
                <div className={`hero-mascot hero-mascot-${index + 1}`} key={element.id}>
                  <BlobMascot color={element.color} size={index === 2 ? "large" : "medium"} />
                </div>
              ))}
            </div>
          </div>

          <div className="home-copy">
            <div className="screen-kicker">
              <span className="kicker-dot" />
              LE DUEL DES CINQ ÉLÉMENTS
            </div>
            <h1 className="home-title" id="home-title">
              Lis ton adversaire.
              <span>Choisis ton élément.</span>
            </h1>
            <p className="home-subtitle">
              Cinq forces. Deux joueurs. À toi d’avoir le dernier mot.
            </p>
          </div>

          <section className="mode-section" aria-labelledby="mode-title">
            <div className="section-heading">
              <span>MODE DE JEU</span>
              <span className="selection-count">1 DISPONIBLE</span>
            </div>
            <button className="mode-card fluffy-surface" onClick={openDuel} type="button">
              <span className="mode-emblem" aria-hidden="true">
                <span className="mode-emblem-ring" />
                <span className="mode-emblem-dots">
                  {ELEMENTS.map((element) => (
                    <i key={element.id} style={{ backgroundColor: element.color }} />
                  ))}
                </span>
              </span>
              <span className="mode-copy">
                <span className="mode-overline">1 CONTRE 1</span>
                <strong id="mode-title">Duel classique</strong>
                <span className="mode-description">Choix simultané · Premier à 3 points</span>
              </span>
              <span className="mode-arrow" aria-hidden="true">→</span>
            </button>

            <button className="primary-button fluffy-surface home-cta" onClick={openDuel} type="button">
              <span>Accéder au duel</span>
              <span className="button-arrow" aria-hidden="true">→</span>
            </button>
          </section>
        </section>

        <footer className="home-footer">
          <span>IGNIS</span><i /> <span>AQUA</span><i /> <span>TERRA</span><i /> <span>FULGUR</span><i /> <span>SYLVA</span>
        </footer>
      </div>
    </main>
  );
}
