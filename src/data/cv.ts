export interface Employer {
  name: string;
  period: string;
  total: string;
}

export interface Role {
  title: string;
  company: string;
  scope: string;
  period: string;
  current?: boolean;
}

export const cv = {
  name: "Misael Noriega Valdez",
  role: "Líder de TI y Desarrollo de Software",
  location: "Monterrey, Nuevo León, México",
  mode: "Híbrido/Remoto",
  links: {
    linkedin: "https://www.linkedin.com/in/misaelnv",
    github: "https://github.com/misaeldv",
    cv: "/cv/misael-noriega-valdez-cv.pdf",
  },
  employers: [
    { name: "CHRISTUS MUGUERZA", period: "ago. 2015 a la actualidad", total: "11 años 5 meses" },
    { name: "Grupo TI México", period: "feb. 2013 a jul. 2015", total: "2 años 6 meses" },
    { name: "Universidad de Monterrey", period: "may. 2008 a feb. 2013", total: "4 años 10 meses" },
  ] satisfies Employer[],
  roles: [
    {
      title: "Líder de Integración y Desarrollo",
      company: "CHRISTUS MUGUERZA",
      scope: "Equipo de 6 a 7 personas",
      period: "may. 2025 a la actualidad",
      current: true,
    },
    {
      title: "Líder Técnico de desarrollo",
      company: "CHRISTUS MUGUERZA",
      scope: "Lideré desarrolladores",
      period: "ene. 2023 a may. 2025",
    },
    {
      title: "Ingeniero de desarrollo de software",
      company: "CHRISTUS MUGUERZA",
      scope: "Coordinador de 2 personas",
      period: "ago. 2015 a may. 2025",
    },
    {
      title: "Consultor desarrollador",
      company: "Grupo TI México",
      scope: "Fábrica de software y consultoría SR",
      period: "feb. 2013 a jul. 2015",
    },
    {
      title: "Desarrollador de software",
      company: "Universidad de Monterrey",
      scope: "Oracle Forms y PL/SQL",
      period: "may. 2008 a feb. 2013",
    },
  ] satisfies Role[],
  achievements:
    "Software de ingresos para el sector salud, mejores prácticas de desarrollo e implementación de OCR para la admisión de pacientes.",
  capabilities: [
    { title: "Liderazgo e integración", line: "Equipos de 2 y de 6 a 7 personas." },
    { title: "Sistemas conectados", line: "SOA Suite, OSB y Oracle Cloud OIC." },
    { title: "Software Full Stack", line: "Oracle Apex, PL/SQL, SQL y componentes heredados." },
  ],
  stack: "Oracle Apex, PL/SQL, SQL, SOA Suite, OSB, Oracle Cloud OIC, JavaScript y TypeScript",
  aptitudes: [
    "Arquitectura de soluciones y Gobierno de TI",
    "Transformación Digital",
    "Gestión de Proyectos y Metodologías Ágiles (Agile/Scrum)",
    "Gestión de equipos de TI y Liderazgo de equipos",
  ],
  about:
    "Líder de Tecnología con más de 15 años de trayectoria transformando procesos de negocio a través del desarrollo de software, integración de sistemas complejos y estrategia digital. A lo largo de mi carrera me he especializado en dirigir la transición técnica y cultural de las organizaciones…",
  strengths: [
    "Facilidad de aprendizaje",
    "Comprensión profunda de problemas",
    "Resolución ágil de problemas",
  ],
  education: {
    institution: "Universidad Interamericana del Norte",
    degree: "Ingeniería Industrial y de Sistemas",
  },
  courses: [
    "Certificación en SQL Tuning",
    "Desarrollo web en Oracle Apex",
    "Desarrollo SQL",
    "Desarrollo web en frameworks de JavaScript",
  ],
};
