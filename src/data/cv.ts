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

export interface Initiative {
  title: string;
  text: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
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
      scope: "Equipo de desarrollo e integración",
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
      scope: "Coordinación de equipo de desarrollo",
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
    { title: "Liderazgo e integración", line: "Equipos de desarrollo e integración, y derivación de servicios nuevos al middleware." },
    { title: "Plataforma y entrega", line: "Portales y micrositios con frameworks TypeScript en infraestructura self-hosted, y CI/CD de APEX en dev, QA y producción." },
    { title: "IA aplicada", line: "Adopción de agentes de IA en el equipo para revisión de repositorios, micrositios de apoyo y automatización de despliegues." },
    { title: "Sistemas conectados", line: "SOA Suite, OSB y Oracle Cloud OIC." },
    { title: "Software Full Stack", line: "Oracle Apex, PL/SQL, SQL y componentes heredados." },
  ],
  stack: "Frameworks TypeScript, Oracle Apex, PL/SQL, SQL, SOA Suite, OSB y Oracle Cloud OIC",
  initiatives: [
    {
      title: "Plataforma de portales ágiles",
      text: "Impulsé una plataforma self-hosted para portales y micrositios internos y externos con frameworks TypeScript, con su repositorio de configuración y lineamientos para que el equipo construya sin depender de Oracle APEX ni de la base Oracle.",
    },
    {
      title: "CI/CD de APEX en dev, QA y producción",
      text: "Establecí, con apoyo de IA, un proceso de integración y entrega continua sobre la base Oracle que libera automáticamente los proyectos APEX en dev, QA y producción, con foco en bajar los tiempos de despliegue.",
    },
    {
      title: "Liderazgo de integración",
      text: "Lidero la práctica de integración del equipo: marco cuándo un requerimiento necesita un servicio nuevo y lo derivo para construirlo en el middleware, e impulso la revisión asistida por IA de los proyectos como control previo.",
    },
    {
      title: "Adopción de IA en el equipo",
      text: "Impulso el uso de agentes de IA en el equipo para revisión de repositorios, micrositios de apoyo y automatización de despliegues, y evalúo herramientas y estrategias antes de incorporarlas.",
    },
  ],
  aptitudes: [
    "Arquitectura de soluciones y Gobierno de TI",
    "Transformación Digital",
    "Gestión de Proyectos y Metodologías Ágiles (Agile/Scrum)",
    "Gestión de equipos de TI y Liderazgo de equipos",
    "Dirección de plataformas de portales y micrositios (self-hosted)",
    "CI/CD y automatización de liberaciones Oracle APEX",
    "Integración de sistemas con SOA Suite y Oracle Cloud OIC",
    "Adopción de IA en equipos de desarrollo (agentes de IA, MCP)",
  ],
  about:
    "Líder de Tecnología con más de 15 años de trayectoria transformando procesos de negocio a través del desarrollo de software, integración de sistemas complejos y estrategia digital. A lo largo de mi carrera me he especializado en dirigir la transición técnica y cultural de las organizaciones. En los últimos años lidero la adopción de IA en el equipo y la definición de una plataforma propia de portales con frameworks TypeScript.",
  strengths: [
    "Facilidad de aprendizaje",
    "Comprensión profunda de problemas",
    "Resolución ágil de problemas",
  ],
  education: {
    institution: "Universidad Interamericana del Norte",
    degree: "Ingeniería Industrial y de Sistemas",
  },
  certifications: [
    { name: "Model Context Protocol: Temas avanzados", issuer: "Anthropic", date: "nov. 2026" },
    { name: "Claude Code en acción", issuer: "Anthropic", date: "" },
    { name: "AI Fluency para el trabajo creativo", issuer: "Anthropic", date: "sept. 2026" },
    { name: "AI Fluency para builders", issuer: "Anthropic", date: "" },
    { name: "Capacidades y limitaciones de la IA", issuer: "Anthropic", date: "sept. 2026" },
  ],
  courses: [
    "Certificación en SQL Tuning",
    "Desarrollo web en Oracle Apex",
    "Desarrollo SQL",
    "Desarrollo web en frameworks de JavaScript",
  ],
};
