const KNOWN_LOGO_MAP: Record<string, string> = {
  netflix: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/netflix.svg",
  spotify: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/spotify.svg",
  youtube: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/youtube.svg",
  amazon: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/amazon.svg",
  "amazon prime": "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/amazonprime.svg",
  disney: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/disney.svg",
  "disney+": "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/disney.svg",
  apple: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/apple.svg",
  "apple tv": "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/appletv.svg",
  "apple music": "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/applemusic.svg",
  hbo: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/hbo.svg",
  hulu: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/hulu.svg",
  twitch: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/twitch.svg",
  discord: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/discord.svg",
  github: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/github.svg",
  notion: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/notion.svg",
  slack: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/slack.svg",
  adobe: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/adobe.svg",
  microsoft: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/microsoft.svg",
  google: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/google.svg",
  dropbox: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/dropbox.svg",
  zoom: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/zoom.svg",
  linkedin: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/linkedin.svg",
  x: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/x.svg",
  twitter: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/x.svg",
  openai: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/openai.svg",
  chatgpt: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/openai.svg",
  figma: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/figma.svg",
  canva: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/canva.svg",
  audible: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/audible.svg",
  kindle: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/amazonkindle.svg",
};

export function getServiceLogoUrl(serviceName: string, existingUrl?: string | null): string | null {
  if (existingUrl) return existingUrl;
  const key = serviceName.toLowerCase().trim();
  if (KNOWN_LOGO_MAP[key]) return KNOWN_LOGO_MAP[key];
  for (const [name, url] of Object.entries(KNOWN_LOGO_MAP)) {
    if (key.includes(name) || name.includes(key)) return url;
  }
  return null;
}

export function getServiceInitial(serviceName: string): string {
  const trimmed = serviceName.trim();
  return trimmed ? trimmed[0].toUpperCase() : "?";
}
