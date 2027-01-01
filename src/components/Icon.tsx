/** Icônes Takeoff, dessinées sur mesure (voir README « Direction artistique »). Trait = couleur du texte, accents framboise, jaune et menthe. */
const PATHS = {
  "learn": "<path d=\"M15 4v8\"/><path d=\"M15 4.5h5.5l-1.6 2.3 1.6 2.3H15z\" fill=\"#F4457A\"/><path d=\"M5 19.5c3 0 4-1.5 5.5-3.5s3-3 4.5-3\" stroke-dasharray=\"0.01 3.4\" stroke-width=\"2.4\"/><circle cx=\"4.5\" cy=\"19.5\" r=\"2\" fill=\"#F4457A\"/>",
  "review": "<circle cx=\"12\" cy=\"12\" r=\"5\" fill=\"#FFD23F\" stroke=\"none\"/><path d=\"M20 12a8 8 0 0 1-13.6 5.7\"/><path d=\"M4 12a8 8 0 0 1 13.6-5.7\"/><path d=\"M18 3v4h-4\"/><path d=\"M6 21v-4h4\"/>",
  "memo": "<path d=\"M12 6v14\" /><path d=\"M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5\" fill=\"#7FDDB2\"/><path d=\"M12 6c2-1.5 5-2 8-1.5v14c-3-.5-6 0-8 1.5\"/>",
  "profile": "<circle cx=\"12\" cy=\"8.5\" r=\"4\" fill=\"#F4457A\"/><path d=\"M4.5 20.5c1.2-3.8 4-5.5 7.5-5.5s6.3 1.7 7.5 5.5\"/>",
  "flame": "<path d=\"M12 21c-4 0-6.5-2.6-6.5-6.2 0-3.4 2.4-5.2 3.6-8.3.4 1.8 1.4 2.8 2.4 3.3 0-3 1.4-5.6 3.8-7.3-.3 3.2 1.2 5 2.4 6.7 1 1.4 1.3 2.6 1.3 4 0 4.6-3 7.8-7 7.8z\" fill=\"#F4457A\"/><path d=\"M12 21c-1.8 0-3-1.2-3-3 0-1.6 1.2-2.6 2-4 .6 1.2 1.4 1.8 2.2 2.1.4-.8.6-1.6.6-2.5 1.2 1 2.2 2.5 2.2 4.2 0 2-1.6 3.2-4 3.2z\" fill=\"#FFD23F\"/>",
  "bolt": "<path d=\"M13.5 2.5 5 13.5h6l-1 8 8.5-11h-6l1-8z\" fill=\"#FFD23F\"/>",
  "target": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\" fill=\"#7FDDB2\"/><circle cx=\"12\" cy=\"12\" r=\"1.5\" fill=\"currentColor\"/>",
  "trophy": "<path d=\"M7 4h10v5a5 5 0 0 1-10 0V4z\" fill=\"#FFD23F\"/><path d=\"M7 6H4.5a2.5 2.5 0 0 0 2.5 4\"/><path d=\"M17 6h2.5a2.5 2.5 0 0 1-2.5 4\"/><path d=\"M12 14v4\"/><path d=\"M8 20.5h8\"/>",
  "star": "<path d=\"m12 3 2.7 5.6 6.1.8-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1-4.4-4.3 6.1-.8L12 3z\" fill=\"#FFD23F\"/>",
  "lock": "<rect x=\"5\" y=\"10.5\" width=\"14\" height=\"10\" rx=\"3\" fill=\"#7FDDB2\"/><path d=\"M8 10.5V8a4 4 0 0 1 8 0v2.5\"/><path stroke=\"#14235A\" d=\"M12 14.5v2\"/>",
  "check": "<circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"#7FDDB2\"/><path stroke=\"#14235A\" d=\"m8 12.5 2.8 2.8L16.5 9\"/>",
  "cross": "<circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"#F4457A\"/><path stroke=\"#14235A\" d=\"m9 9 6 6M15 9l-6 6\"/>",
  "bulb": "<path d=\"M9 17.5h6\"/><path d=\"M10 21h4\"/><path d=\"M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.3 1 2.2v1.5h5.2V16c0-.9.4-1.7 1-2.2A6 6 0 0 0 12 3z\" fill=\"#FFD23F\"/>",
  "warning": "<path d=\"M10.3 4 2.8 17.5A2 2 0 0 0 4.5 20.5h15a2 2 0 0 0 1.7-3L13.7 4a2 2 0 0 0-3.4 0z\" fill=\"#FFD23F\"/><path stroke=\"#14235A\" d=\"M12 9.5v4\"/><path stroke=\"#14235A\" d=\"M12 17h.01\"/>",
  "bookmark": "<path d=\"M6.5 4h11v16.5L12 16.5l-5.5 4z\"/>",
  "speaker": "<path d=\"M4 9.5h3.5L12 5.5v13l-4.5-4H4z\" fill=\"#F4457A\"/><path d=\"M15.5 9a4 4 0 0 1 0 6\"/><path d=\"M18.5 6.5a7.5 7.5 0 0 1 0 11\"/>",
  "arrow-right": "<path d=\"M4 12h16\"/><path d=\"m14 6 6 6-6 6\"/>",
  "arrow-left": "<path d=\"M20 12H4\"/><path d=\"m10 6-6 6 6 6\"/>",
  "close": "<path d=\"M6 6l12 12M18 6 6 18\"/>",
  "search": "<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\" fill=\"#7FDDB2\"/><path d=\"m20 20-4.8-4.8\"/>",
  "settings": "<circle cx=\"12\" cy=\"12\" r=\"3\" fill=\"#F4457A\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z\"/>",
  "cloud": "<path d=\"M7 18.5a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9.5a4.5 4.5 0 0 1-.5 9H7z\" fill=\"#7FDDB2\"/><path stroke=\"#14235A\" d=\"m9.5 13.5 2 2 3.5-3.5\"/>",
  "headphones": "<path d=\"M4 15v-3a8 8 0 0 1 16 0v3\"/><rect x=\"3\" y=\"14\" width=\"5\" height=\"7\" rx=\"2\" fill=\"#4D9BFF\"/><rect x=\"16\" y=\"14\" width=\"5\" height=\"7\" rx=\"2\" fill=\"#4D9BFF\"/>",
  "mic": "<rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\" fill=\"#F4457A\"/><path d=\"M5.5 11a6.5 6.5 0 0 0 13 0\"/><path d=\"M12 17.5V21\"/>",
  "chat": "<path d=\"M20 11.5a7.5 7.5 0 0 1-11 6.6L4 19.5l1.4-4.6A7.5 7.5 0 1 1 20 11.5z\" fill=\"#7FDDB2\"/><path d=\"M9 11.5h.01M12.5 11.5h.01M16 11.5h.01\" stroke-width=\"2.5\"/>",
  "plane": "<path d=\"M21 3 3 10.5l7 2.5 2.5 7L21 3z\" fill=\"#F4457A\"/><path d=\"M10 13l4.5-4.5\"/>",
  "mail": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\" fill=\"#7FDDB2\"/><path d=\"m4 7 8 6 8-6\"/>",
  "key": "<circle cx=\"8\" cy=\"15\" r=\"4.5\" fill=\"#FFD23F\"/><path d=\"m11.2 11.8 8.3-8.3\"/><path d=\"m16.5 6.5 2.5 2.5\"/><path d=\"m14 9 2 2\"/>",
  "book": "<path d=\"M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 1 4 17.5z\" fill=\"#7FDDB2\"/><path d=\"M20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 0 1.5-1.5z\"/><path d=\"M11 19h2\"/>",
  "link": "<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1\"/><path d=\"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\" stroke=\"#F4457A\"/>",
  "puzzle": "<path d=\"M5 8h3a2 2 0 1 1 4 0h3v3a2 2 0 1 1 0 4v4H5z\" fill=\"#FFD23F\"/>",
  "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"#7FDDB2\"/><path d=\"M3 12h18\"/><path d=\"M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z\"/>",
  "cards": "<rect x=\"7\" y=\"3\" width=\"12\" height=\"15\" rx=\"2.5\" fill=\"#FFD23F\"/><path d=\"M5 6.5v12A2.5 2.5 0 0 0 7.5 21H15\"/><path d=\"M11 9.5h4M11 12.5h3\"/>",
  "game": "<rect x=\"2.5\" y=\"7\" width=\"19\" height=\"11\" rx=\"5.5\" fill=\"#7FDDB2\"/><path d=\"M7.5 10.5v4M5.5 12.5h4\"/><path d=\"M15.5 11.5h.01M18 13.5h.01\" stroke-width=\"2.8\"/>",
  "timer": "<circle cx=\"12\" cy=\"13.5\" r=\"7.5\" fill=\"#FFD23F\"/><path stroke=\"#14235A\" d=\"M12 13.5V10\"/><path d=\"M10 2.5h4\"/><path d=\"M12 2.5V6\"/>",
  "story": "<path d=\"M6 3h9l4 4v14H6z\" fill=\"#7FDDB2\"/><path d=\"M15 3v4h4\"/><path stroke=\"#14235A\" d=\"M9 12h7M9 15.5h7M9 8.5h3\"/>",
  "phone": "<path d=\"M6.5 3.5h3l1.5 4-2 1.6a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z\" fill=\"#7FDDB2\"/>",
  "hangup": "<g transform=\"rotate(135 12 12)\"><path d=\"M6.5 3.5h3l1.5 4-2 1.6a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z\"/></g>",
  "pause": "<path d=\"M9 5.5v13M15 5.5v13\" stroke-width=\"3\"/>",
  "captions": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><path d=\"M7 11h4M14 11h3M7 15h7M17 15h.01\"/>",
  "slow": "<path d=\"M4 17a8 8 0 1 1 16 0\"/><path d=\"m12 17-4-4\"/><circle cx=\"12\" cy=\"17\" r=\"1.5\" fill=\"currentColor\"/>",
  "chart": "<path d=\"M4 20.5h16\"/><rect x=\"5\" y=\"12\" width=\"3.6\" height=\"8.5\" rx=\"1\" fill=\"#7FDDB2\"/><rect x=\"10.2\" y=\"8\" width=\"3.6\" height=\"12.5\" rx=\"1\" fill=\"#FFD23F\"/><rect x=\"15.4\" y=\"3.5\" width=\"3.6\" height=\"17\" rx=\"1\" fill=\"#F4457A\"/>",
  "moon": "<path d=\"M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z\" fill=\"#FFD23F\"/>",
  "offline": "<path d=\"M7 18.5a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9.5a4.5 4.5 0 0 1-.5 9H7z\"/><path d=\"M4 3.5l16 17\" stroke=\"#F4457A\"/>",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 24, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      className={`icon ${className ?? ''}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: PATHS[name] }}
    />
  );
}
