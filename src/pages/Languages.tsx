import { Keycap } from "../components/KeyCap.js";

const languages = [
  { name: "Java", color: "#CD331E" },
  { name: "JavaScript", color: "#F2C14E" },
  { name: "TypeScript", color: "#3986A1" },
  { name: "Python", color: "#172334" },
  { name: "SQL", color: "#96BCC4" },
];

export const Languages = (
  <div
    className="wrapper"
    style={{
      display: "flex",
      width: "100%",
      height: "100%",
      backgroundColor: "#FADBAE",
      justifyContent: "space-between",
      padding: 24,
      boxSizing: "border-box",
    }}
  >
    {languages.map((l) => (
      <div
        className="key"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
        }}
      >
        {/* Key Cap */}
        <div className="key-cap" style={{ width: 200, height: 170 }}>
          <Keycap color={l.color} />
        </div>
        <p
          style={{
            color: "#172334",
            fontSize: 25,
            fontWeight: 900,
            fontStyle: "italic",
          }}
        >
          {l.name}
        </p>
      </div>
    ))}
  </div>
);
