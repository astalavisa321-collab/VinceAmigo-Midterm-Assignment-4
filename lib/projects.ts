
export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "student-attendance-system",
    name: "Student Attendance Management System",
    description:
      "A web-based application designed to record student attendance, manage student information, and monitor attendance history efficiently.",
  },
  {
    slug: "online-library-management-system",
    name: "Online Library Management System",
    description:
      "A system developed to organize library resources, manage book inventories, track borrowed and returned books, and maintain student borrowing records.",
  },
  {
    slug: "inventory-management-system",
    name: "Inventory Management System",
    description:
      "An application designed to manage product information, monitor stock levels, record incoming and outgoing items, and simplify inventory tracking.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
