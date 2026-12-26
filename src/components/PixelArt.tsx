type PixelProps = {
  sprite: string[];
  colors: Record<string, string>;
  pixelSize: number;
};

export const PixelArt = ({ sprite, colors, pixelSize }: PixelProps) => {
  const rows = sprite[0].length;
  const cols = sprite.length;

  return (
    <div>
      <svg
        width={pixelSize * rows}
        height={pixelSize * cols}
        viewBox={`0 0 ${rows} ${cols}`}
      >
        {sprite.map((row, rowIndex) =>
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
  );
};
