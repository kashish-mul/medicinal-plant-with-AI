import type { PlantMonograph } from '../types/plant.ts';

export const PLANT_KNOWLEDGE_BASE: PlantMonograph[] = [
  {
    id: 'ocimum-tenuiflorum',
    accessionCode: 'HERB-001',
    commonName: 'Holy Basil (Tulsi)',
    otherCommonNames: ['Tulsi', 'Ocimum sanctum', 'Sacred Basil'],
    scientificName: 'Ocimum tenuiflorum',
    family: 'Lamiaceae',
    category: 'Adaptogenic & Nervous',
    evidenceTier: 'Moderate Clinical Evidence',
    imageUrl: './src/assets/images/specimen_tulsi_1797157321423.jpg',
    plateVariant: 'ovate',
    partUsed: 'Aerial leaves and flowering tops',
    habitat: 'Native to the Indian subcontinent; cultivated widely across tropical and subtropical Asia.',
    morphology:
      'Aromatic erect subshrub reaching 30–60 cm with hairy stems, opposite ovate-oblong leaves with serrate margins and prominent reticulate venation, and slender verticillaster racemes bearing purplish-white bilabiate flowers.',
    description:
      'Ocimum tenuiflorum is a cornerstone aromatic herb in Ayurvedic tradition, distinguished from culinary sweet basil by its pubescent stems, clove-like aroma rich in eugenol, and purplish calyxes in the Krishna variety.',
    activeCompounds: [
      {
        name: 'Eugenol',
        chemicalClass: 'Phenylpropanoid',
        notes: 'Primary volatile oil constituent associated with aromatic and COX-2 inhibitory activity in vitro.',
      },
      {
        name: 'Ursolic Acid',
        chemicalClass: 'Pentacyclic triterpenoid',
        notes: 'Investigated in preclinical models for anti-inflammatory signaling modulation.',
      },
      {
        name: 'Rosmarinic Acid',
        chemicalClass: 'Polyphenolic ester',
        notes: 'Contributes radical-scavenging capacity in aqueous and hydroalcoholic leaf extracts.',
      },
    ],
    traditionalUses: [
      {
        system: 'Ayurveda',
        use: 'Rasayana (general vitality) and respiratory comfort infusions',
        context: 'Traditionally prepared as warm leaf decoctions during seasonal shifts.',
      },
      {
        system: 'Siddha & Folk Ethnobotany',
        use: 'Aromatic digestive and stress-resilience tea',
        context: 'Used historically as a household herb for mild digestive discomfort.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Perceived Stress & Cortisol Modulation',
        summary:
          'Small randomized controlled trials (e.g., Lopresti et al., 2022, 8-week trial, n=100) reported modest reductions in perceived stress scores and salivary cortisol with standardized leaf extract.',
        evidenceLevel: 'Moderate',
        citation: 'Frontiers in Nutrition, 2022; 9:965830',
      },
      {
        area: 'Glycemic & Metabolic Parameters',
        summary:
          'Systematic reviews of small human trials note mild reductions in fasting blood glucose, though heterogeneity in extract standardization limits clinical consensus.',
        evidenceLevel: 'Preliminary',
        citation: 'Evidence-Based Complementary and Alternative Medicine, 2017 (Jamshidi & Cohen)',
      },
    ],
    safetyPrecautions: [
      'May potentiate hypoglycemic agents or anticoagulants/antiplatelets due to eugenol content.',
      'High-dose concentrated extracts are generally avoided during pregnancy and active conception planning due to limited animal reproductive findings.',
      'Discontinue concentrated supplements at least 2 weeks prior to elective surgery.',
    ],
    evidenceLimitations:
      'Most human studies involve small sample sizes (<120 participants), short durations (4–12 weeks), and varying cultivars (Rama vs. Krishna Tulsi), preventing standardized clinical dosing guidelines.',
    references: [
      'Jamshidi N, Cohen MM. The Clinical Efficacy and Safety of Tulsi in Humans: A Systematic Review of the Literature. Evid Based Complement Alternat Med. 2017.',
      'Lopresti AL et al. A randomized, double-blind, placebo-controlled trial investigating the effects of an Ocimum tenuiflorum extract (Holixer) on stress, mood, and sleep. Front Nutr. 2022.',
    ],
  },
  {
    id: 'curcuma-longa',
    accessionCode: 'HERB-002',
    commonName: 'Turmeric',
    otherCommonNames: ['Haldi', 'Indian Saffron', 'Curcuma domestica'],
    scientificName: 'Curcuma longa',
    family: 'Zingiberaceae',
    category: 'Anti-inflammatory & Immune',
    evidenceTier: 'Clinical & Traditional',
    imageUrl: './src/assets/images/specimen_turmeric_1797157322101.jpg',
    plateVariant: 'lanceolate',
    partUsed: 'Subterranean rhizome (dried or fresh)',
    habitat: 'Tropical South and Southeast Asia; requires warm humid climates and fertile loamy soil.',
    morphology:
      'Perennial herbaceous monocot with large oblong-lanceolate sheathing leaves exhibiting parallel pinnate venation and branching cylindrical rhizomes with brownish-gray skin and deep orange-yellow cross-sectional flesh.',
    description:
      'Curcuma longa is one of the most extensively studied botanicals in modern ethnopharmacology, prized both as a culinary spice and a source of lipophilic diarylheptanoid curcuminoids.',
    activeCompounds: [
      {
        name: 'Curcumin (Diferuloylmethane)',
        chemicalClass: 'Curcuminoid polyphenol',
        notes: 'Modulates NF-κB and inflammatory cytokine pathways in vitro; exhibits low native oral bioavailability.',
      },
      {
        name: 'ar-Turmerone',
        chemicalClass: 'Sesquiterpene ketone',
        notes: 'Volatile essential oil fraction studied for neuro-inflammatory and lipophilic synergy.',
      },
    ],
    traditionalUses: [
      {
        system: 'Ayurveda & Unani',
        use: 'Topical paste for minor skin abrasions and internal warming spice',
        context: 'Historically combined with black pepper or fats in traditional culinary preparations.',
      },
      {
        system: 'Traditional Chinese Medicine (Jiang Huang)',
        use: 'Supporting circulation and musculoskeletal comfort',
        context: 'Recorded in classical materia medica for dispersing stagnation.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Osteoarthritis Joint Comfort',
        summary:
          'Multiple meta-analyses of randomized trials indicate standardized bioavailable curcuminoid extracts can reduce osteoarthritis pain scores comparably to mild NSAIDs in short-term trials, with fewer GI complaints.',
        evidenceLevel: 'Strong',
        citation: 'Journal of Medicinal Food, 2016; Daily et al.',
      },
      {
        area: 'Inflammatory Biomarkers (CRP / IL-6)',
        summary:
          'Umbrella reviews report modest reductions in circulating C-reactive protein across metabolic cohorts, though effect sizes vary sharply by formulation bioavailability.',
        evidenceLevel: 'Moderate',
        citation: 'Phytotherapy Research, 2020',
      },
    ],
    safetyPrecautions: [
      'Concentrated curcumin supplements may interact with anticoagulants (warfarin), antiplatelets, and certain chemotherapy substrates.',
      'Contraindicated in high supplemental doses for individuals with bile duct obstruction, gallstones, or active hepatobiliary disease.',
      'Rare idiosyncratic liver injury cases have been reported with high-bioavailability piperine-enhanced formulations.',
    ],
    evidenceLimitations:
      'Native curcumin is classified as a PAINS (pan-assay interference compound) in vitro and exhibits poor intestinal absorption and rapid glucuronidation; in vitro potency frequently overpredicts oral human efficacy.',
    references: [
      'NCCIH. Turmeric: Usefulness and Safety. National Center for Complementary and Integrative Health.',
      'Daily JW et al. Efficacy of Turmeric Extracts and Curcumin for Alleviating the Symptoms of Joint Arthritis: A Systematic Review and Meta-Analysis. J Med Food. 2016.',
    ],
  },
  {
    id: 'withania-somnifera',
    accessionCode: 'HERB-003',
    commonName: 'Ashwagandha',
    otherCommonNames: ['Indian Ginseng', 'Winter Cherry', 'Poison Gooseberry'],
    scientificName: 'Withania somnifera',
    family: 'Solanaceae',
    category: 'Adaptogenic & Nervous',
    evidenceTier: 'Clinical & Traditional',
    imageUrl: './src/assets/images/specimen_ashwagandha_1797157321843.jpg',
    plateVariant: 'ovate',
    partUsed: 'Roots (standardized primary) and occasionally leaves',
    habitat: 'Dry subtropical regions across India, the Middle East, and parts of Africa.',
    morphology:
      'Tomentose woody evergreen shrub up to 1.5 m tall with dull green alternate ovate leaves, small greenish-yellow campanulate flowers, and spherical orange-red berries enclosed within an inflated papery persistent calyx.',
    description:
      'Withania somnifera is a Solanaceae shrub widely researched as a botanical adaptogen. Its characteristic papery lantern-like fruiting calyx distinguishes it in field identification.',
    activeCompounds: [
      {
        name: 'Withaferin A',
        chemicalClass: 'Steroidal lactone (withanolide)',
        notes: 'Bioactive marker compound studied in cellular stress and signaling assays; higher in leaves than roots.',
      },
      {
        name: 'Withanolide A & D',
        chemicalClass: 'Withanolide glycosides',
        notes: 'Primary root standardization markers in commercial clinical trial extracts.',
      },
    ],
    traditionalUses: [
      {
        system: 'Ayurveda',
        use: 'Balya and Rasayana root tonic for fatigue and restorative sleep',
        context: 'Root powder traditionally simmered in milk or ghee.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Stress & Anxiety Scale Reduction',
        summary:
          'Meta-analyses of 12+ RCTs demonstrate statistically significant reductions in Perceived Stress Scale (PSS) scores and morning serum cortisol compared with placebo over 6–12 weeks.',
        evidenceLevel: 'Strong',
        citation: 'Journal of Ethnopharmacology, 2021; Akhgarjand et al.',
      },
      {
        area: 'Sleep Architecture & Latency',
        summary:
          'Controlled trials using standardized root extracts show modest improvements in sleep onset latency and actigraphy-measured sleep efficiency in adults with non-restorative sleep.',
        evidenceLevel: 'Moderate',
        citation: 'PLOS ONE, 2021; Cheah et al.',
      },
    ],
    safetyPrecautions: [
      'Avoid during pregnancy due to historical abortifacient concerns at high doses.',
      'May elevate thyroid hormone levels (T3/T4); caution in hyperthyroidism or with levothyroxine.',
      'Rare cases of herb-induced liver injury have been documented; discontinue immediately if jaundice or dark urine develops.',
      'Exercise caution with immunosuppressants, sedatives, and antihypertensives.',
    ],
    evidenceLimitations:
      'Long-term safety beyond 3–6 months remains insufficiently studied, and commercial products vary significantly in root-to-leaf ratios and withanolide concentrations.',
    references: [
      'NCCIH. Ashwagandha: Usefulness and Safety. National Institutes of Health.',
      'Cheah KL et al. Effect of Ashwagandha (Withania somnifera) extract on sleep: A systematic review and meta-analysis. PLoS One. 2021.',
    ],
  },
  {
    id: 'azadirachta-indica',
    accessionCode: 'HERB-004',
    commonName: 'Neem',
    otherCommonNames: ['Nimba', 'Indian Lilac', 'Margosa Tree'],
    scientificName: 'Azadirachta indica',
    family: 'Meliaceae',
    category: 'Topical & Dermal',
    evidenceTier: 'Moderate Clinical Evidence',
    imageUrl: './src/assets/images/specimen_neem_1797157322310.jpg',
    plateVariant: 'pinnate',
    partUsed: 'Leaves, bark, and seed oil (external / regulated preparations)',
    habitat: 'Native to the Indian subcontinent and dry tropical zones; fast-growing drought-resilient tree.',
    morphology:
      'Evergreen tree up to 20 m with fissured gray bark and alternate imparipinnate compound leaves 20–40 cm long bearing 9–15 falcate (sickle-shaped), asymmetric, coarsely serrate dark green leaflets.',
    description:
      'Azadirachta indica is notable for its asymmetric falcate serrated leaflets and rich limonoid chemistry, particularly azadirachtin in seeds and nimbin in leaves and bark.',
    activeCompounds: [
      {
        name: 'Azadirachtin',
        chemicalClass: 'Tetranortriterpenoid (limonoid)',
        notes: 'Abundant in seed kernels; potent insect antifeedant and botanical pesticide compound.',
      },
      {
        name: 'Nimbin & Nimbidin',
        chemicalClass: 'Triterpenoids',
        notes: 'Studied in preclinical antimicrobial and topical inflammatory models.',
      },
    ],
    traditionalUses: [
      {
        system: 'Ayurveda & Rural Practice',
        use: 'Twigs for oral hygiene and leaf washes for skin irritation',
        context: 'External washes and traditional dental chewing sticks.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Periodontal & Dental Plaque Reduction',
        summary:
          'Small randomized clinical trials evaluating neem leaf extract mouthrinses demonstrated reductions in plaque index and gingival bleeding comparable to chlorhexidine over short periods.',
        evidenceLevel: 'Moderate',
        citation: 'Journal of Indian Society of Periodontology, 2011; Chatterjee et al.',
      },
      {
        area: 'Topical Antimicrobial & Ectoparasite Activity',
        summary:
          'Standardized seed oil formulations show efficacy in controlled dermatological and pediculosis evaluations.',
        evidenceLevel: 'Preliminary',
        citation: 'Parasitology Research, 2012',
      },
    ],
    safetyPrecautions: [
      'Neem seed oil is TOXIC if ingested orally—especially dangerous in infants and children (linked to Reye-like encephalopathy and metabolic acidosis).',
      'Avoid internal use during pregnancy, lactation, or when trying to conceive due to antifertility effects observed in animal studies.',
      'May lower blood glucose; monitor closely if taking antidiabetic medications.',
    ],
    evidenceLimitations:
      'High-quality, large-scale human clinical trials for systemic use are scarce, and toxicity differences between leaf infusions and concentrated seed oil are frequently misunderstood.',
    references: [
      'Subapriya R, Nagini S. Medicinal properties of neem leaves: a review. Curr Med Chem Anticancer Agents. 2005.',
      'Chatterjee A et al. To evaluate the antigingivitis and antiplaque effect of an Azadirachta indica (neem) mouthrinse. J Indian Soc Periodontol. 2011.',
    ],
  },
  {
    id: 'aloe-vera',
    accessionCode: 'HERB-005',
    commonName: 'Aloe Vera',
    otherCommonNames: ['True Aloe', 'Ghritkumari', 'Aloe barbadensis'],
    scientificName: 'Aloe vera',
    family: 'Asphodelaceae',
    category: 'Topical & Dermal',
    evidenceTier: 'Clinical & Traditional',
    imageUrl: './src/assets/images/specimen_aloe_1797157322896.jpg',
    plateVariant: 'rosette',
    partUsed: 'Inner mucilaginous leaf gel (distinct from yellow outer leaf latex)',
    habitat: 'Originated in the Arabian Peninsula; naturalized in arid, Mediterranean, and tropical climates worldwide.',
    morphology:
      'Stemless or short-stemmed succulent forming dense basal rosettes of thick, fleshy, lance-shaped gray-green leaves with pale marginal teeth and a clear mucilaginous parenchyma core.',
    description:
      'Botanically critical to distinguish two leaf fractions: the clear inner parenchymal gel (rich in polysaccharides) and the bitter yellow pericyclic latex (rich in anthraquinones like aloin).',
    activeCompounds: [
      {
        name: 'Acemannan',
        chemicalClass: 'Acetylated glucomannan polysaccharide',
        notes: 'Key inner gel biopolymer investigated for topical hydration and wound-healing support.',
      },
      {
        name: 'Aloin (Barbaloin)',
        chemicalClass: 'Anthraquinone glycoside',
        notes: 'Located in outer yellow latex; potent stimulant laxative removed from decolorized oral gels.',
      },
    ],
    traditionalUses: [
      {
        system: 'Global Ethnobotany',
        use: 'Fresh inner gel applied topically for superficial thermal sunburns and dry skin',
        context: 'Recorded across Egyptian, Greek, and Ayurvedic herbals.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Superficial Burn & Skin Hydration Support',
        summary:
          'Clinical reviews support topical aloe gel for improving healing time in minor first- to second-degree superficial burns and reducing mild psoriasis scaling in some formulations.',
        evidenceLevel: 'Moderate',
        citation: 'Burns / Cochrane Complementary Medicine reviews; Maenthaisong et al.',
      },
      {
        area: 'Oral Decolorized Gel in Glycemic Research',
        summary:
          'Small preliminary trials report modest fasting glucose reductions, though product standardization varies widely.',
        evidenceLevel: 'Preliminary',
        citation: 'Journal of Clinical Pharmacy and Therapeutics, 2016',
      },
    ],
    safetyPrecautions: [
      'Non-decolorized whole-leaf extracts containing aloe latex (aloin) can cause severe abdominal cramping, diarrhea, electrolyte depletion, and renal risk.',
      'Oral aloe latex is contraindicated in pregnancy, inflammatory bowel disease, and children.',
      'Topical gel should not be applied to deep surgical wounds or infected ulcers without medical supervision.',
    ],
    evidenceLimitations:
      'Commercial aloe products frequently lack standardized acemannan content, and clinical results differ markedly between fresh gel, decolorized juice, and whole-leaf latex.',
    references: [
      'NCCIH. Aloe Vera: Usefulness and Safety. National Institutes of Health.',
      'Maenthaisong R et al. The efficacy of aloe vera used for burn wound healing: a systematic review. Burns. 2007.',
    ],
  },
  {
    id: 'zingiber-officinale',
    accessionCode: 'HERB-006',
    commonName: 'Ginger',
    otherCommonNames: ['Adrak', 'Shunthi', 'Canton Ginger'],
    scientificName: 'Zingiber officinale',
    family: 'Zingiberaceae',
    category: 'Digestive & Metabolic',
    evidenceTier: 'Clinical & Traditional',
    imageUrl: null,
    plateVariant: 'lanceolate',
    partUsed: 'Rhizome',
    habitat: 'Cultivated throughout tropical and subtropical Asia, West Africa, and the Caribbean.',
    morphology:
      'Perennial herb with pseudostems up to 1 m, narrow distichous lanceolate leaves, and knobby pale-buff branched subterranean rhizomes with fibrous yellow flesh and pungent citrus-warm aroma.',
    description:
      'Zingiber officinale possesses robust clinical evidence among medicinal botanicals, particularly for gastrointestinal motility and nausea pathways mediated via serotonergic 5-HT3 antagonism.',
    activeCompounds: [
      {
        name: '[6]-Gingerol',
        chemicalClass: 'Phenolic ketone',
        notes: 'Primary pungent constituent in fresh rhizome; inhibits prostaglandin and leukotriene synthesis.',
      },
      {
        name: '[6]-Shogaol',
        chemicalClass: 'Dehydrated gingerol',
        notes: 'Formed during drying/heating; exhibits stronger pungent and antioxidant activity.',
      },
    ],
    traditionalUses: [
      {
        system: 'Ayurveda & TCM (Sheng Jiang / Gan Jiang)',
        use: 'Digestive carminative, warming decoction for chills, and motion discomfort',
        context: 'Distinction made classically between fresh and dried rhizomes.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Nausea & Vomiting (Pregnancy & Chemotherapy Adjunct)',
        summary:
          'Multiple systematic reviews and clinical guidelines acknowledge ginger extracts as effective for reducing mild pregnancy-related nausea and as an adjunct for chemotherapy-induced nausea.',
        evidenceLevel: 'Strong',
        citation: 'Nutrition Journal, 2014; Viljoen et al.',
      },
      {
        area: 'Primary Dysmenorrhea',
        summary:
          'Randomized trials show dried rhizome powder taken during early menstruation reduced pain intensity comparably to standard mild analgesics.',
        evidenceLevel: 'Moderate',
        citation: 'Pain Medicine, 2015; Daily et al.',
      },
    ],
    safetyPrecautions: [
      'May increase bleeding risk when combined with high-dose anticoagulants or antiplatelet drugs.',
      'Can cause mild heartburn or reflux in sensitive individuals at high supplemental doses (>4 g/day).',
      'Consult an obstetrician regarding concentrated extract dosing during pregnancy.',
    ],
    evidenceLimitations:
      'Fresh vs. dried extract ratios of gingerols to shogaols are rarely standardized across commercial supplements.',
    references: [
      'NCCIH. Ginger: Usefulness and Safety. National Institutes of Health.',
      'Viljoen E et al. A systematic review and meta-analysis of the effect and safety of ginger in the treatment of pregnancy-associated nausea and vomiting. Nutr J. 2014.',
    ],
  },
  {
    id: 'centella-asiatica',
    accessionCode: 'HERB-007',
    commonName: 'Gotu Kola',
    otherCommonNames: ['Mandukaparni', 'Indian Pennywort', 'Asiatic Pennywort'],
    scientificName: 'Centella asiatica',
    family: 'Apiaceae',
    category: 'Cognitive & Vascular',
    evidenceTier: 'Moderate Clinical Evidence',
    imageUrl: null,
    plateVariant: 'rosette',
    partUsed: 'Whole aerial herb and creeping stolons',
    habitat: 'Moist tropical and subtropical wetlands across Asia, Madagascar, and South Africa.',
    morphology:
      'Slender creeping perennial stoloniferous herb rooting at nodes, bearing long-petioled reniform (kidney-shaped) to orbicular leaves with crenate margins and palmate venation.',
    description:
      'Centella asiatica is distinguished by its kidney-shaped scalloped leaves along ground-hugging runners. Frequently confused with Bacopa monnieri in common "Brahmi" trade names despite belonging to different botanical families.',
    activeCompounds: [
      {
        name: 'Asiaticoside & Madecassoside',
        chemicalClass: 'Pentacyclic triterpene saponins',
        notes: 'Modulate collagen type I/III synthesis and microvascular connective tissue remodeling.',
      },
      {
        name: 'Asiatic Acid',
        chemicalClass: 'Triterpenoid aglycone',
        notes: 'Investigated in neuroprotective and dermal barrier pathways.',
      },
    ],
    traditionalUses: [
      {
        system: 'Ayurveda & Traditional Indonesian Jamu',
        use: 'Medhya rasayana (cognitive tonic) and topical dermal wound poultice',
        context: 'Consumed fresh as a leafy herb or applied topically.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Chronic Venous Insufficiency & Microcirculation',
        summary:
          'Clinical trials using standardized triterpenic fraction of Centella asiatica (TTFCA) demonstrated reduced capillary filtration and ankle edema.',
        evidenceLevel: 'Moderate',
        citation: 'Angiology, 2001; Cesarone et al.',
      },
      {
        area: 'Topical Scar & Dermal Barrier Remodeling',
        summary:
          'Madecassoside-containing topical creams show supportive hydration and fibroblast modulation in dermatological trials.',
        evidenceLevel: 'Moderate',
        citation: 'Phytomedicine, 2013; Bylka et al.',
      },
    ],
    safetyPrecautions: [
      'Rare hepatotoxicity cases reported with prolonged high-dose oral supplementation (>6 weeks continuous use).',
      'Can cause mild contact dermatitis topically in sensitized individuals.',
      'Avoid high oral doses in pregnancy or severe liver disease.',
    ],
    evidenceLimitations:
      'Cognitive human trials remain small and often confounded by co-administered herbs; heavy metal accumulation can occur in plants harvested from polluted wetlands.',
    references: [
      'Bylka W et al. Centella asiatica in cosmetology. Postepy Dermatol Alergol. 2013.',
      'Gray NE et al. Centella asiatica: phytochemistry and mechanisms of neuroprotection and cognitive enhancement. Phytochem Rev. 2018.',
    ],
  },
  {
    id: 'moringa-oleifera',
    accessionCode: 'HERB-008',
    commonName: 'Moringa',
    otherCommonNames: ['Drumstick Tree', 'Shigru', 'Horseradish Tree'],
    scientificName: 'Moringa oleifera',
    family: 'Moringaceae',
    category: 'Digestive & Metabolic',
    evidenceTier: 'Preclinical & Traditional',
    imageUrl: null,
    plateVariant: 'pinnate',
    partUsed: 'Leaves and immature seed pods (roots avoided internally due to alkaloids)',
    habitat: 'Native to the Himalayan foothills of northern India; cultivated pan-tropically.',
    morphology:
      'Deciduous fast-growing tree with tripinnate compound feathery leaves composed of tiny elliptical opposite leaflets, fragrant cream-white zygomorphic flowers, and long pendulous three-angled triangular seed pods.',
    description:
      'Moringa oleifera leaves are exceptionally nutrient-dense (rich in provitamin A, polyphenols, and isothiocyanates) and studied for metabolic and nutritional supplementation.',
    activeCompounds: [
      {
        name: 'Glucomoringin & Moringin',
        chemicalClass: 'Glucosinolate / Isothiocyanate',
        notes: 'Activates Nrf2 cellular antioxidant response elements in preclinical studies.',
      },
      {
        name: 'Quercetin & Chlorogenic Acid',
        chemicalClass: 'Flavonoid / Phenolic acid',
        notes: 'Contributes to postprandial glucose attenuation observed in preliminary studies.',
      },
    ],
    traditionalUses: [
      {
        system: 'South Asian & Sub-Saharan Ethnobotany',
        use: 'Nutrient-rich leafy vegetable and lactogenic traditional food',
        context: 'Leaves steamed or dried into culinary powders.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Postprandial Glucose Modulation',
        summary:
          'Small pilot feeding trials indicate moringa leaf powder added to carbohydrate meals modestly dampened postprandial blood glucose spikes.',
        evidenceLevel: 'Preliminary',
        citation: 'Nutrients, 2019; Leone et al.',
      },
    ],
    safetyPrecautions: [
      'Root and root-bark contain spirochin and moringinine alkaloids with neurotoxic/uterotonic risk—only leaves and culinary pods should be considered.',
      'May additively lower blood sugar or blood pressure when paired with prescription agents.',
    ],
    evidenceLimitations:
      'Despite extensive animal and nutritional data, large randomized controlled human clinical trials for therapeutic endpoints remain limited.',
    references: [
      'Stohs SJ, Hartman MJ. Review of the Safety and Efficacy of Moringa oleifera. Phytother Res. 2015.',
    ],
  },
  {
    id: 'mentha-piperita',
    accessionCode: 'HERB-009',
    commonName: 'Peppermint',
    otherCommonNames: ['Pudina', 'Mentha × piperita'],
    scientificName: 'Mentha × piperita',
    family: 'Lamiaceae',
    category: 'Digestive & Metabolic',
    evidenceTier: 'Clinical & Traditional',
    imageUrl: null,
    plateVariant: 'ovate',
    partUsed: 'Leaves and steam-distilled volatile oil',
    habitat: 'Natural hybrid of watermint and spearmint; cultivated globally in temperate zones.',
    morphology:
      'Square-stemmed aromatic perennial spreading by rhizomes, with dark green petiolate lanceolate-ovate sharply serrate leaves and terminal violet flower spikes.',
    description:
      'Mentha × piperita oil is one of the best-validated botanical antispasmodics in clinical gastroenterology, acting via calcium-channel blockade on intestinal smooth muscle.',
    activeCompounds: [
      {
        name: 'L-Menthol',
        chemicalClass: 'Monoterpene alcohol',
        notes: 'Activates TRPM8 cold receptors and relaxes smooth muscle via L-type Ca2+ channel inhibition.',
      },
      {
        name: 'Menthone & Rosmarinic Acid',
        chemicalClass: 'Ketone / Polyphenol',
        notes: 'Present in volatile oil and aqueous leaf infusions respectively.',
      },
    ],
    traditionalUses: [
      {
        system: 'European & Middle Eastern Herbalism',
        use: 'Post-meal carminative tea and topical cooling compress for tension',
        context: 'Infused leaf tea or diluted topical oil on temples.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Irritable Bowel Syndrome (IBS) Symptom Relief',
        summary:
          'Enteric-coated peppermint oil capsules consistently outperform placebo in meta-analyses for global IBS pain and spasm reduction.',
        evidenceLevel: 'Strong',
        citation: 'BMC Complementary Medicine and Therapies, 2019; Alammar et al.',
      },
    ],
    safetyPrecautions: [
      'Relaxes the lower esophageal sphincter—may worsen gastroesophageal reflux disease (GERD) or hiatal hernia symptoms.',
      'NEVER apply concentrated peppermint oil near the nostrils or face of infants/young children (risk of bronchospasm/apnea).',
      'Non-enteric oil should not be ingested undiluted.',
    ],
    evidenceLimitations:
      'Enteric coating is essential for lower-GI efficacy; standard teas deliver far lower menthol concentrations than encapsulated oil trials.',
    references: [
      'NCCIH. Peppermint Oil: Usefulness and Safety. National Institutes of Health.',
      'Alammar N et al. The impact of peppermint oil on the irritable bowel syndrome: a meta-analysis of the pooled clinical data. BMC Complement Altern Med. 2019.',
    ],
  },
  {
    id: 'matricaria-chamomilla',
    accessionCode: 'HERB-010',
    commonName: 'German Chamomile',
    otherCommonNames: ['Wild Chamomile', 'Matricaria recutita', 'Babuna'],
    scientificName: 'Matricaria chamomilla',
    family: 'Asteraceae',
    category: 'Adaptogenic & Nervous',
    evidenceTier: 'Moderate Clinical Evidence',
    imageUrl: null,
    plateVariant: 'umbel',
    partUsed: 'Dried flower heads (capitula)',
    habitat: 'Native to Europe and Western Asia; widely naturalized in temperate meadows.',
    morphology:
      'Annual herb with finely divided bipinnate feathery leaves and daisy-like flower heads featuring white ray florets, a hollow conical yellow disc receptacle (key identifier vs. Roman chamomile), and apple-like scent.',
    description:
      'Matricaria chamomilla is distinguished botanically by its hollow conical receptacle when sliced lengthwise. Its apigenin flavonoids bind weakly to benzodiazepine-site GABA-A receptors.',
    activeCompounds: [
      {
        name: 'Apigenin & Apigenin-7-glucoside',
        chemicalClass: 'Flavone glycoside',
        notes: 'Interacts with central GABA-A receptors in preclinical anxiolytic assays.',
      },
      {
        name: 'Chamazulene & (-)-α-Bisabolol',
        chemicalClass: 'Sesquiterpenes',
        notes: 'Chamazulene forms during steam distillation giving chamomile oil its deep blue hue.',
      },
    ],
    traditionalUses: [
      {
        system: 'European Pharmacopoeia & Unani',
        use: 'Evening calming infusion, mild GI spasm tea, and soothing skin rinse',
        context: 'Steeped covered to retain volatile sesquiterpenes.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Generalized Mild Anxiety Support',
        summary:
          'Long-term randomized trials (e.g., Mao et al., 2016) using standardized chamomile extract found moderate reductions in GAD-7 anxiety symptom scores compared with placebo.',
        evidenceLevel: 'Moderate',
        citation: 'Phytomedicine, 2016; Mao et al.',
      },
    ],
    safetyPrecautions: [
      'Cross-reactive allergic reactions possible in individuals allergic to Asteraceae/Compositae plants (ragweed, chrysanthemums, marigolds).',
      'Theoretical additive effects with sedatives and warfarin due to trace coumarin compounds.',
    ],
    evidenceLimitations:
      'Home-brewed infusions vary widely in apigenin extraction compared with standardized dry extracts used in clinical trials.',
    references: [
      'NCCIH. Chamomile: Usefulness and Safety. National Institutes of Health.',
      'Mao JJ et al. Long-term chamomile (Matricaria chamomilla L.) treatment for generalized anxiety disorder: A randomized clinical trial. Phytomedicine. 2016.',
    ],
  },
  {
    id: 'lavandula-angustifolia',
    accessionCode: 'HERB-011',
    commonName: 'English Lavender',
    otherCommonNames: ['True Lavender', 'Lavandula officinalis'],
    scientificName: 'Lavandula angustifolia',
    family: 'Lamiaceae',
    category: 'Adaptogenic & Nervous',
    evidenceTier: 'Clinical & Traditional',
    imageUrl: null,
    plateVariant: 'umbel',
    partUsed: 'Flowering tops and steam-distilled essential oil',
    habitat: 'Native to the mountainous Mediterranean basin; thrives in dry calcareous alkaline soils.',
    morphology:
      'Woody aromatic dwarf shrub with opposite linear-lanceolate gray-green tomentose leaves and compact terminal spikes of violet-blue tubular florets.',
    description:
      'Lavandula angustifolia yields an essential oil rich in linalool and linalyl acetate with low camphor, distinguishing it from spike lavender (L. latifolia).',
    activeCompounds: [
      {
        name: 'Linalool & Linalyl Acetate',
        chemicalClass: 'Monoterpene alcohol & ester',
        notes: 'Modulate voltage-dependent calcium channels and serotonergic signaling in standardized oral preparations.',
      },
    ],
    traditionalUses: [
      {
        system: 'Mediterranean Folk Herbalism',
        use: 'Aromatic sachets for restfulness and diluted topical soothing oil',
        context: 'Used traditionally in bath infusions and linens.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Subsyndromal Anxiety (Standardized Oral Silexan & Aromatherapy)',
        summary:
          'Multiple European randomized controlled trials on standardized oral lavender oil (Silexan) showed clinically meaningful anxiety reduction without sedation or dependence.',
        evidenceLevel: 'Strong',
        citation: 'International Journal of Psychiatry in Clinical Practice, 2014; Kasper et al.',
      },
    ],
    safetyPrecautions: [
      'Common culinary/cosmetic lavender essential oils are NOT pharmaceutical-grade oral preparations and must not be ingested.',
      'Rare prepubertal gynecomastia case reports linked to topical essential oil blends remain debated in pediatric literature.',
      'Can cause mild eructation ("lavender burps") with standardized oral capsules.',
    ],
    evidenceLimitations:
      'Aromatherapy trials are inherently difficult to double-blind due to distinctive odor; strong evidence applies specifically to pharmaceutical-grade standardized extracts.',
    references: [
      'NCCIH. Lavender: Usefulness and Safety. National Institutes of Health.',
      'Kasper S et al. Lavender oil preparation Silexan is effective in generalized anxiety disorder. Int J Neuropsychopharmacol. 2014.',
    ],
  },
  {
    id: 'ginkgo-biloba',
    accessionCode: 'HERB-012',
    commonName: 'Ginkgo',
    otherCommonNames: ['Maidenhair Tree', 'Bai Guo'],
    scientificName: 'Ginkgo biloba',
    family: 'Ginkgoaceae',
    category: 'Cognitive & Vascular',
    evidenceTier: 'Clinical & Traditional',
    imageUrl: null,
    plateVariant: 'bilobed',
    partUsed: 'Standardized leaf extract (EGb 761); raw seeds are toxic',
    habitat: 'Ancient gymnosperm relic native to eastern China; planted widely as an urban ornamental tree.',
    morphology:
      'Deciduous gymnosperm tree with unmistakable fan-shaped (flabellate), bilobed leathery leaves showing dichotomous open venation without a central midrib.',
    description:
      'Ginkgo biloba is the sole living member of Ginkgoales. Its fan-shaped dichotomous leaf venation makes it one of the easiest botanicals to identify visually.',
    activeCompounds: [
      {
        name: 'Ginkgolides A, B, C & Bilobalide',
        chemicalClass: 'Terpene trilactones',
        notes: 'Platelet-activating factor (PAF) antagonists and mitochondrial stabilizers.',
      },
      {
        name: 'Ginkgo Flavone Glycosides',
        chemicalClass: 'Quercetin/kaempferol glycosides',
        notes: 'Standardized to ~24% in clinical EGb 761 extracts.',
      },
    ],
    traditionalUses: [
      {
        system: 'Traditional Chinese Medicine',
        use: 'Processed seeds for respiratory phlegm; leaves adopted in 20th-century vascular phytotherapy',
        context: 'Seeds require careful heat processing and strict dose limits.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Age-Related Cognitive Decline & Prevention Trials',
        summary:
          'Large multi-year prevention trials (e.g., GEM study, n=3,069) found standardized Ginkgo biloba extract did NOT prevent dementia onset in healthy older adults, though smaller trials suggest modest symptom stabilization in existing mild cognitive impairment.',
        evidenceLevel: 'Moderate',
        citation: 'JAMA, 2008 (DeKosky et al.) & Cochrane Review',
      },
    ],
    safetyPrecautions: [
      'Raw or roasted Ginkgo seeds contain ginkgotoxin (4\'-O-methylpyridoxine), which can cause seizures and poisoning.',
      'May increase bleeding risk with anticoagulants (warfarin), antiplatelets (aspirin, clopidogrel), or NSAIDs.',
      'Avoid unstandardized leaf teas containing allergenic ginkgolic acids.',
    ],
    evidenceLimitations:
      'Positive vascular/cognitive outcomes in early small studies have not consistently replicated in large independent prevention trials.',
    references: [
      'NCCIH. Ginkgo: Usefulness and Safety. National Institutes of Health.',
      'DeKosky ST et al. Ginkgo biloba for prevention of dementia: a randomized controlled trial. JAMA. 2008.',
    ],
  },
  {
    id: 'echinacea-purpurea',
    accessionCode: 'HERB-013',
    commonName: 'Purple Coneflower',
    otherCommonNames: ['Echinacea', 'Eastern Purple Coneflower'],
    scientificName: 'Echinacea purpurea',
    family: 'Asteraceae',
    category: 'Anti-inflammatory & Immune',
    evidenceTier: 'Moderate Clinical Evidence',
    imageUrl: null,
    plateVariant: 'umbel',
    partUsed: 'Aerial parts and roots',
    habitat: 'Native to central and eastern North American prairies and open woodlands.',
    morphology:
      'Herbaceous perennial with rough hairy alternate ovate-lanceolate leaves and prominent composite flower heads featuring drooping rose-purple ray florets around a spiny conical copper-brown disc.',
    description:
      'Echinacea purpurea is widely studied for upper respiratory innate immune modulation, though clinical trial findings depend heavily on species, plant part, and extraction solvent.',
    activeCompounds: [
      {
        name: 'Alkamides (Isobutylamides)',
        chemicalClass: 'Lipophilic fatty acid amides',
        notes: 'Produce characteristic tongue tingling; bind peripheral CB2 cannabinoid receptors.',
      },
      {
        name: 'Cichoric Acid',
        chemicalClass: 'Caffeic acid derivative',
        notes: 'Rapidly degraded by polyphenol oxidase unless stabilized during extraction.',
      },
    ],
    traditionalUses: [
      {
        system: 'Indigenous North American Plains Ethnobotany',
        use: 'Root and herb preparations for throat discomfort, bites, and seasonal infections',
        context: 'Adopted into North American Eclectic medicine in the late 19th century.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Upper Respiratory Tract Infection Duration',
        summary:
          'Cochrane reviews conclude some standardized E. purpurea preparations may slightly reduce cold incidence or duration by 1–1.5 days, though results across trials remain inconsistent.',
        evidenceLevel: 'Moderate',
        citation: 'Cochrane Database of Systematic Reviews, 2014; Karsch-Völk et al.',
      },
    ],
    safetyPrecautions: [
      'Allergic reactions (including urticaria or bronchospasm) can occur in individuals sensitive to Asteraceae family pollen.',
      'Caution in autoimmune conditions or alongside immunosuppressive therapy due to theoretical immune-stimulating effects.',
    ],
    evidenceLimitations:
      'Substantial heterogeneity across commercial products (E. purpurea vs. E. angustifolia, pressed juice vs. alcoholic tincture) prevents blanket efficacy conclusions.',
    references: [
      'NCCIH. Echinacea: Usefulness and Safety. National Institutes of Health.',
      'Karsch-Völk M et al. Echinacea for preventing and treating the common cold. Cochrane Database Syst Rev. 2014.',
    ],
  },
  {
    id: 'hypericum-perforatum',
    accessionCode: 'HERB-014',
    commonName: "St. John's Wort",
    otherCommonNames: ['Klamath Weed', 'Hypericum'],
    scientificName: 'Hypericum perforatum',
    family: 'Hypericaceae',
    category: 'Adaptogenic & Nervous',
    evidenceTier: 'Clinical & Traditional',
    imageUrl: null,
    plateVariant: 'ovate',
    partUsed: 'Flowering aerial tops',
    habitat: 'Native to Europe and Western Asia; naturalized along roadsides and dry pastures globally.',
    morphology:
      'Erect perennial with two-lined stems, opposite oblong sessile leaves covered in translucent oil glands ("perforations" visible against light), and bright yellow five-petaled flowers with black marginal dots.',
    description:
      'Hypericum perforatum is clinically notable both for antidepressant efficacy in mild-to-moderate depression and for causing severe CYP450/P-glycoprotein drug interactions.',
    activeCompounds: [
      {
        name: 'Hyperforin',
        chemicalClass: 'Prenylated phloroglucinol',
        notes: 'Inhibits neurotransmitter reuptake and strongly activates PXR, inducing CYP3A4 drug metabolism.',
      },
      {
        name: 'Hypericin',
        chemicalClass: 'Naphthodianthrone',
        notes: 'Red pigment marker responsible for photosensitization at high exposures.',
      },
    ],
    traditionalUses: [
      {
        system: 'Classical European Herbalism',
        use: 'Red oil maceration for minor neuralgia and superficial skin recovery; internal mood herb',
        context: 'Traditionally harvested near midsummer solstice.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Mild-to-Moderate Major Depressive Disorder',
        summary:
          'Cochrane meta-analyses of 29 trials indicate standardized Hypericum extracts perform better than placebo and similarly to standard SSRIs for mild-to-moderate depression, with fewer short-term dropouts—though severe depression evidence is lacking.',
        evidenceLevel: 'Strong',
        citation: 'Cochrane Database of Systematic Reviews, 2008; Linde et al.',
      },
    ],
    safetyPrecautions: [
      'CRITICAL DRUG INTERACTIONS: Potent inducer of CYP3A4, CYP2C9, and P-glycoprotein—can cause life-threatening failure of oral contraceptives, immunosuppressants (cyclosporine), antiretrovirals, anticoagulants (warfarin), digoxin, and targeted oncology drugs.',
      'Risk of serotonin syndrome if combined with prescription SSRIs, SNRIs, MAOIs, or triptans.',
      'Can cause photosensitivity (sunburn risk) in fair-skinned individuals.',
    ],
    evidenceLimitations:
      'Not effective for severe major depression, and extreme interaction liability requires strict pharmacist/physician review before any use.',
    references: [
      'NCCIH. St. John\'s Wort and Depression: In Depth. National Institutes of Health.',
      'Linde K et al. St John\'s wort for major depression. Cochrane Database Syst Rev. 2008.',
    ],
  },
  {
    id: 'valeriana-officinalis',
    accessionCode: 'HERB-015',
    commonName: 'Valerian',
    otherCommonNames: ['Garden Heliotrope', 'Tagara (related species)'],
    scientificName: 'Valeriana officinalis',
    family: 'Caprifoliaceae',
    category: 'Adaptogenic & Nervous',
    evidenceTier: 'Moderate Clinical Evidence',
    imageUrl: null,
    plateVariant: 'pinnate',
    partUsed: 'Rhizomes and roots',
    habitat: 'Damp grasslands and riverbanks across Europe and temperate Asia.',
    morphology:
      'Tall herbaceous perennial up to 1.5 m with hollow furrowed stems, opposite odd-pinnate deeply divided leaves, and flat-topped corymb clusters of pale pink-white fragrant flowers; dried roots emit an unmistakable earthy isovaleric odor.',
    description:
      'Valeriana officinalis roots have long been used across European pharmacopeias as a mild nighttime nervine, with valerenic acid modulating GABAergic neurotransmission.',
    activeCompounds: [
      {
        name: 'Valerenic Acid',
        chemicalClass: 'Sesquiterpenoid',
        notes: 'Allosteric modulator of β3-containing GABA-A receptors in vitro.',
      },
      {
        name: 'Valepotriates',
        chemicalClass: 'Iridoid triesters',
        notes: 'Unstable esters that degrade into baldrinals during drying and storage.',
      },
    ],
    traditionalUses: [
      {
        system: 'European & Classical Greek Materia Medica',
        use: 'Root tincture or tea for occasional restlessness and sleep onset difficulty',
        context: 'Often combined traditionally with lemon balm or hops.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Subjective Sleep Quality',
        summary:
          'Systematic reviews note mixed objective polysomnography results, with modest subjective sleep quality improvements reported across several small trials.',
        evidenceLevel: 'Moderate',
        citation: 'Journal of Evidence-Based Integrative Medicine, 2020; Shinjyo et al.',
      },
    ],
    safetyPrecautions: [
      'Avoid combining with alcohol, benzodiazepines, barbiturates, or sedative sleep medications.',
      'May cause morning grogginess or paradoxical restlessness in a minority of individuals.',
      'Avoid before driving or operating heavy machinery; insufficient safety data in pregnancy.',
    ],
    evidenceLimitations:
      'Meta-analyses highlight inconsistent extract standardization and high risk of bias in older small trials.',
    references: [
      'Shinjyo N et al. Valerian Root in Treating Sleep Problems and Associated Disorders—A Systematic Review and Meta-Analysis. J Evid Based Integr Med. 2020.',
    ],
  },
  {
    id: 'panax-ginseng',
    accessionCode: 'HERB-016',
    commonName: 'Asian Ginseng',
    otherCommonNames: ['Korean Ginseng', 'Ren Shen', 'Red/White Ginseng'],
    scientificName: 'Panax ginseng',
    family: 'Araliaceae',
    category: 'Adaptogenic & Nervous',
    evidenceTier: 'Moderate Clinical Evidence',
    imageUrl: null,
    plateVariant: 'pinnate',
    partUsed: '4–6 year mature taproot',
    habitat: 'Shaded mountain deciduous forests of Manchuria and the Korean peninsula; extensively cultivated under shade cloth.',
    morphology:
      'Slow-growing herbaceous perennial with a forked fleshy taproot, single stem terminating in a whorl of palmately compound leaves (typically 5 serrate leaflets), and a central umbel of small red drupes.',
    description:
      'Panax ginseng is the prototypical adaptogenic root in East Asian medicine, distinct from Siberian ginseng (Eleutherococcus senticosus) and American ginseng (Panax quinquefolius).',
    activeCompounds: [
      {
        name: 'Ginsenosides (Rg1, Rb1, Rg3)',
        chemicalClass: 'Dammarane triterpene saponins',
        notes: 'Profile shifts when steamed into Red Ginseng; gut microbiota convert primary ginsenosides to Compound K.',
      },
    ],
    traditionalUses: [
      {
        system: 'Traditional Chinese & Korean Medicine',
        use: 'Qi-tonifying root decoction for convalescence, fatigue, and cold extremities',
        context: 'Steamed red vs. sun-dried white preparations have distinct traditional profiles.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Cancer-Related & Chronic Fatigue',
        summary:
          'Randomized trials in oncology and chronic fatigue cohorts suggest modest improvements in validated fatigue scores over 8 weeks.',
        evidenceLevel: 'Moderate',
        citation: 'Journal of Alternative and Complementary Medicine, 2018; Arring et al.',
      },
      {
        area: 'Fasting Glycemic Support',
        summary:
          'Meta-analyses report modest improvements in fasting glucose without lowering HbA1c consistently.',
        evidenceLevel: 'Preliminary',
        citation: 'PLOS ONE, 2014',
      },
    ],
    safetyPrecautions: [
      'May cause insomnia, agitation, or blood pressure fluctuations at high doses ("ginseng abuse syndrome").',
      'Potential interaction with warfarin (may reduce INR), antidiabetic drugs, and MAO inhibitors.',
      'Avoid in hormone-sensitive conditions and pregnancy without specialist guidance.',
    ],
    evidenceLimitations:
      'Gut microbiome variability alters ginsenoside conversion into bioactive Compound K, contributing to inter-individual response differences.',
    references: [
      'NCCIH. Asian Ginseng: Usefulness and Safety. National Institutes of Health.',
      'Arring NM et al. Ginseng as a Treatment for Fatigue: A Systematic Review. J Altern Complement Med. 2018.',
    ],
  },
  {
    id: 'silybum-marianum',
    accessionCode: 'HERB-017',
    commonName: 'Milk Thistle',
    otherCommonNames: ['Mary Thistle', 'Marian Thistle'],
    scientificName: 'Silybum marianum',
    family: 'Asteraceae',
    category: 'Digestive & Metabolic',
    evidenceTier: 'Moderate Clinical Evidence',
    imageUrl: null,
    plateVariant: 'rosette',
    partUsed: 'Seeds / achenes (standardized silymarin extract)',
    habitat: 'Native to the Mediterranean region; naturalized in dry open pastures across North America and Australia.',
    morphology:
      'Stout biennial thistle up to 1.8 m with unmistakable glossy green spiny leaves marbled with milky-white veins and large purple-magenta flower heads surrounded by spiny bracts.',
    description:
      'Silybum marianum is immediately recognizable by the white marbling along its leaf veins—the botanical source of its common name. Its seed pericarp contains the flavonolignan complex silymarin.',
    activeCompounds: [
      {
        name: 'Silybin (Silibinin A & B)',
        chemicalClass: 'Flavonolignan (component of silymarin)',
        notes: 'Antioxidant and hepatocyte membrane-stabilizing activity studied extensively in hepatology.',
      },
    ],
    traditionalUses: [
      {
        system: 'European Herbalism',
        use: 'Seed preparations for biliary and hepatic support',
        context: 'Documented since Dioscorides and medieval European herbals.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Hepatic Enzyme & Metabolic Steatosis Studies',
        summary:
          'Clinical trials in metabolic dysfunction-associated steatotic liver disease report modest ALT/AST enzyme reductions, though large biopsy-confirmed trials for viral hepatitis (SyNCH) showed no significant benefit over placebo.',
        evidenceLevel: 'Moderate',
        citation: 'JAMA, 2012 (Fried et al.); World Journal of Hepatology, 2020',
      },
    ],
    safetyPrecautions: [
      'Allergic sensitivity possible in individuals allergic to Asteraceae family plants.',
      'Mild laxative or GI bloating effects reported occasionally.',
      'Potential weak inhibition of CYP2C9/CYP3A4 at high doses; consult physicians in chronic liver disease.',
    ],
    evidenceLimitations:
      'Poor oral bioavailability of native silymarin and negative results in rigorous viral hepatitis RCTs highlight the gap between preclinical hepatoprotection and clinical disease reversal.',
    references: [
      'NCCIH. Milk Thistle: Usefulness and Safety. National Institutes of Health.',
      'Fried MW et al. Effect of silymarin (milk thistle) on liver disease in patients with chronic hepatitis C unsuccessfully treated with interferon therapy. JAMA. 2012.',
    ],
  },
  {
    id: 'camellia-sinensis',
    accessionCode: 'HERB-018',
    commonName: 'Green Tea',
    otherCommonNames: ['Tea Plant', 'Cha', 'Matcha / Sencha source'],
    scientificName: 'Camellia sinensis',
    family: 'Theaceae',
    category: 'Anti-inflammatory & Immune',
    evidenceTier: 'Clinical & Traditional',
    imageUrl: null,
    plateVariant: 'ovate',
    partUsed: 'Unfermented steamed or pan-fired young leaves and buds',
    habitat: 'Native to East and Southeast Asia; cultivated in misty subtropical highlands.',
    morphology:
      'Evergreen shrub or small tree with glossy dark green alternate elliptic-ovate leaves having finely serrate margins, distinct translucent oil dots, and fragrant white five-petaled blossoms with golden stamens.',
    description:
      'Camellia sinensis leaves fixed rapidly by heat (steaming/pan-firing) preserve monomeric catechins rather than oxidizing them into black-tea theaflavins.',
    activeCompounds: [
      {
        name: 'Epigallocatechin-3-gallate (EGCG)',
        chemicalClass: 'Flavan-3-ol catechin',
        notes: 'Primary polyphenol studied for cardiometabolic endothelial function and oxidative stress modulation.',
      },
      {
        name: 'L-Theanine',
        chemicalClass: 'Non-protein amino acid',
        notes: 'Crosses the blood-brain barrier and supports alpha-wave relaxation alongside caffeine.',
      },
    ],
    traditionalUses: [
      {
        system: 'East Asian Tea Culture & TCM',
        use: 'Daily clarity beverage, digestive aid after rich meals',
        context: 'Consumed as steeped whole-leaf infusions for over two millennia.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Cardiometabolic Lipid & Blood Pressure Markers',
        summary:
          'Meta-analyses of RCTs show regular green tea beverage or moderate extract intake yields small reductions in LDL cholesterol (~4–6 mg/dL) and systolic blood pressure.',
        evidenceLevel: 'Strong',
        citation: 'Nutrition Journal, 2020; Xu et al.',
      },
    ],
    safetyPrecautions: [
      'HIGH-DOSE EXTRACTS: Concentrated EGCG supplements (>800 mg/day, especially taken fasting) carry documented risk of idiosyncratic hepatotoxicity—brewed tea beverages do not carry this risk.',
      'Contains caffeine; caution in arrhythmias, anxiety, or pregnancy (>200 mg caffeine/day).',
      'Can inhibit non-heme iron absorption if consumed simultaneously with iron supplements and may reduce nadolol levels.',
    ],
    evidenceLimitations:
      'Observational cohorts linking tea drinking to longevity are subject to healthy-lifestyle confounding; concentrated pills behave differently from brewed leaf infusions.',
    references: [
      'NCCIH. Green Tea: Usefulness and Safety. National Institutes of Health.',
      'EFSA Panel on Food Additives. Scientific opinion on the safety of green tea catechins. EFSA Journal. 2018.',
    ],
  },
  {
    id: 'salvia-rosmarinus',
    accessionCode: 'HERB-019',
    commonName: 'Rosemary',
    otherCommonNames: ['Rosmarinus officinalis', 'Dew of the Sea'],
    scientificName: 'Salvia rosmarinus',
    family: 'Lamiaceae',
    category: 'Cognitive & Vascular',
    evidenceTier: 'Preclinical & Traditional',
    imageUrl: null,
    plateVariant: 'lanceolate',
    partUsed: 'Needle-like aromatic leaves and flowering sprigs',
    habitat: 'Dry rocky coastal slopes of the Mediterranean region.',
    morphology:
      'Woody evergreen shrub with dense opposite linear needle-like leaves (dark green upper surface, revolute margins, white-tomentose underside) and pale blue bilabiate axillary flowers.',
    description:
      'Recently reclassified phylogenetically from Rosmarinus officinalis into Salvia rosmarinus. Its phenolic diterpenes (carnosic acid) serve as major natural lipid antioxidants.',
    activeCompounds: [
      {
        name: 'Carnosic Acid & Carnosol',
        chemicalClass: 'Abietane phenolic diterpenes',
        notes: 'Activates Nrf2 antioxidant pathways in neuronal and food-preservation models.',
      },
      {
        name: '1,8-Cineole (Eucalyptol)',
        chemicalClass: 'Monoterpene oxide',
        notes: 'Volatile aromatic constituent studied in olfactory alertness experiments.',
      },
    ],
    traditionalUses: [
      {
        system: 'Mediterranean Herbalism',
        use: 'Memory symbolism, culinary preservative, and scalp/circulatory herbal rinses',
        context: 'Steeped as culinary and aromatic infusions.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Olfactory Alertness & Memory Tasks',
        summary:
          'Small controlled exposure trials (e.g., Moss et al.) observed modest improvements in prospective memory speed during 1,8-cineole aroma exposure.',
        evidenceLevel: 'Preliminary',
        citation: 'Therapeutic Advances in Psychopharmacology, 2012; Moss & Oliver',
      },
    ],
    safetyPrecautions: [
      'Concentrated rosemary essential oil contains camphor and 1,8-cineole—toxic if ingested internally and may lower seizure threshold in susceptible individuals.',
      'High supplemental doses should be avoided in pregnancy.',
    ],
    evidenceLimitations:
      'Human cognitive evidence rests largely on small healthy-volunteer aroma studies rather than long-term clinical trials.',
    references: [
      'Moss M, Oliver L. Plasma 1,8-cineole correlates with cognitive performance following exposure to rosemary essential oil aroma. Ther Adv Psychopharmacol. 2012.',
    ],
  },
  {
    id: 'bacopa-monnieri',
    accessionCode: 'HERB-020',
    commonName: 'Bacopa (Water Hyssop)',
    otherCommonNames: ['Brahmi', 'Herb of Grace', 'Jalabrahmi'],
    scientificName: 'Bacopa monnieri',
    family: 'Plantaginaceae',
    category: 'Cognitive & Vascular',
    evidenceTier: 'Moderate Clinical Evidence',
    imageUrl: null,
    plateVariant: 'ovate',
    partUsed: 'Whole succulent creeping herb',
    habitat: 'Wetlands, marshy shores, and shallow tropical waters across India, Southeast Asia, and Australia.',
    morphology:
      'Glabrous creeping succulent herb with fleshy opposite spatulate-obovate entire leaves, rooting stems, and solitary axillary pale blue-white four- to five-lobed flowers.',
    description:
      'Bacopa monnieri is distinguished from Centella asiatica (also sometimes called Brahmi) by its thick, paddle-shaped opposite succulent leaves rather than kidney-shaped crenate leaves.',
    activeCompounds: [
      {
        name: 'Bacosides A & B',
        chemicalClass: 'Dammarane-type triterpenoid saponins',
        notes: 'Standardized to 20–55% in clinical trials; modulate synaptic kinase signaling and acetylcholine esterase in vitro.',
      },
    ],
    traditionalUses: [
      {
        system: 'Ayurveda',
        use: 'Medhya rasayana traditionally prepared in medicated ghee (Brahmi Ghrita) for memory',
        context: 'Fat-based traditional vehicle aids lipophilic saponin absorption.',
      },
    ],
    evidenceBasedResearch: [
      {
        area: 'Information Processing Speed & Delayed Recall',
        summary:
          'Meta-analyses of 9 randomized trials (12+ weeks duration) report consistent small-to-moderate improvements in speed of attention and delayed word recall in healthy adults.',
        evidenceLevel: 'Moderate',
        citation: 'Journal of Ethnopharmacology, 2014; Kongkeaw et al.',
      },
    ],
    safetyPrecautions: [
      'Commonly causes mild gastrointestinal cramping, nausea, or increased stool frequency—especially when taken on an empty stomach.',
      'Theoretical cholinergic synergy with acetylcholinesterase inhibitors or anticholinergic medications.',
      'May raise thyroid hormone levels modestly in animal models; monitor in thyroid conditions.',
    ],
    evidenceLimitations:
      'Cognitive benefits typically require 8–12 weeks of continuous administration in trials; acute single-dose studies show minimal effect.',
    references: [
      'Kongkeaw C et al. Meta-analysis of randomized controlled trials on cognitive effects of Bacopa monnieri extract. J Ethnopharmacol. 2014.',
    ],
  },
];
