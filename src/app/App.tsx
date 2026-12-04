import { useState, type CSSProperties } from "react";
import { chooseAiElement } from "../game/ai";
import {
  createMatchState,
  getOutcomeLabel,
  resolveMatchRound,
  startNextRound,
  type MatchState,
} from "../game/duel";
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

function ScorePips({ score }: { score: number }) {
  return (
    <div className="score-pips" aria-label={`${score} point${score > 1 ? "s" : ""} sur 3`}>
      {[0, 1, 2].map((point) => (
        <i className={point < score ? "is-filled" : ""} key={point} />
      ))}
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [selectedElement, setSelectedElement] = useState<ElementId | null>(null);
  const [match, setMatch] = useState<MatchState>(() => createMatchState());
  const [rulesOpen, setRulesOpen] = useState(false);
  const selected = ELEMENTS.find((element) => element.id === selectedElement) ?? null;

  const openDuel = () => {
    setSelectedElement(null);
    setMatch(createMatchState());
    setScreen("duel");
  };

  const validateChoice = () => {
    if (!selectedElement || match.status !== "selecting") return;
    setMatch(resolveMatchRound(match, selectedElement, chooseAiElement()));
  };

  const advanceMatch = () => {
    if (match.status === "round-complete") {
      setMatch(startNextRound(match));
      setSelectedElement(null);
    } else if (match.status === "finished") {
      setMatch(createMatchState());
      setSelectedElement(null);
    }
  };

  const resolvedPlayerChoice = match.lastRound?.player1Choice;
  const opponentChoice = match.lastRound?.player2Choice;
  const opponentElement = ELEMENTS.find((element) => element.id === opponentChoice) ?? null;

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
              <span>MANCHE {match.roundNumber}</span>
              <b>•</b>
              <span>Premier à {match.targetScore} points</span>
            </div>
          </header>

          <section className="duel-content" aria-labelledby="duel-title">
            <div className="duel-heading">
              <h1 className="duel-title" id="duel-title">
                À toi de jouer !
              </h1>
              <p className="duel-intro">
                {match.status === "finished"
                  ? `${match.winner === "player1" ? "Tu remportes" : "L’IA remporte"} le duel !`
                  : match.status === "round-complete"
                    ? getOutcomeLabel(match.lastRound!.outcome)
                    : "Choisis ton élément, l’IA va choisir le sien."}
              </p>
            </div>

            <div className="arena" aria-label="Arène du duel">
              <div className="player-column">
                <article className="player-card player-card--human">
                  <div className="player-card-heading">
                    <span>TOI</span>
                    <strong className="score-badge score-badge--human">
                      {match.score.player1}
                    </strong>
                  </div>
                  <div className={`player-slot ${selected ? "player-slot--selected" : ""}`}>
                    {match.lastRound ? (
                      <ElementArtwork
                        element={ELEMENTS.find(
                          (element) => element.id === match.lastRound!.player1Choice,
                        )!}
                        className="slot-art"
                      />
                    ) : selected ? (
                      <ElementArtwork element={selected} className="slot-art" />
                    ) : (
                      <span className="slot-question">?</span>
                    )}
                  </div>
                  <p className="slot-caption">
                    {match.lastRound
                      ? ELEMENTS.find((element) => element.id === resolvedPlayerChoice)?.name
                      : selected
                        ? selected.name
                        : "Choisis ton élément"}
                  </p>
                </article>
                <ScorePips score={match.score.player1} />
              </div>

              <span className="versus-badge" aria-label="contre">
                VS
              </span>

              <div className="player-column">
                <article className="player-card player-card--ai">
                  <div className="player-card-heading">
                    <span>IA</span>
                    <strong className="score-badge score-badge--ai">{match.score.player2}</strong>
                  </div>
                  <div className="ai-slot">
                    {opponentElement ? (
                      <ElementArtwork element={opponentElement} className="slot-art" />
                    ) : (
                      <UnknownArtwork />
                    )}
                  </div>
                  <p className="slot-caption slot-caption--ai">
                    {opponentElement?.name ?? "En attente"}
                  </p>
                </article>
                <ScorePips score={match.score.player2} />
              </div>
            </div>

            <section className="element-selector" aria-labelledby="selector-title">
              <h2 id="selector-title">CHOISIS TON ÉLÉMENT</h2>
              <div className="element-capsules">
                {ELEMENTS.map((element) => {
                  const active = selectedElement === element.id;
                  const selectionLocked = match.status !== "selecting";
                  return (
                    <button
                      aria-pressed={active}
                      disabled={selectionLocked}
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
              {match.status === "selecting" ? (
                <button
                  className="primary-button puffy-button"
                  disabled={!selectedElement}
                  onClick={validateChoice}
                  type="button"
                >
                  <span>VALIDER MON CHOIX</span>
                  <span className="button-arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              ) : (
                <button
                  className="primary-button puffy-button"
                  onClick={advanceMatch}
                  type="button"
                >
                  <span>{match.status === "finished" ? "REJOUER" : "MANCHE SUIVANTE"}</span>
                  <span className="button-arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              )}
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
          <div className="rules-overlay" role="presentation" onClick={() => setRulesOpen(false)}>
            <section
              className="rules-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="rules-title"
              onClick={(event) => event.stopPropagation()}
            >
              <h2 id="rules-title">Règles du jeu</h2>
              <p>
                Choisis un élément parmi les cinq : chacun en bat deux et perd contre deux autres.
              </p>
              <p>Le même élément des deux côtés donne une égalité : aucun point n’est marqué.</p>
              <p>Le premier joueur à atteindre 3 points remporte le duel.</p>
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
