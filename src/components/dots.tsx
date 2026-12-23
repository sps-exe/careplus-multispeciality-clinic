// The waiting-room display: every character is a grid of 5 x 7 lamps.
const glyphs: Record<string, string> = {
  "0": "01110 10001 10011 10101 11001 10001 01110",
  "1": "00100 01100 00100 00100 00100 00100 01110",
  "2": "01110 10001 00001 00010 00100 01000 11111",
  "3": "11111 00010 00100 00010 00001 10001 01110",
  "4": "00010 00110 01010 10010 11111 00010 00010",
  "5": "11111 10000 11110 00001 00001 10001 01110",
  "6": "00110 01000 10000 11110 10001 10001 01110",
  "7": "11111 00001 00010 00100 01000 01000 01000",
  "8": "01110 10001 10001 01110 10001 10001 01110",
  "9": "01110 10001 10001 01111 00001 00010 01100",
  "-": "00000 00000 00000 11111 00000 00000 00000"
};

export function Dots({ text, className }: { text: string; className?: string }) {
  const width = text.length * 6 - 1;
  return (
    <svg viewBox={`0 0 ${width} 7`} className={className} aria-hidden="true">
      {[...text].flatMap((character, place) =>
        glyphs[character].split(" ").flatMap((row, y) =>
          [...row].map((lamp, x) => (
            <circle key={`${place}-${x}-${y}`} cx={place * 6 + x + 0.5} cy={y + 0.5} r={0.41} className={lamp === "1" ? "lamp-on" : "lamp-off"} />
          ))
        )
      )}
    </svg>
  );
}
