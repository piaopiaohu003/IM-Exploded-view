import type {
  Assembly,
  AssemblyLocation,
  Category,
  Family,
  Part,
  PartCategory,
  PartImage,
  Product,
  SearchFilters,
} from "../types";

const DEFAULT_DESCRIPTION =
  "Replacement component for routine service of the listed instrument. Confirm the part number against the current service procedure before ordering.";

const DEFAULT_PRICES: Record<PartCategory, number> = {
  "Detector lamps": 1240,
  "Flow cells": 2890,
  "Optics & shutters": 1480,
  "Pump heads & components": 780,
  "Seals & plungers": 145,
  "Valves & cartridges": 420,
  "Sample handling": 310,
  "Tubing & fittings": 95,
  Filters: 120,
  "Cables & accessories": 260,
  "Column hardware": 640,
  Documentation: 45,
};

const DEFAULT_IMAGES: Record<PartCategory, PartImage> = {
  "Detector lamps": "lamp",
  "Flow cells": "flowcell",
  "Optics & shutters": "optics",
  "Pump heads & components": "pumphead",
  "Seals & plungers": "seal",
  "Valves & cartridges": "valve",
  "Sample handling": "needle",
  "Tubing & fittings": "tubing",
  Filters: "generic",
  "Cables & accessories": "sensor",
  "Column hardware": "generic",
  Documentation: "generic",
};

type PartOptions = Partial<Omit<Part, "partNumber" | "name" | "category" | "fits">>;

function p(
  partNumber: string,
  name: string,
  category: PartCategory,
  fits: string[],
  options: PartOptions = {},
): Part {
  return {
    partNumber,
    name,
    category,
    fits,
    description: options.description ?? DEFAULT_DESCRIPTION,
    price: options.price ?? DEFAULT_PRICES[category],
    availability: options.availability ?? "in-stock",
    specs: options.specs ?? [],
    image: options.image ?? DEFAULT_IMAGES[category],
    assumed: options.assumed,
    note: options.note,
    kitContents: options.kitContents,
  };
}

const qsm = "acquity-h-class-qsm";
const sm = "acquity-h-class-sm";
const cm = "acquity-h-class-cm";
const bsm = "acquity-i-class-bsm";
const d2998 = "detector-2998";
const d2489 = "detector-2489";
const d2414 = "detector-2414";
const alliance = "alliance-2695";
const pump1525 = "pump-1525";
const sq2 = "sq-detector-2";

