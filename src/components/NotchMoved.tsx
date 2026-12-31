import { openUrl } from "@tauri-apps/plugin-opener";
import { useT } from "../i18n";

const RELEASES = "https://github.com/MeerTech0/Pulse/releases/latest";

interface Props {
  onLater: () => void;
  onNever: () => void;
}

export function NotchMoved({ onLater, onNever }: Props) {
  const t = useT();
  const open = (url: string) => openUrl(url).catch(console.error);

  return (
    <div className="moved-card" dir="auto" onClick={(e) => e.stopPropagation()}>
      <div className="moved-head">
        <span className="moved-tagline" dir="ltr">your desktop, alive</span>
        <span className="moved-wordmark" dir="ltr" style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1 }}>Pulse</span>
        <img className="moved-person" src="/pulse.png" alt="" style={{ objectFit: "contain" }} />
      </div>
      <div className="moved-body">
        <div className="moved-title">{t("moved.title")}</div>
        <p className="moved-text">{t("moved.text")}</p>
        <div className="moved-foot">
          <button className="moved-never" onClick={onNever}>{t("moved.never")}</button>
          <button className="moved-btn" onClick={onLater}>{t("moved.later")}</button>
          <button className="moved-btn main" onClick={() => { open(RELEASES); onNever(); }}>{t("moved.visit")}</button>
        </div>
      </div>
    </div>
  );
}
