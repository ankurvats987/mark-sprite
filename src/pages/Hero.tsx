import { readFileSync } from "node:fs";

const computer = readFileSync("./assets/computer.png");

const spaceship = [
  "0000001000000",
  "0000012100000",
  "0000012100000",
  "0000122210000",
  "0000123210000",
  "0000123210000",
  "0001223221000",
  "0012222222100",
  "0122244422210",
  "1222444442221",
  "1242442442421",
  "1111444441111",
  "0000111110000",
  "0000020200000",
  "0000002000000",
  "0000000000000",
  "0000002000000",
  "0000000000000",
  "0000002000000",
];

const colors: Record<string, string> = {
  "0": "transparent",
  "1": "#172334",
  "2": "#FAD8A7",
  "3": "#96BCC4",
  "4": "#E34B32",
};

export const Hero = (
  <div
    className="wrapper"
    style={{
      backgroundColor: "#CD331E",
      padding: 16,
      display: "flex",
      flexDirection: "column",
      width: "100%",
      height: "100%",
      boxSizing: "border-box",
      position: "relative",
    }}
  >
    <div
      className="heading"
      style={{
        display: "flex",
        flexDirection: "column",
        color: "#FAD8A7",
        gap: 8,
        alignSelf: "stretch",
      }}
    >
      <h1
        style={{
          fontSize: 140,
          textTransform: "uppercase",
          fontWeight: 900,
          letterSpacing: -5,
          lineHeight: 1,
          margin: 0,
          fontStyle: "italic",
        }}
      >
        Ankur Vats
      </h1>
      <h3
        style={{
          fontSize: 40,
          fontStyle: "italic",
          textAlign: "right",
          margin: 0,
        }}
      >
        software engineer
      </h3>
    </div>

    <div
      className="body"
      style={{
        display: "flex",
        padding: 16,
        position: "relative",
        gap: 160,
      }}
    >
      {/* <img src="" alt="" style={{ flex: 1 }} /> */}
      {/* Image Placeholder Container */}
      <div style={{ flex: 1 }}></div>

      {/* About and Interests Section */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          color: "#FCDBA8",
          padding: 16,
          fontStyle: "italic",
          gap: 32,
          fontWeight: 700,
          lineHeight: 1.15,
          marginRight: -24,
        }}
      >
        <h3
          style={{
            borderLeft: "8px solid #96BCC4",
            paddingLeft: 20,
            margin: 0,
            fontSize: 34,
          }}
        >
          I like building things and understanding how they work.
        </h3>

        {/* Interests Section */}
        <div
          style={{
            backgroundColor: "#96BCC4",
            borderTop: "4px solid white",
            borderBottom: "4px solid white",
            padding: "12px 32px",
            color: "#172334",
            transform: "skewX(-12deg)",
          }}
        >
          <h3
            style={{
              margin: 0,
              fontSize: 30,
              transform: "skewX(12deg)",
              whiteSpace: "pre",
            }}
          >
            {"backend /\ndistributed systems /\ncompilers / graphics"}
          </h3>
        </div>
      </div>
    </div>

    {/* Slanted line under the name */}
    <div
      style={{
        display: "flex",
        position: "absolute",
        top: 146,
        left: 45,
      }}
    >
      <svg width="660" height="65" viewBox="0 0 660 65">
        <path d="M 0 62 L 24 37 Q 250 3 660 2 Q 280 17 0 62 Z" fill="#FAD8A7" />
      </svg>
    </div>

    {/* Computer Illustration */}
    <img
      src={`data:image/png;base64,${computer.toString("base64")}`}
      style={{
        position: "absolute",
        bottom: 16,
        left: 8,
        width: 620,
        height: 520,
      }}
    />

    {/* Spaceship illustration */}
    <div
      style={{
        display: "flex",
        position: "absolute",
        right: 100,
        bottom: 60,
      }}
    >
      <svg width="78" height="114" viewBox="0 0 13 19">
        {spaceship.map((row, rowIndex) =>
          [...row].map((pixel, columnIndex) => {
            if (pixel === "0") return null;

            return (
              <rect
                key={`${rowIndex}-${columnIndex}`}
                x={columnIndex}
                y={rowIndex}
                width={1}
                height={1}
                fill={colors[pixel]}
              />
            );
          }),
        )}
      </svg>
    </div>

    <div
      style={{
        display: "flex",
        position: "absolute",
        top: 0,
        left: 0,
      }}
    >
      <svg width="826" height="740">
        <defs>
          <filter id="grain">
            <feTurbulence
              type="turbulence"
              baseFrequency="0.8"
              numOctaves={3}
              seed={8}
            />

            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>

        <rect width="100%" height="100%" filter="url(#grain)" opacity={0.3} />
      </svg>
    </div>
  </div>
);