export const parts: Part[] = [
  // ---------------------------------------------------------------- ACQUITY H-Class QSM
  p("700002595", "Pump Head", "Pump heads & components", [qsm], {
    price: 1980,
    description:
      "Stainless-steel pump head for the ACQUITY QSM. Supplied as a complete head for service replacement.",
    specs: [
      { label: "Material", value: "316 stainless steel" },
      { label: "Maximum pressure", value: "18,000 psi" },
      { label: "Face seal", value: "DLC coated" },
    ],
  }),
  p("700002600", "Plunger Assembly, 2/pk", "Seals & plungers", [qsm, bsm], {
    description:
      "Sapphire plunger assembly used with the QSM and BSM pump heads. Sold as a pack of two.",
    specs: [
      { label: "Material", value: "Sapphire" },
      { label: "Pack size", value: "2/pk" },
    ],
  }),
  p("700002599", "Head Plunger Seal, 2/pk", "Seals & plungers", [qsm], {
    description: "High-pressure plunger seal for the QSM pump head. Sold as a pack of two.",
    specs: [
      { label: "Material", value: "PTFE composite" },
      { label: "Pack size", value: "2/pk" },
    ],
  }),
  p("700002601", "Head Support Plate", "Pump heads & components", [qsm, bsm], {
    price: 395,
  }),
  p("WAT076152", "O-ring, Teflon, Pump Head", "Seals & plungers", [qsm], {
    price: 38,
  }),
  p("700005164", "Check Valve, Double Ball and Seat", "Valves & cartridges", [qsm], {
    description:
      "Single check-valve cartridge with a double ball-and-seat design for the QSM solvent path.",
    specs: [
      { label: "Type", value: "Double ball and seat" },
      { label: "Pack size", value: "1/pk" },
    ],
  }),
  p("700003755", "Kit, Check Valve, Dual Ball and Seat, 2/pk", "Valves & cartridges", [qsm, bsm], {
    price: 520,
    specs: [
      { label: "Type", value: "Dual ball and seat" },
      { label: "Pack size", value: "2/pk" },
    ],
  }),
  p("700002597", "Seal Wash Housing", "Pump heads & components", [qsm], {
    price: 460,
  }),
  p("700002598", "Seal Wash Housing Seal, 2/pk", "Seals & plungers", [qsm], {
    price: 96,
  }),
  p("700006048", "Seal, Wash, 0.0787 I.D.", "Seals & plungers", [qsm, bsm], {
    specs: [
      { label: "Inside diameter", value: "0.0787 in" },
      { label: "Pack size", value: "2/pk" },
    ],
  }),
  p("700005119", "Mixer Assembly, 100 µL, QSM", "Pump heads & components", [qsm], {
    price: 640,
    description: "Static mixer assembly for the QSM mixer manifold.",
    specs: [
      { label: "Volume", value: "100 µL" },
      { label: "Instrument", value: "ACQUITY QSM" },
    ],
  }),
  p("430002387", "Tube Assembly, GPV-C to Mixer Manifold", "Tubing & fittings", [qsm]),
  p("430002388", "Tube Assembly, GPV-D to Mixer Manifold", "Tubing & fittings", [qsm]),
  p("430002389", "Tube Assembly, GPV-A to Mixer Manifold", "Tubing & fittings", [qsm]),
  p("430002390", "Tube Assembly, GPV-B to Mixer Manifold", "Tubing & fittings", [qsm]),
  p("430002400", "Tube Assembly, Mixer Manifold to i2V", "Tubing & fittings", [qsm]),
  p("700005165", "i2V Valve Cartridge", "Valves & cartridges", [qsm], {
    price: 580,
    specs: [{ label: "Type", value: "Integrated injector valve cartridge" }],
  }),
  p("700002660", "Vent Valve Cartridge Assembly", "Valves & cartridges", [qsm], {
    price: 460,
  }),
  p("430002316", "Tube Assembly, Transducer to Vent Valve", "Tubing & fittings", [qsm, bsm]),
  p("700005173", "Filter for GPV, 4/pk", "Filters", [qsm], {
    price: 88,
    specs: [{ label: "Pack size", value: "4/pk" }],
  }),
  p("700005167", "Filter, Air, Door", "Filters", [qsm, bsm], {
    price: 64,
  }),
  p("430002208", "Tube Assembly, Degasser to GPV", "Tubing & fittings", [qsm, bsm]),
  p("700003102", "Marker Set, Tubing, ACQUITY, 2/pk", "Tubing & fittings", [qsm, bsm], {
    price: 42,
  }),
  p("401000694", "Air Filter, Side Panel", "Filters", [qsm, sm, bsm], {
    price: 58,
  }),
  p("430002317", "Tube Assembly, Vent Valve P4 to Waste", "Tubing & fittings", [qsm]),
  p("430002319", "Tube Assembly, Vent Valve P2 to Outlet Filter", "Tubing & fittings", [qsm]),
  p("430002357", "Tube Assembly, Transducer to Check Valve", "Tubing & fittings", [qsm]),
  p("700009951", "Label Kit, QSM", "Documentation", [qsm], {
    price: 24,
    assumed: true,
    description: "Replacement instrument label kit. Part number is a demonstration placeholder.",
  }),
  p("700009953", "Label Kit, CM-A", "Documentation", [cm], {
    price: 24,
    assumed: true,
    description: "Replacement instrument label kit. Part number is a demonstration placeholder.",
  }),
  p("700009954", "Label Kit, BSM", "Documentation", [bsm], {
    price: 24,
    assumed: true,
    description: "Replacement instrument label kit. Part number is a demonstration placeholder.",
  }),
  p("700009955", "Label Kit, SQ Detector 2", "Documentation", [sq2], {
    price: 24,
    assumed: true,
    description: "Replacement instrument label kit. Part number is a demonstration placeholder.",
  }),

  // ---------------------------------------------------------------- ACQUITY H-Class SM-FTN
  p("700011628", "Textured Needle Assembly, 15 µL, with Guide and Seat", "Sample handling", [sm], {
    price: 720,
    description:
      "Textured sample needle assembly supplied with needle guide and seat for the flow-through-needle sample manager.",
    specs: [
      { label: "Needle volume", value: "15 µL" },
      { label: "Type", value: "Textured, flow-through needle" },
      { label: "Includes", value: "Guide and seat" },
    ],
  }),
  p("405008854", "Guide, Sample Needle", "Sample handling", [sm], {
    price: 185,
  }),
  p("405011492", "Seat, Vespel with Anti-rot", "Sample handling", [sm], {
    price: 240,
    specs: [{ label: "Material", value: "Vespel" }],
  }),
  p("700005234", "Seat Port Assembly, 0.004 I.D.", "Sample handling", [sm], {
    price: 310,
    specs: [{ label: "Inside diameter", value: "0.004 in" }],
  }),
  p("700005236", "Inject Valve Cartridge", "Valves & cartridges", [sm], {
    price: 890,
    specs: [{ label: "Type", value: "Sample manager injection valve cartridge" }],
  }),
  p("430002349", "Tube Assembly, Feed, Injection Valve", "Tubing & fittings", [sm]),
  p("430002362", "Tube Assembly, Waste, Injection Valve", "Tubing & fittings", [sm]),
  p("700002570", "Syringe, 100 µL, HP", "Sample handling", [sm], {
    price: 360,
    specs: [
      { label: "Volume", value: "100 µL" },
      { label: "Type", value: "High pressure" },
    ],
  }),
  p("430002939", "Sample Loop, 10 µL", "Sample handling", [sm], {
    price: 185,
    assumed: true,
    description:
      "Sample loop for the flow-through-needle sample manager. Part number is a demonstration placeholder.",
  }),
  p("430002347", "Tube Assembly, Feed, Syringe", "Tubing & fittings", [sm]),
  p("430002462", "Tube Assembly, Sample Manager Purge", "Tubing & fittings", [sm]),
  p("430002345", "Tube Assembly, Out, Wash Pump", "Tubing & fittings", [sm]),
  p("700002886", "Port Seal, Needle Wash", "Sample handling", [sm], {
    price: 210,
    note: "Compatibility inferred for this reconstruction.",
  }),
  p("430002346", "Tube Assembly, Feed, Injection Port", "Tubing & fittings", [sm]),
  p("430002348", "Tube Assembly, Feed, Transducer", "Tubing & fittings", [sm]),
  p("430002360", "Tube Assembly, Waste, EXT., Injection Valve", "Tubing & fittings", [sm]),
  p("700009952", "Label Kit, SM-FTN", "Documentation", [sm], {
    price: 24,
    assumed: true,
    description: "Replacement instrument label kit. Part number is a demonstration placeholder.",
  }),

  // ---------------------------------------------------------------- ACQUITY H-Class CM-A
  p("700005438", "9-port Valve Cartridge Assembly", "Valves & cartridges", [cm], {
    price: 1120,
    specs: [{ label: "Ports", value: "9" }],
  }),
  p("205001774", "ACQUITY APH, SS, 12.5 cm", "Column hardware", [cm], {
    price: 420,
    specs: [
      { label: "Length", value: "12.5 cm" },
      { label: "Material", value: "Stainless steel" },
    ],
  }),
  p("205001758", "ACQUITY APH, SS, 18.5 cm", "Column hardware", [cm], {
    price: 460,
  }),
  p("205001819", "Tubing Kit, CM-A, 2 Column", "Tubing & fittings", [cm], {
    price: 320,
  }),
  p("205001821", "Tubing Kit, CM-A, 4 Column", "Tubing & fittings", [cm], {
    price: 380,
  }),
  p("205001822", "Tubing Kit, CM-A, 6 Column", "Tubing & fittings", [cm], {
    price: 440,
  }),
  p("700009961", "Column Heater Assembly", "Pump heads & components", [cm], {
    price: 980,
    assumed: true,
    availability: "made-to-order",
    description:
      "Column heater assembly for the column manager. Part number and availability are demonstration placeholders.",
  }),

  // ---------------------------------------------------------------- ACQUITY I-Class BSM
  p("700009190", "Pump Head, 316 SS, DLC Face Seal", "Pump heads & components", [bsm], {
    price: 1980,
    description: "Stainless-steel pump head with a DLC-coated face seal for the binary solvent manager.",
    specs: [
      { label: "Material", value: "316 stainless steel" },
      { label: "Maximum pressure", value: "18,000 psi" },
    ],
  }),
  p("700009135", "HP Seal, Dual Spring, 2/pk", "Seals & plungers", [bsm], {
    price: 210,
    specs: [
      { label: "Type", value: "Dual spring high-pressure seal" },
      { label: "Pack size", value: "2/pk" },
    ],
  }),
  p("700002912", "Primary Inlet Check Valve Filter Kit, 2/pk", "Filters", [bsm], {
    price: 180,
    specs: [{ label: "Pack size", value: "2/pk" }],
  }),
  p("700002913", "Filter Cartridge, SS Frit", "Filters", [bsm], {
    price: 76,
  }),
  p("700009194", "Seal Wash Housing, 0.045, SST, 2PT", "Pump heads & components", [bsm], {
    price: 470,
  }),
  p("700006052", "Vent Valve Cartridge, Dogleg, 18 Kpsi, Dome", "Valves & cartridges", [bsm], {
    price: 390,
  }),
  p("430001113", "Tube Assembly, Degasser Port B2 to SSV B", "Tubing & fittings", [bsm]),
  p("430001114", "Tube Assembly, Degasser Port B1 to SSV B", "Tubing & fittings", [bsm]),
  p("430001115", "Tube Assembly, Degasser Port A1 to SSV A", "Tubing & fittings", [bsm]),
  p("430001116", "Tube Assembly, Degasser Port A2 to SSV A", "Tubing & fittings", [bsm]),
  p("430001207", "Tube Assembly, Vent Valve P5 to Tee/Filter", "Tubing & fittings", [bsm]),
  p("430001208", "Tube Assembly, Vent Valve P2 to Tee/Filter", "Tubing & fittings", [bsm]),
  p("430002800", "Tube Assembly, Solvent Inlet, BSM-CR", "Tubing & fittings", [bsm]),
  p("700003616", "Filter, Solvent Bottle, SS, 7/pk", "Filters", [bsm], {
    price: 310,
    specs: [{ label: "Pack size", value: "7/pk" }],
  }),

  // ---------------------------------------------------------------- 2998 PDA
  p("201000281", "Lamp, High Brightness (PM Kit)", "Detector lamps", [d2998, d2489], {
    price: 1540,
    description:
      "High-brightness deuterium lamp performance-maintenance kit for the 2998 PDA and 2489 UV/Vis detectors.",
    kitContents:
      "High-brightness deuterium lamp, identification chip, and installation hardware.",
    specs: [
      { label: "Lamp type", value: "Deuterium" },
      { label: "Wavelength range", value: "190–800 nm" },
      { label: "Typical life", value: "2,000 hours" },
    ],
    note: "Lamp compatibility confirmed by Waters support article WKB1191.",
  }),
  p("700009330", "High Brightness Deuterium Lamp for PDA", "Detector lamps", [d2998, d2489], {
    price: 1280,
    availability: "ships-3-5-days",
    description:
      "Replacement high-brightness deuterium lamp without the performance-maintenance kit packaging.",
    specs: [
      { label: "Lamp type", value: "Deuterium" },
      { label: "Wavelength range", value: "190–800 nm" },
    ],
    note: "Lamp compatibility confirmed by Waters support article WKB46466.",
  }),
  p("205000399", "Analytical Flow Cell, 10 mm, 8.4 µL", "Flow cells", [d2998], {
    price: 3180,
    description:
      "Analytical taper-slit flow cell for the 2998 photodiode array detector.",
    specs: [
      { label: "Path length", value: "10 mm" },
      { label: "Cell volume", value: "8.4 µL" },
      { label: "Type", value: "Analytical TaperSlit" },
    ],
    note: "Flow-cell part number confirmed by Waters support article WKB73557.",
  }),
  p("700009901", "Grating and Mirror Assembly", "Optics & shutters", [d2998], {
    price: 2240,
    assumed: true,
    availability: "made-to-order",
    description:
      "Spectrograph grating and mirror assembly. Part number and availability are demonstration placeholders.",
  }),
  p("700009902", "Shutter Assembly", "Optics & shutters", [d2998], {
    price: 480,
    assumed: true,
    description: "Optical shutter assembly. Part number is a demonstration placeholder.",
  }),
  p("700009903", "Cable Assembly, Analog Out", "Cables & accessories", [d2998], {
    price: 190,
    assumed: true,
    description: "Analog output cable assembly. Part number is a demonstration placeholder.",
  }),
  p("700009904", "Drain Cup", "Cables & accessories", [d2998], {
    price: 56,
    assumed: true,
    description: "Detector drain cup and tubing kit. Part number is a demonstration placeholder.",
  }),
  p("700009905", "Label Kit, 2998", "Documentation", [d2998], {
    price: 24,
    assumed: true,
    description: "Replacement instrument label kit. Part number is a demonstration placeholder.",
  }),

  // ---------------------------------------------------------------- 2489 UV/Vis
  p("WAS081140", "Analytical Flow Cell, 10 µL", "Flow cells", [d2489], {
    price: 2440,
    description: "Analytical flow cell for the 2489 UV/Vis detector.",
    specs: [
      { label: "Cell volume", value: "10 µL" },
      { label: "Type", value: "Analytical" },
    ],
    note: "Flow-cell compatibility inferred for this reconstruction.",
  }),
  p("700009911", "Optics Assembly, 2489", "Optics & shutters", [d2489], {
    price: 1980,
    assumed: true,
    availability: "made-to-order",
    description: "Detector optics assembly. Part number and availability are demonstration placeholders.",
  }),
  p("700009912", "Cable Assembly, 2489", "Cables & accessories", [d2489], {
    price: 190,
    assumed: true,
    description: "Detector cable assembly. Part number is a demonstration placeholder.",
  }),
  p("700009913", "Drain Cup, 2489", "Cables & accessories", [d2489], {
    price: 56,
    assumed: true,
    description: "Detector drain cup and tubing kit. Part number is a demonstration placeholder.",
  }),
  p("700009914", "Label Kit, 2489", "Documentation", [d2489], {
    price: 24,
    assumed: true,
    description: "Replacement instrument label kit. Part number is a demonstration placeholder.",
  }),

  // ---------------------------------------------------------------- 2414 RI
  p("700009921", "RI Flow Cell", "Flow cells", [d2414], {
    price: 3180,
    assumed: true,
    availability: "made-to-order",
    description:
      "Refractive-index flow cell. Part number and availability are demonstration placeholders.",
  }),
  p("700009922", "Lamp, RI Detector", "Detector lamps", [d2414], {
    price: 860,
    assumed: true,
    description: "Light source for the 2414 refractive-index detector. Demonstration placeholder.",
  }),
  p("700009923", "Optics Assembly, 2414", "Optics & shutters", [d2414], {
    price: 1740,
    assumed: true,
    availability: "made-to-order",
    description: "Refractive-index optics assembly. Demonstration placeholder.",
  }),
  p("700002360", "2-Way Solenoid Valve", "Valves & cartridges", [d2414], {
    price: 410,
    description: "Two-way solenoid valve used in the 2414 solvent-delivery path.",
  }),
  p("700002361", "Pressure Relief Valve", "Valves & cartridges", [d2414], {
    price: 520,
  }),
  p("700002362", "3-Way Recycle Valve", "Valves & cartridges", [d2414], {
    price: 610,
  }),
  p("700001710", "Tubing, Insulated, to Column", "Tubing & fittings", [d2414], {
    price: 140,
  }),
  p("700009924", "Drain Kit, 2414", "Cables & accessories", [d2414], {
    price: 72,
    assumed: true,
    description: "Drain cup and tubing kit. Part number is a demonstration placeholder.",
  }),
  p("700009925", "Cable Assembly, 2414", "Cables & accessories", [d2414], {
    price: 190,
    assumed: true,
    description: "Detector cable assembly. Part number is a demonstration placeholder.",
  }),
  p("700009926", "Label Kit, 2414", "Documentation", [d2414], {
    price: 24,
    assumed: true,
    description: "Replacement instrument label kit. Part number is a demonstration placeholder.",
  }),

  // ---------------------------------------------------------------- Alliance 2695
  p("WAT073109", "Syringe, 250 µL", "Sample handling", [alliance], {
    price: 340,
    description: "Replacement syringe for the Alliance separations module.",
    specs: [{ label: "Volume", value: "250 µL" }],
  }),
  p("700000564", "Syringe, 100 µL", "Sample handling", [alliance], {
    price: 310,
    note: "Compatibility inferred for this reconstruction.",
  }),
  p("WAT077342", "Syringe, 2500 µL", "Sample handling", [alliance], {
    price: 420,
  }),
  p("WAT045424", "High Pressure Electric Valve Rebuild Kit", "Valves & cartridges", [alliance], {
    price: 780,
    description: "Rebuild kit for the Alliance high-pressure electric injection valve.",
  }),
  p("WAT045427", "HPMV Tool Kit", "Valves & cartridges", [alliance], {
    price: 260,
  }),
  p("WAT270927", "GPV Spare Parts", "Valves & cartridges", [alliance], {
    price: 190,
  }),
  p("WAT270945", "Needle Assembly, Alliance", "Sample handling", [alliance], {
    price: 460,
    assumed: true,
    description: "Sample needle assembly. Part number is a demonstration placeholder.",
  }),
  p("700000175", "Needle Pad", "Sample handling", [alliance], {
    price: 34,
  }),
  p("WAT270946", "Carriage Assembly", "Sample handling", [alliance], {
    price: 1240,
    assumed: true,
    availability: "made-to-order",
    description: "Sample carriage assembly. Part number and availability are demonstration placeholders.",
  }),
  p("WAT270959", "Sapphire Plunger", "Seals & plungers", [alliance], {
    price: 290,
    specs: [{ label: "Material", value: "Sapphire" }],
  }),
  p("WAT022934", "Plunger Seal", "Seals & plungers", [alliance], {
    price: 76,
    specs: [{ label: "Pack size", value: "1/pk" }],
  }),
  p("WAT270938", "Plunger Seal, 2/pk", "Seals & plungers", [alliance], {
    price: 148,
  }),
  p("WAT271066", "Plunger Seal, 2/pk, High Pressure", "Seals & plungers", [alliance], {
    price: 164,
  }),
  p("WAT270941", "Check Valve Cartridge, 2/pk", "Valves & cartridges", [alliance], {
    price: 310,
    description: "Replacement check-valve cartridges for Alliance solvent pumps.",
    specs: [{ label: "Pack size", value: "2/pk" }],
  }),
  p("700002332", "Alliance System Check Valve", "Valves & cartridges", [alliance], {
    price: 280,
  }),
  p("WAT271019", "Seal Rebuild Kit", "Seals & plungers", [alliance], {
    price: 460,
  }),
  p("700001318", "Wash Seal, 5/pk", "Seals & plungers", [alliance], {
    price: 190,
    specs: [{ label: "Pack size", value: "5/pk" }],
  }),
  p("700002791", "Pre-assembled Seal Pack", "Seals & plungers", [alliance], {
    price: 520,
  }),
  p("WAT270939", "Face Seal, 4/pk", "Seals & plungers", [alliance], {
    price: 210,
  }),
  p("WAT271017", "Wash Face Seal", "Seals & plungers", [alliance], {
    price: 86,
  }),
  p("WAT270944", "Performance Maintenance Kit, Alliance", "Seals & plungers", [alliance], {
    price: 1890,
    description:
      "Performance-maintenance kit for the Alliance separations module, consolidating the consumables required for a routine service.",
    kitContents:
      "Plunger seals, wash seals, check valves, filters, and associated installation hardware.",
    specs: [{ label: "Service interval", value: "12 months (typical)" }],
  }),
  p("700009971", "Label Kit, Alliance 2695", "Documentation", [alliance], {
    price: 24,
    assumed: true,
    description: "Replacement instrument label kit. Part number is a demonstration placeholder.",
  }),

  // ---------------------------------------------------------------- 1525 Binary HPLC Pump
  p("700000254", "PerformancePLUS Sapphire Check Valve Cartridge, 2/pk", "Valves & cartridges", [pump1525], {
    price: 390,
    description:
      "PerformancePLUS sapphire check-valve cartridge for HPLC pumps. Sold as a pack of two.",
    specs: [
      { label: "Type", value: "Sapphire cartridge" },
      { label: "Pack size", value: "2/pk" },
    ],
  }),
  p("700002399", "PerformancePlus Ceramic Check Valve, 2/pk", "Valves & cartridges", [pump1525], {
    price: 310,
  }),
  p("WAT026613", "Plunger Seal", "Seals & plungers", [pump1525], {
    price: 68,
    note: "Compatibility inferred for this reconstruction.",
  }),
  p("WAS207069", "Sapphire Plunger", "Seals & plungers", [pump1525], {
    price: 240,
    description: "Sapphire plunger for 515/1515/1525 HPLC pumps.",
  }),
  p("700009931", "Pump Head Assembly, 1525", "Pump heads & components", [pump1525], {
    price: 1420,
    assumed: true,
    description: "Pump head assembly. Part number is a demonstration placeholder.",
  }),
  p("700009932", "Purge Valve Assembly", "Valves & cartridges", [pump1525], {
    price: 380,
    assumed: true,
    description: "Purge valve assembly. Part number is a demonstration placeholder.",
  }),
  p("WAT025531", "Solvent Inlet Filter", "Filters", [pump1525], {
    price: 46,
    description: "Stainless-steel solvent inlet filter (frit) for HPLC solvent lines.",
  }),
  p("WAT035190", "Inline Filter", "Filters", [pump1525], {
    price: 180,
    description: "Inline filter assembly supplied with one replaceable frit.",
  }),
  p("WAT026805", "Stainless Steel Tubing", "Tubing & fittings", [pump1525], {
    price: 64,
  }),
  p("WAT025604", "Fittings, Compression Screw and Ferrule, 5/pk", "Tubing & fittings", [pump1525], {
    price: 120,
    specs: [{ label: "Pack size", value: "5/pk" }],
  }),
  p("700009933", "Label Kit, 1525", "Documentation", [pump1525], {
    price: 24,
    assumed: true,
    description: "Replacement instrument label kit. Part number is a demonstration placeholder.",
  }),

  // ---------------------------------------------------------------- SQ Detector 2
  p("700005350", "Sample Cone, 0.8 mm", "Sample handling", [sq2], {
    price: 460,
    description: "Sample cone for the SQ Detector 2 atmospheric-pressure ion source.",
    specs: [
      { label: "Orifice", value: "0.8 mm" },
      { label: "Material", value: "Nickel" },
    ],
  }),
  p("700000341", "ESI Stainless Steel Capillary", "Sample handling", [sq2], {
    price: 310,
    description: "Stainless-steel electrospray capillary for the ESI probe.",
    specs: [
      { label: "Material", value: "Stainless steel" },
      { label: "Ionization", value: "ESI" },
    ],
    note: "Compatibility inferred for this reconstruction.",
  }),
  p("700009941", "Source Enclosure", "Pump heads & components", [sq2], {
    price: 1860,
    assumed: true,
    availability: "made-to-order",
    description: "Source enclosure assembly. Part number and availability are demonstration placeholders.",
  }),
  p("700009942", "Source Heater", "Pump heads & components", [sq2], {
    price: 740,
    assumed: true,
    description: "Source heater assembly. Part number is a demonstration placeholder.",
  }),
  p("700009943", "Roughing Pump", "Pump heads & components", [sq2], {
    price: 2980,
    assumed: true,
    availability: "made-to-order",
    description: "Roughing pump for the SQ Detector 2 vacuum system. Demonstration placeholder.",
  }),
  p("700009944", "Vacuum Interface", "Pump heads & components", [sq2], {
    price: 1640,
    assumed: true,
    availability: "made-to-order",
    description: "Vacuum interface assembly. Part number and availability are demonstration placeholders.",
  }),
  p("700009945", "Cable Assembly, SQ Detector 2", "Cables & accessories", [sq2], {
    price: 210,
    assumed: true,
    description: "Instrument cable assembly. Part number is a demonstration placeholder.",
  }),
  p("700009946", "Ion Guide", "Optics & shutters", [sq2], {
    price: 980,
    assumed: true,
    description: "Ion guide assembly. Part number is a demonstration placeholder.",
  }),
];

