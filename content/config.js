/* One file to rebrand and re-target the program. Edit values here; nothing else needs to change.
   Editions keep the same content and tools. They change names, credential wording and what is shown. */
window.CRM = window.CRM || {};
CRM.config = {
  programName: "Cryptographic Risk and Agility",
  programSubtitle: "Post-quantum migration as the worked case",
  shortName: "Cryptographic Risk and Agility",
  lead: "Algorithms, protocols, certificates and libraries change, and the pace is rising. Learn the repeatable capability: find where cryptography is used, rank the risk, verify claims, change it, prove it, and keep it running. Post-quantum migration is the first full run.",
  provider: "",                 // e.g. "Rutgers Division of Lifelong Learning & Innovation", "Acme Corp Security Academy". Empty hides the line.
  providerNote: "",             // e.g. "Non-credit professional program" or "Internal training: confidential"
  contact: "",                  // an https:// link or empty
  accent: "",                   // optional brand accent as a hex color, e.g. "#cc0033". Empty keeps the default.
  edition: "open",              // "open" | "university" | "corporate" | "certification" | "cohort"
  credentials: {                // how completion is described. The site never issues credentials itself.
    c1: "Certificate of completion: Awareness", c2: "Certificate of completion: Practitioner", c3: "Certificate of completion: Board accountability",
    issuerNote: "A certificate of completion is issued by the organization offering the course after it checks your evidence. It is not a professional certification. This site tracks progress on your device and does not issue credentials.",
    certificationTrack: "planned"     // "planned" shows the pathway as not yet offered; "open" when a certification is live
  },
  editions: {
    open:          { label: "Open edition", showFinal: true,  credentialWord: "badge" },
    university:    { label: "University continuing-education edition", showFinal: true, credentialWord: "digital badge" },
    corporate:     { label: "Corporate training edition", showFinal: true, credentialWord: "completion record" },
    certification: { label: "Certification-preparation edition", showFinal: true, credentialWord: "exam readiness" },
    cohort:        { label: "Live cohort edition", showFinal: true, credentialWord: "certificate of completion" }
  }
};
