export const universitiesUS: string[] = [
  "Harvard University", "Stanford University", "MIT", "Yale University", "Princeton University",
  "Columbia University", "University of Chicago", "University of Pennsylvania", "Duke University",
  "Northwestern University", "Johns Hopkins University", "Dartmouth College", "Brown University",
  "Cornell University", "UC Berkeley", "UCLA", "Rice University", "Vanderbilt University",
  "University of Notre Dame", "Washington University in St Louis", "Carnegie Mellon University",
  "Emory University", "Georgetown University", "University of Virginia", "University of Michigan",
  "USC", "NYU", "UNC Chapel Hill", "Tufts University", "University of Florida",
  "Boston College", "Boston University", "Georgia Tech", "UIUC", "University of Wisconsin-Madison",
  "University of Washington", "UT Austin", "Purdue University", "Ohio State University",
  "Penn State University", "University of Miami", "Northeastern University", "UC Davis",
  "UC San Diego", "UC Irvine", "UC Santa Barbara", "University of Rochester", "Tulane University",
];

export const universitiesUK: string[] = [
  "University of Oxford", "University of Cambridge", "Imperial College London",
  "London School of Economics (LSE)", "University College London (UCL)",
  "University of Edinburgh", "King's College London", "University of Manchester",
  "University of Bristol", "University of Warwick", "University of Glasgow",
  "University of Birmingham", "University of Southampton", "University of Leeds",
  "Durham University", "University of St Andrews", "University of Sheffield",
  "University of Nottingham", "Queen Mary University of London", "Lancaster University",
];

export const universitiesHK: string[] = [
  "University of Hong Kong (HKU)",
  "Chinese University of Hong Kong (CUHK)",
  "Hong Kong University of Science and Technology (HKUST)",
  "City University of Hong Kong (CityU)",
  "Hong Kong Polytechnic University (PolyU)",
  "Hong Kong Baptist University (HKBU)",
  "Lingnan University",
  "Education University of Hong Kong (EdUHK)",
  "Hong Kong Metropolitan University (HKMU)",
];

export const universitiesCanada: string[] = [
  "University of Toronto", "University of British Columbia (UBC)", "McGill University",
  "University of Waterloo", "University of Alberta", "McMaster University",
];

export const universitiesSG: string[] = [
  "National University of Singapore (NUS)", "Nanyang Technological University (NTU)", "Singapore Management University (SMU)",
];

export const universitiesAU: string[] = [
  "University of Melbourne", "Australian National University (ANU)", "University of Sydney",
  "University of Queensland", "UNSW Sydney", "Monash University", "University of Adelaide",
];

export const countrySchoolLimits: Record<string, number> = {
  US: 15,
  UK: 5,
  HK: 99,
  CA: 99,
  SG: 99,
  AU: 99,
  OTHER: 99,
};

export function getUniversitiesByCountry(country: string): string[] {
  switch (country) {
    case "US": return universitiesUS;
    case "UK": return universitiesUK;
    case "HK": return universitiesHK;
    case "CA": return universitiesCanada;
    case "SG": return universitiesSG;
    case "AU": return universitiesAU;
    default: return [];
  }
}

// Map university display names → knowledge-schools.ts keys
// Used by Apply module to match Profile target schools to deadline data
export const universityNameToKey: Record<string, string> = {
  // US
  "Harvard University": "harvard",
  "Stanford University": "stanford",
  "MIT": "mit",
  "Yale University": "yale",
  "Princeton University": "princeton",
  "Columbia University": "columbia",
  "University of Chicago": "uchicago",
  "University of Pennsylvania": "upenn",
  "Duke University": "duke",
  "Northwestern University": "northwestern",
  "Johns Hopkins University": "jhu",
  "Dartmouth College": "dartmouth",
  "Brown University": "brown",
  "Cornell University": "cornell",
  "UC Berkeley": "uc_berkeley",
  "UCLA": "ucla",
  "Rice University": "rice",
  "Vanderbilt University": "vanderbilt",
  "University of Notre Dame": "notre_dame",
  "Washington University in St Louis": "washu",
  "Carnegie Mellon University": "cmu",
  "Emory University": "emory",
  "Georgetown University": "georgetown",
  "University of Virginia": "uva",
  "University of Michigan": "umich",
  "USC": "usc",
  "NYU": "nyu",
  "UNC Chapel Hill": "unc",
  "Tufts University": "tufts",
  "Boston College": "bc",
  "Boston University": "bu",
  "Georgia Tech": "georgia_tech",
  "UIUC": "uiuc",
  "University of Washington": "uw_seattle",
  "UT Austin": "ut_austin",
  "Purdue University": "purdue",
  "Northeastern University": "northeastern",

  // UK
  "University of Oxford": "oxford",
  "University of Cambridge": "cambridge",
  "Imperial College London": "imperial",
  "London School of Economics (LSE)": "lse",
  "University College London (UCL)": "ucl",
  "University of Edinburgh": "edinburgh",
  "King's College London": "kings",
  "University of Manchester": "manchester",
  "University of Bristol": "bristol",
  "University of Warwick": "warwick",

  // HK
  "University of Hong Kong (HKU)": "hku",
  "Chinese University of Hong Kong (CUHK)": "cuhk",
  "Hong Kong University of Science and Technology (HKUST)": "hkust",
  "City University of Hong Kong (CityU)": "cityu",
  "Hong Kong Polytechnic University (PolyU)": "polyu",
  "Hong Kong Baptist University (HKBU)": "hkbu",
  "Lingnan University": "lingnan",
  "Education University of Hong Kong (EdUHK)": "eduhk",
};
