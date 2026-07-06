export interface ClassGroup {
  value: string;
  label: string;
  homeroomTeacher: string;
  collegeCounselor: string;
}

export const classGroups: ClassGroup[] = [
  { value: "H1-2024", label: "H1-2024", homeroomTeacher: "许定源", collegeCounselor: "曹婉晨" },
  { value: "H2-2024", label: "H2-2024", homeroomTeacher: "", collegeCounselor: "" },
  { value: "H3-2024", label: "H3-2024", homeroomTeacher: "", collegeCounselor: "" },
  { value: "Q-2024", label: "Q-2024", homeroomTeacher: "", collegeCounselor: "" },
  { value: "T1-2024", label: "T1-2024", homeroomTeacher: "", collegeCounselor: "" },
  { value: "T2-2024", label: "T2-2024", homeroomTeacher: "", collegeCounselor: "" },
  { value: "K-2024", label: "K-2024", homeroomTeacher: "", collegeCounselor: "" },
];

export function getClassGroup(value: string): ClassGroup | undefined {
  return classGroups.find((c) => c.value === value);
}
