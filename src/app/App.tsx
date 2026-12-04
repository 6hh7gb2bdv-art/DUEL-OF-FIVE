import { useState, type CSSProperties } from "react";
import BlobMascot from "../components/BlobMascot";
import { ELEMENTS, type ElementId } from "../game/elements";
import {
  beginOpponentSelection,
  createMatchState,
  getOutcomeLabel,
  getPlayerLabel,
  startNextRound,
  submitSelection,
  type MatchState,
} from "../game/duel";

type Screen = "home" | "duel";

function getElement(elementId: ElementId | null) {
  return ELEMENTS.find((element) => element.id === elementId) ?? null;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [match, setMatch] = useState<MatchState | null>(null);
  const [draftChoice, setDraftChoice] = useState<ElementId | null>(null);

  const openDuel = () => {
    setMatch(createMatchState(3));
    setDraftChoice(null);
    setScreen("duel");
  };

  const returnHome = () => {
    setScreen("home");
    setMatch(null);
    setDraftChoice(null);
  };

  const confirmSelection = () => {
    if (!match || !draftChoice || match.status !== "selecting") {
      return;
    }

    setMatch(submitSelection(match, match.activePlayer, draftChoice));
    setDraftChoice(null);
  };

  const continueHandoff = () => {
    if (match?.status === "handoff") {
      setMatch(beginOpponentSelection(match));
    }
  };

  const continueRound = () => {
    if (match?.status === "round-complete") {
      setMatch(startNextRound(match));
      setDraftChoice(null);
    }
  };

  const replayMatch = () => {
    setMatch(createMatchState(3));
    setDraftChoice(null);
  };

  if (screen === "duel" && match) {
    const selected = getElement(draftChoice);
    const player1Element = match.lastRound
      ? getElement(match.lastRound.player1Choice)
      : null;
    const player2Element = match.lastRound
      ? getElement(match.lastRound.player2Choice)
      : null;
    const isSelecting = match.status === "selecting";
    const isHandoff = match.status === "handoff";
    const isRoundComplete = match.status === "round-complete";
    const isFinished = match.status === "finished";

    const title = isFinished
      ? "Le duel est terminé."
      : isRoundComplete
        ? "Manche terminée."
        : isHandoff
          ? "Passe l'appareil."
          : `${getPlayerLabel(match.activePlayer)}, à toi de jouer.`;

    const description = isFinished
      ? `${getPlayerLabel(match.winner!)} remporte le duel.`
      : isRoundComplete
        ? "Les deux choix ont été révélés."
        : isHandoff
          ? "Le premier choix est verrouillé et reste caché."
          : "Choisis secrètement un élément parmi les cinq.";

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
              {isFinished
                ? "MATCH TERMINÉ"
                : isRoundComplete
                  ? "RÉSULTAT DE LA MANCHE"
                  : isHandoff
                    ? "RELAIS DU TÉLÉPHONE"
                    : `MANCHE ${match.roundNumber} · ${getPlayerLabel(match.activePlayer).toUpperCase()}`}
            </div>
            <h1 className="duel-title" id="duel-title">
              {title}
            </h1>
            <p className="duel-intro">{description}</p>

            <div className="opponent-strip fluffy-surface">
              <span className="opponent-orb" aria-hidden="true">
                <span />
              </span>
              <div>
                <span className="strip-label">DUEL LOCAL · 2 JOUEURS</span>
                <p>Les choix sont révélés ensemble après les deux validations.</p>
              </div>
              <span className="coming-chip">LOCAL</span>
            </div>

            <div className="mode-card fluffy-surface" aria-label="Score de la partie">
              <span className="mode-copy">
                <span className="mode-overline">JOUEUR 1</span>
                <strong>{match.score.player1}</strong>
              </span>
              <span className="mode-copy">
                <span className="mode-overline">MANCHE {match.roundNumber}</span>
                <strong>—</strong>
              </span>
              <span className="mode-copy">
                <span className="mode-overline">JOUEUR 2</span>
                <strong>{match.score.player2}</strong>
              </span>
              <span className="mode-description">Premier à {match.targetScore} points</span>
            </div>

            {isSelecting && (
              <div className="element-section">
                <div className="section-heading">
                  <span>CHOIX DE {getPlayerLabel(match.activePlayer).toUpperCase()}</span>
                  <span className="selection-count">{selected ? "1 / 1" : "CHOISIS 1"}</span>
                </div>
                <div className="element-grid">
                  {ELEMENTS.map((element) => {
                    const active = draftChoice === element.id;

                    return (
                      <button
                        aria-pressed={active}
                        className={`element-choice fluffy-surface${active ? " is-selected" : ""}`}
                        key={element.id}
                        onClick={() => setDraftChoice(element.id)}
                        style={{ "--element-color": element.color } as CSSProperties}
                        type="button"
                      >
                        <span className="choice-glow" />
                        <BlobMascot color={element.color} size="medium" />
                        <span className="choice-name">{element.name}</span>
                        <span className="choice-label">{element.label}</span>
                        {active && (
                          <span className="selected-mark" aria-label="Sélectionné">
                            ✓
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {isHandoff && (
              <div className="locked-message fluffy-surface" role="status">
                <span className="opponent-orb" aria-hidden="true">
                  <span />
                </span>
                <div>
                  <strong>Choix verrouillé.</strong>
                  <span>
                    Passe l'appareil à {getPlayerLabel(match.activePlayer)} sans révéler le choix
                    précédent.
                  </span>
                </div>
              </div>
            )}

            {(isRoundComplete || isFinished) && match.lastRound && player1Element && player2Element && (
              <>
                <div className="opponent-strip fluffy-surface">
                  <BlobMascot color={player1Element.color} size="small" />
                  <div>
                    <span className="strip-label">JOUEUR 1</span>
                    <p>{player1Element.name}</p>
                  </div>
                  <span className="coming-chip">VS</span>
                  <BlobMascot color={player2Element.color} size="small" />
                  <div>
                    <span className="strip-label">JOUEUR 2</span>
                    <p>{player2Element.name}</p>
                  </div>
                </div>
                <div className="locked-message fluffy-surface" role="status">
                  <div>
                    <strong>
                      {match.lastRound.outcome === "draw"
                        ? "Égalité — aucun point."
                        : getOutcomeLabel(match.lastRound.outcome)}
                    </strong>
                    <span>
                      {match.lastRound.outcome === "draw"
                        ? "Les deux joueurs ont choisi le même élément."
                        : "Un point est ajouté au score du gagnant."}
                    </span>
                  </div>
                </div>
              </>
            )}

            <div className="duel-action-area">
              {isSelecting && (
                <button
                  className="primary-button fluffy-surface"
                  disabled={!draftChoice}
                  onClick={confirmSelection}
                  type="button"
                >
                  <span>{selected ? "Verrouiller mon choix" : "Choisis un élément"}</span>
                  <span className="button-arrow" aria-hidden="true">→</span>
                </button>
              )}

              {isHandoff && (
                <button className="primary-button fluffy-surface" onClick={continueHandoff} type="button">
                  <span>{getPlayerLabel(match.activePlayer)}, c'est à toi</span>
                  <span className="button-arrow" aria-hidden="true">→</span>
                </button>
              )}

              {isRoundComplete && (
                <button className="primary-button fluffy-surface" onClick={continueRound} type="button">
                  <span>Manche suivante</span>
                  <span className="button-arrow" aria-hidden="true">→</span>
                </button>
              )}

              {isFinished && (
                <button className="primary-button fluffy-surface" onClick={replayMatch} type="button">
                  <span>Rejouer</span>
                  <span className="button-arrow" aria-hidden="true">→</span>
                </button>
              )}

              <p className="prototype-note">
                Partie locale à deux joueurs sur le même appareil. Le choix du premier joueur reste
                caché pendant le relais.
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
          <span className="beta-chip">PREVIEW</span>
        </header>

        <section className="home-content" aria-labelledby="home-title">
          <div className="mascot-stage" aria-hidden="true">
            <div className="mascot-cloud mascot-cloud-left" />
            <div className="mascot-cloud mascot-cloud-right" />
            <div className="mascot-line">
              {ELEMENTS.map((element) => (
                <div className="hero-mascot" key={element.id}>
                  <BlobMascot color={element.color} size="medium" />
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
            <div className="mode-card fluffy-surface">
              <span className="mode-emblem" aria-hidden="true">
                <span className="mode-emblem-ring" />
                <span className="mode-emblem-dots">
                  {ELEMENTS.map((element) => (
                    <i key={element.id} style={{ backgroundColor: element.color }} />
                  ))}
                </span>
              </span>
              <span className="mode-copy">
                <span className="mode-overline">1 CONTRE 1 · LOCAL</span>
                <strong id="mode-title">Duel classique</strong>
                <span className="mode-description">Choix cachés · Premier à 3 points</span>
              </span>
              <span className="mode-arrow" aria-hidden="true">→</span>
            </div>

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
