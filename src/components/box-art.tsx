import { BOX_COLORS, type BoxColorKey } from "@/lib/format";

// Box dessinée aux couleurs du logo, quand il n'y a pas de photo.
export function BoxArt({ color, scale = 1 }: { color: BoxColorKey; scale?: number }) {
  const c = BOX_COLORS[color];
  return (
    <div className="box-art" aria-hidden="true" style={scale !== 1 ? { transform: `scale(${scale})` } : undefined}>
      <div className="body" style={{ background: c.bg }} />
      <div className="ribbon" style={{ background: c.ribbon }} />
      <div className="lid" style={{ background: c.lid }}>
        <div className="ribbon" style={{ background: c.ribbon }} />
      </div>
    </div>
  );
}
