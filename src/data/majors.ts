export const majorCategories: { group: string; options: string[] }[] = [
  {
    group: "理科 (Sciences)",
    options: ["Mathematics", "Physics", "Chemistry", "Biology", "Environmental Science", "Earth Sciences", "Data Science", "Statistics", "Actuarial Science"],
  },
  {
    group: "工科 (Engineering)",
    options: ["Computer Science", "Mechanical Engineering", "Electrical Engineering", "Civil Engineering", "Chemical Engineering", "Aerospace Engineering", "Biomedical Engineering", "Materials Science & Engineering", "Software Engineering", "Robotics"],
  },
  {
    group: "商科 (Business & Economics)",
    options: ["Economics", "Finance", "Accounting", "Business Administration", "Marketing", "Management", "International Business", "Entrepreneurship", "Business Analytics", "Hotel Management"],
  },
  {
    group: "社科 (Social Sciences)",
    options: ["Psychology", "Sociology", "Political Science", "International Relations", "Anthropology", "Law", "Criminology", "Geography", "Education", "Social Work", "Public Policy"],
  },
  {
    group: "人文 (Humanities)",
    options: ["Philosophy", "English Literature", "Linguistics", "Classics", "History", "Art History", "Modern Languages", "Theology & Religious Studies"],
  },
  {
    group: "传媒 (Media & Communication)",
    options: ["Media & Communication", "Journalism", "Film Studies", "Digital Media", "Public Relations", "Advertising"],
  },
  {
    group: "艺术与设计 (Arts & Design)",
    options: ["Fine Art", "Graphic Design", "Industrial Design", "Architecture", "Fashion Design", "Interior Design", "Illustration", "Photography", "Animation"],
  },
  {
    group: "表演艺术 (Performing Arts)",
    options: ["Music", "Theater & Drama", "Dance", "Music Production"],
  },
  {
    group: "医学与健康 (Medicine & Health)",
    options: ["Medicine", "Pharmacy", "Nursing", "Public Health", "Dentistry", "Veterinary Medicine", "Biomedical Science", "Nutrition & Dietetics", "Physiotherapy", "Sports Science"],
  },
];

export const allMajors = majorCategories.flatMap((c) => c.options);
