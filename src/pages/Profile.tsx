import { Footer } from "./Footer.js";
import { Hero } from "./Hero.js";
import { Languages } from "./Languages.js";
import { SelectedWork } from "./SelectedWork.js";

export const Profile = (
  <div
    style={{
      display: "flex",
      backgroundColor: "#FADBAE",
      gap: 20,
      flexDirection: "column",
      boxSizing: "border-box",
      width: "100%",
      height: "100%",
      padding: 20,
    }}
  >
    <div style={{ display: "flex", gap: 16, height: 740 }}>
      <div style={{ display: "flex", flex: 826 }}>{Hero}</div>

      <div style={{ display: "flex", flex: 430 }}>{SelectedWork}</div>
    </div>

    <div style={{ display: "flex", height: 280, flexShrink: 0 }}>
      {Languages}
    </div>

    <div style={{ display: "flex", height: 96, flexShrink: 0 }}> {Footer}</div>
  </div>
);
