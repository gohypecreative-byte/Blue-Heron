export const navigation = [
  ["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Interiors", "/interiors"],
  ["Projects", "/projects"], ["Careers", "/careers"], ["Blog", "/blog"], ["Contact", "/contact"],
];

export const tagline = "Australia isn’t just where we live. It’s who we are.";
export const promiseLines = ["WE DON’T JUST BUILD WHERE YOU LIVE", "WE BUILD HOW YOU LIVE"] as const;
export const promise = promiseLines.join(". ");
export const register = "/register-interest";

export const projects = [
  { slug: "anavrin", name: "Anavrin", status: "Current", location: "Castle Hill · Terrace homes", description: "One house block reimagined as three terrace homes, each with its own walls and roof.", image: "anavrin", actions: ["View project", "Book a walkthrough"] },
  { slug: "cadmore", name: "Cadmore", status: "In approvals", location: "Castle Hill · Multi-storey terraces", description: "Three multi-storey terrace homes under the NSW low and mid-rise housing provisions.", image: "cadmore", actions: ["Register interest"] },
  { slug: "windradyne", name: "Windradyne", status: "Current", location: "Bathurst · New homes", description: "A collection of six new homes, from single-storey French provincial to Nordic-inspired façades.", image: "windradyne", actions: ["Register interest", "Book a walkthrough"] },
  { slug: "fishbourne", name: "Fishbourne", status: "Upcoming", location: "Castle Hill Showground precinct · Terrace homes", description: "Terrace homes planned close to Castle Hill Showground Metro.", image: "fishbourne", actions: ["Register early interest"] },
  { slug: "dawmere", name: "Dawmere", status: "Upcoming", location: "Castle Hill · [Project type]", description: "[One-line description to be confirmed]", actions: ["Register early interest"] },
  ...[1, 2, 3].map((number) => ({
    slug: "completed-project-" + number, name: "[Completed project " + number + "]", status: "Completed",
    location: "[Suburb] · [Type]", description: "[Short description, year completed, number of homes]", actions: ["View project"], image: undefined,
  })),
];

export const articles = [
  { slug: "terraces-in-the-hills", category: "Planning & approvals", title: "Terraces in The Hills: what the NSW low and mid-rise reforms mean for buyers", summary: "How new housing provisions are opening up terrace homes on blocks that once held a single house.", image: "journal-card-terraces", banner: "banner-article-terraces" },
  { slug: "buying-off-the-plan", category: "Buying", title: "Buying off the plan: what to look for in a walkthrough", summary: "Questions to ask, documents to request and details that are easy to miss.", image: "journal-card-buying", banner: "banner-article-buying" },
  { slug: "da-or-cdc", category: "Planning & approvals", title: "DA or CDC? Choosing the right approval pathway", summary: "When complying development saves months, and when a DA is the better route.", image: "banner-project-portfolio" },
  { slug: "double-brick-or-hebel", category: "Building", title: "Double brick or Hebel? How we choose party walls", summary: "Acoustics, fire rating and buildability in terrace homes.", image: "banner-residential" },
  { slug: "building-in-bathurst", category: "Regional NSW", title: "Why we’re building in Bathurst", summary: "Lifestyle, value and growth on the Central Tablelands.", image: "journal-card-bathurst", banner: "banner-article-bathurst" },
  { slug: "interior-schemes", category: "Interiors", title: "Harbour, Sandstone, Tableland: designing schemes rooted in place", summary: "How Australian landscapes shape our interior palettes.", image: "tableland-kitchen" },
  { slug: "put-and-call-options", category: "Landowners", title: "Put and call options explained for landowners", summary: "How an option works, and why it can let you stay until approval.", image: "home-project-enquiries" },
];

export const homeServices = [
  ["Residential", "home-service-luxury-residential", "Illustration of curved waterfront apartments with stone terraces and bronze-framed glazing", "Terraces, townhouses and new homes, planned around the way families actually live."],
  ["Commercial", "home-service-luxury-commercial", "Illustration of a curved glass office entrance with bronze trim and a stone forecourt", "Workplaces and mixed-use buildings that add value to their street and suburb."],
  ["Land & partnerships", "home-service-luxury-land", "Illustration of a landscaped pedestrian plaza between glass buildings at sunset", "Flexible site acquisitions, including options that settle after approval."],
  ["Interiors", "home-service-luxury-interiors", "Illustration of a penthouse living room with curved windows overlooking Sydney Harbour", "Curated schemes and selections so every home feels finished on day one."],
];

export const development = [
  ["Find", "Site search, due diligence and flexible acquisition."],
  ["Plan", "Feasibility, zoning and the right DA or CDC pathway."],
  ["Design", "Architecture, engineering and interiors in one brief."],
  ["Build", "Construction managed against program and quality."],
  ["Deliver", "Handover, warranty and aftercare for every owner."],
];

export const servicesIntroduction = "We develop residential and commercial projects end to end, and partner with landowners and investors who share our long view.";

export function serviceAnchor(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export const services = [
  ["Residential development", "Homes designed for how people live now, in locations with lasting appeal.", "Terrace and townhouse developments", "Multi-dwelling housing", "New homes and house-and-land"],
  ["Commercial development", "Buildings that work hard for owners, tenants and the street around them.", "Mixed-use and shop-top housing", "Small-format commercial and retail", "[Other commercial project types]"],
  ["Land acquisition & partnerships", "Flexible ways to bring a site to market, structured around the landowner.", "Outright purchase", "Put and call options that settle after approval", "Joint ventures and site amalgamation"],
  ["Planning & approvals", "The right approval pathway, prepared thoroughly the first time.", "Feasibility and yield studies", "Development applications (DA)", "Complying development certificates (CDC)"],
  ["Construction & project management", "Delivered with our sister building company, myABODE Projects.", "Program and cost control", "Quality inspections at every stage", "Handover, warranty and aftercare"],
  ["Interiors & selections", "Curated schemes and one-on-one selections for a home that feels complete.", "Designer interior schemes", "Kitchen, bathroom and joinery selections", "Lighting and finishes guidance"],
];

export const values = [
  ["Patience", "We wait for the right site and the right design rather than rushing to market."],
  ["Precision", "Compliance, engineering and finishes are checked and documented at every stage."],
  ["Belonging", "We live in the communities we build in, and design for the people who’ll call them home."],
  ["Straight talk", "Clear contracts, honest timelines and a direct line to the people making decisions."],
];

export const careers = [
  ["Real responsibility", "Small team, direct access to decision makers, and work you can point to."],
  ["Site to boardroom", "See projects from acquisition and approvals through to handover."],
  ["Grow with us", "Apprenticeships, training and support for further study."],
  ["Safety first", "Everyone goes home safe, every day. No exceptions."],
];

export const roles = ["Site supervisors", "Project managers", "Development managers", "Estimators", "Carpenters & apprentices", "Contracts administrators", "Office & accounts"];

export const walkthroughs = ["Digital walkthrough", "In-person walkthrough"];

export function registrationFor(project: string) {
  return register + "?project=" + encodeURIComponent(project);
}
