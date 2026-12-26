import { PixelArt } from "../components/PixelArt.js";
import {
  alien,
  cloud,
  cloudColors,
  projectColors,
} from "../components/ProjectSprites.js";
import { Grain } from "../components/Grain.js";

export const Footer = (
  <div
    className="wrapper"
    style={{
      position: "relative",
      display: "flex",
      justifyContent: "space-between",
      width: "100%",
      height: "100%",
      background: "#3986A1",
      color: "#FAD8A7",
      padding: "0 32px",
      fontSize: 36,
      fontWeight: 900,
      fontStyle: "italic",
      boxSizing: "border-box",
      alignItems: "center",
    }}
  >
    {/* Medilion */}
    <div
      style={{
        display: "flex",
        border: "5px solid #FAD8A7",
        padding: 5,
        borderRadius: "50%",
        height: 80,
        width: 80,
        flexShrink: 0,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          border: "5px solid black",
          borderRadius: "50%",
          height: 80,
          width: 80,
          flexShrink: 0,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <PixelArt sprite={alien} colors={{ "1": "#FAD8A7" }} pixelSize={5} />
      </div>
    </div>

    {/* Social Links */}
    <div
      className="links"
      style={{ display: "flex", gap: 20, alignSelf: "center" }}
    >
      <p>GitHub</p>
      <p>/</p>
      <p>LinkedIn</p>
      <p>/</p>
      <p>Email</p>
    </div>

    {/* Cloud */}
    <PixelArt sprite={cloud} colors={cloudColors} pixelSize={7} />

    <Grain width={1272} height={96} opacity={0.2} />
  </div>
);
