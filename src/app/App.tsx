import { useState } from "react";
import { ELEMENTS, type ElementId } from "../game/elements";

type Screen = "home" | "duel";

function ElementMascot({ id }: { id: ElementId }) {
  return (
    <span className={`element-mascot mascot-${id}`} aria-hidden="true">
      <img
        src={`/assets/elements/${id}.webp`}
        alt=""
        onError={(event) => {
          event.currentTarget.hidden = true;
        }}
      />
      <span className="mascot-fallback">
        <i />
        <i />
      </span>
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

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [selected, setSelected] = useState<ElementId | null>(null);
  const selectedElement = ELEMENTS.find((element) => element.id === selected) ?? null;

  const openDuel = () => {
    setSelected(null);
    setScreen("duel");
  };

  const returnHome = () => {
    setSelected(null);
    setScreen("home");
  };

  if (screen === "duel") {
    return (
      <main className="app-shell">
        <div className="app-frame duel-frame">
          <header className="topbar duel-topbar">
            <button className="puffy-button back-button" onClick={returnHome} type="button">
              <span aria-hidden="true">←</span> Accueil
            </button>
            <div className="round-indicator">
              <span className="round-dots" aria-hidden="true">
                <i />
                <i />
              </span>
              <strong>MANCHE 1</strong>
              <span>• Premier à 3 points</span>
            </div>
          </header>

          <section className="duel-content" aria-labelledby="duel-title">
            <div className="duel-heading">
              <h1 id="duel-title">À toi de jouer !</h1>
              <p>Choisis ton élément, l’IA va choisir le sien.</p>
            </div>

            <div className="arena" aria-label="Arène du duel">
              <article className="player-card puffy-player">
                <div className="player-card-top">
                  <strong>TOI</strong>
                  <span className="score-inset">0</span>
                </div>
                <div className={`player-slot ${selectedElement ? "has-selection" : ""}`}>
                  {selectedElement ? (
                    <>
                      <ElementMascot id={selectedElement.id} />
                      <strong>{selectedElement.name}</strong>
                    </>
                  ) : (
                    <span className="question-mark">?</span>
                  )}
                </div>
                <span className="slot-caption">
                  {selectedElement ? selectedElement.label : "Choisis ton élément"}
                </span>
              </article>

              <div className="vs-badge">VS</div>

              <article className="player-card ai-card puffy-ai">
                <div className="player-card-top">
                  <strong>IA</strong>
                  <span className="score-inset">0</span>
                </div>
                <div className="ai-slot">
                  <span className="ai-silhouette">
                    <i />
                    <b />
                  </span>
                  <span className="ai-question">?</span>
                </div>
                <span className="slot-caption">Adversaire</span>
              </article>
            </div>

            <div className="score-track" aria-label="Score : 0 sur 3 pour chaque joueur">
              <div className="score-balls" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <div className="score-balls ai-balls" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
            </div>

            <section className="element-board" aria-labelledby="element-board-title">
              <h2 id="element-board-title">CHOISIS TON ÉLÉMENT</h2>
              <div className="element-capsules">
                {ELEMENTS.map((element) => {
                  const active = selected === element.id;
                  return (
                    <button
                      aria-pressed={active}
                      className={`element-capsule capsule-${element.id}${active ? " is-selected" : ""}`}
                      key={element.id}
                      onClick={() => setSelected(element.id)}
                      type="button"
                    >
                      <span className="capsule-well">
                        <ElementMascot id={element.id} />
                      </span>
                      <strong>{element.name}</strong>
                      <span>{element.label}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            <button className="puffy-button primary-button" disabled={!selected} type="button">
              <span>VALIDER MON CHOIX</span>
              <span className="button-arrow" aria-hidden="true">
                →
              </span>
            </button>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <div className="app-frame home-frame">
        <header className="topbar">
          <div className="brand-lockup">
            <BrandDots />
            <strong>DUEL OF FIVE</strong>
          </div>
          <span className="puffy-button preview-chip">PREVIEW</span>
        </header>

        <section className="home-content" aria-labelledby="home-title">
          <div className="showcase" aria-label="Les cinq éléments">
            <div className="showcase-shelf">
              {ELEMENTS.map((element) => (
                <div className="showcase-item" key={element.id}>
                  <ElementMascot id={element.id} name={element.name} />
                </div>
              ))}
            </div>
          </div>

          <div className="home-copy">
            <p className="eyebrow">• LE DUEL DES CINQ ÉLÉMENTS •</p>
            <h1 id="home-title">
              <span>Lis ton adversaire.</span>
              <span>Choisis ton élément.</span>
            </h1>
            <p className="home-subtitle">
              Cinq forces. Un adversaire. À toi d’avoir le dernier mot.
            </p>
          </div>

          <section className="mode-section" aria-labelledby="mode-title">
            <div className="section-heading">
              <h2>MODE DE JEU</h2>
              <span>1 DISPONIBLE</span>
            </div>
            <div className="mode-card puffy-light">
              <div className="mode-emblem" aria-hidden="true">
                <span className="emblem-ring">
                  <BrandDots />
                </span>
              </div>
              <div className="mode-copy">
                <span>SOLO · CONTRE IA</span>
                <strong id="mode-title">Duel classique</strong>
                <p>Choix simultanés · Premier à 3 points</p>
              </div>
              <span className="mode-arrow" aria-hidden="true">
                ➜
              </span>
            </div>
            <button
              className="puffy-button primary-button home-cta"
              onClick={openDuel}
              type="button"
            >
              <span>Jouer contre l’IA</span>
              <span className="button-arrow" aria-hidden="true">
                →
              </span>
            </button>
          </section>
        </section>

        <footer className="home-footer">
          <span>IGNIS</span>
          <i /> <span>AQUA</span>
          <i /> <span>TERRA</span>
          <i />
          <span>FULGUR</span>
          <i /> <span>SYLVA</span>
        </footer>
      </div>
    </main>
  );
}
