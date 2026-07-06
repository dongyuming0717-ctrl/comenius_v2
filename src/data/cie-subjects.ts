export interface CIESubject {
  name: string;
  syllabus: string;
  level: "IGCSE" | "AS" | "A2" | "AS/A2" | "IGCSE/AS/A2";
}

export const cieSubjects: CIESubject[] = [
  // Mathematics
  { name: "Mathematics", syllabus: "9709", level: "IGCSE/AS/A2" },
  { name: "Additional Mathematics", syllabus: "0606", level: "IGCSE" },
  // Sciences
  { name: "Physics", syllabus: "9702", level: "IGCSE/AS/A2" },
  { name: "Chemistry", syllabus: "9701", level: "IGCSE/AS/A2" },
  { name: "Biology", syllabus: "9700", level: "IGCSE/AS/A2" },
  // Economics
  { name: "Economics", syllabus: "0455", level: "IGCSE" },
  { name: "Economics", syllabus: "9708", level: "AS/A2" },
  // Business
  { name: "Business Studies", syllabus: "0450", level: "IGCSE" },
  { name: "Business", syllabus: "9609", level: "AS/A2" },
  // Computer Science
  { name: "Computer Science", syllabus: "0478", level: "IGCSE" },
  { name: "Computer Science", syllabus: "9618", level: "AS/A2" },
  // Accounting (A-Level only, IGCSE removed)
  { name: "Accounting", syllabus: "9706", level: "AS/A2" },
  // Languages
  { name: "Chinese (First Language)", syllabus: "0509", level: "IGCSE" },
  { name: "Chinese Language & Literature", syllabus: "9715", level: "AS/A2" },
  { name: "English Language", syllabus: "9093", level: "AS/A2" },
  // Arts & Psychology
  { name: "Psychology", syllabus: "9990", level: "AS/A2" },
  { name: "Art & Design", syllabus: "0400", level: "IGCSE" },
  { name: "Art & Design", syllabus: "9479", level: "AS/A2" },
  // Global Perspectives (A-Level only, IGCSE removed)
  { name: "Global Perspectives & Research", syllabus: "9239", level: "AS/A2" },
];

export const termOptions = [
  { value: "G9上(JEP)", label: "G9 上学期 (JEP)" },
  { value: "G9下(JEP)", label: "G9 下学期 (JEP)" },
  { value: "G10上(IG)", label: "G10 上学期 (IGCSE)" },
  { value: "G10下(IG)", label: "G10 下学期 (IGCSE)" },
  { value: "G11上(AS)", label: "G11 上学期 (AS-Level)" },
  { value: "G11下(AS)", label: "G11 下学期 (AS-Level)" },
  { value: "G12上(A2)", label: "G12 上学期 (A2-Level)" },
];

export const examTypeOptions = [
  { value: "JEP_INTERNAL", label: "JEP 校内考试" },
  { value: "IGCSE", label: "IGCSE" },
  { value: "AS_LEVEL", label: "AS-Level" },
  { value: "A2_LEVEL", label: "A2-Level" },
  { value: "MOCK", label: "模考" },
  { value: "PREDICTED", label: "预估分" },
  { value: "OTHER", label: "其他" },
];

export const gradeOptions = [
  { value: "G9", label: "G9 (JEP)", termUp: "G9上(JEP)", termDown: "G9下(JEP)" },
  { value: "G10", label: "G10 (IGCSE)", termUp: "G10上(IG)", termDown: "G10下(IG)" },
  { value: "G11", label: "G11 (AS-Level)", termUp: "G11上(AS)", termDown: "G11下(AS)" },
  { value: "G12", label: "G12 (A2-Level)", termUp: "G12上(A2)", termDown: "" },
];