function assembly(
  id: string,
  name: string,
  description: string,
  viewId: string,
  partNumbers: string[],
  assumed = false,
): Assembly {
  return { id, name, description, viewId, partNumbers, assumed };
}

export const products: Product[] = [
  {
    id: qsm,
    familyId: "acquity-h-class",
    name: "ACQUITY UPLC H-Class Plus Quaternary Solvent Manager",
    shortName: "Quaternary Solvent Manager (QSM)",
    kind: "module",
    scene: "module",
    summary:
      "Quaternary pump module with integrated solvent selection, degassing, mixing, and injection-valve fluidics.",
    description:
      "The QSM meters up to four solvents, degasses them, mixes under pressure, and delivers a precise gradient to the sample manager. Use the graphical navigator below to locate serviceable assemblies and Waters Quality Parts.",
    specs: [
      { label: "Flow rate range", value: "0.001–5.000 mL/min" },
      { label: "Maximum pressure", value: "18,000 psi" },
      { label: "Solvent channels", value: "4" },
      { label: "Typical service interval", value: "12 months" },
    ],
    views: [
      {
        id: "interior",
        label: "Interior",
        caption: "Front view — door open, fluidics exposed.",
        hotspots: [
          { assemblyId: "pump-head", x: 29, y: 61 },
          { assemblyId: "check-valves", x: 39, y: 76 },
          { assemblyId: "seal-wash", x: 47, y: 57 },
          { assemblyId: "mixer", x: 59, y: 46 },
          { assemblyId: "i2v", x: 71, y: 66 },
          { assemblyId: "gpv", x: 65, y: 25 },
          { assemblyId: "degasser", x: 22, y: 28 },
        ],
      },
      {
        id: "exterior",
        label: "Exterior",
        caption: "Front view — door closed.",
        hotspots: [
          { assemblyId: "air-filter", x: 76, y: 47 },
          { assemblyId: "label", x: 59, y: 63 },
        ],
      },
      {
        id: "rear",
        label: "Rear",
        caption: "Rear view — tubing and connections.",
        hotspots: [{ assemblyId: "tubing", x: 83, y: 74 }],
      },
    ],
    assemblies: [
      assembly(
        "pump-head",
        "Pump Head & Plungers",
        "Primary pump head, sapphire plungers, high-pressure seals, and support plate.",
        "interior",
        ["700002595", "700002600", "700002599", "700002601", "WAT076152"],
      ),
      assembly(
        "check-valves",
        "Check Valves",
        "Inlet and outlet check-valve cartridges that control solvent flow into the pump head.",
        "interior",
        ["700005164", "700003755"],
      ),
      assembly(
        "seal-wash",
        "Seal Wash Housing",
        "Seal-wash housing and seals that flush the back of the plungers.",
        "interior",
        ["700002597", "700002598", "700006048", "700002601"],
      ),
      assembly(
        "mixer",
        "Mixer Manifold",
        "Static mixer and the four GPV-to-mixer tube assemblies.",
        "interior",
        ["700005119", "430002387", "430002388", "430002390", "430002400"],
      ),
      assembly(
        "i2v",
        "i2V Valve",
        "Integrated injector valve cartridge and vent-valve assembly.",
        "interior",
        ["700005165", "700002660", "430002316"],
      ),
      assembly(
        "gpv",
        "GPV & Filters",
        "Gradient-proportioning valve filters and the degasser-to-GPV line.",
        "interior",
        ["700005173", "700005167", "430002208", "700003102"],
      ),
      assembly(
        "degasser",
        "Degasser & Tubing",
        "Vacuum degasser connections and solvent line identification markers.",
        "interior",
        ["430002208", "430002387", "430002389", "700003102"],
      ),
      assembly(
        "air-filter",
        "Air Filter & Side Panel",
        "Door air filter and side-panel air filter.",
        "exterior",
        ["700005167", "401000694"],
      ),
      assembly(
        "tubing",
        "Rear Tubing & Waste Lines",
        "Vent-valve and transducer tubing routed to the rear of the module.",
        "rear",
        ["430002317", "430002319", "430002357"],
      ),
      assembly("label", "Labels & Documentation", "Replacement instrument labels.", "exterior", [
        "700009951",
      ]),
    ],
  },
  {
    id: sm,
    familyId: "acquity-h-class",
    name: "ACQUITY UPLC H-Class Plus Sample Manager — FTN",
    shortName: "Sample Manager (SM-FTN)",
    kind: "module",
    scene: "sampler",
    summary:
      "Flow-through-needle sample manager with injection valve, syringe, needle wash, and sample compartment.",
    description:
      "The SM-FTN draws sample directly into the needle, injects through a high-pressure valve, and washes the needle between injections. Select an assembly in the schematic to view orderable components.",
    specs: [
      { label: "Injection mode", value: "Flow-through needle" },
      { label: "Needle volume", value: "15 µL" },
      { label: "Sample capacity", value: "96-well plates and vials" },
      { label: "Typical service interval", value: "12 months" },
    ],
    views: [
      {
        id: "interior",
        label: "Interior",
        caption: "Front view — door open, sample compartment and fluidics visible.",
        hotspots: [
          { assemblyId: "needle-seat", x: 34, y: 29 },
          { assemblyId: "inject-valve", x: 62, y: 38 },
          { assemblyId: "syringe-loop", x: 79, y: 47 },
          { assemblyId: "wash-station", x: 50, y: 62 },
          { assemblyId: "sample-compartment", x: 27, y: 68 },
          { assemblyId: "tubing", x: 74, y: 80 },
        ],
      },
      {
        id: "exterior",
        label: "Exterior",
        caption: "Front view — door closed.",
        hotspots: [
          { assemblyId: "air-filter", x: 78, y: 32 },
          { assemblyId: "label", x: 60, y: 64 },
        ],
      },
    ],
    assemblies: [
      assembly(
        "needle-seat",
        "Needle & Seat",
        "Textured flow-through needle, needle guide, Vespel seat, and seat port.",
        "interior",
        ["700011628", "405008854", "405011492", "700005234"],
      ),
      assembly("inject-valve", "Injection Valve", "High-pressure injection valve cartridge and waste tubing.", "interior", [
        "700005236",
        "430002349",
        "430002362",
      ]),
      assembly(
        "syringe-loop",
        "Syringe & Sample Loop",
        "High-pressure syringe, sample loop, and syringe feed tubing.",
        "interior",
        ["700002570", "430002939", "430002347", "430002462"],
      ),
      assembly("wash-station", "Needle Wash Station", "Wash pump outlet, needle-wash port seal, and injection-port feed.", "interior", [
        "430002345",
        "700002886",
        "430002346",
      ]),
      assembly(
        "sample-compartment",
        "Sample Compartment",
        "Sample compartment air filter, transducer feed, and valve waste line.",
        "interior",
        ["401000694", "430002348", "430002360"],
      ),
      assembly("tubing", "Tubing Set", "Sample-manager tubing for wash, purge, and waste paths.", "interior", [
        "430002345",
        "430002346",
        "430002347",
        "430002362",
      ]),
      assembly("air-filter", "Air Filter & Side Panel", "Side-panel air filter.", "exterior", ["401000694"]),
      assembly("label", "Labels & Documentation", "Replacement instrument labels.", "exterior", [
        "700009952",
      ]),
    ],
  },
  {
    id: cm,
    familyId: "acquity-h-class",
    name: "ACQUITY UPLC H-Class Plus Column Manager — CM-A",
    shortName: "Column Manager (CM-A)",
    kind: "module",
    scene: "module",
    summary:
      "Column manager with active pre-heater, multi-port valve, column heater, and configurable tubing kits.",
    description:
      "The CM-A holds up to six analytical columns, provides active pre-heating, and switches columns through a multi-port valve. Select an assembly to view columns, valve, heater, and tubing.",
    specs: [
      { label: "Column positions", value: "Up to 6" },
      { label: "Temperature range", value: "4–90 °C" },
      { label: "Valve", value: "9-port cartridge" },
    ],
    views: [
      {
        id: "interior",
        label: "Interior",
        caption: "Front view — column compartment open.",
        hotspots: [
          { assemblyId: "valve", x: 62, y: 46 },
          { assemblyId: "aph", x: 31, y: 62 },
          { assemblyId: "tubing", x: 55, y: 76 },
          { assemblyId: "heater", x: 42, y: 34 },
          { assemblyId: "compartment", x: 76, y: 66 },
        ],
      },
      {
        id: "exterior",
        label: "Exterior",
        caption: "Front view — door closed.",
        hotspots: [{ assemblyId: "label", x: 58, y: 56 }],
      },
    ],
    assemblies: [
      assembly("valve", "9-port Valve", "Column-selection valve cartridge.", "interior", ["700005438"]),
      assembly("aph", "Active Pre-heater (APH)", "Stainless-steel active pre-heater in 12.5 cm and 18.5 cm lengths.", "interior", [
        "205001774",
        "205001758",
      ]),
      assembly("tubing", "Tubing Kits", "Column-manager tubing kits for 2, 4, or 6 columns.", "interior", [
        "205001819",
        "205001821",
        "205001822",
      ]),
      assembly("heater", "Column Heater", "Column-heater assembly for temperature control.", "interior", [
        "700009961",
      ]),
      assembly("compartment", "Column Compartment", "Column compartment hardware and access panels.", "interior", [
        "205001774",
        "205001758",
      ]),
      assembly("label", "Labels & Documentation", "Replacement instrument labels.", "exterior", [
        "700009953",
      ]),
    ],
  },
  {
    id: bsm,
    familyId: "acquity-i-class",
    name: "ACQUITY UPLC I-Class Plus Binary Solvent Manager",
    shortName: "Binary Solvent Manager (BSM)",
    kind: "module",
    scene: "module",
    summary:
      "Binary high-pressure pump module with degassing, seal wash, vent valve, and solvent filters.",
    description:
      "The BSM blends two solvents at high pressure and supplies the sample manager. Its serviceable assemblies include pump heads, check valves, seals, vent valve, degasser, and filters.",
    specs: [
      { label: "Flow rate range", value: "0.001–2.000 mL/min" },
      { label: "Maximum pressure", value: "18,000 psi" },
      { label: "Solvent channels", value: "2" },
    ],
    views: [
      {
        id: "interior",
        label: "Interior",
        caption: "Front view — door open, pump and fluidics exposed.",
        hotspots: [
          { assemblyId: "pump-head", x: 28, y: 61 },
          { assemblyId: "check-valves", x: 38, y: 76 },
          { assemblyId: "seal-wash", x: 47, y: 56 },
          { assemblyId: "vent-valve", x: 69, y: 57 },
          { assemblyId: "degasser", x: 22, y: 27 },
          { assemblyId: "filters", x: 66, y: 25 },
          { assemblyId: "tubing", x: 83, y: 75 },
        ],
      },
      {
        id: "exterior",
        label: "Exterior",
        caption: "Front view — door closed.",
        hotspots: [
          { assemblyId: "air-filter", x: 76, y: 45 },
          { assemblyId: "label", x: 59, y: 63 },
        ],
      },
    ],
    assemblies: [
      assembly(
        "pump-head",
        "Pump Head & Plungers",
        "Pump head, plungers, high-pressure seals, and support plate.",
        "interior",
        ["700009190", "700002600", "700009135", "700002601"],
      ),
      assembly(
        "check-valves",
        "Check Valves & Frit Filters",
        "Inlet check-valve filter kit, dual-ball check valves, and SS frit cartridges.",
        "interior",
        ["700002912", "700003755", "700002913"],
      ),
      assembly("seal-wash", "Seal Wash Housing", "Seal-wash housing and high-pressure seals.", "interior", [
        "700009194",
        "700006048",
        "700009135",
      ]),
      assembly("vent-valve", "Vent Valve", "Vent-valve cartridge and associated tubing.", "interior", [
        "700006052",
        "430001207",
        "430001208",
      ]),
      assembly("degasser", "Degasser & Solvent Lines", "Degasser-to-SSV tube assemblies for channels A and B.", "interior", [
        "430001113",
        "430001114",
        "430001115",
        "430001116",
      ]),
      assembly("filters", "Solvent Filters & Markers", "Solvent bottle filters and tubing marker set.", "interior", [
        "700003616",
        "700003102",
        "430002800",
      ]),
      assembly("air-filter", "Air Filter & Side Panel", "Door and side-panel air filters.", "exterior", [
        "700005167",
        "401000694",
      ]),
      assembly("tubing", "Rear Tubing", "Solvent inlet and vent-valve tubing.", "interior", [
        "430002800",
        "430001207",
        "430001208",
      ]),
      assembly("label", "Labels & Documentation", "Replacement instrument labels.", "exterior", [
        "700009954",
      ]),
    ],
  },
  {
    id: d2998,
    familyId: "detectors-2998",
    name: "2998 Photodiode Array Detector",
    shortName: "2998 PDA",
    kind: "detector",
    scene: "detector",
    summary:
      "Photodiode array detector with high-brightness deuterium lamp, analytical flow cell, and spectrograph optics.",
    description:
      "The 2998 PDA acquires full-wavelength UV/Vis spectra for Alliance and ACQUITY systems. The graphical navigator mirrors the original GPL flow: open the detector view, select the lamp or flow cell assembly, and review the orderable part.",
    specs: [
      { label: "Wavelength range", value: "190–800 nm" },
      { label: "Optical resolution", value: "1.2 nm" },
      { label: "Flow cell", value: "10 mm, 8.4 µL analytical" },
      { label: "Lamp", value: "High-brightness deuterium" },
    ],
    views: [
      {
        id: "interior",
        label: "Interior",
        caption: "Front view — lamp cover removed, optical bench exposed.",
        hotspots: [
          { assemblyId: "lamp", x: 30, y: 48 },
          { assemblyId: "flow-cell", x: 44, y: 63 },
          { assemblyId: "optics", x: 62, y: 40 },
          { assemblyId: "shutter", x: 54, y: 29 },
          { assemblyId: "cable", x: 80, y: 66 },
          { assemblyId: "drain", x: 84, y: 83 },
        ],
      },
      {
        id: "exterior",
        label: "Exterior",
        caption: "Front view — covers installed.",
        hotspots: [
          { assemblyId: "label", x: 61, y: 61 },
          { assemblyId: "drain", x: 84, y: 83 },
        ],
      },
      {
        id: "rear",
        label: "Rear",
        caption: "Rear view — cable connections and drain.",
        hotspots: [
          { assemblyId: "cable", x: 51, y: 55 },
          { assemblyId: "drain", x: 73, y: 72 },
        ],
      },
    ],
    assemblies: [
      assembly(
        "lamp",
        "PM Kit / Lamp",
        "High-brightness deuterium lamp and performance-maintenance kit.",
        "interior",
        ["201000281", "700009330"],
      ),
      assembly("flow-cell", "Flow Cell", "Analytical taper-slit flow cell, 10 mm path length, 8.4 µL.", "interior", [
        "205000399",
      ]),
      assembly("optics", "Grating & Mirror", "Spectrograph grating and mirror assembly.", "interior", [
        "700009901",
      ]),
      assembly("shutter", "Shutter Assembly", "Optical shutter used during lamp ignition and dark-current checks.", "interior", [
        "700009902",
      ]),
      assembly("cable", "Cable Assembly", "Analog output and detector cable assembly.", "interior", [
        "700009903",
      ]),
      assembly("drain", "Drain Cup", "Drain cup and tubing for leak management.", "interior", ["700009904"]),
      assembly("label", "Label Kit", "Replacement instrument labels.", "exterior", ["700009905"]),
    ],
  },
  {
    id: d2489,
    familyId: "detectors-2489",
    name: "2489 UV/Vis Detector",
    shortName: "2489 UV/Vis",
    kind: "detector",
    scene: "detector",
    summary:
      "Dual-wavelength UV/Vis detector with high-brightness lamp and analytical flow cell.",
    description:
      "The 2489 is a reliable UV/Vis detector for Alliance HPLC systems. Locate the lamp and flow cell using the same graphical navigation pattern as the original Graphical Parts Locator.",
    specs: [
      { label: "Wavelength range", value: "190–700 nm" },
      { label: "Bandwidth", value: "5 nm" },
      { label: "Flow cell", value: "Analytical, 10 µL" },
    ],
    views: [
      {
        id: "interior",
        label: "Interior",
        caption: "Front view — lamp cover removed.",
        hotspots: [
          { assemblyId: "lamp", x: 31, y: 48 },
          { assemblyId: "flow-cell", x: 45, y: 63 },
          { assemblyId: "optics", x: 63, y: 40 },
          { assemblyId: "cable", x: 80, y: 66 },
          { assemblyId: "drain", x: 84, y: 82 },
        ],
      },
      {
        id: "exterior",
        label: "Exterior",
        caption: "Front view — covers installed.",
        hotspots: [{ assemblyId: "label", x: 61, y: 61 }],
      },
      {
        id: "rear",
        label: "Rear",
        caption: "Rear view — cable connections and drain.",
        hotspots: [
          { assemblyId: "cable", x: 51, y: 55 },
          { assemblyId: "drain", x: 73, y: 72 },
        ],
      },
    ],
    assemblies: [
      assembly("lamp", "PM Kit / Lamp", "High-brightness deuterium lamp and performance-maintenance kit.", "interior", [
        "201000281",
        "700009330",
      ]),
      assembly("flow-cell", "Flow Cell", "Analytical flow cell, 10 µL.", "interior", ["WAS081140"]),
      assembly("optics", "Optics Assembly", "Detector optics and mirror assembly.", "interior", ["700009911"]),
      assembly("cable", "Cable Assembly", "Detector cable assembly.", "interior", ["700009912"]),
      assembly("drain", "Drain Cup", "Drain cup and tubing.", "interior", ["700009913"]),
      assembly("label", "Label Kit", "Replacement instrument labels.", "exterior", ["700009914"]),
    ],
  },
  {
    id: d2414,
    familyId: "detectors-2414",
    name: "2414 Refractive Index Detector",
    shortName: "2414 RI",
    kind: "detector",
    scene: "detector",
    summary:
      "Refractive-index detector for non-UV-absorbing compounds, with insulated flow path and recycle valve.",
    description:
      "The 2414 RI detector is used for compounds with little or no UV absorbance. Serviceable assemblies include the RI flow cell, lamp, optics, solenoid valves, and insulated column tubing.",
    specs: [
      { label: "Detection mode", value: "Refractive index" },
      { label: "Flow cell", value: "RI flow cell" },
      { label: "Valves", value: "2-way, 3-way recycle, pressure relief" },
    ],
    views: [
      {
        id: "interior",
        label: "Interior",
        caption: "Front view — cover removed.",
        hotspots: [
          { assemblyId: "flow-cell", x: 33, y: 50 },
          { assemblyId: "lamp", x: 46, y: 34 },
          { assemblyId: "optics", x: 60, y: 48 },
          { assemblyId: "valves", x: 72, y: 66 },
          { assemblyId: "drain", x: 84, y: 82 },
          { assemblyId: "cable", x: 84, y: 57 },
        ],
      },
      {
        id: "exterior",
        label: "Exterior",
        caption: "Front view — covers installed.",
        hotspots: [{ assemblyId: "label", x: 60, y: 60 }],
      },
      {
        id: "rear",
        label: "Rear",
        caption: "Rear view — cable connections and drain.",
        hotspots: [
          { assemblyId: "cable", x: 51, y: 55 },
          { assemblyId: "drain", x: 73, y: 72 },
        ],
      },
    ],
    assemblies: [
      assembly("flow-cell", "RI Flow Cell", "Refractive-index flow cell and insulated connections.", "interior", [
        "700009921",
        "700001710",
      ]),
      assembly("lamp", "Lamp", "Light source for the refractive-index detector.", "interior", ["700009922"]),
      assembly("optics", "Optics Assembly", "RI optics assembly.", "interior", ["700009923"]),
      assembly(
        "valves",
        "Valves & Tubing",
        "Two-way solenoid valve, pressure relief valve, recycle valve, and insulated tubing.",
        "interior",
        ["700002360", "700002361", "700002362", "700001710"],
      ),
      assembly("drain", "Drain Kit", "Drain cup and tubing.", "interior", ["700009924"]),
      assembly("cable", "Cable Assembly", "Detector cable assembly.", "interior", ["700009925"]),
      assembly("label", "Label Kit", "Replacement instrument labels.", "exterior", ["700009926"]),
    ],
  },
  {
    id: alliance,
    familyId: "alliance-hplc",
    name: "Alliance HPLC System — 2695 Separations Module",
    shortName: "2695 Separations Module",
    kind: "module",
    scene: "alliance",
    summary:
      "Integrated solvent management, sample injection, and column-heating module for Alliance HPLC systems.",
    description:
      "The Alliance 2695 combines a quaternary pump, autosampler, and column heater in one cabinet. Use the schematic to navigate from the sample compartment and pump to orderable assemblies.",
    specs: [
      { label: "Solvent channels", value: "4" },
      { label: "Sample capacity", value: "120 vials" },
      { label: "Injection volume range", value: "0.1–100 µL" },
      { label: "Typical service interval", value: "12 months" },
    ],
    views: [
      {
        id: "interior",
        label: "Interior",
        caption: "Front view — sample compartment and pump access open.",
        hotspots: [
          { assemblyId: "syringe", x: 58, y: 24 },
          { assemblyId: "inject-valve", x: 72, y: 34 },
          { assemblyId: "needle", x: 40, y: 42 },
          { assemblyId: "carriage", x: 36, y: 56 },
          { assemblyId: "pump-heads", x: 55, y: 67 },
          { assemblyId: "check-valves", x: 67, y: 77 },
          { assemblyId: "seals", x: 79, y: 64 },
          { assemblyId: "pm-kit", x: 24, y: 73 },
        ],
      },
      {
        id: "exterior",
        label: "Exterior",
        caption: "Front view — doors closed.",
        hotspots: [{ assemblyId: "label", x: 58, y: 43 }],
      },
    ],
    assemblies: [
      assembly("syringe", "Syringe", "Sample syringe in 100 µL, 250 µL, and 2.5 mL options.", "interior", [
        "WAT073109",
        "700000564",
        "WAT077342",
      ]),
      assembly("inject-valve", "Injection Valve", "High-pressure electric valve rebuild kit, tool kit, and GPV spares.", "interior", [
        "WAT045424",
        "WAT045427",
        "WAT270927",
      ]),
      assembly("needle", "Needle & Needle Pad", "Sample needle assembly and needle pad.", "interior", [
        "WAT270945",
        "700000175",
      ]),
      assembly("carriage", "Carriage Assembly", "Sample carriage and positioning hardware.", "interior", [
        "WAT270946",
      ]),
      assembly(
        "pump-heads",
        "Pump Heads & Plungers",
        "Sapphire plungers and high-pressure plunger seals.",
        "interior",
        ["WAT270959", "WAT022934", "WAT270938", "WAT271066"],
      ),
      assembly("check-valves", "Check Valves", "Alliance solvent-pump check-valve cartridges.", "interior", [
        "WAT270941",
        "700002332",
      ]),
      assembly(
        "seals",
        "Seals & Seal Kits",
        "Seal rebuild kit, wash seals, pre-assembled seal pack, and face seals.",
        "interior",
        ["WAT271019", "700001318", "700002791", "WAT270939", "WAT271017"],
      ),
      assembly("pm-kit", "PM Kit", "Performance-maintenance kit for the 2695 module.", "interior", [
        "WAT270944",
      ]),
      assembly("label", "Label Kit", "Replacement instrument labels.", "exterior", ["700009971"]),
    ],
  },
  {
    id: pump1525,
    familyId: "pumps-1525",
    name: "1525 Binary HPLC Pump",
    shortName: "1525 Binary Pump",
    kind: "pump",
    scene: "pump",
    summary:
      "Binary HPLC pump with two pump heads, PerformancePLUS check valves, purge valve, and solvent filters.",
    description:
      "The 1525 binary pump delivers two solvents at pressures up to 6,000 psi. The graphical navigator exposes pump heads, seals, check valves, purge valve, and solvent filtration components.",
    specs: [
      { label: "Flow rate range", value: "0.001–10.000 mL/min" },
      { label: "Maximum pressure", value: "6,000 psi" },
      { label: "Solvent channels", value: "2" },
    ],
    views: [
      {
        id: "interior",
        label: "Interior",
        caption: "Front view — cover removed.",
        hotspots: [
          { assemblyId: "pump-heads", x: 37, y: 52 },
          { assemblyId: "check-valves", x: 38, y: 71 },
          { assemblyId: "seals", x: 25, y: 63 },
          { assemblyId: "purge-valve", x: 63, y: 58 },
          { assemblyId: "solvent-filters", x: 72, y: 27 },
          { assemblyId: "tubing", x: 82, y: 77 },
        ],
      },
      {
        id: "exterior",
        label: "Exterior",
        caption: "Front view — cover installed.",
        hotspots: [{ assemblyId: "label", x: 56, y: 39 }],
      },
    ],
    assemblies: [
      assembly("pump-heads", "Pump Heads", "Primary and secondary pump-head assemblies.", "interior", [
        "700009931",
        "WAS207069",
      ]),
      assembly(
        "check-valves",
        "Check Valves",
        "PerformancePLUS sapphire and ceramic check-valve cartridges.",
        "interior",
        ["700000254", "700002399"],
      ),
      assembly("seals", "Plunger Seals", "Plunger seals and sapphire plungers.", "interior", [
        "WAT026613",
        "WAS207069",
      ]),
      assembly("purge-valve", "Purge Valve", "Purge-valve assembly for solvent priming.", "interior", [
        "700009932",
      ]),
      assembly("solvent-filters", "Solvent Filters", "Solvent inlet filter and inline filter.", "interior", [
        "WAT025531",
        "WAT035190",
      ]),
      assembly("tubing", "Tubing & Fittings", "Stainless-steel tubing and compression fittings.", "interior", [
        "WAT026805",
        "WAT025604",
      ]),
      assembly("label", "Label Kit", "Replacement instrument labels.", "exterior", ["700009933"]),
    ],
  },
  {
    id: sq2,
    familyId: "ms-sq",
    name: "SQ Detector 2",
    shortName: "SQ Detector 2",
    kind: "ms",
    scene: "ms",
    summary:
      "Single-quadrupole LC-MS detector with ESI probe, sample cone, ion guide, and integrated vacuum system.",
    description:
      "The SQ Detector 2 provides robust single-quadrupole mass detection for LC-MS workflows. Use the schematic to locate source, cone, ion-guide, and vacuum components.",
    specs: [
      { label: "Mass range", value: "m/z 2–3,000" },
      { label: "Ionization", value: "ESI / APCI" },
      { label: "Analyzer", value: "Single quadrupole" },
    ],
    views: [
      {
        id: "interior",
        label: "Interior",
        caption: "Source view — source enclosure open.",
        hotspots: [
          { assemblyId: "sample-cone", x: 40, y: 50 },
          { assemblyId: "probe", x: 30, y: 31 },
          { assemblyId: "source", x: 52, y: 38 },
          { assemblyId: "ion-guide", x: 62, y: 58 },
          { assemblyId: "vacuum", x: 78, y: 75 },
          { assemblyId: "cables", x: 84, y: 85 },
        ],
      },
      {
        id: "exterior",
        label: "Exterior",
        caption: "Front view — source enclosure closed.",
        hotspots: [{ assemblyId: "label", x: 64, y: 58 }],
      },
    ],
    assemblies: [
      assembly("sample-cone", "Sample Cone", "Nickel sample cone with 0.8 mm orifice.", "interior", [
        "700005350",
      ]),
      assembly("probe", "ESI Probe", "Electrospray probe and stainless-steel capillary.", "interior", [
        "700000341",
        "700009942",
      ]),
      assembly("source", "Source Enclosure", "Source enclosure and heater assembly.", "interior", [
        "700009941",
        "700009942",
      ]),
      assembly("ion-guide", "Ion Guide", "Ion guide assembly between the source and quadrupole.", "interior", [
        "700009946",
      ]),
      assembly("vacuum", "Vacuum System", "Roughing pump and vacuum interface.", "interior", [
        "700009943",
        "700009944",
      ]),
      assembly("cables", "Cables & Accessories", "Instrument cable assembly.", "interior", [
        "700009945",
      ]),
      assembly("label", "Label Kit", "Replacement instrument labels.", "exterior", ["700009955"]),
    ],
  },
];

