export const formFields = {
  walkthrough: [
    ["First name", "text", "given-name"], ["Last name", "text", "family-name"], ["Email", "email", "email"], ["Mobile", "tel", "tel"],
    ["Project", "select"], ["I am", "select"], ["Preferred date", "date"], ["Preferred time", "time"], ["Anything we should know? (optional)", "textarea", "", "optional"],
  ],
  site: [
    ["Site address", "text", "street-address"], ["Land size (approx.)", "text", "", "optional"], ["Zoning (if known)", "text", "", "optional"],
    ["Your name", "text", "name"], ["Mobile", "tel", "tel"], ["Email", "email", "email"],
  ],
  careers: [["Full name", "text", "name"], ["Email", "email", "email"], ["Area of interest", "select"], ["Resume", "file"], ["A few words about you", "textarea"]],
  contact: [
    ["Full name", "text", "name"], ["Mobile", "tel", "tel"],
    ["Email", "email", "email"], ["Suburb or postcode (optional)", "text", "off", "optional"],
    ["I’m enquiring about", "select"], ["Preferred timing (optional)", "select", "", "optional"],
    ["Message", "textarea"], ["Photo or plan (optional)", "file", "", "optional"],
  ],
  journal: [["Email address", "email", "email"]],
} satisfies Record<string, readonly string[][]>;

export type FormKind = keyof typeof formFields;
