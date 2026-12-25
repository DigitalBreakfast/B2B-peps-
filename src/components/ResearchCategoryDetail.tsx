/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowRight, Sparkles, CheckCircle2, ShieldCheck, 
  FlaskConical, X, ChevronRight, Dna, FileText, Layers
} from "lucide-react";

interface ResearchCategoryDetailProps {
  categoryId: string;
  onNavigate: (pageId: string, filterCategory?: string) => void;
  onContactClick?: (subject?: string) => void;
}

// Background images mapping per research category
const CATEGORY_BACKGROUND_IMAGES: Record<string, string> = {
  "weight-management": "https://res.cloudinary.com/ds5s7shuo/image/upload/v1787406358/Adipose_cells_glowing_microscopi__202608221913_stedur.jpg",
  "recovery-regeneration": "https://res.cloudinary.com/ds5s7shuo/image/upload/v1787406359/Regenerating_muscle_fibres_repai__202608221913_p9mg4g.jpg",
  "longevity": "https://res.cloudinary.com/ds5s7shuo/image/upload/v1787406360/Mitochondria_and_DNA_cellular_ag__202608221915_plb22x.jpg",
  "aesthetics": "https://res.cloudinary.com/ds5s7shuo/image/upload/v1787406359/Skin_cross-section_revealing_der__202608221914_ydssbg.jpg",
  "growth-hormone": "https://res.cloudinary.com/ds5s7shuo/image/upload/v1787406358/Molecules_interacting_with_hormo__202608221914_g8apqb.jpg",
  "hormonal-health": "https://res.cloudinary.com/ds5s7shuo/image/upload/v1787406358/Electrical_impulses_traveling_ne__202608221914_ki1dq3.jpg",
  "cognitive-health": "https://res.cloudinary.com/ds5s7shuo/image/upload/v1787406358/Immune_cells_communicating_via_p__202608221914_r6hakf.jpg",
  "research-support": "https://res.cloudinary.com/ds5s7shuo/image/upload/v1787406358/Red_blood_cells_flowing_vessel_202608221914_zu9htw.jpg",
};

export interface PeptideEntry {
  name: string;
  description: string;
  researchAreas: string[];
  featured?: boolean;
  scientificContext?: string;
  puritySpec?: string;
}

interface CategoryCatalogueContent {
  pageTitle: string;
  introParagraphs: string[];
  peptides: PeptideEntry[];
}

const WEIGHT_MANAGEMENT_CONTENT: CategoryCatalogueContent = {
  pageTitle: "Metabolic Research",
  introParagraphs: [
    "Metabolic research examines how cells process glucose and fats, regulate energy use and respond to changes in nutrient availability. Areas of study include the pathways that regulate appetite, the signals that coordinate metabolism and the role of mitochondria in energy production.",
    "Our portfolio includes peptides and related compounds studied in metabolic signalling, lipid metabolism and energy balance."
  ],
  peptides: [
    {
      name: "Cagrilintide",
      description:
        "Cagrilintide is an investigational amylin analogue studied in appetite regulation and metabolic signalling.",
      researchAreas: [
        "Amylin Research",
        "Appetite Regulation",
        "Metabolic Signalling",
        "Body Composition"
      ]
    },
    {
      name: "AOD9604",
      description:
        "AOD9604 is a synthetic peptide derived from the C-terminal region of human growth hormone. Research areas include lipid metabolism and energy balance.",
      researchAreas: [
        "Fat Metabolism",
        "Energy Homeostasis",
        "Body Composition",
        "Metabolic Research"
      ]
    },
    {
      name: "Adipotide",
      description:
        "Adipotide is an investigational peptide studied in preclinical research into adipose tissue and metabolic regulation.",
      researchAreas: [
        "Adipose Tissue Research",
        "Metabolic Biology",
        "Body Composition",
        "Energy Regulation"
      ]
    },
    {
      name: "L-Carnitine",
      description:
        "L-Carnitine is a naturally occurring compound involved in the transport of fatty acids into mitochondria. Research areas include energy metabolism and exercise physiology.",
      researchAreas: [
        "Cellular Energy",
        "Fatty Acid Metabolism",
        "Exercise Physiology",
        "Nutritional Research"
      ]
    },
    {
      name: "MOTS-C",
      description:
        "MOTS-C is a mitochondrial-derived peptide that has generated growing interest within metabolic and longevity research. It is currently being investigated for its role in cellular energy regulation, metabolic flexibility and mitochondrial function.",
      researchAreas: [
        "Mitochondrial Biology",
        "Metabolic Flexibility",
        "Cellular Energy",
        "Longevity Research"
      ]
    }
  ]
};

