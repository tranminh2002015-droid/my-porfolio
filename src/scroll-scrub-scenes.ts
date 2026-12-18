/**
 * The site no longer uses the scroll-scrub film (the owner asked for the
 * original Wix layout with light motion and no video). The theme is kept
 * because the document head reads its background as the theme colour.
 */
import type {
  ScrollScrubScene,
  ScrollScrubTheme,
} from "@/components/scroll-scrub/scroll-scrub";

export const scrollScrubTheme: ScrollScrubTheme = {
  accent: "#202124",
  background: "#F7F5F1",
  ink: "#202124",
  muted: "#5F6064",
};

export const scrollScrubScenes: ScrollScrubScene[] = [];