export const categories: Category[] = [
  {
    id: "systems",
    name: "Chromatography Systems",
    shortName: "Systems",
    description:
      "ACQUITY UPLC and Alliance HPLC systems. Open a system menu to browse its modules, then follow the schematic to an assembly.",
  },
  {
    id: "pumps",
    name: "HPLC Pumps",
    shortName: "Pumps",
    description:
      "Binary and isocratic HPLC pumps, including solvent delivery, check valves, seals, and purge components.",
  },
  {
    id: "detectors",
    name: "Detectors",
    shortName: "Detectors",
    description:
      "UV/Vis, photodiode array, and refractive-index detectors. Locate lamps, flow cells, optics, and cabling.",
  },
  {
    id: "ms",
    name: "Mass Spectrometry",
    shortName: "Mass Spec",
    description:
      "LC-MS source and vacuum components for single-quadrupole instruments.",
  },
];

export const families: Family[] = [
  {
    id: "acquity-h-class",
    categoryId: "systems",
    name: "ACQUITY UPLC H-Class Plus System",
    shortName: "ACQUITY H-Class Plus",
    tagline: "Quaternary UPLC system for method development and routine analysis",
    description:
      "A bench-top UPLC system built from a quaternary solvent manager, flow-through-needle sample manager, and column manager. Select a module on the system schematic or from the module list.",
    scene: "stack",
    productIds: [qsm, sm, cm],
    systemHotspots: [
      { productId: qsm, x: 54, y: 35, label: "QSM" },
      { productId: sm, x: 54, y: 55, label: "SM-FTN" },
      { productId: cm, x: 54, y: 76, label: "CM-A" },
    ],
    specs: [
      { label: "System type", value: "Quaternary UPLC" },
      { label: "Maximum pressure", value: "18,000 psi" },
      { label: "Modules", value: "QSM, SM-FTN, CM-A" },
    ],
  },
  {
    id: "acquity-i-class",
    categoryId: "systems",
    name: "ACQUITY UPLC I-Class Plus System",
    shortName: "ACQUITY I-Class Plus",
    tagline: "High-performance binary UPLC system",
    description:
      "A binary UPLC system designed for high-resolution separations. The binary solvent manager is shown here with its serviceable pump and fluidic assemblies.",
    scene: "module",
    productIds: [bsm],
    specs: [
      { label: "System type", value: "Binary UPLC" },
      { label: "Maximum pressure", value: "18,000 psi" },
      { label: "Modules", value: "BSM" },
    ],
  },
  {
    id: "alliance-hplc",
    categoryId: "systems",
    name: "Alliance HPLC System",
    shortName: "Alliance HPLC",
    tagline: "Integrated separations module for routine HPLC",
    description:
      "The Alliance separations module combines solvent delivery, injection, and column heating. Use the module schematic to locate syringe, valve, needle, pump, and seal assemblies.",
    scene: "alliance",
    productIds: [alliance],
    specs: [
      { label: "System type", value: "Quaternary HPLC" },
      { label: "Maximum pressure", value: "5,000 psi" },
      { label: "Modules", value: "2695 Separations Module" },
    ],
  },
  {
    id: "pumps-1525",
    categoryId: "pumps",
    name: "1525 Binary HPLC Pump",
    shortName: "1525 Binary Pump",
    tagline: "Reliable binary solvent delivery for HPLC",
    description:
      "A binary HPLC pump with two pump heads and PerformancePLUS check valves. Select a callout to view pump heads, seals, check valves, and filtration parts.",
    scene: "pump",
    productIds: [pump1525],
    specs: [
      { label: "Type", value: "Binary HPLC pump" },
      { label: "Maximum pressure", value: "6,000 psi" },
    ],
  },
  {
    id: "detectors-2998",
    categoryId: "detectors",
    name: "2998 Photodiode Array Detector",
    shortName: "2998 PDA",
    tagline: "Full-spectrum UV/Vis detection",
    description:
      "A photodiode array detector for Alliance and ACQUITY systems. The lamp and analytical flow cell are the most frequently ordered service parts.",
    scene: "detector",
    productIds: [d2998],
    specs: [
      { label: "Wavelength range", value: "190–800 nm" },
      { label: "Flow cell", value: "10 mm, 8.4 µL" },
    ],
  },
  {
    id: "detectors-2489",
    categoryId: "detectors",
    name: "2489 UV/Vis Detector",
    shortName: "2489 UV/Vis",
    tagline: "Dual-wavelength UV/Vis detection",
    description:
      "A dual-wavelength UV/Vis detector for HPLC. Open the detector menu to locate lamps, flow cells, optics, and cabling.",
    scene: "detector",
    productIds: [d2489],
    specs: [
      { label: "Wavelength range", value: "190–700 nm" },
      { label: "Flow cell", value: "Analytical, 10 µL" },
    ],
  },
  {
    id: "detectors-2414",
    categoryId: "detectors",
    name: "2414 Refractive Index Detector",
    shortName: "2414 RI",
    tagline: "Detection of non-UV-absorbing compounds",
    description:
      "A refractive-index detector for sugars, polymers, and other compounds with little UV absorbance. Locate the flow cell, lamp, optics, and valves.",
    scene: "detector",
    productIds: [d2414],
    specs: [
      { label: "Detection mode", value: "Refractive index" },
      { label: "Typical application", value: "Non-UV-absorbing analytes" },
    ],
  },
  {
    id: "ms-sq",
    categoryId: "ms",
    name: "SQ Detector 2",
    shortName: "SQ Detector 2",
    tagline: "Robust single-quadrupole LC-MS detection",
    description:
      "A single-quadrupole mass detector for routine LC-MS. Open the source view to locate the probe, sample cone, ion guide, and vacuum components.",
    scene: "ms",
    productIds: [sq2],
    specs: [
      { label: "Mass range", value: "m/z 2–3,000" },
      { label: "Ionization", value: "ESI / APCI" },
    ],
  },
];