const RECOVERY_REGENERATION_CONTENT: CategoryCatalogueContent = {
  pageTitle: "Tissue Repair & Regeneration",
  introParagraphs: [
    "Research into tissue repair examines how cells respond to injury, migrate, interact with the extracellular matrix and participate in tissue remodelling. Areas of investigation include inflammatory signalling, angiogenesis, epithelial biology and connective tissue.",
    "Our portfolio brings together individual peptides and combination formulations relevant to these areas. The descriptions below identify the compounds in each formulation and the biological processes studied in relation to their components."
  ],
  peptides: [
    {
      name: "BPC-157",
      featured: true,
      description:
        "BPC-157 is an investigational peptide studied in experimental models of tissue repair, angiogenesis and gastrointestinal biology. Research includes its relationship with cell signalling and connective tissue responses.",
      researchAreas: [
        "Tissue Repair",
        "Tendon & Ligament Research",
        "Angiogenesis",
        "Regenerative Biology"
      ],
      scientificContext: "Stable gastric pentadecapeptide fragment targeting focal adhesion kinase (FAK), VEGFR2 signaling cascades, and nitric oxide pathway modulation.",
      puritySpec: "≥99.4% HPLC Purity (Acetate Salt / TFA <1.0%)"
    },
    {
      name: "TB-500 Acetate",
      featured: true,
      description:
        "TB-500 is a synthetic peptide investigated in cell migration, tissue remodelling and the biological processes involved in tissue regeneration.",
      researchAreas: [
        "Tissue Regeneration",
        "Recovery Biology",
        "Cell Migration",
        "Musculoskeletal Research"
      ],
      scientificContext: "Synthetic analogue of the active region of Thymosin Beta-4, sequestering G-actin to promote actin polymerization and cell motility.",
      puritySpec: "≥99.3% HPLC Purity"
    },
    {
      name: "BPC-157 + TB-500",
      featured: true,
      description:
        "This formulation contains BPC-157 and TB-500. Research into the individual components includes cell migration, connective tissue biology and tissue remodelling.",
      researchAreas: [
        "Combination Research",
        "Tissue Repair",
        "Recovery Biology",
        "Regenerative Medicine"
      ],
      scientificContext: "Dual-peptide co-lyophilized formulation exploring cooperative angiogenic and cytoskeletal dynamics during accelerated wound healing models.",
      puritySpec: "≥99.0% Dual HPLC Assay Purity"
    },
    {
      name: "GLOW (GHK-Cu + BPC-157 + TB-500)",
      featured: true,
      description:
        "GLOW contains GHK-Cu, BPC-157 and TB-500. The individual components are studied in copper peptide biology, collagen biology and cell migration.",
      researchAreas: [
        "Skin Regeneration",
        "Tissue Repair",
        "Collagen Biology",
        "Recovery Research"
      ],
      scientificContext: "Tri-peptide matrix integrating copper chelation biology, actin motility, and cytoprotective signaling for comprehensive cellular regeneration.",
      puritySpec: "Analytical Research Formulation Grade"
    },
    {
      name: "KLOW (BPC-157 + TB-500 + GHK-Cu + KPV)",
      description:
        "KLOW contains BPC-157, TB-500, GHK-Cu and KPV. Research into the individual components includes inflammatory signalling, epithelial biology, collagen biology and tissue remodelling.",
      researchAreas: [
        "Regenerative Biology",
        "Inflammation Research",
        "Tissue Repair",
        "Skin Health"
      ]
    },
    {
      name: "KPV",
      description:
        "KPV is an investigational peptide studied in inflammatory signalling, epithelial biology and barrier function.",
      researchAreas: [
        "Inflammation Biology",
        "Immune Signalling",
        "Barrier Function",
        "Regenerative Research"
      ]
    },
    {
      name: "LL-37",
      description:
        "LL-37 is a naturally occurring antimicrobial peptide involved in innate immune defence. Research areas include host defence, epithelial responses and tissue biology.",
      researchAreas: [
        "Innate Immunity",
        "Wound Healing",
        "Antimicrobial Research",
        "Tissue Repair"
      ]
    },
    {
      name: "ARA-290",
      description:
        "ARA-290 is an investigational peptide studied in tissue responses to cellular stress and inflammatory signalling.",
      researchAreas: [
        "Inflammatory Research",
        "Tissue Protection",
        "Neurological Research",
        "Regenerative Biology"
      ]
    }
  ]
};

