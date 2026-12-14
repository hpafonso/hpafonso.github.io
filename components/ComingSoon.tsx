import PixelSprite from "./PixelSprite";
import SpeechBubble from "./SpeechBubble";

type Props = {
  kicker: string;
  title: string;
  phase: number;
};

/** Temporary page body for routes whose content arrives in a later phase. */
export default function ComingSoon({ kicker, title, phase }: Props) {
  return (
    <main id="main" className="page">
      <p className="kicker">{kicker}</p>
      <h1 className="title">{title}</h1>
      <div className="panel panel--padded">
        <p className="lead">This level is still loading. It arrives in Phase {phase}.</p>
      </div>
      <div className="mascot-row">
        <PixelSprite pose="curious" alt="" bob />
        <SpeechBubble>
          Loading<span className="blink">…</span>
        </SpeechBubble>
      </div>
    </main>
  );
}