export const categoryById = new Map(categories.map((category) => [category.id, category]));
export const familyById = new Map(families.map((family) => [family.id, family]));
export const productById = new Map(products.map((product) => [product.id, product]));
export const partByNumber = new Map(parts.map((part) => [part.partNumber, part]));

export function getPart(partNumber: string): Part | undefined {
  return partByNumber.get(partNumber);
}

export function getFamilyForProduct(product: Product): Family {
  return familyById.get(product.familyId)!;
}

export function getCategoryForProduct(product: Product): Category {
  return categoryById.get(getFamilyForProduct(product).categoryId)!;
}

export function getProductsForFamily(family: Family): Product[] {
  return family.productIds
    .map((id) => productById.get(id))
    .filter((product): product is Product => Boolean(product));
}

export function getPartLocations(part: Part): AssemblyLocation[] {
  const locations: AssemblyLocation[] = [];
  for (const product of products) {
    if (!part.fits.includes(product.id)) continue;
    const family = getFamilyForProduct(product);
    const category = getCategoryForProduct(product);
    for (const assembly of product.assemblies) {
      if (assembly.partNumbers.includes(part.partNumber)) {
        locations.push({ product, family, category, assembly });
      }
    }
  }
  return locations;
}

export function getAssemblyLocation(productId: string, assemblyId: string): AssemblyLocation | undefined {
  const product = productById.get(productId);
  if (!product) return undefined;
  const assembly = product.assemblies.find((item) => item.id === assemblyId);
  if (!assembly) return undefined;
  return {
    product,
    assembly,
    family: getFamilyForProduct(product),
    category: getCategoryForProduct(product),
  };
}