const LONGEVITY_CONTENT: CategoryCatalogueContent = {
  pageTitle: "Ageing & Cellular Biology",
  introParagraphs: [
    "Research into ageing examines changes in cell function over time. Areas of investigation include cellular senescence, mitochondrial function, oxidative stress, DNA maintenance and the signalling pathways involved in how cells respond to stress.",
    "Our portfolio brings together peptides and related molecules studied across these fields. It includes compounds associated with telomere biology, cellular energy metabolism and interactions between proteins in senescent cells."
  ],
  peptides: [
    {
      name: "Epithalon",
      featured: true,
      description:
        "Epithalon is an investigational peptide studied in cellular ageing and telomere biology. Research examines its relationship with cellular maintenance and age-related changes in cell function.",
      researchAreas: [
        "Healthy Ageing",
        "Telomere Biology",
        "Cellular Maintenance",
        "Longevity Research"
      ],
      scientificContext: "Synthetic pineal tetrapeptide (Ala-Glu-Asp-Gly) investigated for telomerase catalytic subunit (TERT) gene upregulation and chromatin remodeling.",
      puritySpec: "≥99.5% HPLC Purity"
    },
    {
      name: "FOXO4-DRI",
      featured: true,
      description:
        "FOXO4-DRI is a modified peptide used in research into cellular senescence. It is studied in connection with interactions between FOXO4 and p53 in senescent cells.",
      researchAreas: [
        "Senolytic Research",
        "Cellular Rejuvenation",
        "Healthy Ageing",
        "Tissue Biology"
      ],
      scientificContext: "D-retro-inverso peptide engineered to disrupt FOXO4 and p53 transcription factor interaction in senescent cell lines.",
      puritySpec: "≥98.8% HPLC Purity"
    },
    {
      name: "NAD+",
      featured: true,
      description:
        "NAD+ is an essential biological coenzyme involved in cellular energy production and numerous metabolic processes. It is widely researched for its relationship with mitochondrial function, cellular repair mechanisms and healthy ageing.",
      researchAreas: [
        "Mitochondrial Function",
        "Cellular Energy",
        "Healthy Ageing",
        "Metabolic Research"
      ],
      scientificContext: "Core redox coenzyme and substrate for sirtuins (SIRT1-7) and poly(ADP-ribose) polymerases (PARPs) involved in DNA repair and longevity.",
      puritySpec: "≥99.1% Bio-Grade Standard"
    },
    {
      name: "SS-31",
      featured: true,
      description:
        "SS-31 is a mitochondria-targeting peptide studied in mitochondrial membrane biology, cellular energy production and oxidative stress.",
      researchAreas: [
        "Mitochondrial Biology",
        "Cellular Energy",
        "Oxidative Stress",
        "Longevity Research"
      ],
      scientificContext: "Szeto-Schiller peptide selectively targeting cardiolipin on the inner mitochondrial membrane to optimize electron transport efficiency.",
      puritySpec: "≥99.2% HPLC Purity"
    },
    {
      name: "FOXO4",
      description:
        "FOXO4 is associated with research into cellular senescence and age-related changes in cell function. Contact us for the molecular identity and specification of the material offered.",
      researchAreas: [
        "Cellular Senescence",
        "Healthy Ageing",
        "Tissue Biology",
        "Longevity Research"
      ]
    },
    {
      name: "Thymalin",
      description:
        "Thymalin is a thymic peptide preparation studied in immune regulation and age-related biological processes.",
      researchAreas: [
        "Immune Biology",
        "Cellular Homeostasis",
        "Healthy Ageing",
        "Longevity Research"
      ]
    },
    {
      name: "Glutathione",
      description:
        "Glutathione is an endogenous antioxidant studied in cellular redox balance, oxidative stress and cellular defence mechanisms.",
      researchAreas: [
        "Antioxidant Research",
        "Oxidative Stress",
        "Cellular Protection",
        "Healthy Ageing"
      ]
    }
  ]
};

const AESTHETICS_CONTENT: CategoryCatalogueContent = {
  pageTitle: "Skin & Hair Biology",
  introParagraphs: [
    "Skin and hair research examines the interactions between cells, connective tissue, pigment production and hair follicles. Peptides are studied in this field for their molecular structures and their interactions with processes such as collagen synthesis and cellular signalling.",
    "Our portfolio includes copper-binding peptides and other compounds investigated in dermal biology, pigmentation and hair follicle models."
  ],
  peptides: [
    {
      name: "GHK-Cu",
      featured: true,
      description:
        "GHK-Cu is a copper-binding peptide studied in collagen biology, tissue remodelling and hair follicle biology. Research includes its interactions with the extracellular matrix.",
      researchAreas: [
        "Skin Regeneration",
        "Collagen Biology",
        "Hair Research",
        "Tissue Repair"
      ],
      scientificContext: "High-affinity copper (II) chelating tripeptide (Gly-His-Lys) modulating metalloproteinases, procollagen Type I/III synthesis, and dermal remodeling.",
      puritySpec: "≥99.6% HPLC Purity (Deep Blue Lyophilized Powder)"
    },
    {
      name: "AHK-Cu",
      featured: true,
      description:
        "AHK-Cu is a copper-binding peptide investigated in dermal cell and hair follicle models. Research examines cellular signalling in these tissues.",
      researchAreas: [
        "Hair Biology",
        "Skin Health",
        "Copper Peptide Research",
        "Regenerative Science"
      ],
      scientificContext: "Targeted copper complex (Ala-His-Lys:Cu2+) stimulating dermal papilla cell proliferation and microcirculation in hair biology assays.",
      puritySpec: "≥99.1% HPLC Purity"
    },
    {
      name: "Snap-8",
      featured: true,
      description:
        "Snap-8 is a synthetic peptide studied in laboratory models of protein interactions involved in vesicle release. Its structure is related to a region of the SNAP-25 protein.",
      researchAreas: [
        "Cosmetic Science",
        "Skin Appearance",
        "Aesthetic Research",
        "Peptide Skincare"
      ],
      scientificContext: "Octapeptide analogue of the SNAP-25 N-terminus that modulates the SNARE complex assembly in neuromuscular in-vitro models.",
      puritySpec: "≥99.3% HPLC Purity"
    },
    {
      name: "Melanotan I",
      description:
        "Melanotan I is a synthetic peptide studied for its interactions with melanocortin receptors. Areas of investigation include receptor signalling and the biology of pigmentation.",
      researchAreas: [
        "Pigmentation Research",
        "Melanocortin Biology",
        "Skin Health",
        "Dermatology"
      ]
    },
    {
      name: "Melanotan II",
      description:
        "Melanotan II is a melanocortin analogue studied in receptor signalling and melanogenesis.",
      researchAreas: [
        "Pigmentation Research",
        "Melanogenesis",
        "Melanocortin Biology",
        "Dermatology"
      ]
    }
  ]
};

