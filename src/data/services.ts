export type ServiceCategory = "emergency" | "standard";

export type ServiceSeed = {
  slug: string;
  title: string;
  category: ServiceCategory;
  shortSummary: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  imageUrl: string;
  sortOrder: number;
  features: string[];
  isActive: boolean;
};

/**
 * Canonical service catalogue. Used by the Prisma seed script and as the
 * read-only fallback if MySQL is temporarily unavailable, which keeps the
 * marketing site online while the admin panel is the only DB-dependent area.
 */
export const SERVICES: ServiceSeed[] = [
  {
    slug: "rcd-keeps-tripping-london",
    title: "RCD Keeps Tripping",
    category: "emergency",
    shortSummary:
      "An RCD that keeps tripping is warning you about a real fault. We trace it, repair it and restore power safely.",
    description:
      "An RCD (residual current device) is there to protect you. If it keeps tripping, it has detected a fault — damaged wiring, a water-damaged circuit or a faulty appliance — and resetting it without finding the cause is dangerous.\n\nOur London emergency electricians arrive with professional test equipment, isolate the affected circuits safely and trace the fault to its source. We repair the problem, test the circuit and only restore power once it is safe to do so.\n\nWe cover Central, North, West, East and South London 24 hours a day, 365 days a year. Call +44 7537 858862 for a fast, local response.",
    metaTitle: "RCD Keeps Tripping London | 24/7 Electrician",
    metaDescription:
      "RCD keeps tripping in London? Our emergency electricians trace the fault, restore power safely and stop repeat trips. Call 24/7 for a fast local call-out.",
    imageUrl: "/images/rcd-keeps-tripping-london.png",
    sortOrder: 1,
    features: [
      "Full RCD and circuit fault finding",
      "Safe isolation before every repair",
      "Nuisance tripping resolved at source",
      "Same-day and out-of-hours call-outs",
    ],
    isActive: true,
  },
  {
    slug: "electrical-burning-smell-london",
    title: "Electrical Burning Smell",
    category: "emergency",
    shortSummary:
      "A burning smell near electrics can be the first sign of a fire. Switch off if safe and call us immediately.",
    description:
      "If you can smell burning near a socket, light fitting or consumer unit, treat it as an emergency. Overheating plastic and cable insulation can be an early sign of an electrical fire.\n\nSwitch off the affected circuit at the consumer unit if it is safe to do so, and call us immediately. We locate the source of the heat, isolate the danger and carry out a permanent repair rather than simply covering it up.\n\nDo not ignore a fishy or urine-like smell from electrics. Our 24/7 emergency electricians cover every London borough and carry thermal detection and test equipment.",
    metaTitle: "Electrical Burning Smell London | Emergency Help",
    metaDescription:
      "Smell burning from sockets, lights or your fuse board? Our 24/7 London electricians find the overheated fault and make it safe. Call now for urgent help.",
    imageUrl: "/images/electrical-burning-smell-london.jpg",
    sortOrder: 2,
    features: [
      "Urgent attendance for hot smells and smoke",
      "Thermal checks of accessories and wiring",
      "Overheated components replaced safely",
      "Clear advice on fire-safety precautions",
    ],
    isActive: true,
  },
  {
    slug: "lights-not-working-london",
    title: "Lights Are Not Working",
    category: "emergency",
    shortSummary:
      "One room or the whole property? We find the lighting fault, repair it and check the circuit is safe.",
    description:
      "Lights that stop working may point to a failed lamp, a faulty switch, a loose connection or a tripped circuit. If only one room is affected the cause is usually local; if several rooms go dark, the fault may be in the consumer unit or the supply.\n\nWe diagnose lighting faults safely, repair damaged fittings and wiring, and replace failed switches or dimmers where needed. Every repair is tested before we leave, so you are not left with a temporary fix.\n\nSame-day and emergency call-outs across London, including evenings and weekends. Call +44 7537 858862 to speak to an electrician.",
    metaTitle: "Lights Not Working London | 24/7 Electrician",
    metaDescription:
      "Lights not working in your home or business? Our London electricians diagnose and repair lighting faults fast, day or night. Call for a 24/7 call-out.",
    imageUrl: "/images/lights-not-working-london.jpg",
    sortOrder: 3,
    features: [
      "Lighting circuit diagnosis and repair",
      "Faulty switches, fittings and transformers replaced",
      "Trip and RCD faults investigated",
      "Testing included after every repair",
    ],
    isActive: true,
  },
  {
    slug: "fuse-keeps-blowing-london",
    title: "Fuse Keeps Blowing",
    category: "emergency",
    shortSummary:
      "Repeated fuse failures mean the circuit is overloaded or faulty. We find the cause instead of resetting it again.",
    description:
      "A fuse or circuit breaker that keeps blowing is telling you the circuit is overloaded or faulty. Repeatedly replacing a fuse without finding the cause can overheat wiring and create a fire risk.\n\nOur electricians test the circuit, identify overloaded appliances and damaged cables, and repair the underlying fault rather than simply resetting the breaker. We can also upgrade older fuse boards to modern RCBO protection.\n\nAvailable 24/7 across London with clear, upfront advice before any work starts. No guesswork and no unnecessary parts.",
    metaTitle: "Fuse Keeps Blowing London | Emergency Electrician",
    metaDescription:
      "Fuse or breaker keeps blowing? Our London emergency electricians find the overload or wiring fault and fix it safely. 24/7 call-outs across London.",
    imageUrl: "/images/fuse-keeps-blowing-london.png",
    sortOrder: 4,
    features: [
      "Circuit load and insulation testing",
      "Overload and short-circuit diagnosis",
      "Fuse board and RCBO upgrades available",
      "Fixed-price options after inspection",
    ],
    isActive: true,
  },
  {
    slug: "broken-damaged-sockets-london",
    title: "Broken or Damaged Sockets",
    category: "emergency",
    shortSummary:
      "Cracked, scorched or loose sockets are a shock and fire risk. We isolate and replace them safely.",
    description:
      "A cracked socket, a scorched faceplate, a loose plug or a burning smell around an outlet should never be ignored. Damaged sockets can expose live parts and are a serious shock and fire hazard.\n\nWe isolate the circuit, replace the damaged accessory and check the wiring behind it for heat damage or loose connections. If the fault has spread to the circuit, we trace and repair it properly.\n\nEmergency socket repairs and replacements throughout London, day or night. We also install additional sockets and USB outlets.",
    metaTitle: "Broken Sockets London | Emergency Socket Repair",
    metaDescription:
      "Cracked, scorched or loose socket? Our London electricians isolate the circuit and replace damaged sockets safely, 24/7. Book an emergency call-out.",
    imageUrl: "/images/broken-damaged-sockets-london.jpg",
    sortOrder: 5,
    features: [
      "Damaged socket and faceplate replacement",
      "Wiring checked for heat and water damage",
      "Additional sockets and USB outlets fitted",
      "Safe isolation and testing as standard",
    ],
    isActive: true,
  },
  {
    slug: "electric-shower-repair-london",
    title: "Electric Shower Problems",
    category: "emergency",
    shortSummary:
      "Cold, leaking or tripping electric shower? We test the supply and repair the unit safely.",
    description:
      "An electric shower that runs cold, trips the RCD or leaks may have a scaled heating element, a failed solenoid or a wiring fault. Showers draw a lot of current, so a fault can quickly affect the whole circuit.\n\nWe test the supply, isolate the fault and repair or replace the unit safely. Where a new shower needs a dedicated circuit, we advise on the correct cable size and protective device before any work begins.\n\nFast emergency electric shower repairs in London, with domestic and commercial coverage. Call us for an honest assessment.",
    metaTitle: "Electric Shower Repair London | 24/7 Call-Out",
    metaDescription:
      "Electric shower cold, leaking or tripping? Our London electricians test the supply and repair the fault safely. 24/7 emergency shower repair call-outs.",
    imageUrl: "/images/emergency-electrical-fault-london.jpg",
    sortOrder: 6,
    features: [
      "Heating element and solenoid testing",
      "Dedicated shower circuit checks",
      "RCD trip faults resolved",
      "Repair or replacement advice",
    ],
    isActive: true,
  },
  {
    slug: "emergency-electrical-faults-london",
    title: "Other Urgent Electrical Faults",
    category: "emergency",
    shortSummary:
      "Sparking, buzzing, partial power loss or water-damaged electrics? Tell us what happened and we will attend.",
    description:
      "Not every electrical problem fits a neat category. Sparking or buzzing sockets, a burglar alarm that will not silence, a burning smell, a partial power failure or water and flood-damaged electrics all need urgent attention.\n\nTell us what has happened and we will send the nearest qualified electrician with the right test equipment. We make the installation safe, explain the fault clearly and quote before any repair work begins.\n\nOne call covers all London boroughs, 24 hours a day, 365 days a year. Keep everyone away from damaged electrics until we arrive.",
    metaTitle: "Emergency Electrical Faults London | 24/7 Help",
    metaDescription:
      "Sparking sockets, buzzing, power loss or flood-damaged electrics? Our London emergency electricians make it safe 24/7. Call for rapid local help.",
    imageUrl: "/images/emergency-electrical-fault-london.jpg",
    sortOrder: 7,
    features: [
      "Burglar alarm and doorbell faults",
      "Water and flood-damaged electrics",
      "Sparking, buzzing and partial power loss",
      "Nearest qualified engineer dispatched",
    ],
    isActive: true,
  },
  {
    slug: "consumer-unit-replacement-london",
    title: "Fuse Box & Consumer Unit Testing",
    category: "standard",
    shortSummary:
      "Modern RCBO protection, testing and replacement for out-of-date fuse boards in London homes and businesses.",
    description:
      "Your consumer unit (fuse box) is the heart of your electrical installation. An outdated fuse board with rewireable fuses or no RCD protection may not meet current standards, while a unit that keeps tripping needs investigation.\n\nWe test and inspect consumer units, replace damaged components and install modern RCBO boards with surge protection where required. All replacement work is tested and certificated, with the supply isolated for the duration of the job.\n\nConsumer unit testing and replacement across London, for homeowners, landlords and commercial premises. Ask for a fixed quote and a clear explanation of the options.",
    metaTitle: "Consumer Unit Replacement London | Fuse Board",
    metaDescription:
      "Upgrade an old fuse box to a modern consumer unit with RCBO protection. Testing, replacement and certification across London. Book a fixed-price survey.",
    imageUrl: "/images/consumer-unit-closeup-london.png",
    sortOrder: 8,
    features: [
      "Consumer unit inspection and testing",
      "Modern RCBO and SPD upgrades",
      "Certification after replacement",
      "Landlord and commercial options",
    ],
    isActive: true,
  },
  {
    slug: "house-rewiring-london",
    title: "House Rewiring (Full or Partial)",
    category: "standard",
    shortSummary:
      "Full and partial rewires planned around your home, with certification and minimal disruption.",
    description:
      "Old wiring can become brittle, overloaded or unsafe. A full rewire replaces the cables, accessories and protective devices throughout a property; a partial rewire targets the circuits that need it most.\n\nWe survey the property, explain the options and plan the work to keep disruption to a minimum. On completion you receive test results and certification for the work, plus clear advice on future additions.\n\nHouse rewiring for homeowners, landlords and commercial premises in London. We can work room by room where a full rewire is not yet necessary.",
    metaTitle: "House Rewiring London | Full & Partial Rewires",
    metaDescription:
      "Full or partial house rewiring in London by qualified electricians. Clear planning, tidy work and certification on completion. Request a free survey.",
    imageUrl: "/images/house-rewiring-london.png",
    sortOrder: 9,
    features: [
      "Full and partial rewire surveys",
      "New sockets, lighting and heating circuits",
      "Certification and test results provided",
      "Phased work to reduce disruption",
    ],
    isActive: true,
  },
  {
    slug: "electric-cooker-installation-london",
    title: "Electrical Cooker Installations",
    category: "standard",
    shortSummary:
      "Safe connection of cookers, ovens and hobs, including new dedicated cooker circuits.",
    description:
      "Installing an electric cooker or oven involves more than connecting a plug. The circuit must be correctly sized, the cable rated for the load and the protective device matched to the installation.\n\nWe install freestanding cookers, built-in ovens and hobs, check the existing supply and isolate the circuit before work starts. If a new dedicated cooker circuit is needed, we can install and test it as part of the job.\n\nProfessional electrical cooker installations across London. We work cleanly, test the appliance and leave you with the paperwork you need.",
    metaTitle: "Electric Cooker Installation London | Certified",
    metaDescription:
      "Electric cooker, oven or hob installation in London by qualified electricians. Dedicated circuits, safe isolation and testing. Book a same-week slot.",
    imageUrl: "/images/electric-cooker-installation-london.jpg",
    sortOrder: 10,
    features: [
      "Cooker, oven and hob connections",
      "Dedicated cooker circuit installation",
      "Cable and protective device checks",
      "Testing and certification",
    ],
    isActive: true,
  },
  {
    slug: "underfloor-heating-repair-london",
    title: "Electric Underfloor Heating Repairs",
    category: "standard",
    shortSummary:
      "Cold floors or a tripping mat? We locate the fault and repair electric underfloor heating.",
    description:
      "Electric underfloor heating is reliable, but damage to the heating mat, a failed thermostat or a tripped circuit can leave a room cold. Faults are often repairable without removing the entire floor.\n\nWe test the mat and thermostat, locate breaks with specialist equipment and repair or replace the faulty components. We also check the circuit and controls so the system runs safely and efficiently.\n\nUnderfloor heating repairs for homes and businesses in London. We can advise on upgrades and new installations where a repair is not economic.",
    metaTitle: "Underfloor Heating Repair London | Electric",
    metaDescription:
      "Electric underfloor heating cold or tripping? Our London electricians locate mat and thermostat faults and repair them safely. Book a diagnostic visit.",
    imageUrl: "/images/underfloor-heating-repair-london.jpg",
    sortOrder: 11,
    features: [
      "Heating mat fault location",
      "Thermostat and sensor replacement",
      "Circuit and RCD testing",
      "Repair and upgrade advice",
    ],
    isActive: true,
  },
  {
    slug: "tripping-circuit-repair-london",
    title: "Faulty or Tripping Circuits",
    category: "standard",
    shortSummary:
      "Emergency repair of circuits that keep tripping, with systematic fault finding and testing.",
    description:
      "A circuit that trips repeatedly is protecting you from a fault. The cause could be an overloaded circuit, a damaged cable, water ingress or a faulty appliance.\n\nWe carry out systematic fault finding, test insulation resistance and RCD operation, and repair the faulty circuit. You get a clear explanation of what went wrong and how we have put it right, not just a reset breaker.\n\nEmergency circuit repairs in London, 24/7. We work on domestic and commercial installations and can provide a report for landlords or insurers.",
    metaTitle: "Tripping Circuit Repair London | 24/7 Help",
    metaDescription:
      "Circuit breaker keeps tripping? Our London electricians carry out systematic fault finding and repair the cause. 24/7 emergency call-outs across London.",
    imageUrl: "/images/faulty-tripping-circuits-london.jpg",
    sortOrder: 12,
    features: [
      "Insulation resistance and RCD testing",
      "Appliance and circuit isolation",
      "Fault repair, not just a reset",
      "Reports for landlords and insurers",
    ],
    isActive: true,
  },
  {
    slug: "security-light-installation-london",
    title: "Security Light Installation",
    category: "standard",
    shortSummary:
      "PIR floodlights, wall lights and photocell lighting fitted safely around your property.",
    description:
      "Security lights improve visibility around entrances, driveways and commercial premises, and can deter intruders. Correct positioning and wiring matter as much as the fitting itself.\n\nWe install PIR floodlights, wall lights and photocell-controlled lighting, connect them safely and make sure the sensor covers the right area. We can also repair existing security lights that no longer switch on.\n\nSecurity light installation and repair across London. We can recommend energy-efficient LED fittings and avoid nuisance triggering.",
    metaTitle: "Security Light Installation London | Fitted",
    metaDescription:
      "Security light installation in London, including PIR floodlights and photocell lighting. Tidy wiring, correct positioning and testing. Get a quote.",
    imageUrl: "/images/security-light-fitting-london.png",
    sortOrder: 13,
    features: [
      "PIR floodlights and wall lights",
      "Photocell and timer controls",
      "Repairs to existing fittings",
      "LED and energy-efficient options",
    ],
    isActive: true,
  },
  {
    slug: "socket-switch-testing-london",
    title: "Socket & Switch Inspections",
    category: "standard",
    shortSummary:
      "Inspection and testing of sockets, switches, earthing and circuit protection with a clear report.",
    description:
      "Sockets and switches take constant wear. Loose terminals, cracked plates and overheating contacts can develop long before a visible fault appears.\n\nOur inspection and testing service checks accessories, earthing and circuit protection, identifies deterioration and gives you a clear report of any remedial work needed. It is ideal for landlords, homeowners, offices and retail premises.\n\nSocket and switch inspection and testing in London by qualified electricians. We can carry out repairs during the same visit where practical.",
    metaTitle: "Socket & Switch Testing London | Inspections",
    metaDescription:
      "Socket and switch inspection and testing in London. We check accessories, earthing and circuit protection and provide a clear report. Book a visit.",
    imageUrl: "/images/socket-switch-inspection-london.png",
    sortOrder: 14,
    features: [
      "Visual and functional inspections",
      "Earthing and bonding checks",
      "Thermal checks for overheating",
      "Written report with recommendations",
    ],
    isActive: true,
  },
  {
    slug: "electric-water-heater-repair-london",
    title: "Electric Water Heater Repairs",
    category: "standard",
    shortSummary:
      "Lukewarm, leaking or noisy water heater? We test and repair elements, thermostats and controls.",
    description:
      "An electric water heater that is lukewarm, leaking, noisy or tripping the circuit may have a failed element, thermostat or safety cut-out. Hard water scale is a common cause in London.\n\nWe isolate the unit, test the components and repair or replace the faulty parts. If the heater is beyond economical repair, we advise on a suitable replacement without any pressure to buy.\n\nElectric water heater repairs for domestic and commercial customers in London. Emergency attendance is available for leaks and electrical faults.",
    metaTitle: "Electric Water Heater Repair London | 24/7",
    metaDescription:
      "Electric water heater not heating, leaking or tripping? Our London electricians repair elements, thermostats and controls. 24/7 emergency call-outs.",
    imageUrl: "/images/electric-water-heater-repair-london.jpg",
    sortOrder: 15,
    features: [
      "Element and thermostat replacement",
      "Scale and leak-related faults",
      "Safety cut-out and circuit testing",
      "Replacement advice if needed",
    ],
    isActive: true,
  },
  {
    slug: "storage-heater-repair-london",
    title: "Storage Heater Repairs",
    category: "standard",
    shortSummary:
      "Repairs and servicing for modern and older storage heaters across Greater London.",
    description:
      "Storage heaters store cheap overnight electricity and release it during the day. If yours is cold, overheating or making a noise, a failed element, thermostat or input control is often to blame.\n\nWe repair modern and older storage heaters, test the circuit and check the controls are set correctly. Where a unit cannot be repaired safely, we explain your options clearly, including replacement with a modern high-heat-retention model.\n\nStorage heater repairs across London, with 24/7 emergency support during the heating season.",
    metaTitle: "Storage Heater Repair London | Electricians",
    metaDescription:
      "Storage heater cold, noisy or overheating? Our London electricians repair elements, thermostats and controls. 24/7 support across Greater London.",
    imageUrl: "/images/storage-heater-repair-london.png",
    sortOrder: 16,
    features: [
      "Element, thermostat and control repairs",
      "Off-peak circuit testing",
      "Modern heater replacement advice",
      "Seasonal emergency support",
    ],
    isActive: true,
  },
  {
    slug: "dimmer-switch-installation-london",
    title: "Light & Dimmer Switch Installation",
    category: "standard",
    shortSummary:
      "Repair or install light switches and dimmers matched to your lamps and circuit.",
    description:
      "A dimmer switch that buzzes, flickers or fails to dim may be incompatible with the lamps, overloaded or simply worn out. The wrong dimmer can shorten lamp life and overheat.\n\nWe install and repair light switches and dimmers, match the dimmer to your LED or halogen lamps and check the circuit is suitable. Smart switches and multi-way switching are also available.\n\nLight switch and dimmer installation in London, carried out cleanly and tested before we leave. Ask us about quiet, LED-compatible dimmers.",
    metaTitle: "Dimmer Switch Installation London | Light Fitting",
    metaDescription:
      "Light switch or dimmer buzzing, flickering or broken? We repair and install LED-compatible switches across London. Tidy work, tested and guaranteed.",
    imageUrl: "/images/light-dimmer-switch-installation-london.png",
    sortOrder: 17,
    features: [
      "Dimmer and switch replacement",
      "LED-compatible dimmer matching",
      "Multi-way and smart switching",
      "Buzzing and flicker diagnosis",
    ],
    isActive: true,
  },
  {
    slug: "eicr-landlord-safety-certificate-london",
    title: "Landlord EICR & Fixed Wire Testing",
    category: "standard",
    shortSummary:
      "Electrical Installation Condition Reports for landlords, homeowners and businesses in London.",
    description:
      "An Electrical Installation Condition Report (EICR), also called fixed wire testing, assesses the safety of the wiring, earthing and protective devices in a property. Landlords in England must have the relevant installations inspected at least every five years.\n\nWe carry out EICRs for landlords, homeowners and businesses, explain any observations in plain English and issue the certificate promptly. Remedial work can be quoted separately with no obligation.\n\nLandlord EICR and fixed wire testing across London. Book a convenient appointment and get a compliant report without the jargon.",
    metaTitle: "EICR Landlord Certificate London | Fixed Wire",
    metaDescription:
      "Landlord EICR and fixed wire testing in London. Clear reports, plain-English observations and fast certificates. Book your electrical safety inspection.",
    imageUrl: "/images/eicr-landlord-safety-certificate-london.jpg",
    sortOrder: 18,
    features: [
      "EICR for landlords and homeowners",
      "Fixed wire testing and inspection",
      "Plain-English observations",
      "Remedial quotes with no obligation",
    ],
    isActive: true,
  },
];

export const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  emergency: "24/7 Emergency Services",
  standard: "Standard Electrical Services",
};

export function getSeedService(slug: string): ServiceSeed | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
