// Screenshots of the live sites, taken from their public pages.
import dojcdAdmin from "../Assets/platforms/dojcd-admin.webp";
import dojcdClient from "../Assets/platforms/dojcd-client.webp";
import indigentAdmin from "../Assets/platforms/indigent-admin.webp";
import indigentApplicant from "../Assets/platforms/indigent-applicant.webp";
import creesto from "../Assets/sites/creesto.webp";

const portal = (src, alt) => ({ src, width: 960, height: 600, alt });

export const SHOTS = {
  dojcdClient: portal(dojcdClient, "Sign-in page of the DOJCD Connect client portal"),
  dojcdAdmin: portal(dojcdAdmin, "Sign-in page of the DOJCD Connect admin portal"),
  indigentApplicant: portal(indigentApplicant, "Indigent Register page inviting residents to apply for indigent support"),
  indigentAdmin: portal(indigentAdmin, "Sign-in page of the Indigent Register admin portal"),
  creesto: { src: creesto, width: 1200, height: 559 },
};