const GROWTH_HORMONE_CONTENT: CategoryCatalogueContent = {
  pageTitle: "Growth Hormone & Muscle Physiology",
  introParagraphs: [
    "Growth hormone research examines the signals that regulate hormone secretion and the relationship between endocrine pathways, cellular growth and muscle physiology. Researchers investigate these mechanisms using compounds with differing receptor profiles and molecular structures.",
    "Our portfolio includes growth hormone-releasing hormone analogues, growth hormone secretagogues and compounds studied in growth-factor biology."
  ],
  peptides: [
    {
      name: "CJC-1295 with DAC",
      featured: true,
      description:
        "CJC-1295 with DAC is a growth hormone-releasing hormone analogue studied in endocrine signalling. Its molecular structure distinguishes it from related analogues without DAC.",
      researchAreas: [
        "Growth Hormone Research",
        "Endocrine Biology",
        "Recovery",
        "Body Composition"
      ],
      scientificContext: "GHRH 1-29 analogue conjugated with a Drug Affinity Complex (maleimidopropionic acid) for irreversible covalent binding to serum albumin.",
      puritySpec: "≥99.3% HPLC Purity"
    },
    {
      name: "CJC-1295 + Ipamorelin",
      featured: true,
      description:
        "This formulation combines a growth hormone-releasing hormone analogue with a growth hormone secretagogue. The components are studied for their interactions with two distinct receptor pathways involved in growth hormone secretion.",
      researchAreas: [
        "Combination Therapy Research",
        "Growth Hormone Biology",
        "Recovery",
        "Performance"
      ],
      scientificContext: "Synergistic dual secretagogue pairing activating pituitary GHRH receptors and ghrelin/GHS-R1a receptors concurrently.",
      puritySpec: "≥99.2% Combined Purity Standard"
    },
    {
      name: "Ipamorelin",
      featured: true,
      description:
        "Ipamorelin is a synthetic peptide studied for its interaction with the ghrelin receptor. Research areas include receptor selectivity and growth hormone secretion.",
      researchAreas: [
        "Growth Hormone Secretion",
        "Ghrelin Biology",
        "Recovery",
        "Body Composition"
      ],
      scientificContext: "Pentapeptide displaying high selectivity for the GHS-R1a receptor without stimulating cortisol, prolactin, or ACTH release.",
      puritySpec: "≥99.4% HPLC Purity"
    },
    {
      name: "IGF-1 LR3",
      featured: true,
      description:
        "IGF-1 LR3 is an analogue of insulin-like growth factor 1. It is studied in growth-factor signalling, cellular growth and muscle biology.",
      researchAreas: [
        "Muscle Biology",
        "Cellular Growth",
        "Recovery",
        "Regenerative Research"
      ],
      scientificContext: "83-amino-acid recombinant IGF-1 analogue featuring an Arg substitution at position 3 and an N-terminal 13-amino-acid extension.",
      puritySpec: "≥98.9% Analytical Bio-Purity"
    },
    {
      name: "CJC-1295 (Without DAC)",
      description:
        "A growth hormone-releasing hormone analogue studied in endocrine physiology and growth hormone signalling. Contact us for the molecular specification of the material offered.",
      researchAreas: [
        "Growth Hormone Physiology",
        "Recovery",
        "Endocrine Research",
        "Performance Science"
      ]
    },
    {
      name: "GHRP-2",
      description:
        "GHRP-2 is a synthetic growth hormone-releasing peptide studied in endocrine signalling and growth hormone secretion.",
      researchAreas: [
        "Growth Hormone Research",
        "Exercise Physiology",
        "Endocrinology",
        "Metabolism"
      ]
    },
    {
      name: "GHRP-6",
      description:
        "GHRP-6 is a growth hormone secretagogue studied in ghrelin receptor signalling, appetite regulation and endocrine physiology.",
      researchAreas: [
        "Growth Hormone Biology",
        "Appetite Research",
        "Recovery",
        "Metabolism"
      ]
    },
    {
      name: "Hexarelin",
      description:
        "Hexarelin is an investigational growth hormone secretagogue studied in endocrine signalling and tissue physiology.",
      researchAreas: [
        "Growth Hormone Research",
        "Endocrine Signalling",
        "Performance",
        "Recovery"
      ]
    },
    {
      name: "MGF",
      description:
        "Mechano growth factor is associated with an IGF-1 splice variant studied in muscle adaptation and responses to mechanical stress.",
      researchAreas: [
        "Muscle Recovery",
        "Exercise Physiology",
        "Tissue Repair",
        "Performance Research"
      ]
    },
    {
      name: "PEG-MGF",
      description:
        "PEG-MGF is a pegylated form of mechano growth factor studied in muscle biology and cellular adaptation.",
      researchAreas: [
        "Muscle Regeneration",
        "Recovery Biology",
        "Exercise Science",
        "Cellular Adaptation"
      ]
    },
    {
      name: "Tesamorelin",
      description:
        "Tesamorelin is a growth hormone-releasing hormone analogue studied in growth hormone signalling and metabolic regulation.",
      researchAreas: [
        "Growth Hormone Biology",
        "Metabolic Research",
        "Body Composition",
        "Endocrinology"
      ]
    },
    {
      name: "Sermorelin",
      description:
        "Sermorelin is a synthetic growth hormone-releasing hormone analogue studied in pituitary function and endocrine signalling.",
      researchAreas: [
        "Growth Hormone Physiology",
        "Healthy Ageing",
        "Endocrine Biology",
        "Recovery"
      ]
    }
  ]
};

