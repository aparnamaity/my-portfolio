import {
  Brain,
  Code2,
  Cpu,
  Database,
  Eye,
  Layers,
  Mail,
  MessageSquare,
  Wrench,
} from 'lucide-react';

export function GithubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function LinkedinIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function SocialIcon({ name, className = 'h-4 w-4' }) {
  if (name === 'github') return <GithubIcon className={className} />;
  if (name === 'linkedin') return <LinkedinIcon className={className} />;
  return <Mail className={className} strokeWidth={1.85} />;
}

export function CategoryIcon({ name, className = 'h-5 w-5' }) {
  const icons = {
    brain: Brain,
    code: Code2,
    cpu: Cpu,
    database: Database,
    eye: Eye,
    layers: Layers,
    message: MessageSquare,
    wrench: Wrench,
    email: Mail,
  };
  const Icon = icons[name] || Layers;
  return <Icon className={className} strokeWidth={1.75} />;
}

/**
 * Clean geometric graphic placeholder inspired directly by the tilted bauhaus
 * square card shown in the reference video hero.
 */
export function GeometricHeroGraphic() {
  return (
    <svg
      viewBox="0 0 240 240"
      className="h-full w-full"
      aria-hidden="true"
      fill="none"
    >
      <rect width="240" height="240" fill="#F9F3E7" />
      {/* subtle dot grid */}
      <circle cx="32" cy="32" r="2.5" fill="#292929" fillOpacity="0.22" />
      <circle cx="56" cy="32" r="2.5" fill="#292929" fillOpacity="0.22" />
      <circle cx="80" cy="32" r="2.5" fill="#292929" fillOpacity="0.22" />
      <circle cx="32" cy="56" r="2.5" fill="#292929" fillOpacity="0.22" />
      <circle cx="56" cy="56" r="2.5" fill="#7A5DC9" />
      <circle cx="80" cy="56" r="2.5" fill="#292929" fillOpacity="0.22" />

      {/* bold black arch / circle */}
      <circle cx="148" cy="96" r="52" stroke="#171717" strokeWidth="2.5" />
      <path d="M148 44 A52 52 0 0 1 200 96 L148 96 Z" fill="#7A5DC9" />
      <circle cx="128" cy="116" r="14" fill="#171717" />

      {/* crisp black rectangular block */}
      <rect x="34" y="138" width="66" height="66" fill="#111111" />
      <rect
        x="48"
        y="152"
        width="38"
        height="38"
        stroke="#F9F3E7"
        strokeWidth="2"
      />
      <circle cx="67" cy="171" r="7" fill="#7A5DC9" />

      {/* structural crosshairs and bars */}
      <line x1="120" y1="158" x2="206" y2="158" stroke="#171717" strokeWidth="2.5" />
      <rect x="120" y="174" width="52" height="12" fill="#7A5DC9" />
      <rect x="180" y="174" width="26" height="12" stroke="#171717" strokeWidth="2" />
      <line x1="120" y1="202" x2="188" y2="202" stroke="#77716B" strokeWidth="2" />

      {/* tiny plus mark */}
      <line x1="204" y1="28" x2="204" y2="42" stroke="#7A5DC9" strokeWidth="2.5" />
      <line x1="197" y1="35" x2="211" y2="35" stroke="#7A5DC9" strokeWidth="2.5" />
    </svg>
  );
}
