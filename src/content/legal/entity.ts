// src/content/legal/entity.ts
//
// THE ONE PLACE FOR COMPANY DETAILS IN THE LEGAL PAGES.
//
// Both the Privacy Policy and the Terms read from here. Change an address or
// an email once and both documents update.
//
// BEFORE THIS GOES LIVE, CONFIRM EVERY LINE MARKED  CONFIRM.
// Empty strings are simply not printed, so nothing breaks while you fill
// them in, but the IT Rules and the SPDI Rules expect the registered
// address and a named grievance officer to be published.

export const ENTITY = {
  /** Exactly as on the certificate of incorporation. CONFIRM */
  legalName: "SHV Groups Private Limited",
  /** How the documents refer to you after first mention. */
  shortName: "SHV Groups",
  /** Corporate Identification Number. CONFIRM (leave "" to hide) */
  cin: "",
  /** Registered office, one line. CONFIRM (leave "" to hide) */
  registeredOffice: "GALI NO-2 ,2nd FLOOR, NEAR, MAHIPAL KOTHI, VINIT NAGAR, ROORKEE, HARIDWAR, UTTARAKHAND 247667",
  website: "https://shvgroups.com / https://shvgroups.in",

  /**
   * Mailboxes. All default to contact@ so no notice is ever lost.
   * Create the dedicated addresses and swap them in when they exist.
   */
  email: {
    general: "contact@shvgroups.com",
    privacy: "contact@shvgroups.com", // CONFIRM: privacy@shvgroups.com
    legal: "contact@shvgroups.com", // CONFIRM: legal@shvgroups.com
    security: "contact@shvgroups.com", // CONFIRM: security@shvgroups.com
    grievance: "contact@shvgroups.com", // CONFIRM: grievance@shvgroups.com
  },

  /**
   * Grievance Officer under the IT Rules 2021 and the SPDI Rules 2011.
   * Must be a named person. A founder is the usual choice at this stage.
   * CONFIRM
   */
  grievanceOfficer: {
    name: "Shaurya Verma",
    title: "Grievance Officer",
  },

  /**
   * Appointed legal counsel. Formal legal notices and proceedings go here.
   * User grievances and privacy requests still go to the Grievance Officer:
   * the IT Rules and the DPDP Act require a direct channel for those, so
   * they cannot be routed only through a law firm.
   */
  counsel: {
    firm: "Law Point",
    address:
      "Chamber No. 234, 2nd Floor, D Block, Additional Building Complex, Supreme Court of India, New Delhi",
    /** Add the firm's email for notices once they confirm one. */
    email: "",
  },

  /** City whose courts and arbitral seat govern disputes. CONFIRM */
  seat: "New Delhi",

  /** Version dates. Update `updated` every time either document changes. */
  privacyEffective: "2026-10-08",
  termsEffective: "2026-10-08",

  /**
   * Liability cap floor, in rupees, for users who have paid nothing.
   * CONFIRM with counsel.
   */
  liabilityFloorINR: "10,000",
} as const;

export function legalDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}