const HORMONAL_HEALTH_CONTENT: CategoryCatalogueContent = {
  pageTitle: "Endocrine & Reproductive Biology",
  introParagraphs: [
    "The endocrine system regulates physiological processes through interactions between hormones, receptors and target tissues. Reproductive biology research examines these interactions across the hypothalamus, pituitary and reproductive organs.",
    "Our portfolio includes peptides and related compounds studied in hormone signalling, reproductive physiology and neuroendocrinology."
  ],
  peptides: [
    {
      name: "Kisspeptin",
      featured: true,
      description:
        "Kisspeptin is a naturally occurring peptide involved in the regulation of the hypothalamic-pituitary-gonadal axis. Research areas include reproductive biology and hormone signalling.",
      researchAreas: [
        "Reproductive Biology",
        "Fertility Research",
        "Hormone Regulation",
        "Endocrinology"
      ],
      scientificContext: "Upstream regulator of gonadotropin-releasing hormone (GnRH) pulsatility binding to KISS1R (GPR54) in the arcuate nucleus.",
      puritySpec: "≥99.3% HPLC Purity"
    },
    {
      name: "PT-141 (Bremelanotide)",
      featured: true,
      description:
        "PT-141 is a melanocortin receptor agonist studied in neuroendocrine signalling. Research examines interactions between melanocortin receptors and central nervous system pathways.",
      researchAreas: [
        "Sexual Health",
        "Melanocortin Biology",
        "Hormonal Research",
        "Neuroendocrinology"
      ],
      scientificContext: "Centrally-acting melanocortin receptor agonist (MC3R/MC4R) modulating central nervous system sexual arousal pathways.",
      puritySpec: "≥99.5% HPLC Purity (Acetate Salt)"
    },
    {
      name: "Oxytocin",
      featured: true,
      description:
        "Oxytocin is a naturally occurring peptide hormone involved in reproductive physiology and social behaviour. It is studied in oxytocin receptor signalling and neuroendocrine research.",
      researchAreas: [
        "Social Behaviour",
        "Reproductive Biology",
        "Neuroendocrinology",
        "Hormone Research"
      ],
      scientificContext: "Neurohypophysial nonapeptide acting as a neuromodulator across oxytocin receptors (OXTR) in reproductive and behavioral neuroscience models.",
      puritySpec: "≥99.4% HPLC Purity"
    },
    {
      name: "Gonadorelin",
      description:
        "Gonadorelin is a synthetic form of gonadotropin-releasing hormone. It is studied in reproductive endocrinology, pituitary function and hormone regulation.",
      researchAreas: [
        "GnRH Research",
        "Fertility",
        "Hormone Signalling",
        "Endocrine Biology"
      ]
    },
    {
      name: "Vitamin B-12",
      description:
        "Vitamin B-12 is an essential nutrient involved in energy metabolism, neurological function and red blood cell production. It is included here as a related research compound.",
      researchAreas: [
        "Energy Metabolism",
        "Wellness",
        "Nutritional Support",
        "Metabolic Health"
      ]
    }
  ]
};

const COGNITIVE_HEALTH_CONTENT: CategoryCatalogueContent = {
  pageTitle: "Cognition & Neurobiology",
  introParagraphs: [
    "Neurobiology research examines the pathways involved in learning, memory, neurotransmission and sleep regulation. Peptides provide one way to investigate how signalling molecules interact with receptors and other components of the nervous system.",
    "Our portfolio includes compounds studied in neuronal signalling, neuroendocrine function and the biology of sleep."
  ],
  peptides: [
    {
      name: "Semax",
      featured: true,
      description:
        "Semax is a synthetic peptide studied in neuronal signalling. Areas of investigation include learning, memory and the biological processes associated with neuronal responses.",
      researchAreas: [
        "Cognitive Research",
        "Learning & Memory",
        "Neuroprotection",
        "Brain Health"
      ],
      scientificContext: "Heptapeptide analogue of ACTH(4-10) with a Pro-Gly-Pro C-terminal tripeptide fragment, elevating BDNF and TrkB receptor expression.",
      puritySpec: "≥99.4% HPLC Purity (Lyophilized Powder)"
    },
    {
      name: "Selank",
      featured: true,
      description:
        "Selank is an investigational peptide studied for its interactions with neurotransmitter systems. Research examines signalling pathways involved in cognition and behaviour.",
      researchAreas: [
        "Neurotransmitter Research",
        "Cognitive Function",
        "Mood Biology",
        "Brain Health"
      ],
      scientificContext: "Tuftsin-derived heptapeptide modulating allosteric GABA-A receptor sites and enkephalin-degrading enzyme dynamics.",
      puritySpec: "≥99.3% HPLC Purity"
    },
    {
      name: "DSIP",
      description:
        "Delta sleep-inducing peptide, usually abbreviated to DSIP, is an investigational peptide studied in sleep regulation and neuroendocrine physiology.",
      researchAreas: [
        "Sleep Research",
        "Neuroendocrinology",
        "Brain Function",
        "Recovery Biology"
      ]
    },
    {
      name: "VIP",
      description:
        "Vasoactive intestinal peptide is a naturally occurring neuropeptide involved in physiological signalling. It is studied across neurological, immune and respiratory biology.",
      researchAreas: [
        "Neuropeptide Biology",
        "Immune Signalling",
        "Respiratory Research",
        "Neurological Function"
      ]
    }
  ]
};

