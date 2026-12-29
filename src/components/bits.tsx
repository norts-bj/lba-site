import { TONES } from "@/lib/format";

// Texte à compléter : montré tel quel, surligné, tant qu'Annette n'a pas donné l'info.
export function Ph({ children }: { children: React.ReactNode }) {
  return <span className="ph">{children}</span>;
}

// Valeur d'un réglage, ou l'emplacement à compléter s'il est vide.
export function OrPh({ value, ph }: { value: string; ph: string }) {
  return value ? <>{value}</> : <Ph>[{ph}]</Ph>;
}

export function PhotoIcon({ size = 34 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#2A1E16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="2" />
      <path d="M21 17l-5-5-8 8" />
    </svg>
  );
}

export function WaIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z" />
    </svg>
  );
}

export function SearchIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2A1E16" strokeWidth="2.6" strokeLinecap="round">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M20 20l-4.6-4.6" />
    </svg>
  );
}

// Couverture : la vraie photo, sinon un emplacement « Photo de couverture ».
export function Cover({
  url,
  index = 0,
  label = true,
  iconSize = 34,
  className = "",
  children,
}: {
  url: string | null;
  index?: number;
  label?: boolean;
  iconSize?: number;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <span className={`cover ${className}`} style={{ background: TONES[index % TONES.length] }}>
      {url ? (
         
        <img src={url} alt="" loading="lazy" />
      ) : (
        <span className="none">
          <PhotoIcon size={iconSize} />
          {label && "Photo de couverture"}
        </span>
      )}
      {children}
    </span>
  );
}
