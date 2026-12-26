type GrainProps = {
  width: number;
  height: number;
  opacity: number;
};

export const Grain = ({ width, height, opacity }: GrainProps) => {
  return (
    <div
      style={{
        display: "flex",
        position: "absolute",
        top: 0,
        left: 0,
      }}
    >
      <svg width={width} height={height}>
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

        <rect
          width="100%"
          height="100%"
          filter="url(#grain)"
          opacity={opacity}
        />
      </svg>
    </div>
  );
};