const RESEARCH_SUPPORT_CONTENT: CategoryCatalogueContent = {
  pageTitle: "Research Support",
  introParagraphs: [
    "Laboratory work with peptides can involve solvents, diluents, low-binding consumables and filtration materials. The choice of material depends on the compound, the analytical method and the requirements of the laboratory.",
    "Our Research Support portfolio includes materials for sample preparation, dilution, aliquoting and filtration. If your work requires a particular grade, sterility specification or endotoxin limit, please confirm the specification and available documentation for the product before ordering."
  ],
  peptides: [
    {
      name: "Water with Benzyl Alcohol (0.9%)",
      featured: true,
      description:
        "Water containing 0.9% benzyl alcohol for laboratory use. Contact us for the product specification and available batch documentation.",
      researchAreas: [
        "Peptide Reconstitution",
        "Multi-Dose Preservation",
        "Microbial Growth Inhibition",
        "Analytical Preparation"
      ],
      scientificContext: "Multi-dose research reconstitution medium filtered through 0.22µm sterile filtration units to prevent contamination across multi-week assay regimens.",
      puritySpec: "USP / EP Analytic Solvent Grade"
    },
    {
      name: "Sodium Chloride Solution (0.9%)",
      featured: true,
      description:
        "A 0.9% sodium chloride solution for laboratory use. Confirm any assay-specific requirements against the specification for the batch offered.",
      researchAreas: [
        "Osmolarity Reconstitution",
        "Cell Culture Assays",
        "Buffer Preparation",
        "Physiological Buffering"
      ],
      scientificContext: "Isotonic (308 mOsm/L) sterile matrix supporting osmolarity-sensitive bio-assays without non-specific protein precipitation.",
      puritySpec: "Endotoxin <0.02 EU/mL"
    },
    {
      name: "Acetic Acid Solution (0.6% v/v)",
      description:
        "A dilute acetic acid solution for laboratory sample preparation. Suitability depends on the compound and the analytical method.",
      researchAreas: [
        "Hydrophobic Solubilization",
        "Basic Peptide Dissolution",
        "Aggregation Prevention",
        "Solvent Optimization"
      ]
    },
    {
      name: "Low-Binding Microcentrifuge Filter Tubes",
      description:
        "Low-binding polypropylene tubes for laboratory sample handling, serial dilution and aliquoting.",
      researchAreas: [
        "Adsorption Elimination",
        "Stock Aliquoting",
        "Serial Dilution Precision",
        "Sample Recovery"
      ]
    },
    {
      name: "0.22 µm PES Syringe Filters",
      description:
        "Syringe filters with a 0.22 µm polyethersulfone membrane for laboratory sample filtration.",
      researchAreas: [
        "Sterile Filtration",
        "Particulate Removal",
        "HPLC Clarification",
        "Sample Purity"
      ]
    }
  ]
};

