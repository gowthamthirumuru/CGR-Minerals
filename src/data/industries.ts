import type { IndustryApplication, TechnicalProperty } from "@/types";

export type { IndustryApplication, TechnicalProperty };

export const INDUSTRIES: IndustryApplication[] = [
  {
    id: "cosmetics-care",
    index: "01",
    name: "Cosmetics & Personal Care Bases",
    shortName: "Cosmetics & Personal Care",
    image: "/images/industries/cosmetics-care.webp",
    tagline: "Silky lamellar slip, soft-focus diffusion, and pure talc-free mineral adhesion",
    functionalRole:
      "Purified, high-aspect-ratio sericite mica platelets provide unmatched tactile slip, natural satin luster, and light-scattering transparency in cosmetic and personal care formulations. Its micro-fine lamellar geometry glides effortlessly across skin without drying or blocking pores, serving as a clean, inert, premium mineral base for pressed powders, foundations, mineral makeup, and skin creams.",
    overview:
      "In modern beauty and personal care manufacturing, formulation chemists require clean, biocompatible minerals that impart a luxurious tactile finish while meeting rigorous global purity standards. Sericite—a naturally stratified hydrous potassium alumina silicate—has emerged as the premier natural mineral base for colour cosmetics and skincare. Its microscopic platy platelets slide smoothly against one another, creating a distinctive silky cushion on the skin. Sourced directly from our captive Indian deposits, CGR Minerals delivers consistent, ultra-pure Sericite with low iron (1–2% Fe₂O₃) that preserves pristine skin-tone brightness without artificial bleaching.",
    benefits: [
      "Exceptional Silky Slip & Spreadability: Micro-lamellar platelets deliver a velvety skin-feel, eliminating dry drag and providing smooth, uniform payoff.",
      "Soft-Focus Optical Smoothing: Refractive index (1.58–1.60) matches skin natural optics, diffusing fine lines and pores with a healthy satin glow rather than mask-like opacity.",
      "Clean Talc-Free Mineral Base: 100% natural, asbestos-free phyllosilicate mineral ideal for clean-label, vegan, and talc-alternative beauty formulations.",
      "Balanced Sebum Absorption: Moderates surface oils and perspiration without stripping skin moisture, maintaining a crease-free, long-wearing finish throughout the day.",
      "Superior Skin Adhesion: Platelet geometry bonds gently with epidermis, boosting cosmetic wear longevity in hot and humid climates.",
    ],
    recommendedGrade: "Micronized Sericite Powder (300–1250 Mesh)",
    keyChemicalDriver: "Silky Lamellar Slip + Low Fe₂O₃ (1–2%) + SG 2.8",
    technicalProperties: [
      {
        label: "Primary Morphology",
        value: "Platy Lamellar Mica",
        detail: "Naturally cleaved microscopic flakes providing smooth tactile glide",
      },
      {
        label: "Refractive Index",
        value: "1.58 – 1.60",
        detail: "Close to human skin lipid optics for natural soft-focus transparency",
      },
      {
        label: "Ferric Oxide (Fe₂O₃)",
        value: "1–2% Strictly Controlled",
        detail: "Selective vein isolation preventing undertone discoloration",
      },
      {
        label: "Specific Gravity",
        value: "2.8 g/cm³",
        detail: "Predictable bulk density ensuring uniform compact pressing",
      },
      {
        label: "Loss on Ignition (LOI)",
        value: "3–5%",
        detail: "Inherent chemical inertness across both dry powder and liquid emulsion bases",
      },
    ],
    matchingGradeIds: ["sericite-powder"],
  },
  {
    id: "ceramics-tiles",
    index: "02",
    name: "Ceramics, Tiles & Porcelain",
    shortName: "Ceramics & Tiles",
    image: "/images/industries/ceramics-tiles.webp",
    tagline: "Natural potassium-alumina fluxing for stronger, energy-efficient vitrification",
    functionalRole:
      "Bridging feldspar and clay properties, fine-grained sericite distributes K₂O evenly through ceramic bodies and glazes, accelerating sintering while boosting green and fired bending strength.",
    overview:
      "Large-format porcelain slabs, vitrified floor tiles, and sanitaryware require mineral fluxes that accelerate vitrification without compromising dimensional stability. CGR Minerals Sericite contains 5–9% K₂O and 27–32% Al₂O₃, functioning simultaneously as an energetic flux and structural alumina scaffold. By promoting early liquid-phase sintering during kiln firing, it cuts firing cycle times and reduces furnace energy demand while minimizing pyroplastic warping in large ceramic pieces.",
    benefits: [
      "Lowers Kiln Firing Temperatures: Potassium oxide (5–9% K₂O) lowers vitrification onset by 20–40°C, delivering significant fuel savings.",
      "Minimizes Warpage & Shrinkage: High alumina scaffold (27–32% Al₂O₃) reinforces the glassy matrix, preventing sagging and dimensional distortion in large tiles.",
      "Enhances Green & Fired Strength: Lamellar interlocking increases unfired handling resistance and final modulus of rupture.",
      "Prevents Pinholing & Glaze Defects: Uniform degasification and low LOI (3–5%) ensure smooth, blemish-free glaze surfaces.",
    ],
    recommendedGrade: "50 mm Lumps / 20 mm Screened Chips / Sericite Powder",
    keyChemicalDriver: "Uniform K₂O (5–9%) Flux + Low Fe₂O₃ (1–2%)",
    technicalProperties: [
      {
        label: "Potassium Oxide (K₂O)",
        value: "5–9%",
        detail: "Natural flux accelerating vitrification and lowering kiln temperatures",
      },
      {
        label: "Alumina (Al₂O₃)",
        value: "27–32%",
        detail: "Refractory backbone providing thermal stability and high fired strength",
      },
      {
        label: "Silica (SiO₂)",
        value: "46–62%",
        detail: "Balanced silicate matrix supporting dense glass phase formation",
      },
      {
        label: "Specific Gravity",
        value: "2.8 g/cm³",
        detail: "High structural body density for low-porosity vitrified bodies",
      },
    ],
    matchingGradeIds: ["50mm-lumps", "20mm-chips", "sericite-powder"],
  },
  {
    id: "paints-coatings",
    index: "03",
    name: "Paints & Anti-Corrosion Coatings",
    shortName: "Paints & Coatings",
    image: "/images/industries/paints-coatings.webp",
    tagline: "Overlapping platy barrier shielding against moisture, UV, and corrosion",
    functionalRole:
      "Sericite's micro-lamellar mica platelets align parallel to coated substrates, forming a tortuous labyrinth barrier that slows water vapor and oxygen ingress while reinforcing paint film integrity.",
    overview:
      "Industrial marine coatings, heavy-duty protective primers, and exterior architectural finishes face severe degradation from UV exposure, moisture penetration, and chemical attack. Formulating with CGR Sericite creates a dense overlapping shingle structure throughout the cured resin matrix. This physical barrier obstructs the path of corrosive ions, drastically extending coating service life while enhancing scrub resistance, sheen uniformity, and crack bridging.",
    benefits: [
      "Labyrinth Corrosion Barrier: Overlapping platy mica platelets block electrolyte ingress, outperforming granular fillers in salt-spray resistance.",
      "UV & Weathering Protection: Reflects and diffuses ultraviolet radiation, preventing resin binder chalking, embrittlement, and color fading.",
      "Anti-Settling & Rheology Control: Imparts pseudoplastic suspension, preventing hard pigment caking during extended warehouse storage.",
      "Partial TiO₂ Extension: Clean natural brightness enables up to 10–20% titanium dioxide substitution while maintaining opacity and film durability.",
    ],
    recommendedGrade: "Sericite Powder / 3–8 mm Micronizing Feed",
    keyChemicalDriver: "High Aspect Ratio + SiO₂ (46–62%) & Al₂O₃ (27–32%)",
    technicalProperties: [
      {
        label: "Particle Aspect Ratio",
        value: "20:1 to 30:1",
        detail: "Microscopic platy geometry forming a tortuous barrier across the paint film",
      },
      {
        label: "Reflective Index",
        value: "1.58",
        detail: "Diffuses incident sunlight, mitigating photo-degradation of exterior binders",
      },
      {
        label: "Chemical Inertness",
        value: "Acid & Alkali Resistant",
        detail: "Insoluble in organic solvents and dilute industrial acids",
      },
      {
        label: "Oil Absorption",
        value: "Moderate (25–35 g/100g)",
        detail: "Allows high pigment loading without excessive binder demand",
      },
    ],
    matchingGradeIds: ["sericite-powder", "3-8mm-granules"],
  },
  {
    id: "plastics-polymers",
    index: "04",
    name: "Plastics, Masterbatches & Polymers",
    shortName: "Plastics & Polymers",
    image: "/images/industries/plastics-polymers.webp",
    tagline: "High-rigidity reinforcement & dimensional stability for engineered polymers",
    functionalRole:
      "Incorporated into PP, PE, PVC, nylon, and engineering thermoplastics, sericite platelets restrict polymer chain shrinkage during cooling, delivering tighter tolerances and higher heat deflection.",
    overview:
      "Automotive under-the-hood components, exterior trim, appliance housings, and electrical conduits demand high flexural modulus, low post-mold shrinkage, and resistance to thermal distortion. CGR Minerals Sericite acts as a functional anisotropic reinforcing agent. The broad lamellar flakes bond efficiently with polymer matrices, stiffening the composite without causing the severe brittleness or anisotropic warpage common with glass fibers.",
    benefits: [
      "Superior Flexural Modulus: Platy platelets reinforce polypropylene and polyamide compounds, significantly increasing stiffness and load capacity.",
      "Dramatic Warpage Reduction: Minimizes differential mold shrinkage, ensuring precise dimensional tolerances in complex injection-molded parts.",
      "Elevated Heat Deflection Temperature (HDT): Increases thermal distortion thresholds under mechanical load, crucial for automotive engine bays.",
      "Dielectric & Barrier Insulation: Natural high-alumina silicate chemistry provides excellent electrical insulation and gas barrier in barrier films.",
    ],
    recommendedGrade: "Sericite Powder / 3–8 mm Compounding Feed",
    keyChemicalDriver: "Specific Gravity 2.8 + Dielectric Al₂O₃ (27–32%)",
    technicalProperties: [
      {
        label: "Reinforcement Form",
        value: "Anisotropic Platelets",
        detail: "Restricts polymer chain relaxation and eliminates directional warping",
      },
      {
        label: "Dielectric Strength",
        value: "High Electrical Insulation",
        detail: "Safe for electronic housings, junction boxes, and wiring harness masterbatch",
      },
      {
        label: "Density",
        value: "2.8 g/cm³",
        detail: "Solid packing density balancing rigidity with lightweight vehicle targets",
      },
    ],
    matchingGradeIds: ["sericite-powder", "3-8mm-granules"],
  },
  {
    id: "rubber-elastomers",
    index: "05",
    name: "Rubber & Industrial Elastomers",
    shortName: "Rubber & Tires",
    image: "/images/industries/rubber-elastomers.webp",
    tagline: "Tear-resistant lamellar reinforcement and acoustic/vibration damping",
    functionalRole:
      "As a functional reinforcing filler and mold-release extender, sericite boosts dynamic mechanical durability, thermal aging endurance, and gas impermeability across industrial rubber goods.",
    overview:
      "From automotive tire inner-liners and engine mounts to conveyor belting, industrial seals, and molded mechanical goods, elastomer formulators need fillers that enhance mechanical strength while maintaining flexibility. CGR Minerals Sericite provides mechanical interlock within natural rubber, SBR, EPDM, and NBR vulcanizates. Its platy orientation improves gas impermeability and acoustic damping while delivering exceptional tear resistance under cyclic loading.",
    benefits: [
      "Enhanced Tear & Abrasion Resistance: Platelets distribute mechanical shear stress evenly across the vulcanizate, preventing crack propagation.",
      "Gas & Vapor Impermeability: Labyrinth barrier retards air permeability in tire inner liners and fluid hoses.",
      "Acoustic & Vibration Damping: Lamellar internal friction dissipates acoustic frequencies in automotive NVH mounts and sound deadeners.",
      "Extrusion Smoothness: Platy slip lowers compound Mooney viscosity, improving calendar finish and mold release.",
    ],
    recommendedGrade: "Sericite Powder",
    keyChemicalDriver: "Platy Structure + Chemical Inertness (LOI 3–5%)",
    technicalProperties: [
      {
        label: "Mechanical Reinforcement",
        value: "Dynamic Modulus Boost",
        detail: "Improves 300% modulus without compounding scorching or embrittlement",
      },
      {
        label: "Gas Permeability",
        value: "Low Air Transmission",
        detail: "Tortuous path slows inflation loss in pneumatic tire liners",
      },
      {
        label: "Specific Gravity",
        value: "2.8 g/cm³",
        detail: "Consistent specific gravity for formulation batch predictability",
      },
    ],
    matchingGradeIds: ["sericite-powder"],
  },
  {
    id: "welding-electrodes",
    index: "06",
    name: "Welding Electrodes & Flux Coatings",
    shortName: "Welding Electrodes",
    image: "/images/industries/welding-electrodes.webp",
    tagline: "Arc stabilization, clean slag shielding, and crack-free extrusion",
    functionalRole:
      "In extruded electrode flux coatings, sericite acts as a plasticizer, binder, and slag former—stabilizing arc ionization while protecting molten steel pools from atmospheric oxidation.",
    overview:
      "Shielded Metal Arc Welding (SMAW) electrodes rely on meticulously balanced mineral flux coatings to establish smooth arc striking, uniform slag coverage, and sound metallurgical deposits. CGR Minerals Sericite is an indispensable constituent for rutile and basic welding electrodes. Its natural 5–9% K₂O content ionizes the arc gap for low spatter, while its potassium alumina silicate composition produces an easily detachable, protective slag covering.",
    benefits: [
      "Smooth Arc Ionization: Readily ionized potassium oxide (5–9% K₂O) ensures stable arc transfer, reduced spatter, and easy restriking.",
      "Crack-Free Flux Extrusion: Natural platy plasticity acts as a lubricious extrusion aid, preventing micro-fissures during electrode drying and baking.",
      "Protective Detachable Slag: Forms a low-density, glassy slag that shields the molten weld pool and peels cleanly off upon cooling.",
      "Uniform Weld Bead Profile: Promotes flat, ripple-free weld contours with minimal undercut and porosity.",
    ],
    recommendedGrade: "3–8 mm Granules / Sericite Powder",
    keyChemicalDriver: "K₂O (5–9%) Arc Ionization + Al₂O₃-SiO₂ Balance",
    technicalProperties: [
      {
        label: "Potassium Ionization",
        value: "5–9% K₂O",
        detail: "Low ionization potential stabilizes AC and DC welding arcs",
      },
      {
        label: "Extrusion Slip",
        value: "Lamellar Plasticity",
        detail: "Permits smooth high-speed hydraulic extrusion around wire cores",
      },
      {
        label: "Alumina-Silica Ratio",
        value: "Al₂O₃ 27–32% / SiO₂ 46–62%",
        detail: "Ideal slag melting point and surface tension for clean detachability",
      },
    ],
    matchingGradeIds: ["3-8mm-granules", "sericite-powder"],
  },
  {
    id: "construction-putty",
    index: "07",
    name: "Construction Chemicals & Wall Putty",
    shortName: "Construction & Putty",
    image: "/images/industries/construction-putty.webp",
    tagline: "Crack-bridging workability and weather-resistant smooth skim finishes",
    functionalRole:
      "Blended into cementitious wall putties, tile adhesives, and dry-mix mortars, fine sericite platelets act as micro-reinforcement—improving trowelability, open time, and shrinkage crack resistance.",
    overview:
      "Architectural dry-mix mortars, white-cement skim coats, and exterior wall putties require mineral fillers that deliver butter-smooth application without compromising adhesion or water resistance. CGR Minerals Sericite acts as a mechanical micro-mesh within cementitious binders. Its flat platelets align under the mason's trowel, reducing applicator fatigue while bridging drying shrinkage strains to prevent unsightly hairline cracks.",
    benefits: [
      "Butter-Smooth Troweling: Platy platelets impart effortless slip and sag resistance, accelerating application speeds across interior and exterior walls.",
      "Shrinkage Crack Prevention: Acts as a microscopic reinforcement network that arrests drying shrinkage micro-fissures.",
      "Enhanced Water Repellency: Dense overlapping mineral structure reduces capillary water absorption in exterior finishes.",
      "Superior Sanding & Skim Finish: Produces ultra-smooth, uniform surfaces ready for high-gloss or matte architectural paint finishes.",
    ],
    recommendedGrade: "Sericite Powder / 3–8 mm Textured Aggregate",
    keyChemicalDriver: "SiO₂ (46–62%) Durability + SG 2.8 Packing",
    technicalProperties: [
      {
        label: "Workability Aid",
        value: "Lamellar Slip",
        detail: "Reduces trowel drag and eliminates sticky build-up on masonry tools",
      },
      {
        label: "Weathering Resistance",
        value: "Hydrophobic Packing",
        detail: "Low water solubility shields against tropical monsoons and efflorescence",
      },
      {
        label: "Density",
        value: "2.8 g/cm³",
        detail: "Provides dense, compact mortar paste with excellent sandability",
      },
    ],
    matchingGradeIds: ["sericite-powder", "3-8mm-granules"],
  },
  {
    id: "refractories-foundry",
    index: "08",
    name: "Refractories, Foundry & Mineral Grinding",
    shortName: "Refractories & Milling",
    image: "/images/industries/refractories-foundry.webp",
    tagline: "High-alumina thermal insulation and consistent bulk feedstock for pulverizers",
    functionalRole:
      "Valued by captive mineral grinding units and refractory formulators, CGR's 50 mm and 20 mm sericite rock delivers steady thermal endurance, low thermal conductivity, and predictable milling behavior.",
    overview:
      "High-temperature furnace linings, ladle insulation, foundry casting washes, and commercial mineral toll-grinding plants require dependable bulk minerals with unvarying alumina content. CGR Minerals Sericite provides 27–32% Al₂O₃ with controlled low iron (1–2% Fe₂O₃) directly from our captive mine face. Graded in 50 mm lumps and 20 mm chips, it charges seamlessly into primary jaw crushers, Raymond mills, and rotary kilns.",
    benefits: [
      "Consistent 27–32% Al₂O₃ Content: Ensures dependable refractoriness and thermal shock stability in refractory bricks and mortars.",
      "Predictable Milling Throughput: Uniform hardness (Mohs 2.5) maximizes grinding plant efficiency while minimizing crushing plate wear.",
      "Low Loss on Ignition (3–5%): Minimizes furnace gas evolution, preventing voids and porosity in high-temperature monolithics.",
      "10 Lakh MT+ Captive Volume Security: Supports multi-year supply contracts without sudden spot-market shortages or grade fluctuations.",
    ],
    recommendedGrade: "50 mm Rock Lumps / 20 mm Screened Chips",
    keyChemicalDriver: "High Al₂O₃ (27–32%) + Low LOI (3–5%)",
    technicalProperties: [
      {
        label: "Alumina Content (Al₂O₃)",
        value: "27–32%",
        detail: "High alumina grade backing thermal resilience and structural stability",
      },
      {
        label: "Hardness (Mohs)",
        value: "2.5",
        detail: "Moderate hardness enabling energy-efficient grinding and milling",
      },
      {
        label: "Thermal Stability",
        value: "Up to 1150°C",
        detail: "Resists thermal shock and degradation under elevated kiln temperatures",
      },
      {
        label: "Available Forms",
        value: "50 mm Lumps / 20 mm Chips",
        detail: "Coarse fractions ready for immediate primary jaw and ball-mill charging",
      },
    ],
    matchingGradeIds: ["50mm-lumps", "20mm-chips"],
  },
];
