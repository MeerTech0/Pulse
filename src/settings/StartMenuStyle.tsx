import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { LayoutGrid } from "lucide-react";
import { SettingRow } from "./SettingRow";
import { Dropdown } from "./Dropdown";
import { useT } from "../i18n";

const KEY = "pulse-start-menu";
const STYLES = ["pulse", "fullscreen", "search", "windows"];

export function StartMenuStyle() {
  const t = useT();
  const [style, setStyle] = useState(() => localStorage.getItem(KEY) || "pulse");

  const change = (value: string) => {
    setStyle(value);
    localStorage.setItem(KEY, value);
    invoke("save_setting", { key: KEY, value }).catch(() => { });
  };

  return (
    <SettingRow icon={LayoutGrid} label={t("dock.startMenu")} desc={t("dock.startMenu.desc")}>
      <Dropdown value={style} options={STYLES.map((id) => ({ value: id, label: t(`dock.startMenu.${id}`) }))} onChange={change} />
    </SettingRow>
  );
}