export default function ResearchCategoryDetail({
  categoryId,
  onNavigate,
  onContactClick
}: ResearchCategoryDetailProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Selected compound for the Research Overview Modal
  const [selectedPeptideForOverview, setSelectedPeptideForOverview] = useState<PeptideEntry | null>(null);

  // Select content according to the requested category
  let content = WEIGHT_MANAGEMENT_CONTENT;
  let normalizedKey = "weight-management";

  if (categoryId === "recovery-regeneration") {
    content = RECOVERY_REGENERATION_CONTENT;
    normalizedKey = "recovery-regeneration";
  } else if (categoryId === "longevity") {
    content = LONGEVITY_CONTENT;
    normalizedKey = "longevity";
  } else if (categoryId === "aesthetics" || categoryId === "aesthetics-skin-hair") {
    content = AESTHETICS_CONTENT;
    normalizedKey = "aesthetics";
  } else if (
    categoryId === "growth-hormone" ||
    categoryId === "growth-hormone-performance" ||
    categoryId === "growth-hormone-secretagogues" ||
    categoryId === "gh"
  ) {
    content = GROWTH_HORMONE_CONTENT;
    normalizedKey = "growth-hormone";
  } else if (
    categoryId === "hormonal-health" ||
    categoryId === "hormonal-sexual-health" ||
    categoryId === "hormone" ||
    categoryId === "hormonal" ||
    categoryId === "hormones"
  ) {
    content = HORMONAL_HEALTH_CONTENT;
    normalizedKey = "hormonal-health";
  } else if (
    categoryId === "cognitive-health" ||
    categoryId === "cognitive" ||
    categoryId === "cognition" ||
    categoryId === "neurobiology" ||
    categoryId === "cognitive-health-neurobiology"
  ) {
    content = COGNITIVE_HEALTH_CONTENT;
    normalizedKey = "cognitive-health";
  } else if (categoryId === "research-support" || categoryId === "support") {
    content = RESEARCH_SUPPORT_CONTENT;
    normalizedKey = "research-support";
  }

  const heroBgImage =
    CATEGORY_BACKGROUND_IMAGES[normalizedKey] ||
    CATEGORY_BACKGROUND_IMAGES["weight-management"];

  // Split peptides into Featured vs Remaining (All Products)
  const featuredPeptides = content.peptides.filter(p => p.featured);
  const remainingPeptides = content.peptides.filter(p => !p.featured);

  const handleRequestQuote = (compoundName?: string) => {
    if (onContactClick) {
      if (compoundName) {
        onContactClick(`Quotation Request: ${compoundName} (${content.pageTitle})`);
      } else {
        onContactClick(`Quotation Request: ${content.pageTitle}`);
      }
    } else {
      onNavigate("contact");
    }
  };

  return (
    <article
      className={`relative w-full min-h-screen transition-colors duration-300 overflow-hidden ${
        isDark ? "bg-[#080c14] text-[#e2e8f0]" : "bg-[#f8fafc] text-[#1e293b]"
      }`}
    >
      {/* Background Layer 1: Ambient Blurred Mesh Gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className={`absolute top-0 left-1/4 w-[700px] h-[700px] rounded-full blur-[150px] opacity-40 transition-colors duration-700 ${
            isDark ? "bg-teal-950/40" : "bg-teal-100/60"
          }`}
        />
        <div
          className={`absolute top-1/3 right-10 w-[600px] h-[600px] rounded-full blur-[160px] opacity-30 transition-colors duration-700 ${
            isDark ? "bg-emerald-950/30" : "bg-emerald-100/50"
          }`}
        />
      </div>

      {/* Background Layer 2: Subtle Technical Grid */}
      <div
        className={`absolute inset-0 pointer-events-none opacity-[0.035] dark:opacity-[0.045] ${
          isDark
            ? "bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px]"
            : "bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:32px_32px]"
        }`}
      />

      {/* -------------------------------------------------------------
       * HERO SECTION
       * ------------------------------------------------------------- */}
      <section className="relative z-10 w-full min-h-[45vh] lg:min-h-[50vh] flex items-center py-12 sm:py-16 border-b border-slate-200/60 dark:border-white/10 overflow-hidden">
        {/* Background Image Layer */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
          <img
            src={heroBgImage}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-right md:object-center filter contrast-[1.08] brightness-[0.88] dark:brightness-[0.72] saturate-[0.9]"
          />
          <div
            className={`absolute inset-0 ${
              isDark
                ? "bg-gradient-to-r from-[#080c14] via-[#080c14]/85 via-45% md:via-50% to-transparent"
                : "bg-gradient-to-r from-[#f8fafc] via-[#f8fafc]/90 via-45% md:via-50% to-transparent"
            }`}
          />
          <div
            className={`absolute inset-0 ${
              isDark
                ? "bg-gradient-to-b from-[#080c14]/70 via-transparent to-[#080c14]"
                : "bg-gradient-to-b from-[#f8fafc]/70 via-transparent to-[#f8fafc]"
            }`}
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 site-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl lg:max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 font-mono text-[10px] sm:text-xs uppercase tracking-widest font-semibold mb-4">
              <FlaskConical className="h-3 w-3" />
              <span>Research Category</span>
            </div>

            <h1
              className={`text-3xl sm:text-4xl lg:text-5xl font-serif font-medium tracking-tight leading-[1.15] mb-5 drop-shadow-xs ${
                isDark ? "text-slate-50" : "text-[#0B1B3D]"
              }`}
            >
              {content.pageTitle}
            </h1>

            <div className="space-y-4 max-w-[65ch] text-[0.95rem] sm:text-[1.05rem] leading-[1.75] font-sans font-normal">
              {content.introParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={isDark ? "text-slate-200/90" : "text-slate-700"}
                >
                  {para}
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* -------------------------------------------------------------
       * SECTION 1: FEATURED RESEARCH COMPOUNDS (Visually Larger Cards)
       * ------------------------------------------------------------- */}
      {featuredPeptides.length > 0 && (
        <section className="relative z-10 site-container pt-12 sm:pt-16 pb-8">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10 dark:border-white/10">
            <h2 className={`font-serif text-2xl sm:text-3xl font-semibold tracking-tight ${
              isDark ? "text-white" : "text-slate-900"
            }`}>
              Featured Research Compounds
            </h2>
          </div>

          {/* Featured Grid - Visually larger, spacious cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featuredPeptides.map((peptide, index) => (
              <motion.div
                key={peptide.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`group relative rounded-3xl p-6 sm:p-8 border backdrop-blur-xl transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xl ${
                  isDark
                    ? "bg-gradient-to-b from-slate-900/90 via-slate-900/70 to-slate-950/90 border-white/10 hover:border-emerald-500/40 hover:shadow-emerald-950/30"
                    : "bg-white/95 border-slate-200/90 hover:border-teal-500/40 hover:shadow-teal-900/10"
                }`}
              >
                {/* Ambient Top Glow on Card */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/[0.06] rounded-full blur-2xl pointer-events-none group-hover:bg-emerald-500/[0.12] transition-colors" />

                <div className="relative z-10 space-y-4">
                  {/* Compound Name */}
                  <h3 className={`font-serif text-2xl sm:text-3xl font-semibold tracking-tight group-hover:text-emerald-400 transition-colors ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}>
                    {peptide.name}
                  </h3>

                  {/* Description */}
                  <p className={`font-sans text-sm leading-relaxed ${
                    isDark ? "text-slate-300" : "text-slate-600"
                  }`}>
                    {peptide.description}
                  </p>

                  {/* Research Areas */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {peptide.researchAreas.map((area) => (
                      <span
                        key={area}
                        className={`font-sans text-[11px] px-2.5 py-1 rounded-md border ${
                          isDark
                            ? "bg-white/5 border-white/10 text-neutral-300"
                            : "bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                {/* View Research Overview Action */}
                <div className="relative z-10 pt-6 mt-6 border-t border-white/10 dark:border-white/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedPeptideForOverview(peptide)}
                    className={`group/btn inline-flex items-center gap-2 font-mono text-xs sm:text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer`}
                  >
                    <span>View Research Overview</span>
                    <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* -------------------------------------------------------------
       * SECTION 2: ALL PRODUCTS (Simple Cards, No Individual Info Buttons)
       * ------------------------------------------------------------- */}
      <section className="relative z-10 site-container pt-12 pb-16">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10 dark:border-white/10">
          <h2 className={`font-serif text-2xl sm:text-3xl font-semibold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}>
            All Products
          </h2>
        </div>

        {/* Simple Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {remainingPeptides.map((peptide, index) => (
            <motion.div
              key={peptide.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
              className={`rounded-2xl p-5 sm:p-6 border backdrop-blur-md transition-all duration-200 flex flex-col justify-between ${
                isDark
                  ? "bg-slate-900/50 border-white/10 hover:border-white/20 hover:bg-slate-900/70"
                  : "bg-white/80 border-slate-200 hover:border-slate-300 hover:bg-white"
              }`}
            >
              <div className="space-y-3">
                <h3 className={`font-serif text-lg sm:text-xl font-semibold tracking-tight ${
                  isDark ? "text-white" : "text-slate-900"
                }`}>
                  {peptide.name}
                </h3>

                <p className={`font-sans text-xs sm:text-[13px] leading-relaxed ${
                  isDark ? "text-neutral-300" : "text-slate-600"
                }`}>
                  {peptide.description}
                </p>
              </div>

              {/* Research Areas Tagging */}
              <div className="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-white/5 dark:border-white/5">
                {peptide.researchAreas.map((area) => (
                  <span
                    key={area}
                    className={`font-sans text-[10px] px-2 py-0.5 rounded border ${
                      isDark
                        ? "bg-neutral-950/60 border-white/5 text-neutral-400"
                        : "bg-slate-50 border-slate-200 text-slate-500"
                    }`}
                  >
                    {area}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Single Request Pricing Button Near Bottom of Catalogue */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => handleRequestQuote()}
            className={`inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-mono text-xs uppercase tracking-widest font-bold border transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${
              isDark
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 hover:border-emerald-400"
                : "border-teal-500/50 bg-teal-50 text-teal-800 hover:bg-teal-100"
            }`}
          >
            <FlaskConical className="h-4 w-4 text-emerald-400" />
            <span>Request Pricing</span>
          </button>
        </div>
      </section>

      {/* -------------------------------------------------------------
       * MODAL: RESEARCH OVERVIEW MODAL
       * ------------------------------------------------------------- */}
      <AnimatePresence>
        {selectedPeptideForOverview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              className={`w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 rounded-3xl border shadow-2xl space-y-6 ${
                isDark ? "bg-neutral-900 border-white/15 text-white" : "bg-white border-slate-200 text-slate-900"
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between border-b border-white/10 pb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-[10px] uppercase text-emerald-400 font-bold tracking-widest">
                      Scientific Dossier Overview
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight">
                    {selectedPeptideForOverview.name}
                  </h3>
                  <p className="font-sans text-xs text-neutral-400 mt-1">
                    Category: {content.pageTitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPeptideForOverview(null)}
                  className="p-1.5 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Body */}
              <div className="space-y-4 font-sans text-sm leading-relaxed">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold mb-1">
                    Research Scope
                  </h4>
                  <p className={isDark ? "text-neutral-300" : "text-slate-700"}>
                    {selectedPeptideForOverview.description}
                  </p>
                </div>

                {selectedPeptideForOverview.scientificContext && (
                  <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04]">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold mb-1 flex items-center gap-1.5">
                      <Dna className="h-3.5 w-3.5" />
                      <span>Molecular Characteristics</span>
                    </h4>
                    <p className={`text-xs ${isDark ? "text-neutral-200" : "text-slate-800"}`}>
                      {selectedPeptideForOverview.scientificContext}
                    </p>
                  </div>
                )}

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-neutral-400 font-semibold mb-2">
                    Areas of Investigation
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedPeptideForOverview.researchAreas.map((area) => (
                      <span
                        key={area}
                        className="px-3 py-1 rounded-lg bg-neutral-950 border border-white/10 text-emerald-300 font-mono text-xs"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-neutral-400 font-semibold mb-1 flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Specifications & Documentation</span>
                  </h4>
                  <p className={`text-xs ${isDark ? "text-neutral-300" : "text-slate-700"}`}>
                    Contact us for the product specification and available analytical documentation for the batch offered.
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setSelectedPeptideForOverview(null)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-white/20 text-xs font-mono uppercase text-neutral-300 hover:text-white"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedPeptideForOverview.name;
                    setSelectedPeptideForOverview(null);
                    handleRequestQuote(name);
                  }}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-emerald-400 text-neutral-950 font-mono text-xs uppercase font-bold hover:bg-emerald-300 transition-colors shadow-md"
                >
                  Enquire About This Product
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </article>
  );
}
