import { invoke } from "@tauri-apps/api/core";

export function saveWinterSetting(key: "pulse-theme-newyear" | "pulse-theme-winter" | "pulse-winter-snow", on: boolean) {
  localStorage.setItem(key, String(on));
  invoke("save_setting", { key, value: String(on) }).catch(() => { });
}
