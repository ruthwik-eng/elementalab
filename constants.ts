import { ElementCategory, ElementData } from './types';

export const CATEGORY_COLORS: Record<ElementCategory, string> = {
  'Alkali Metal': '#FF6B6B',
  'Alkaline Earth Metal': '#FFB86B',
  'Transition Metal': '#FFD166',
  'Post-transition Metal': '#E0AFA0',
  'Metalloid': '#9EE493',
  'Reactive Nonmetal': '#6ECFF6',
  'Halogen': '#7FFFD4',
  'Noble Gas': '#C3B5FF',
  'Lanthanide': '#FFACE0',
  'Actinide': '#FFC9A3',
  'Unknown': '#D3D3D3',
};

export const ALL_ELEMENTS: ElementData[] = [
  // Period 1
  {
    atomicNumber: 1, symbol: "H", name: "Hydrogen", atomicMass: 1.008, period: 1, group: 1, block: "s", category: "Reactive Nonmetal", stateAtSTP: "gas", metallicity: "nonmetal", electronegativity: 2.20, oxidationStates: [1, -1], electronConfiguration: "1s1", density: 0.00008988, meltingPointK: 14.01, boilingPointK: 20.28, atomicRadius: 53, ionizationEnergy: 13.60,
    discovered: { year: "1766", discoverer: "Henry Cavendish", etymology: "Greek 'hydro' + 'genes'" }, natural: true, commonIsotopes: ["1H", "2H"], uses: ["Fuel", "Ammonia production"], mnemonic: "H is for Head of the table, lightly floating."
  },
  {
    atomicNumber: 2, symbol: "He", name: "Helium", atomicMass: 4.0026, period: 1, group: 18, block: "s", category: "Noble Gas", stateAtSTP: "gas", metallicity: "nonmetal", electronegativity: null, oxidationStates: [], electronConfiguration: "1s2", density: 0.0001786, meltingPointK: 0.95, boilingPointK: 4.22, atomicRadius: 31, ionizationEnergy: 24.59,
    discovered: { year: "1868", discoverer: "Lockyer & Janssen", etymology: "Greek 'helios' (sun)" }, natural: true, commonIsotopes: ["4He", "3He"], uses: ["Balloons", "Cryogenics", "Welding"], mnemonic: "He laughs 'He He' while floating away."
  },
  // Period 2
  {
    atomicNumber: 3, symbol: "Li", name: "Lithium", atomicMass: 6.94, period: 2, group: 1, block: "s", category: "Alkali Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 0.98, oxidationStates: [1], electronConfiguration: "[He] 2s1", density: 0.534, meltingPointK: 453.65, boilingPointK: 1615, atomicRadius: 167, ionizationEnergy: 5.39,
    discovered: { year: "1817", discoverer: "Arfvedson" }, natural: true, commonIsotopes: ["7Li"], uses: ["Batteries", "Medication"], mnemonic: "Lit batteries keep going."
  },
  {
    atomicNumber: 4, symbol: "Be", name: "Beryllium", atomicMass: 9.0122, period: 2, group: 2, block: "s", category: "Alkaline Earth Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.57, oxidationStates: [2], electronConfiguration: "[He] 2s2", density: 1.85, meltingPointK: 1560, boilingPointK: 2742, atomicRadius: 112, ionizationEnergy: 9.32,
    discovered: { year: "1798", discoverer: "Vauquelin" }, natural: true, commonIsotopes: ["9Be"], uses: ["Aerospace", "X-ray windows"], mnemonic: "Be careful, it's toxic."
  },
  {
    atomicNumber: 5, symbol: "B", name: "Boron", atomicMass: 10.81, period: 2, group: 13, block: "p", category: "Metalloid", stateAtSTP: "solid", metallicity: "metalloid", electronegativity: 2.04, oxidationStates: [3], electronConfiguration: "[He] 2s2 2p1", density: 2.34, meltingPointK: 2349, boilingPointK: 4200, atomicRadius: 87, ionizationEnergy: 8.30,
    discovered: { year: "1808", discoverer: "Gay-Lussac" }, natural: true, commonIsotopes: ["11B"], uses: ["Glass", "Detergents"], mnemonic: "Boring Boron makes tough glass."
  },
  {
    atomicNumber: 6, symbol: "C", name: "Carbon", atomicMass: 12.011, period: 2, group: 14, block: "p", category: "Reactive Nonmetal", stateAtSTP: "solid", metallicity: "nonmetal", electronegativity: 2.55, oxidationStates: [4, 2, -4], electronConfiguration: "[He] 2s2 2p2", density: 2.267, meltingPointK: 3800, boilingPointK: 4300, atomicRadius: 67, ionizationEnergy: 11.26,
    discovered: { year: "Ancient", discoverer: "Unknown" }, natural: true, commonIsotopes: ["12C", "13C", "14C"], uses: ["Life", "Steel", "Filters"], mnemonic: "Carbon copies of life forms."
  },
  {
    atomicNumber: 7, symbol: "N", name: "Nitrogen", atomicMass: 14.007, period: 2, group: 15, block: "p", category: "Reactive Nonmetal", stateAtSTP: "gas", metallicity: "nonmetal", electronegativity: 3.04, oxidationStates: [5, 4, 3, 2, 1, -1, -2, -3], electronConfiguration: "[He] 2s2 2p3", density: 0.00125, meltingPointK: 63.15, boilingPointK: 77.36, atomicRadius: 56, ionizationEnergy: 14.53,
    discovered: { year: "1772", discoverer: "Rutherford" }, natural: true, commonIsotopes: ["14N"], uses: ["Fertilizers", "Cooling"], mnemonic: "No Life without Nitrogen."
  },
  {
    atomicNumber: 8, symbol: "O", name: "Oxygen", atomicMass: 15.999, period: 2, group: 16, block: "p", category: "Reactive Nonmetal", stateAtSTP: "gas", metallicity: "nonmetal", electronegativity: 3.44, oxidationStates: [-2], electronConfiguration: "[He] 2s2 2p4", density: 0.001429, meltingPointK: 54.36, boilingPointK: 90.20, atomicRadius: 48, ionizationEnergy: 13.62,
    discovered: { year: "1774", discoverer: "Priestley" }, natural: true, commonIsotopes: ["16O"], uses: ["Breathing", "Steel"], mnemonic: "O, I need to breathe."
  },
  {
    atomicNumber: 9, symbol: "F", name: "Fluorine", atomicMass: 18.998, period: 2, group: 17, block: "p", category: "Halogen", stateAtSTP: "gas", metallicity: "nonmetal", electronegativity: 3.98, oxidationStates: [-1], electronConfiguration: "[He] 2s2 2p5", density: 0.001696, meltingPointK: 53.53, boilingPointK: 85.03, atomicRadius: 42, ionizationEnergy: 17.42,
    discovered: { year: "1886", discoverer: "Moissan" }, natural: true, commonIsotopes: ["19F"], uses: ["Toothpaste", "Teflon"], mnemonic: "Fights cavities furiously."
  },
  {
    atomicNumber: 10, symbol: "Ne", name: "Neon", atomicMass: 20.180, period: 2, group: 18, block: "p", category: "Noble Gas", stateAtSTP: "gas", metallicity: "nonmetal", electronegativity: null, oxidationStates: [], electronConfiguration: "[He] 2s2 2p6", density: 0.0009, meltingPointK: 24.56, boilingPointK: 27.07, atomicRadius: 38, ionizationEnergy: 21.56,
    discovered: { year: "1898", discoverer: "Ramsay" }, natural: true, commonIsotopes: ["20Ne"], uses: ["Lights", "Lasers"], mnemonic: "New lights for the night."
  },
  // Period 3
  {
    atomicNumber: 11, symbol: "Na", name: "Sodium", atomicMass: 22.990, period: 3, group: 1, block: "s", category: "Alkali Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 0.93, oxidationStates: [1], electronConfiguration: "[Ne] 3s1", density: 0.968, meltingPointK: 370.87, boilingPointK: 1156, atomicRadius: 190, ionizationEnergy: 5.14,
    discovered: { year: "1807", discoverer: "Davy" }, natural: true, commonIsotopes: ["23Na"], uses: ["Salt", "Streetlights"], mnemonic: "Na, I don't want any salt."
  },
  {
    atomicNumber: 12, symbol: "Mg", name: "Magnesium", atomicMass: 24.305, period: 3, group: 2, block: "s", category: "Alkaline Earth Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.31, oxidationStates: [2], electronConfiguration: "[Ne] 3s2", density: 1.738, meltingPointK: 923, boilingPointK: 1363, atomicRadius: 145, ionizationEnergy: 7.65,
    discovered: { year: "1808", discoverer: "Davy" }, natural: true, commonIsotopes: ["24Mg"], uses: ["Alloys", "Flares"], mnemonic: "Mg? My goodness it burns bright."
  },
  {
    atomicNumber: 13, symbol: "Al", name: "Aluminium", atomicMass: 26.982, period: 3, group: 13, block: "p", category: "Post-transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.61, oxidationStates: [3], electronConfiguration: "[Ne] 3s2 3p1", density: 2.70, meltingPointK: 933.47, boilingPointK: 2792, atomicRadius: 118, ionizationEnergy: 5.99,
    discovered: { year: "1825", discoverer: "Oersted" }, natural: true, commonIsotopes: ["27Al"], uses: ["Cans", "Aircraft"], mnemonic: "All cans are made of Al."
  },
  {
    atomicNumber: 14, symbol: "Si", name: "Silicon", atomicMass: 28.085, period: 3, group: 14, block: "p", category: "Metalloid", stateAtSTP: "solid", metallicity: "metalloid", electronegativity: 1.90, oxidationStates: [4, -4], electronConfiguration: "[Ne] 3s2 3p2", density: 2.329, meltingPointK: 1687, boilingPointK: 3538, atomicRadius: 111, ionizationEnergy: 8.15,
    discovered: { year: "1824", discoverer: "Berzelius" }, natural: true, commonIsotopes: ["28Si"], uses: ["Electronics", "Glass"], mnemonic: "Silly computer chips."
  },
  {
    atomicNumber: 15, symbol: "P", name: "Phosphorus", atomicMass: 30.974, period: 3, group: 15, block: "p", category: "Reactive Nonmetal", stateAtSTP: "solid", metallicity: "nonmetal", electronegativity: 2.19, oxidationStates: [5, 3, -3], electronConfiguration: "[Ne] 3s2 3p3", density: 1.823, meltingPointK: 317.30, boilingPointK: 550, atomicRadius: 98, ionizationEnergy: 10.49,
    discovered: { year: "1669", discoverer: "Brand" }, natural: true, commonIsotopes: ["31P"], uses: ["Matches", "Fertilizer"], mnemonic: "P is for Phire (Fire)."
  },
  {
    atomicNumber: 16, symbol: "S", name: "Sulfur", atomicMass: 32.06, period: 3, group: 16, block: "p", category: "Reactive Nonmetal", stateAtSTP: "solid", metallicity: "nonmetal", electronegativity: 2.58, oxidationStates: [6, 4, 2, -2], electronConfiguration: "[Ne] 3s2 3p4", density: 2.07, meltingPointK: 388.36, boilingPointK: 717.8, atomicRadius: 88, ionizationEnergy: 10.36,
    discovered: { year: "Ancient", discoverer: "Unknown" }, natural: true, commonIsotopes: ["32S"], uses: ["Acid", "Gunpowder"], mnemonic: "Smells like rotten eggs."
  },
  {
    atomicNumber: 17, symbol: "Cl", name: "Chlorine", atomicMass: 35.45, period: 3, group: 17, block: "p", category: "Halogen", stateAtSTP: "gas", metallicity: "nonmetal", electronegativity: 3.16, oxidationStates: [7, 5, 1, -1], electronConfiguration: "[Ne] 3s2 3p5", density: 0.0032, meltingPointK: 171.6, boilingPointK: 239.11, atomicRadius: 79, ionizationEnergy: 12.97,
    discovered: { year: "1774", discoverer: "Scheele" }, natural: true, commonIsotopes: ["35Cl", "37Cl"], uses: ["Bleach", "Disinfection"], mnemonic: "Clean with Chlorine."
  },
  {
    atomicNumber: 18, symbol: "Ar", name: "Argon", atomicMass: 39.948, period: 3, group: 18, block: "p", category: "Noble Gas", stateAtSTP: "gas", metallicity: "nonmetal", electronegativity: null, oxidationStates: [], electronConfiguration: "[Ne] 3s2 3p6", density: 0.00178, meltingPointK: 83.8, boilingPointK: 87.3, atomicRadius: 71, ionizationEnergy: 15.76,
    discovered: { year: "1894", discoverer: "Ramsay & Rayleigh" }, natural: true, commonIsotopes: ["40Ar"], uses: ["Lightbulbs", "Welding"], mnemonic: "Ar? Are gone?"
  },
  // Period 4
  {
    atomicNumber: 19, symbol: "K", name: "Potassium", atomicMass: 39.098, period: 4, group: 1, block: "s", category: "Alkali Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 0.82, oxidationStates: [1], electronConfiguration: "[Ar] 4s1", density: 0.89, meltingPointK: 336.53, boilingPointK: 1032, atomicRadius: 243, ionizationEnergy: 4.34,
    discovered: { year: "1807", discoverer: "Davy" }, natural: true, commonIsotopes: ["39K"], uses: ["Fertilizer", "Bananas"], mnemonic: "K, I need a banana."
  },
  {
    atomicNumber: 20, symbol: "Ca", name: "Calcium", atomicMass: 40.078, period: 4, group: 2, block: "s", category: "Alkaline Earth Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.00, oxidationStates: [2], electronConfiguration: "[Ar] 4s2", density: 1.55, meltingPointK: 1115, boilingPointK: 1757, atomicRadius: 194, ionizationEnergy: 6.11,
    discovered: { year: "1808", discoverer: "Davy" }, natural: true, commonIsotopes: ["40Ca"], uses: ["Bones", "Cement"], mnemonic: "Calculated for strong bones."
  },
  {
    atomicNumber: 21, symbol: "Sc", name: "Scandium", atomicMass: 44.956, period: 4, group: 3, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.36, oxidationStates: [3], electronConfiguration: "[Ar] 3d1 4s2", density: 2.985, meltingPointK: 1814, boilingPointK: 3109, atomicRadius: 184, ionizationEnergy: 6.56,
    discovered: { year: "1879", discoverer: "Nilson" }, natural: true, commonIsotopes: ["45Sc"], uses: ["Alloys", "Lights"], mnemonic: "Scan the room."
  },
  {
    atomicNumber: 22, symbol: "Ti", name: "Titanium", atomicMass: 47.867, period: 4, group: 4, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.54, oxidationStates: [4, 3], electronConfiguration: "[Ar] 3d2 4s2", density: 4.506, meltingPointK: 1941, boilingPointK: 3560, atomicRadius: 176, ionizationEnergy: 6.82,
    discovered: { year: "1791", discoverer: "Gregor" }, natural: true, commonIsotopes: ["48Ti"], uses: ["Aerospace", "Implants"], mnemonic: "Titans are strong."
  },
  {
    atomicNumber: 23, symbol: "V", name: "Vanadium", atomicMass: 50.942, period: 4, group: 5, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.63, oxidationStates: [5, 4, 3, 2], electronConfiguration: "[Ar] 3d3 4s2", density: 6.11, meltingPointK: 2183, boilingPointK: 3680, atomicRadius: 171, ionizationEnergy: 6.74,
    discovered: { year: "1801", discoverer: "del Rio" }, natural: true, commonIsotopes: ["51V"], uses: ["Steel", "Springs"], mnemonic: "Van drives fast."
  },
  {
    atomicNumber: 24, symbol: "Cr", name: "Chromium", atomicMass: 51.996, period: 4, group: 6, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.66, oxidationStates: [6, 3, 2], electronConfiguration: "[Ar] 3d5 4s1", density: 7.19, meltingPointK: 2180, boilingPointK: 2944, atomicRadius: 166, ionizationEnergy: 6.77,
    discovered: { year: "1797", discoverer: "Vauquelin" }, natural: true, commonIsotopes: ["52Cr"], uses: ["Plating", "Stainless Steel"], mnemonic: "Shiny Chrome."
  },
  {
    atomicNumber: 25, symbol: "Mn", name: "Manganese", atomicMass: 54.938, period: 4, group: 7, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.55, oxidationStates: [7, 4, 2], electronConfiguration: "[Ar] 3d5 4s2", density: 7.21, meltingPointK: 1519, boilingPointK: 2334, atomicRadius: 161, ionizationEnergy: 7.43,
    discovered: { year: "1774", discoverer: "Gahn" }, natural: true, commonIsotopes: ["55Mn"], uses: ["Steel", "Batteries"], mnemonic: "Manage the steel."
  },
  {
    atomicNumber: 26, symbol: "Fe", name: "Iron", atomicMass: 55.845, period: 4, group: 8, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.83, oxidationStates: [3, 2], electronConfiguration: "[Ar] 3d6 4s2", density: 7.874, meltingPointK: 1811, boilingPointK: 3134, atomicRadius: 156, ionizationEnergy: 7.90,
    discovered: { year: "Ancient", discoverer: "Unknown" }, natural: true, commonIsotopes: ["56Fe"], uses: ["Construction", "Blood"], mnemonic: "Fe-male, iron man."
  },
  {
    atomicNumber: 27, symbol: "Co", name: "Cobalt", atomicMass: 58.933, period: 4, group: 9, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.88, oxidationStates: [3, 2], electronConfiguration: "[Ar] 3d7 4s2", density: 8.90, meltingPointK: 1768, boilingPointK: 3200, atomicRadius: 152, ionizationEnergy: 7.88,
    discovered: { year: "1735", discoverer: "Brandt" }, natural: true, commonIsotopes: ["59Co"], uses: ["Magnets", "Blue Glass"], mnemonic: "Cool cobalt blue."
  },
  {
    atomicNumber: 28, symbol: "Ni", name: "Nickel", atomicMass: 58.693, period: 4, group: 10, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.91, oxidationStates: [2, 3], electronConfiguration: "[Ar] 3d8 4s2", density: 8.908, meltingPointK: 1728, boilingPointK: 3186, atomicRadius: 149, ionizationEnergy: 7.64,
    discovered: { year: "1751", discoverer: "Cronstedt" }, natural: true, commonIsotopes: ["58Ni"], uses: ["Coins", "Stainless Steel"], mnemonic: "Not worth a nickel."
  },
  {
    atomicNumber: 29, symbol: "Cu", name: "Copper", atomicMass: 63.546, period: 4, group: 11, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.90, oxidationStates: [2, 1], electronConfiguration: "[Ar] 3d10 4s1", density: 8.96, meltingPointK: 1357.77, boilingPointK: 2835, atomicRadius: 145, ionizationEnergy: 7.73,
    discovered: { year: "Ancient", discoverer: "Unknown" }, natural: true, commonIsotopes: ["63Cu"], uses: ["Wiring", "Pipes"], mnemonic: "Cu later, copper."
  },
  {
    atomicNumber: 30, symbol: "Zn", name: "Zinc", atomicMass: 65.38, period: 4, group: 12, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.65, oxidationStates: [2], electronConfiguration: "[Ar] 3d10 4s2", density: 7.14, meltingPointK: 692.68, boilingPointK: 1180, atomicRadius: 142, ionizationEnergy: 9.39,
    discovered: { year: "Ancient", discoverer: "Unknown" }, natural: true, commonIsotopes: ["64Zn"], uses: ["Galvanizing", "Brass"], mnemonic: "Zinc sinks."
  },
  {
    atomicNumber: 31, symbol: "Ga", name: "Gallium", atomicMass: 69.723, period: 4, group: 13, block: "p", category: "Post-transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.81, oxidationStates: [3], electronConfiguration: "[Ar] 3d10 4s2 4p1", density: 5.91, meltingPointK: 302.91, boilingPointK: 2477, atomicRadius: 136, ionizationEnergy: 6.00,
    discovered: { year: "1875", discoverer: "Lecoq de Boisbaudran" }, natural: true, commonIsotopes: ["69Ga"], uses: ["LEDs", "Semiconductors"], mnemonic: "Gal melts in hand."
  },
  {
    atomicNumber: 32, symbol: "Ge", name: "Germanium", atomicMass: 72.63, period: 4, group: 14, block: "p", category: "Metalloid", stateAtSTP: "solid", metallicity: "metalloid", electronegativity: 2.01, oxidationStates: [4], electronConfiguration: "[Ar] 3d10 4s2 4p2", density: 5.323, meltingPointK: 1211.40, boilingPointK: 3106, atomicRadius: 125, ionizationEnergy: 7.90,
    discovered: { year: "1886", discoverer: "Winkler" }, natural: true, commonIsotopes: ["74Ge"], uses: ["Fiber Optics", "Infrared"], mnemonic: "Germs are small like transistors."
  },
  {
    atomicNumber: 33, symbol: "As", name: "Arsenic", atomicMass: 74.922, period: 4, group: 15, block: "p", category: "Metalloid", stateAtSTP: "solid", metallicity: "metalloid", electronegativity: 2.18, oxidationStates: [5, 3, -3], electronConfiguration: "[Ar] 3d10 4s2 4p3", density: 5.727, meltingPointK: 1090, boilingPointK: 887, atomicRadius: 114, ionizationEnergy: 9.79,
    discovered: { year: "Ancient", discoverer: "Unknown" }, natural: true, commonIsotopes: ["75As"], uses: ["Poison", "Semiconductors"], mnemonic: "As if it's not poison."
  },
  {
    atomicNumber: 34, symbol: "Se", name: "Selenium", atomicMass: 78.96, period: 4, group: 16, block: "p", category: "Reactive Nonmetal", stateAtSTP: "solid", metallicity: "nonmetal", electronegativity: 2.55, oxidationStates: [6, 4, -2], electronConfiguration: "[Ar] 3d10 4s2 4p4", density: 4.81, meltingPointK: 494, boilingPointK: 958, atomicRadius: 103, ionizationEnergy: 9.75,
    discovered: { year: "1817", discoverer: "Berzelius" }, natural: true, commonIsotopes: ["80Se"], uses: ["Glass", "Pigments"], mnemonic: "Selena is a star (photocopiers)."
  },
  {
    atomicNumber: 35, symbol: "Br", name: "Bromine", atomicMass: 79.904, period: 4, group: 17, block: "p", category: "Halogen", stateAtSTP: "liquid", metallicity: "nonmetal", electronegativity: 2.96, oxidationStates: [5, 1, -1], electronConfiguration: "[Ar] 3d10 4s2 4p5", density: 3.1028, meltingPointK: 265.8, boilingPointK: 332.0, atomicRadius: 94, ionizationEnergy: 11.81,
    discovered: { year: "1826", discoverer: "Balard" }, natural: true, commonIsotopes: ["79Br"], uses: ["Flame retardants", "Photography"], mnemonic: "Bro, it's liquid."
  },
  {
    atomicNumber: 36, symbol: "Kr", name: "Krypton", atomicMass: 83.798, period: 4, group: 18, block: "p", category: "Noble Gas", stateAtSTP: "gas", metallicity: "nonmetal", electronegativity: 3.00, oxidationStates: [2], electronConfiguration: "[Ar] 3d10 4s2 4p6", density: 0.0037, meltingPointK: 115.79, boilingPointK: 119.93, atomicRadius: 88, ionizationEnergy: 14.00,
    discovered: { year: "1898", discoverer: "Ramsay & Travers" }, natural: true, commonIsotopes: ["84Kr"], uses: ["Lighting", "Lasers"], mnemonic: "Superman hates it."
  },
  // Period 5
  {
    atomicNumber: 37, symbol: "Rb", name: "Rubidium", atomicMass: 85.468, period: 5, group: 1, block: "s", category: "Alkali Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 0.82, oxidationStates: [1], electronConfiguration: "[Kr] 5s1", density: 1.532, meltingPointK: 312.46, boilingPointK: 961, atomicRadius: 265, ionizationEnergy: 4.18,
    discovered: { year: "1861", discoverer: "Bunsen & Kirchhoff" }, natural: true, commonIsotopes: ["85Rb"], uses: ["GPS", "Vacuum tubes"], mnemonic: "Ruby red flame."
  },
  {
    atomicNumber: 38, symbol: "Sr", name: "Strontium", atomicMass: 87.62, period: 5, group: 2, block: "s", category: "Alkaline Earth Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 0.95, oxidationStates: [2], electronConfiguration: "[Kr] 5s2", density: 2.64, meltingPointK: 1050, boilingPointK: 1655, atomicRadius: 219, ionizationEnergy: 5.70,
    discovered: { year: "1790", discoverer: "Crawford" }, natural: true, commonIsotopes: ["88Sr"], uses: ["Fireworks", "Glow paint"], mnemonic: "Strong red fireworks."
  },
  {
    atomicNumber: 39, symbol: "Y", name: "Yttrium", atomicMass: 88.906, period: 5, group: 3, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.22, oxidationStates: [3], electronConfiguration: "[Kr] 4d1 5s2", density: 4.472, meltingPointK: 1799, boilingPointK: 3609, atomicRadius: 212, ionizationEnergy: 6.22,
    discovered: { year: "1794", discoverer: "Gadolin" }, natural: true, commonIsotopes: ["89Y"], uses: ["LEDs", "Superconductors"], mnemonic: "Y not use it?"
  },
  {
    atomicNumber: 40, symbol: "Zr", name: "Zirconium", atomicMass: 91.224, period: 5, group: 4, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.33, oxidationStates: [4], electronConfiguration: "[Kr] 4d2 5s2", density: 6.52, meltingPointK: 2128, boilingPointK: 4682, atomicRadius: 206, ionizationEnergy: 6.63,
    discovered: { year: "1789", discoverer: "Klaproth" }, natural: true, commonIsotopes: ["90Zr"], uses: ["Nuclear reactors", "Gems"], mnemonic: "Zircon gems."
  },
  {
    atomicNumber: 41, symbol: "Nb", name: "Niobium", atomicMass: 92.906, period: 5, group: 5, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.6, oxidationStates: [5, 3], electronConfiguration: "[Kr] 4d4 5s1", density: 8.57, meltingPointK: 2750, boilingPointK: 5017, atomicRadius: 198, ionizationEnergy: 6.76,
    discovered: { year: "1801", discoverer: "Hatchett" }, natural: true, commonIsotopes: ["93Nb"], uses: ["Steel", "Superconductors"], mnemonic: "New bio-implants."
  },
  {
    atomicNumber: 42, symbol: "Mo", name: "Molybdenum", atomicMass: 95.95, period: 5, group: 6, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 2.16, oxidationStates: [6], electronConfiguration: "[Kr] 4d5 5s1", density: 10.28, meltingPointK: 2896, boilingPointK: 4912, atomicRadius: 190, ionizationEnergy: 7.09,
    discovered: { year: "1778", discoverer: "Scheele" }, natural: true, commonIsotopes: ["98Mo"], uses: ["Steel", "Lubricants"], mnemonic: "Molly B. Denim."
  },
  {
    atomicNumber: 43, symbol: "Tc", name: "Technetium", atomicMass: 98, period: 5, group: 7, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.9, oxidationStates: [7, 4], electronConfiguration: "[Kr] 4d5 5s2", density: 11, meltingPointK: 2430, boilingPointK: 4538, atomicRadius: 183, ionizationEnergy: 7.28,
    discovered: { year: "1937", discoverer: "Perrier & Segre" }, natural: false, commonIsotopes: ["99Tc"], uses: ["Medical imaging"], mnemonic: "Technically artificial."
  },
  {
    atomicNumber: 44, symbol: "Ru", name: "Ruthenium", atomicMass: 101.07, period: 5, group: 8, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 2.2, oxidationStates: [8, 6, 4, 3], electronConfiguration: "[Kr] 4d7 5s1", density: 12.45, meltingPointK: 2607, boilingPointK: 4423, atomicRadius: 178, ionizationEnergy: 7.36,
    discovered: { year: "1844", discoverer: "Klaus" }, natural: true, commonIsotopes: ["102Ru"], uses: ["Electronics", "Catalysts"], mnemonic: "Ruthless efficiency."
  },
  {
    atomicNumber: 45, symbol: "Rh", name: "Rhodium", atomicMass: 102.91, period: 5, group: 9, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 2.28, oxidationStates: [3], electronConfiguration: "[Kr] 4d8 5s1", density: 12.41, meltingPointK: 2237, boilingPointK: 3968, atomicRadius: 173, ionizationEnergy: 7.46,
    discovered: { year: "1803", discoverer: "Wollaston" }, natural: true, commonIsotopes: ["103Rh"], uses: ["Catalytic converters", "Plating"], mnemonic: "Road to clean air."
  },
  {
    atomicNumber: 46, symbol: "Pd", name: "Palladium", atomicMass: 106.42, period: 5, group: 10, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 2.20, oxidationStates: [2, 4], electronConfiguration: "[Kr] 4d10", density: 12.023, meltingPointK: 1828.05, boilingPointK: 3236, atomicRadius: 169, ionizationEnergy: 8.34,
    discovered: { year: "1803", discoverer: "Wollaston" }, natural: true, commonIsotopes: ["106Pd"], uses: ["Catalytic converters", "Electronics"], mnemonic: "Palace of catalysts."
  },
  {
    atomicNumber: 47, symbol: "Ag", name: "Silver", atomicMass: 107.87, period: 5, group: 11, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.93, oxidationStates: [1], electronConfiguration: "[Kr] 4d10 5s1", density: 10.49, meltingPointK: 1234.93, boilingPointK: 2435, atomicRadius: 165, ionizationEnergy: 7.58,
    discovered: { year: "Ancient", discoverer: "Unknown" }, natural: true, commonIsotopes: ["107Ag"], uses: ["Jewelry", "Conductors"], mnemonic: "Aging gracefully."
  },
  {
    atomicNumber: 48, symbol: "Cd", name: "Cadmium", atomicMass: 112.41, period: 5, group: 12, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.69, oxidationStates: [2], electronConfiguration: "[Kr] 4d10 5s2", density: 8.65, meltingPointK: 594.22, boilingPointK: 1040, atomicRadius: 161, ionizationEnergy: 8.99,
    discovered: { year: "1817", discoverer: "Stromeyer" }, natural: true, commonIsotopes: ["114Cd"], uses: ["Batteries", "Pigments"], mnemonic: "Cadbury eggs are toxic if Cd."
  },
  {
    atomicNumber: 49, symbol: "In", name: "Indium", atomicMass: 114.82, period: 5, group: 13, block: "p", category: "Post-transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.78, oxidationStates: [3], electronConfiguration: "[Kr] 4d10 5s2 5p1", density: 7.31, meltingPointK: 429.75, boilingPointK: 2345, atomicRadius: 156, ionizationEnergy: 5.79,
    discovered: { year: "1863", discoverer: "Reich & Richter" }, natural: true, commonIsotopes: ["115In"], uses: ["Touchscreens", "Solders"], mnemonic: "Indigo blue spectrum."
  },
  {
    atomicNumber: 50, symbol: "Sn", name: "Tin", atomicMass: 118.71, period: 5, group: 14, block: "p", category: "Post-transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.96, oxidationStates: [4, 2], electronConfiguration: "[Kr] 4d10 5s2 5p2", density: 7.31, meltingPointK: 505.08, boilingPointK: 2875, atomicRadius: 145, ionizationEnergy: 7.34,
    discovered: { year: "Ancient", discoverer: "Unknown" }, natural: true, commonIsotopes: ["120Sn"], uses: ["Cans", "Solder"], mnemonic: "Stannous fluoride."
  },
  {
    atomicNumber: 51, symbol: "Sb", name: "Antimony", atomicMass: 121.76, period: 5, group: 15, block: "p", category: "Metalloid", stateAtSTP: "solid", metallicity: "metalloid", electronegativity: 2.05, oxidationStates: [5, 3, -3], electronConfiguration: "[Kr] 4d10 5s2 5p3", density: 6.697, meltingPointK: 903.78, boilingPointK: 1860, atomicRadius: 133, ionizationEnergy: 8.61,
    discovered: { year: "Ancient", discoverer: "Unknown" }, natural: true, commonIsotopes: ["121Sb"], uses: ["Flame retardants", "Batteries"], mnemonic: "Anti-money?"
  },
  {
    atomicNumber: 52, symbol: "Te", name: "Tellurium", atomicMass: 127.60, period: 5, group: 16, block: "p", category: "Metalloid", stateAtSTP: "solid", metallicity: "metalloid", electronegativity: 2.1, oxidationStates: [4, -2], electronConfiguration: "[Kr] 4d10 5s2 5p4", density: 6.24, meltingPointK: 722.66, boilingPointK: 1261, atomicRadius: 123, ionizationEnergy: 9.01,
    discovered: { year: "1782", discoverer: "von Reichenstein" }, natural: true, commonIsotopes: ["130Te"], uses: ["Alloys", "Solar panels"], mnemonic: "Tell your friends."
  },
  {
    atomicNumber: 53, symbol: "I", name: "Iodine", atomicMass: 126.90, period: 5, group: 17, block: "p", category: "Halogen", stateAtSTP: "solid", metallicity: "nonmetal", electronegativity: 2.66, oxidationStates: [7, 5, 1, -1], electronConfiguration: "[Kr] 4d10 5s2 5p5", density: 4.933, meltingPointK: 386.85, boilingPointK: 457.4, atomicRadius: 115, ionizationEnergy: 10.45,
    discovered: { year: "1811", discoverer: "Courtois" }, natural: true, commonIsotopes: ["127I"], uses: ["Disinfectant", "Nutrition"], mnemonic: "I dine alone."
  },
  {
    atomicNumber: 54, symbol: "Xe", name: "Xenon", atomicMass: 131.29, period: 5, group: 18, block: "p", category: "Noble Gas", stateAtSTP: "gas", metallicity: "nonmetal", electronegativity: 2.60, oxidationStates: [0], electronConfiguration: "[Kr] 4d10 5s2 5p6", density: 0.0059, meltingPointK: 161.4, boilingPointK: 165.0, atomicRadius: 108, ionizationEnergy: 12.13,
    discovered: { year: "1898", discoverer: "Ramsay & Travers" }, natural: true, commonIsotopes: ["132Xe"], uses: ["Lights", "Anesthetics"], mnemonic: "Xenophobic gas."
  },
  // Period 6
  {
    atomicNumber: 55, symbol: "Cs", name: "Cesium", atomicMass: 132.91, period: 6, group: 1, block: "s", category: "Alkali Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 0.79, oxidationStates: [1], electronConfiguration: "[Xe] 6s1", density: 1.879, meltingPointK: 301.59, boilingPointK: 944, atomicRadius: 298, ionizationEnergy: 3.89,
    discovered: { year: "1860", discoverer: "Bunsen & Kirchhoff" }, natural: true, commonIsotopes: ["133Cs"], uses: ["Atomic clocks", "Drilling fluids"], mnemonic: "Seize the day (Cesium)."
  },
  {
    atomicNumber: 56, symbol: "Ba", name: "Barium", atomicMass: 137.33, period: 6, group: 2, block: "s", category: "Alkaline Earth Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 0.89, oxidationStates: [2], electronConfiguration: "[Xe] 6s2", density: 3.51, meltingPointK: 1000, boilingPointK: 2170, atomicRadius: 253, ionizationEnergy: 5.21,
    discovered: { year: "1808", discoverer: "Davy" }, natural: true, commonIsotopes: ["138Ba"], uses: ["Medical imaging", "Fireworks"], mnemonic: "Bury 'em."
  },
  // Lanthanides (57-71)
  {
    atomicNumber: 57, symbol: "La", name: "Lanthanum", atomicMass: 138.91, period: 6, group: 3, block: "f", category: "Lanthanide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.10, oxidationStates: [3], electronConfiguration: "[Xe] 5d1 6s2", density: 6.162, meltingPointK: 1193, boilingPointK: 3737, atomicRadius: 169, ionizationEnergy: 5.58,
    discovered: { year: "1839", discoverer: "Mosander" }, natural: true, commonIsotopes: ["139La"], uses: ["Hybrid car batteries", "Optics"], mnemonic: "Land of hanum."
  },
  {
    atomicNumber: 58, symbol: "Ce", name: "Cerium", atomicMass: 140.12, period: 6, group: 3, block: "f", category: "Lanthanide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.12, oxidationStates: [4, 3], electronConfiguration: "[Xe] 4f1 5d1 6s2", density: 6.770, meltingPointK: 1068, boilingPointK: 3716, atomicRadius: 169, ionizationEnergy: 5.54,
    discovered: { year: "1803", discoverer: "Berzelius" }, natural: true, commonIsotopes: ["140Ce"], uses: ["Catalysts", "Glass polishing"], mnemonic: "Serious Cerium."
  },
  {
    atomicNumber: 59, symbol: "Pr", name: "Praseodymium", atomicMass: 140.91, period: 6, group: 3, block: "f", category: "Lanthanide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.13, oxidationStates: [3], electronConfiguration: "[Xe] 4f3 6s2", density: 6.77, meltingPointK: 1208, boilingPointK: 3793, atomicRadius: 169, ionizationEnergy: 5.46,
    discovered: { year: "1885", discoverer: "von Welsbach" }, natural: true, commonIsotopes: ["141Pr"], uses: ["Magnets", "Goggles"], mnemonic: "Pray for green."
  },
  {
    atomicNumber: 60, symbol: "Nd", name: "Neodymium", atomicMass: 144.24, period: 6, group: 3, block: "f", category: "Lanthanide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.14, oxidationStates: [3], electronConfiguration: "[Xe] 4f4 6s2", density: 7.01, meltingPointK: 1297, boilingPointK: 3347, atomicRadius: 169, ionizationEnergy: 5.53,
    discovered: { year: "1885", discoverer: "von Welsbach" }, natural: true, commonIsotopes: ["142Nd"], uses: ["Magnets", "Lasers"], mnemonic: "Neo magnets."
  },
  {
    atomicNumber: 61, symbol: "Pm", name: "Promethium", atomicMass: 145, period: 6, group: 3, block: "f", category: "Lanthanide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.13, oxidationStates: [3], electronConfiguration: "[Xe] 4f5 6s2", density: 7.26, meltingPointK: 1315, boilingPointK: 3273, atomicRadius: 169, ionizationEnergy: 5.58,
    discovered: { year: "1945", discoverer: "Marinsky" }, natural: false, commonIsotopes: ["145Pm"], uses: ["Nuclear batteries", "Paint"], mnemonic: "Prometheus gave fire."
  },
  {
    atomicNumber: 62, symbol: "Sm", name: "Samarium", atomicMass: 150.36, period: 6, group: 3, block: "f", category: "Lanthanide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.17, oxidationStates: [3], electronConfiguration: "[Xe] 4f6 6s2", density: 7.52, meltingPointK: 1345, boilingPointK: 2067, atomicRadius: 169, ionizationEnergy: 5.64,
    discovered: { year: "1879", discoverer: "Lecoq de Boisbaudran" }, natural: true, commonIsotopes: ["152Sm"], uses: ["Magnets", "Nuclear control rods"], mnemonic: "Some are ium."
  },
  {
    atomicNumber: 63, symbol: "Eu", name: "Europium", atomicMass: 151.96, period: 6, group: 3, block: "f", category: "Lanthanide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.2, oxidationStates: [3, 2], electronConfiguration: "[Xe] 4f7 6s2", density: 5.244, meltingPointK: 1099, boilingPointK: 1802, atomicRadius: 169, ionizationEnergy: 5.67,
    discovered: { year: "1901", discoverer: "Demarcay" }, natural: true, commonIsotopes: ["153Eu"], uses: ["Phosphors", "Euro banknotes"], mnemonic: "Europe's element."
  },
  {
    atomicNumber: 64, symbol: "Gd", name: "Gadolinium", atomicMass: 157.25, period: 6, group: 3, block: "f", category: "Lanthanide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.20, oxidationStates: [3], electronConfiguration: "[Xe] 4f7 5d1 6s2", density: 7.90, meltingPointK: 1585, boilingPointK: 3546, atomicRadius: 169, ionizationEnergy: 6.15,
    discovered: { year: "1880", discoverer: "de Marignac" }, natural: true, commonIsotopes: ["158Gd"], uses: ["MRI contrast", "Shielding"], mnemonic: "Gad, that's magnetic."
  },
  {
    atomicNumber: 65, symbol: "Tb", name: "Terbium", atomicMass: 158.93, period: 6, group: 3, block: "f", category: "Lanthanide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.2, oxidationStates: [3, 4], electronConfiguration: "[Xe] 4f9 6s2", density: 8.23, meltingPointK: 1629, boilingPointK: 3503, atomicRadius: 169, ionizationEnergy: 5.86,
    discovered: { year: "1843", discoverer: "Mosander" }, natural: true, commonIsotopes: ["159Tb"], uses: ["Green phosphors", "Lasers"], mnemonic: "Terrible green glow."
  },
  {
    atomicNumber: 66, symbol: "Dy", name: "Dysprosium", atomicMass: 162.50, period: 6, group: 3, block: "f", category: "Lanthanide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.22, oxidationStates: [3], electronConfiguration: "[Xe] 4f10 6s2", density: 8.540, meltingPointK: 1680, boilingPointK: 2840, atomicRadius: 169, ionizationEnergy: 5.94,
    discovered: { year: "1886", discoverer: "Lecoq de Boisbaudran" }, natural: true, commonIsotopes: ["164Dy"], uses: ["Magnets", "Lasers"], mnemonic: "Hard to get at."
  },
  {
    atomicNumber: 67, symbol: "Ho", name: "Holmium", atomicMass: 164.93, period: 6, group: 3, block: "f", category: "Lanthanide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.23, oxidationStates: [3], electronConfiguration: "[Xe] 4f11 6s2", density: 8.79, meltingPointK: 1734, boilingPointK: 2993, atomicRadius: 169, ionizationEnergy: 6.02,
    discovered: { year: "1878", discoverer: "Soret" }, natural: true, commonIsotopes: ["165Ho"], uses: ["Magnets", "Lasers"], mnemonic: "Stockholm element."
  },
  {
    atomicNumber: 68, symbol: "Er", name: "Erbium", atomicMass: 167.26, period: 6, group: 3, block: "f", category: "Lanthanide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.24, oxidationStates: [3], electronConfiguration: "[Xe] 4f12 6s2", density: 9.066, meltingPointK: 1802, boilingPointK: 3141, atomicRadius: 169, ionizationEnergy: 6.10,
    discovered: { year: "1843", discoverer: "Mosander" }, natural: true, commonIsotopes: ["166Er"], uses: ["Fiber optics", "Lasers"], mnemonic: "Ytterby's child."
  },
  {
    atomicNumber: 69, symbol: "Tm", name: "Thulium", atomicMass: 168.93, period: 6, group: 3, block: "f", category: "Lanthanide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.25, oxidationStates: [3], electronConfiguration: "[Xe] 4f13 6s2", density: 9.32, meltingPointK: 1818, boilingPointK: 2223, atomicRadius: 169, ionizationEnergy: 6.18,
    discovered: { year: "1879", discoverer: "Cleve" }, natural: true, commonIsotopes: ["169Tm"], uses: ["X-ray machines", "Lasers"], mnemonic: "Thule (North)."
  },
  {
    atomicNumber: 70, symbol: "Yb", name: "Ytterbium", atomicMass: 173.05, period: 6, group: 3, block: "f", category: "Lanthanide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.1, oxidationStates: [3, 2], electronConfiguration: "[Xe] 4f14 6s2", density: 6.90, meltingPointK: 1097, boilingPointK: 1469, atomicRadius: 169, ionizationEnergy: 6.25,
    discovered: { year: "1878", discoverer: "Marignac" }, natural: true, commonIsotopes: ["174Yb"], uses: ["Lasers", "Steel"], mnemonic: "Ytterby again."
  },
  {
    atomicNumber: 71, symbol: "Lu", name: "Lutetium", atomicMass: 174.97, period: 6, group: 3, block: "f", category: "Lanthanide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.27, oxidationStates: [3], electronConfiguration: "[Xe] 4f14 5d1 6s2", density: 9.841, meltingPointK: 1925, boilingPointK: 3675, atomicRadius: 160, ionizationEnergy: 5.43,
    discovered: { year: "1907", discoverer: "Urbain" }, natural: true, commonIsotopes: ["175Lu"], uses: ["PET scans", "Refineries"], mnemonic: "Lutetia (Paris)."
  },
  // Back to Period 6 Main
  {
    atomicNumber: 72, symbol: "Hf", name: "Hafnium", atomicMass: 178.49, period: 6, group: 4, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.3, oxidationStates: [4], electronConfiguration: "[Xe] 4f14 5d2 6s2", density: 13.31, meltingPointK: 2506, boilingPointK: 4876, atomicRadius: 208, ionizationEnergy: 6.83,
    discovered: { year: "1923", discoverer: "Coster & Hevesy" }, natural: true, commonIsotopes: ["180Hf"], uses: ["Control rods", "Electrodes"], mnemonic: "Half-nium."
  },
  {
    atomicNumber: 73, symbol: "Ta", name: "Tantalum", atomicMass: 180.95, period: 6, group: 5, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.5, oxidationStates: [5], electronConfiguration: "[Xe] 4f14 5d3 6s2", density: 16.69, meltingPointK: 3290, boilingPointK: 5731, atomicRadius: 200, ionizationEnergy: 7.55,
    discovered: { year: "1802", discoverer: "Ekeberg" }, natural: true, commonIsotopes: ["181Ta"], uses: ["Capacitors", "Medical implants"], mnemonic: "Tantalizingly corrosion-proof."
  },
  {
    atomicNumber: 74, symbol: "W", name: "Tungsten", atomicMass: 183.84, period: 6, group: 6, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 2.36, oxidationStates: [6], electronConfiguration: "[Xe] 4f14 5d4 6s2", density: 19.25, meltingPointK: 3695, boilingPointK: 5828, atomicRadius: 193, ionizationEnergy: 7.86,
    discovered: { year: "1783", discoverer: "d'Elhuyar" }, natural: true, commonIsotopes: ["184W"], uses: ["Lightbulbs", "Rocket nozzles"], mnemonic: "Wolfram is tough."
  },
  {
    atomicNumber: 75, symbol: "Re", name: "Rhenium", atomicMass: 186.21, period: 6, group: 7, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.9, oxidationStates: [7, 4], electronConfiguration: "[Xe] 4f14 5d5 6s2", density: 21.02, meltingPointK: 3459, boilingPointK: 5869, atomicRadius: 188, ionizationEnergy: 7.83,
    discovered: { year: "1925", discoverer: "Noddack" }, natural: true, commonIsotopes: ["187Re"], uses: ["Jet engines", "Catalysts"], mnemonic: "Rhine river."
  },
  {
    atomicNumber: 76, symbol: "Os", name: "Osmium", atomicMass: 190.23, period: 6, group: 8, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 2.2, oxidationStates: [4], electronConfiguration: "[Xe] 4f14 5d6 6s2", density: 22.59, meltingPointK: 3306, boilingPointK: 5285, atomicRadius: 185, ionizationEnergy: 8.44,
    discovered: { year: "1803", discoverer: "Tennant" }, natural: true, commonIsotopes: ["192Os"], uses: ["Pen tips", "Contacts"], mnemonic: "The densest metal."
  },
  {
    atomicNumber: 77, symbol: "Ir", name: "Iridium", atomicMass: 192.22, period: 6, group: 9, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 2.20, oxidationStates: [4], electronConfiguration: "[Xe] 4f14 5d7 6s2", density: 22.56, meltingPointK: 2719, boilingPointK: 4701, atomicRadius: 180, ionizationEnergy: 8.97,
    discovered: { year: "1803", discoverer: "Tennant" }, natural: true, commonIsotopes: ["193Ir"], uses: ["Spark plugs", "Crucibles"], mnemonic: "Iris (Rainbow)."
  },
  {
    atomicNumber: 78, symbol: "Pt", name: "Platinum", atomicMass: 195.08, period: 6, group: 10, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 2.28, oxidationStates: [4, 2], electronConfiguration: "[Xe] 4f14 5d9 6s1", density: 21.45, meltingPointK: 2041.4, boilingPointK: 4098, atomicRadius: 177, ionizationEnergy: 9.00,
    discovered: { year: "1735", discoverer: "Ulloa" }, natural: true, commonIsotopes: ["195Pt"], uses: ["Catalysts", "Jewelry"], mnemonic: "Plata is silver, but better."
  },
  {
    atomicNumber: 79, symbol: "Au", name: "Gold", atomicMass: 196.97, period: 6, group: 11, block: "d", category: "Transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 2.54, oxidationStates: [3, 1], electronConfiguration: "[Xe] 4f14 5d10 6s1", density: 19.30, meltingPointK: 1337.33, boilingPointK: 3129, atomicRadius: 174, ionizationEnergy: 9.23,
    discovered: { year: "Ancient", discoverer: "Unknown" }, natural: true, commonIsotopes: ["197Au"], uses: ["Jewelry", "Electronics"], mnemonic: "Aurum? A U, give me that gold!"
  },
  {
    atomicNumber: 80, symbol: "Hg", name: "Mercury", atomicMass: 200.59, period: 6, group: 12, block: "d", category: "Transition Metal", stateAtSTP: "liquid", metallicity: "metal", electronegativity: 2.00, oxidationStates: [2, 1], electronConfiguration: "[Xe] 4f14 5d10 6s2", density: 13.534, meltingPointK: 234.32, boilingPointK: 629.88, atomicRadius: 171, ionizationEnergy: 10.44,
    discovered: { year: "Ancient", discoverer: "Unknown" }, natural: true, commonIsotopes: ["202Hg"], uses: ["Thermometers", "Lights"], mnemonic: "Hydrargyrum (Liquid Silver)."
  },
  {
    atomicNumber: 81, symbol: "Tl", name: "Thallium", atomicMass: 204.38, period: 6, group: 13, block: "p", category: "Post-transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.62, oxidationStates: [3, 1], electronConfiguration: "[Xe] 4f14 5d10 6s2 6p1", density: 11.85, meltingPointK: 577, boilingPointK: 1746, atomicRadius: 156, ionizationEnergy: 6.11,
    discovered: { year: "1861", discoverer: "Crookes" }, natural: true, commonIsotopes: ["205Tl"], uses: ["Electronics", "Glass"], mnemonic: "Thallos (Green Twig)."
  },
  {
    atomicNumber: 82, symbol: "Pb", name: "Lead", atomicMass: 207.2, period: 6, group: 14, block: "p", category: "Post-transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 2.33, oxidationStates: [4, 2], electronConfiguration: "[Xe] 4f14 5d10 6s2 6p2", density: 11.34, meltingPointK: 600.61, boilingPointK: 2022, atomicRadius: 154, ionizationEnergy: 7.42,
    discovered: { year: "Ancient", discoverer: "Unknown" }, natural: true, commonIsotopes: ["208Pb"], uses: ["Batteries", "Shielding"], mnemonic: "Plumbum pipes."
  },
  {
    atomicNumber: 83, symbol: "Bi", name: "Bismuth", atomicMass: 208.98, period: 6, group: 15, block: "p", category: "Post-transition Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 2.02, oxidationStates: [3, 5], electronConfiguration: "[Xe] 4f14 5d10 6s2 6p3", density: 9.78, meltingPointK: 544.7, boilingPointK: 1837, atomicRadius: 143, ionizationEnergy: 7.29,
    discovered: { year: "1753", discoverer: "Geoffroy" }, natural: true, commonIsotopes: ["209Bi"], uses: ["Cosmetics", "Medicine"], mnemonic: "Pepto-Bismol."
  },
  {
    atomicNumber: 84, symbol: "Po", name: "Polonium", atomicMass: 209, period: 6, group: 16, block: "p", category: "Metalloid", stateAtSTP: "solid", metallicity: "metalloid", electronegativity: 2.0, oxidationStates: [4, 2], electronConfiguration: "[Xe] 4f14 5d10 6s2 6p4", density: 9.196, meltingPointK: 527, boilingPointK: 1235, atomicRadius: 135, ionizationEnergy: 8.41,
    discovered: { year: "1898", discoverer: "Curie" }, natural: true, commonIsotopes: ["209Po"], uses: ["Antistatic", "Heating"], mnemonic: "Named after Poland."
  },
  {
    atomicNumber: 85, symbol: "At", name: "Astatine", atomicMass: 210, period: 6, group: 17, block: "p", category: "Halogen", stateAtSTP: "solid", metallicity: "metalloid", electronegativity: 2.2, oxidationStates: [-1, 1], electronConfiguration: "[Xe] 4f14 5d10 6s2 6p5", density: 7, meltingPointK: 575, boilingPointK: 610, atomicRadius: 127, ionizationEnergy: 9.32,
    discovered: { year: "1940", discoverer: "Corson" }, natural: true, commonIsotopes: ["210At"], uses: ["Cancer treatment"], mnemonic: "Unstable (Astatos)."
  },
  {
    atomicNumber: 86, symbol: "Rn", name: "Radon", atomicMass: 222, period: 6, group: 18, block: "p", category: "Noble Gas", stateAtSTP: "gas", metallicity: "nonmetal", electronegativity: 2.2, oxidationStates: [2], electronConfiguration: "[Xe] 4f14 5d10 6s2 6p6", density: 0.00973, meltingPointK: 202, boilingPointK: 211.3, atomicRadius: 120, ionizationEnergy: 10.75,
    discovered: { year: "1900", discoverer: "Dorn" }, natural: true, commonIsotopes: ["222Rn"], uses: ["Cancer treatment"], mnemonic: "Radioactive noble."
  },
  // Period 7
  {
    atomicNumber: 87, symbol: "Fr", name: "Francium", atomicMass: 223, period: 7, group: 1, block: "s", category: "Alkali Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 0.7, oxidationStates: [1], electronConfiguration: "[Rn] 7s1", density: 1.87, meltingPointK: 300, boilingPointK: 950, atomicRadius: 260, ionizationEnergy: 4.07,
    discovered: { year: "1939", discoverer: "Perey" }, natural: true, commonIsotopes: ["223Fr"], uses: ["Research"], mnemonic: "Named after France."
  },
  {
    atomicNumber: 88, symbol: "Ra", name: "Radium", atomicMass: 226, period: 7, group: 2, block: "s", category: "Alkaline Earth Metal", stateAtSTP: "solid", metallicity: "metal", electronegativity: 0.9, oxidationStates: [2], electronConfiguration: "[Rn] 7s2", density: 5.5, meltingPointK: 973, boilingPointK: 2010, atomicRadius: 221, ionizationEnergy: 5.28,
    discovered: { year: "1898", discoverer: "Curie" }, natural: true, commonIsotopes: ["226Ra"], uses: ["Glow paint (hist)", "Medicine"], mnemonic: "Radius (Ray)."
  },
  // Actinides (89-103)
  {
    atomicNumber: 89, symbol: "Ac", name: "Actinium", atomicMass: 227, period: 7, group: 3, block: "f", category: "Actinide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.1, oxidationStates: [3], electronConfiguration: "[Rn] 6d1 7s2", density: 10, meltingPointK: 1323, boilingPointK: 3471, atomicRadius: 215, ionizationEnergy: 5.17,
    discovered: { year: "1899", discoverer: "Debierne" }, natural: true, commonIsotopes: ["227Ac"], uses: ["Neutron source"], mnemonic: "Active actinium."
  },
  {
    atomicNumber: 90, symbol: "Th", name: "Thorium", atomicMass: 232.04, period: 7, group: 3, block: "f", category: "Actinide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.3, oxidationStates: [4], electronConfiguration: "[Rn] 6d2 7s2", density: 11.7, meltingPointK: 2023, boilingPointK: 5061, atomicRadius: 206, ionizationEnergy: 6.31,
    discovered: { year: "1829", discoverer: "Berzelius" }, natural: true, commonIsotopes: ["232Th"], uses: ["Gas mantles", "Nuclear fuel"], mnemonic: "Thor's hammer."
  },
  {
    atomicNumber: 91, symbol: "Pa", name: "Protactinium", atomicMass: 231.04, period: 7, group: 3, block: "f", category: "Actinide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.5, oxidationStates: [5, 4], electronConfiguration: "[Rn] 5f2 6d1 7s2", density: 15.37, meltingPointK: 1841, boilingPointK: 4300, atomicRadius: 200, ionizationEnergy: 5.89,
    discovered: { year: "1913", discoverer: "Fajans & Gohring" }, natural: true, commonIsotopes: ["231Pa"], uses: ["Research"], mnemonic: "Parent of actinium."
  },
  {
    atomicNumber: 92, symbol: "U", name: "Uranium", atomicMass: 238.03, period: 7, group: 3, block: "f", category: "Actinide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.38, oxidationStates: [6, 5, 4, 3], electronConfiguration: "[Rn] 5f3 6d1 7s2", density: 19.1, meltingPointK: 1405.3, boilingPointK: 4404, atomicRadius: 196, ionizationEnergy: 6.19,
    discovered: { year: "1789", discoverer: "Klaproth" }, natural: true, commonIsotopes: ["238U"], uses: ["Nuclear Power", "Weapons"], mnemonic: "U are radiating energy."
  },
  {
    atomicNumber: 93, symbol: "Np", name: "Neptunium", atomicMass: 237, period: 7, group: 3, block: "f", category: "Actinide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.36, oxidationStates: [5], electronConfiguration: "[Rn] 5f4 6d1 7s2", density: 20.45, meltingPointK: 917, boilingPointK: 4273, atomicRadius: 190, ionizationEnergy: 6.27,
    discovered: { year: "1940", discoverer: "McMillan & Abelson" }, natural: false, commonIsotopes: ["237Np"], uses: ["Neutron detection"], mnemonic: "Planet Neptune."
  },
  {
    atomicNumber: 94, symbol: "Pu", name: "Plutonium", atomicMass: 244, period: 7, group: 3, block: "f", category: "Actinide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.28, oxidationStates: [4], electronConfiguration: "[Rn] 5f6 7s2", density: 19.82, meltingPointK: 912.5, boilingPointK: 3501, atomicRadius: 187, ionizationEnergy: 6.03,
    discovered: { year: "1940", discoverer: "Seaborg" }, natural: false, commonIsotopes: ["244Pu"], uses: ["Nuclear weapons", "Power"], mnemonic: "Planet Pluto."
  },
  {
    atomicNumber: 95, symbol: "Am", name: "Americium", atomicMass: 243, period: 7, group: 3, block: "f", category: "Actinide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.13, oxidationStates: [3], electronConfiguration: "[Rn] 5f7 7s2", density: 13.67, meltingPointK: 1449, boilingPointK: 2880, atomicRadius: 180, ionizationEnergy: 5.97,
    discovered: { year: "1944", discoverer: "Seaborg" }, natural: false, commonIsotopes: ["243Am"], uses: ["Smoke detectors"], mnemonic: "Named for America."
  },
  {
    atomicNumber: 96, symbol: "Cm", name: "Curium", atomicMass: 247, period: 7, group: 3, block: "f", category: "Actinide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.28, oxidationStates: [3], electronConfiguration: "[Rn] 5f7 6d1 7s2", density: 13.51, meltingPointK: 1613, boilingPointK: 3383, atomicRadius: 169, ionizationEnergy: 6.02,
    discovered: { year: "1944", discoverer: "Seaborg" }, natural: false, commonIsotopes: ["247Cm"], uses: ["Space power"], mnemonic: "The Curies."
  },
  {
    atomicNumber: 97, symbol: "Bk", name: "Berkelium", atomicMass: 247, period: 7, group: 3, block: "f", category: "Actinide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.3, oxidationStates: [3, 4], electronConfiguration: "[Rn] 5f9 7s2", density: 14.78, meltingPointK: 1259, boilingPointK: 2900, atomicRadius: 169, ionizationEnergy: 6.23,
    discovered: { year: "1949", discoverer: "Thompson" }, natural: false, commonIsotopes: ["247Bk"], uses: ["Research"], mnemonic: "Berkeley, CA."
  },
  {
    atomicNumber: 98, symbol: "Cf", name: "Californium", atomicMass: 251, period: 7, group: 3, block: "f", category: "Actinide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.3, oxidationStates: [3], electronConfiguration: "[Rn] 5f10 7s2", density: 15.1, meltingPointK: 1173, boilingPointK: 1743, atomicRadius: 169, ionizationEnergy: 6.30,
    discovered: { year: "1950", discoverer: "Thompson" }, natural: false, commonIsotopes: ["251Cf"], uses: ["Neutron source"], mnemonic: "California state."
  },
  {
    atomicNumber: 99, symbol: "Es", name: "Einsteinium", atomicMass: 252, period: 7, group: 3, block: "f", category: "Actinide", stateAtSTP: "solid", metallicity: "metal", electronegativity: 1.3, oxidationStates: [3], electronConfiguration: "[Rn] 5f11 7s2", density: 8.84, meltingPointK: 1133, boilingPointK: 1269, atomicRadius: 169, ionizationEnergy: 6.42,
    discovered: { year: "1952", discoverer: "Ghiorso" }, natural: false, commonIsotopes: ["252Es"], uses: ["Research"], mnemonic: "Albert Einstein."
  },
  {
    atomicNumber: 100, symbol: "Fm", name: "Fermium", atomicMass: 257, period: 7, group: 3, block: "f", category: "Actinide", stateAtSTP: "unknown", metallicity: "metal", electronegativity: 1.3, oxidationStates: [3], electronConfiguration: "[Rn] 5f12 7s2", density: undefined, meltingPointK: 1800, boilingPointK: undefined, atomicRadius: 169, ionizationEnergy: 6.50,
    discovered: { year: "1952", discoverer: "Ghiorso" }, natural: false, commonIsotopes: ["257Fm"], uses: ["Research"], mnemonic: "Enrico Fermi."
  },
  {
    atomicNumber: 101, symbol: "Md", name: "Mendelevium", atomicMass: 258, period: 7, group: 3, block: "f", category: "Actinide", stateAtSTP: "unknown", metallicity: "metal", electronegativity: 1.3, oxidationStates: [3], electronConfiguration: "[Rn] 5f13 7s2", density: undefined, meltingPointK: 1100, boilingPointK: undefined, atomicRadius: 169, ionizationEnergy: 6.58,
    discovered: { year: "1955", discoverer: "Ghiorso" }, natural: false, commonIsotopes: ["258Md"], uses: ["Research"], mnemonic: "Dmitri Mendeleev (Father of Table)."
  },
  {
    atomicNumber: 102, symbol: "No", name: "Nobelium", atomicMass: 259, period: 7, group: 3, block: "f", category: "Actinide", stateAtSTP: "unknown", metallicity: "metal", electronegativity: 1.3, oxidationStates: [2, 3], electronConfiguration: "[Rn] 5f14 7s2", density: undefined, meltingPointK: 1100, boilingPointK: undefined, atomicRadius: 169, ionizationEnergy: 6.65,
    discovered: { year: "1958", discoverer: "Ghiorso" }, natural: false, commonIsotopes: ["259No"], uses: ["Research"], mnemonic: "Alfred Nobel."
  },
  {
    atomicNumber: 103, symbol: "Lr", name: "Lawrencium", atomicMass: 262, period: 7, group: 3, block: "f", category: "Actinide", stateAtSTP: "unknown", metallicity: "metal", electronegativity: 1.3, oxidationStates: [3], electronConfiguration: "[Rn] 5f14 7s2 7p1", density: undefined, meltingPointK: 1900, boilingPointK: undefined, atomicRadius: 169, ionizationEnergy: 4.96,
    discovered: { year: "1961", discoverer: "Ghiorso" }, natural: false, commonIsotopes: ["262Lr"], uses: ["Research"], mnemonic: "Ernest Lawrence."
  },
  // Period 7 Main
  {
    atomicNumber: 104, symbol: "Rf", name: "Rutherfordium", atomicMass: 267, period: 7, group: 4, block: "d", category: "Transition Metal", stateAtSTP: "unknown", metallicity: "metal", electronegativity: undefined, oxidationStates: [4], electronConfiguration: "[Rn] 5f14 6d2 7s2", density: 23.2, meltingPointK: 2400, boilingPointK: 5800, atomicRadius: 157, ionizationEnergy: 6.01,
    discovered: { year: "1964", discoverer: "Flerov" }, natural: false, commonIsotopes: ["267Rf"], uses: ["Research"], mnemonic: "Rutherford's foil."
  },
  {
    atomicNumber: 105, symbol: "Db", name: "Dubnium", atomicMass: 268, period: 7, group: 5, block: "d", category: "Transition Metal", stateAtSTP: "unknown", metallicity: "metal", electronegativity: undefined, oxidationStates: [5], electronConfiguration: "[Rn] 5f14 6d3 7s2", density: 29.3, meltingPointK: undefined, boilingPointK: undefined, atomicRadius: 149,
    discovered: { year: "1968", discoverer: "Flerov" }, natural: false, commonIsotopes: ["268Db"], uses: ["Research"], mnemonic: "Dubna, Russia."
  },
  {
    atomicNumber: 106, symbol: "Sg", name: "Seaborgium", atomicMass: 271, period: 7, group: 6, block: "d", category: "Transition Metal", stateAtSTP: "unknown", metallicity: "metal", electronegativity: undefined, oxidationStates: [6], electronConfiguration: "[Rn] 5f14 6d4 7s2", density: 35.0, meltingPointK: undefined, boilingPointK: undefined, atomicRadius: 143,
    discovered: { year: "1974", discoverer: "Ghiorso" }, natural: false, commonIsotopes: ["271Sg"], uses: ["Research"], mnemonic: "Glenn Seaborg."
  },
  {
    atomicNumber: 107, symbol: "Bh", name: "Bohrium", atomicMass: 272, period: 7, group: 7, block: "d", category: "Transition Metal", stateAtSTP: "unknown", metallicity: "metal", electronegativity: undefined, oxidationStates: [7], electronConfiguration: "[Rn] 5f14 6d5 7s2", density: 37.1, meltingPointK: undefined, boilingPointK: undefined, atomicRadius: 141,
    discovered: { year: "1981", discoverer: "Münzenberg" }, natural: false, commonIsotopes: ["272Bh"], uses: ["Research"], mnemonic: "Niels Bohr."
  },
  {
    atomicNumber: 108, symbol: "Hs", name: "Hassium", atomicMass: 270, period: 7, group: 8, block: "d", category: "Transition Metal", stateAtSTP: "unknown", metallicity: "metal", electronegativity: undefined, oxidationStates: [8], electronConfiguration: "[Rn] 5f14 6d6 7s2", density: 40.7, meltingPointK: undefined, boilingPointK: undefined, atomicRadius: 134,
    discovered: { year: "1984", discoverer: "Münzenberg" }, natural: false, commonIsotopes: ["270Hs"], uses: ["Research"], mnemonic: "Hesse, Germany."
  },
  {
    atomicNumber: 109, symbol: "Mt", name: "Meitnerium", atomicMass: 276, period: 7, group: 9, block: "d", category: "Unknown", stateAtSTP: "unknown", metallicity: "metal", electronegativity: undefined, oxidationStates: [9], electronConfiguration: "[Rn] 5f14 6d7 7s2", density: 37.4, meltingPointK: undefined, boilingPointK: undefined, atomicRadius: 129,
    discovered: { year: "1982", discoverer: "Münzenberg" }, natural: false, commonIsotopes: ["276Mt"], uses: ["Research"], mnemonic: "Lise Meitner."
  },
  {
    atomicNumber: 110, symbol: "Ds", name: "Darmstadtium", atomicMass: 281, period: 7, group: 10, block: "d", category: "Unknown", stateAtSTP: "unknown", metallicity: "metal", electronegativity: undefined, oxidationStates: [8], electronConfiguration: "[Rn] 5f14 6d9 7s1", density: 34.8, meltingPointK: undefined, boilingPointK: undefined, atomicRadius: 128,
    discovered: { year: "1994", discoverer: "Hofmann" }, natural: false, commonIsotopes: ["281Ds"], uses: ["Research"], mnemonic: "Darmstadt, Germany."
  },
  {
    atomicNumber: 111, symbol: "Rg", name: "Roentgenium", atomicMass: 280, period: 7, group: 11, block: "d", category: "Unknown", stateAtSTP: "unknown", metallicity: "metal", electronegativity: undefined, oxidationStates: [3], electronConfiguration: "[Rn] 5f14 6d10 7s1", density: 28.7, meltingPointK: undefined, boilingPointK: undefined, atomicRadius: 121,
    discovered: { year: "1994", discoverer: "Hofmann" }, natural: false, commonIsotopes: ["280Rg"], uses: ["Research"], mnemonic: "Wilhelm Roentgen (X-rays)."
  },
  {
    atomicNumber: 112, symbol: "Cn", name: "Copernicium", atomicMass: 285, period: 7, group: 12, block: "d", category: "Transition Metal", stateAtSTP: "unknown", metallicity: "metal", electronegativity: undefined, oxidationStates: [2], electronConfiguration: "[Rn] 5f14 6d10 7s2", density: 23.7, meltingPointK: undefined, boilingPointK: undefined, atomicRadius: 122,
    discovered: { year: "1996", discoverer: "Hofmann" }, natural: false, commonIsotopes: ["285Cn"], uses: ["Research"], mnemonic: "Copernicus."
  },
  {
    atomicNumber: 113, symbol: "Nh", name: "Nihonium", atomicMass: 284, period: 7, group: 13, block: "p", category: "Unknown", stateAtSTP: "unknown", metallicity: "metal", electronegativity: undefined, oxidationStates: [1, 3], electronConfiguration: "[Rn] 5f14 6d10 7s2 7p1", density: 16, meltingPointK: undefined, boilingPointK: undefined, atomicRadius: 136,
    discovered: { year: "2003", discoverer: "RIKEN" }, natural: false, commonIsotopes: ["284Nh"], uses: ["Research"], mnemonic: "Nihon (Japan)."
  },
  {
    atomicNumber: 114, symbol: "Fl", name: "Flerovium", atomicMass: 289, period: 7, group: 14, block: "p", category: "Unknown", stateAtSTP: "unknown", metallicity: "metal", electronegativity: undefined, oxidationStates: [2, 4], electronConfiguration: "[Rn] 5f14 6d10 7s2 7p2", density: 14, meltingPointK: undefined, boilingPointK: undefined, atomicRadius: 143,
    discovered: { year: "1998", discoverer: "JINR" }, natural: false, commonIsotopes: ["289Fl"], uses: ["Research"], mnemonic: "Flerov Lab."
  },
  {
    atomicNumber: 115, symbol: "Mc", name: "Moscovium", atomicMass: 288, period: 7, group: 15, block: "p", category: "Unknown", stateAtSTP: "unknown", metallicity: "metal", electronegativity: undefined, oxidationStates: [1, 3], electronConfiguration: "[Rn] 5f14 6d10 7s2 7p3", density: 13.5, meltingPointK: undefined, boilingPointK: undefined, atomicRadius: 162,
    discovered: { year: "2003", discoverer: "JINR" }, natural: false, commonIsotopes: ["288Mc"], uses: ["Research"], mnemonic: "Moscow region."
  },
  {
    atomicNumber: 116, symbol: "Lv", name: "Livermorium", atomicMass: 293, period: 7, group: 16, block: "p", category: "Unknown", stateAtSTP: "unknown", metallicity: "metal", electronegativity: undefined, oxidationStates: [2, 4], electronConfiguration: "[Rn] 5f14 6d10 7s2 7p4", density: 12.9, meltingPointK: undefined, boilingPointK: undefined, atomicRadius: 175,
    discovered: { year: "2000", discoverer: "JINR/LLNL" }, natural: false, commonIsotopes: ["293Lv"], uses: ["Research"], mnemonic: "Livermore Lab."
  },
  {
    atomicNumber: 117, symbol: "Ts", name: "Tennessine", atomicMass: 294, period: 7, group: 17, block: "p", category: "Unknown", stateAtSTP: "unknown", metallicity: "metalloid", electronegativity: undefined, oxidationStates: [1, -1, 3, 5], electronConfiguration: "[Rn] 5f14 6d10 7s2 7p5", density: 7.2, meltingPointK: undefined, boilingPointK: undefined, atomicRadius: 165,
    discovered: { year: "2010", discoverer: "JINR/ORNL" }, natural: false, commonIsotopes: ["294Ts"], uses: ["Research"], mnemonic: "Tennessee."
  },
  {
    atomicNumber: 118, symbol: "Og", name: "Oganesson", atomicMass: 294, period: 7, group: 18, block: "p", category: "Unknown", stateAtSTP: "unknown", metallicity: "nonmetal", electronegativity: undefined, oxidationStates: [2, 4], electronConfiguration: "[Rn] 5f14 6d10 7s2 7p6", density: 5, meltingPointK: undefined, boilingPointK: undefined, atomicRadius: 157,
    discovered: { year: "2002", discoverer: "JINR/LLNL" }, natural: false, commonIsotopes: ["294Og"], uses: ["Research"], mnemonic: "Oganessian."
  },
];