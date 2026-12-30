import { WEBSITES } from "../../data/projects";

/** What each build does for the people using it, in the studio's words. */
const BENEFITS = {
  creesto: "Fans find the releases and photos; promoters book a show by WhatsApp or email.",
  nino: "Shoppers browse categories, fill a cart and send the order straight to the seller on WhatsApp.",
  phantom: "Customers pick a colour and size, then check out over WhatsApp without creating an account.",
  djmega: "Fans hear the mixes and see events; organisers send a booking request from the same page.",
  rvb: "Visitors see past flyers and branding work, then ask for a quote directly.",
};

export const STUDIO_WORK = WEBSITES.map((site) => ({ ...site, benefit: BENEFITS[site.id] }));
