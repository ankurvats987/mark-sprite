import * as React from "react";

// The five original color values also select the matching symbol.
const colors = {
  Java: "#CD331E",
  JavaScript: "#F2C14E",
  TypeScript: "#3986A1",
  Python: "#172334",
  SQL: "#96BCC4",
};
type Language = keyof typeof colors;
type KeycapProps = { color: string; name?: string };

const ink = "#142238";
const paper = "#FFE3AC";

// These stepped paths are scaled up as a unit, like a pixel sprite.
const s = "M1 0h5v1h1v2H5V2H2v2h4v1h1v4H6v1H1V9H0V7h2v1h3V6H1V5H0V1h1Z";
const snake =
  "M6 0h6v1h1v6h-1v1H6v1H5v3H1v-1H0V6h1V5h8V4H5V1h1ZM7 1v1.5h1.5V1Z";
const symbols: Record<Language, React.ReactElement> = {
  Java: (
    <g fill={paper} transform="translate(55 13) scale(5)">
      {[5, 9, 13].map((x) => (
        <path
          key={x}
          transform={`translate(${x} 0)`}
          d="M1 0H2V2H1V3H2V5H1V6H0V4H1V3H0V1H1Z"
        />
      ))}
      <path
        fillRule="evenodd"
        d="M3 8h14v1h1v4h-1v1h-3v1h-2v1h-1v1h4v1H1v-1h4v-1H4v-1H3ZM14 10v3h2v-3Z"
      />
    </g>
  ),
  JavaScript: (
    <g transform="translate(59 35) skewX(-5) scale(5.2)" fill={ink}>
      <path d="M5 0h2v9H6v1H1V9H0V6h2v2h3Z" />
      <path d={s} transform="translate(9 0)" />
    </g>
  ),
  TypeScript: (
    <g transform="translate(60 35) skewX(-5) scale(5.2)" fill={paper}>
      <path d="M0 0h8v2H5v8H3V2H0Z" />
      <path d={s} transform="translate(9 0)" />
    </g>
  ),
  Python: (
    <g transform="translate(56 17) scale(4.9)" fillRule="evenodd">
      <path d={snake} fill="#4699B9" />
      <path d={snake} transform="translate(18 17) rotate(180)" fill="#F9BF43" />
    </g>
  ),
  SQL: (
    <g transform="translate(60 21) scale(5)" fill={ink}>
      <path
        fillRule="evenodd"
        d="M4 0h8v1h2v1h2v3h-2v1h-2v1H4V6H2V5H0V2h2V1h2ZM4 2v1H2v1h2v1h8V4h2V3h-2V2Z"
      />
      {[5, 10].map((y) => (
        <path
          key={y}
          transform={`translate(0 ${y})`}
          d="M0 0h1v2h1v1h2v1h8V3h2V2h1V0h1v5h-2v1h-2v1H4V6H2V5H0Z"
        />
      ))}
    </g>
  ),
};

// The sloping shoulders and the front edge share this silhouette.
const outline =
  "M55 2H145Q161 1 169 13L190 49L199 145Q201 168 181 168H19Q-1 168 2 146L21 49L38 14Q44 2 55 2Z";
const face =
  "M57 4H147Q164 4 165 18L171 94Q172 115 152 115H46Q26 115 30 95L40 18Q42 3 57 3Z";

export const Keycap = ({ color, name }: KeycapProps) => {
  const language = (Object.keys(colors) as Language[]).find((key) =>
    name ? name === key : colors[key] === color.toUpperCase(),
  );
  const id = "cap-" + (language ?? "plain");
  const dots = `url(#${id}-dots)`;
  return (
    <div
      style={{
        display: "flex",
        position: "relative",
        width: 200,
        height: 170,
        flexShrink: 0,
      }}
    >
      {/* Extra space on the right and bottom for the offset print shadow. */}
      <div style={{ display: "flex", position: "absolute", top: 0, left: 0 }}>
        <svg width="224" height="188" viewBox="0 0 224 188">
          <defs>
            <pattern
              id={id + "-dots"}
              width="4"
              height="4"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r=".93" fill={ink} />
              <circle cx="3" cy="3" r=".93" fill={ink} />
            </pattern>
            <clipPath id={id + "-clip"}>
              <path d={outline} />
            </clipPath>
            <filter id={id + "-grain"}>
              <feTurbulence
                type="turbulence"
                baseFrequency=".65"
                numOctaves={3}
                seed={12}
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            {/* Threshold the noise to make sparse pale flecks of missing ink. */}
            <filter id={id + "-wear"} colorInterpolationFilters="sRGB">
              <feTurbulence
                type="fractalNoise"
                baseFrequency=".53"
                numOctaves={2}
                seed={7}
              />
              <feColorMatrix
                type="matrix"
                values="
                0 0 0 0 1
                0 0 0 0 .91
                0 0 0 0 .69
                6 0 0 0 -4.07"
              />
            </filter>
          </defs>

          {/* Cast shadow, then the base color. */}
          <path
            d={outline}
            transform="translate(22 16) scale(1 .99)"
            fill={dots}
            opacity=".46"
          />
          <path d={outline} fill={color} />
          <path d={outline} fill="#35151A" opacity=".12" />
          <path d={outline} fill={dots} opacity=".46" />

          {/* Two separate planes give the sides different lighting. */}
          <path
            d="M41 13L47 7L33 103L5 157Q0 154 2 146L21 49Z"
            fill={paper}
            opacity=".43"
          />
          <path
            d="M164 9L190 49L199 146L195 158L168 101Z"
            fill={ink}
            opacity=".20"
          />
          <path
            d="M8 155L34 101M194 156L170 101"
            stroke={ink}
            strokeWidth="2"
            opacity=".8"
          />
          <path
            d="M7 150L24 51L40 20"
            stroke={paper}
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M5 154Q8 163 20 163H182Q193 163 196 155"
            stroke={ink}
            strokeWidth="3"
            fill="none"
          />
          <path d={outline} fill="none" stroke={ink} strokeWidth="2.3" />

          {/* The top lip is lit from above, with a slight bevel. */}
          <path d={face} fill={color} stroke={paper} strokeWidth="2.8" />
          <path d={face} fill={paper} opacity=".045" />
          <path
            d="M33 96L43 18Q45 7 57 7H148Q160 7 162 18"
            stroke={paper}
            strokeWidth="1.7"
            opacity=".75"
            fill="none"
          />
          {language && symbols[language]}
          <g clipPath={`url(#${id}-clip)`}>
            <rect
              width="200"
              height="170"
              filter={`url(#${id}-grain)`}
              opacity=".21"
            />
            <rect
              width="200"
              height="170"
              filter={`url(#${id}-wear)`}
              opacity=".61"
            />
          </g>
          <path
            d="M2 146L21 49L38 14Q44 2 56 2H149Q161 2 168 14L190 49L198 142"
            stroke={ink}
            strokeWidth="1.7"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
};

export default Keycap;