export function getProductParts(product: Product): Part[] {
  const numbers = new Set(product.assemblies.flatMap((assembly) => assembly.partNumbers));
  return [...numbers]
    .map((partNumber) => partByNumber.get(partNumber))
    .filter((part): part is Part => Boolean(part));
}

export function getAssemblyForPart(product: Product, partNumber: string): Assembly | undefined {
  return product.assemblies.find((assembly) => assembly.partNumbers.includes(partNumber));
}

export function partCountForAssembly(assembly: Assembly): number {
  return assembly.partNumbers.length;
}

export function partCountForProduct(product: Product): number {
  return getProductParts(product).length;
}

export function partCountForFamily(family: Family): number {
  const numbers = new Set(
    getProductsForFamily(family).flatMap((product) =>
      product.assemblies.flatMap((assembly) => assembly.partNumbers),
    ),
  );
  return numbers.size;
}

export interface SearchResult {
  part: Part;
  locations: AssemblyLocation[];
}

export function searchParts(filters: SearchFilters): SearchResult[] {
  const query = filters.query.trim().toLowerCase();
  const tokens = query.split(/\s+/).filter(Boolean);

  const results: SearchResult[] = [];

  for (const part of parts) {
    if (filters.partCategory && part.category !== filters.partCategory) continue;
    if (filters.availability && part.availability !== filters.availability) continue;

    const locations = getPartLocations(part);
    if (filters.family && !locations.some((location) => location.family.id === filters.family)) continue;
    if (filters.instrument && !part.fits.includes(filters.instrument)) continue;

    if (filters.category) {
      const inCategory = locations.some((location) => location.category.id === filters.category);
      if (!inCategory) continue;
    }

    if (tokens.length) {
      const haystack = [
        part.partNumber,
        part.name,
        part.description,
        part.category,
        ...locations.flatMap((location) => [
          location.product.name,
          location.product.shortName,
          location.family.name,
          location.assembly.name,
        ]),
      ]
        .join(" ")
        .toLowerCase();

      if (!tokens.every((token) => haystack.includes(token))) continue;
    }

    results.push({ part, locations });
  }

  results.sort((a, b) => {
    if (query) {
      const aExact = a.part.partNumber.toLowerCase() === query ? 0 : 1;
      const bExact = b.part.partNumber.toLowerCase() === query ? 0 : 1;
      if (aExact !== bExact) return aExact - bExact;
      const aPrefix = a.part.partNumber.toLowerCase().startsWith(query) ? 0 : 1;
      const bPrefix = b.part.partNumber.toLowerCase().startsWith(query) ? 0 : 1;
      if (aPrefix !== bPrefix) return aPrefix - bPrefix;
    }
    return a.part.partNumber.localeCompare(b.part.partNumber);
  });

  return results;
}

export const availabilityLabels: Record<Part["availability"], string> = {
  "in-stock": "In stock",
  "ships-3-5-days": "Ships in 3–5 days",
  "made-to-order": "Made to order",
  contact: "Contact us",
};

export const partCategories: PartCategory[] = [
  "Detector lamps",
  "Flow cells",
  "Optics & shutters",
  "Pump heads & components",
  "Seals & plungers",
  "Valves & cartridges",
  "Sample handling",
  "Tubing & fittings",
  "Filters",
  "Cables & accessories",
  "Column hardware",
  "Documentation",
];

export const assumptions = {
  assumedPartCount: parts.filter((part) => part.assumed).length,
  totalPartCount: parts.length,
  productCount: products.length,
  familyCount: families.length,
};
