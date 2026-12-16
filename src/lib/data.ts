export const profile = {
  name: "Amit Kumar",
  title: "Software Engineer II",
  subtitle: "SAP BTP & Java Specialist",
  tagline: "Building cloud-native enterprise applications on SAP BTP with Java, Spring Boot, and microservices.",
  email: "amitkumar80999@gmail.com",
  location: "Patna, Bihar, India",
  linkedin: "https://linkedin.com/in/amitkumar1420",
  summary:
    "Software Engineer II with 3+ years in Java and cloud development, including SAP BTP since 2024. Currently an SAP CAP Consultant for SAP Labs through KIBA Labs, building a utilities application used by 5+ distributors across 10,000+ metered installations. Promoted twice in three years and named Employee of the Year 2026.",
};

export const skillGroups = [
  {
    category: "SAP BTP",
    icon: "☁️",
    skills: [
      "SAP CAP (Java)",
      "OData V4",
      "Core Data Services (CDS)",
      "SAP Event Mesh",
      "SAP BTP Cloud Foundry",
      "Destination Service",
      "S/4HANA ABAP Integration",
      "MTA",
    ],
  },
  {
    category: "Backend",
    icon: "⚙️",
    skills: [
      "Java 11 / 17",
      "Spring Boot",
      "Spring Security",
      "Spring WebFlux",
      "REST API",
      "Microservices",
      "Hibernate",
      "JUnit",
    ],
  },
  {
    category: "Cloud & Infrastructure",
    icon: "🏗️",
    skills: [
      "AWS EC2",
      "AWS S3",
      "AWS RDS",
      "AWS ECS",
      "AWS EKS",
      "Docker",
      "Kubernetes",
    ],
  },
  {
    category: "Databases",
    icon: "🗄️",
    skills: ["SAP HANA Cloud", "MySQL", "PostgreSQL", "Redis", "MongoDB"],
  },
  {
    category: "Messaging",
    icon: "📨",
    skills: ["SAP MQ", "RabbitMQ", "AWS SQS", "AWS SNS", "Apache Kafka"],
  },
  {
    category: "Security",
    icon: "🔒",
    skills: [
      "OAuth 2.0",
      "XSUAA",
      "JWT",
      "AWS Cognito",
    ],
  },
  {
    category: "DevOps",
    icon: "🚀",
    skills: [
      "Jenkins",
      "CI/CD",
      "SonarQube",
      "Git / GitHub",
      "Swagger / OpenAPI",
      "Nginx",
    ],
  },
];

export const experiences = [
  {
    company: "KIBA Labs",
    location: "Bengaluru, Karnataka, India",
    period: "Jul 2023 – Present",
    duration: "3+ Years",
    roles: [
      {
        title: "Software Engineer II",
        client: "SAP Labs",
        current: true,
        period: "Jul 2026 – Present",
        techStack: [
          "SAP CAP (Java)",
          "OData V4",
          "CDS",
          "SAP HANA Cloud",
          "XSUAA",
          "SAP Event Mesh",
          "S/4HANA ABAP Integration",
          "SAP BTP Cloud Foundry",
          "Java 17",
          "Spring Boot",
          "Microservices",
        ],
        project: "MCM – SAP Utilities Measurement Concept Management",
        bullets: [
          "Own feature delivery for the MCM cloud application, from design through Cloud Foundry deployment and post-go-live support.",
          "Reduced integration latency by 25% through architectural improvements to OData V4 services, CDS data models, and SAP Event Mesh integrations with SAP S/4HANA Utilities.",
          "Lead a cross-functional team of 6+ engineers, mentoring on SAP CAP (Java) and coordinating with SAP technical and functional teams.",
        ],
      },
      {
        title: "Software Engineer I",
        client: null,
        current: false,
        period: "Jul 2025 – Jun 2026",
        techStack: [
          "SAP CAP (Java)",
          "OData V4",
          "CDS",
          "SAP HANA Cloud",
          "XSUAA",
          "SAP Event Mesh",
          "SAP BTP Cloud Foundry",
          "Java 17",
          "Spring Boot",
          "Microservices",
        ],
        project: null,
        bullets: [
          "Led delivery of 8+ OData V4 services and CDS data models for the MCM cloud application.",
          "Reduced manual orchestration effort by 30% by automating 6+ energy-device workflows with SAP Event Mesh handlers.",
          "Supported Cloud Foundry deployments and production stabilization.",
        ],
      },
      {
        title: "SAP CAP Consultant & SAP BTP Developer (Java)",
        client: "SAP Labs",
        current: true,
        period: "Feb 2025 – Present",
        techStack: [
          "SAP CAP (Java)",
          "OData V4",
          "CDS",
          "SAP HANA Cloud",
          "XSUAA",
          "SAP Event Mesh",
          "S/4HANA ABAP Integration",
          "SAP BTP Cloud Foundry",
          "REST API",
          "Microservices",
        ],
        project: "MCM – SAP Utilities Measurement Concept Management",
        bullets: [
          "Built cloud-native SAP BTP application enabling 5+ utility distributors to manage lifecycle of metered installations including Distributed Energy Resources (solar, EV chargers, batteries, heat pumps).",
          "Developed 15+ OData V4 REST services and CDS data models for MCM classes, models, and instances — reducing manual data modelling effort by 40%.",
          "Integrated MCM Cloud Application with SAP S/4HANA Utilities MCM Add-On via SAP Event Mesh for real-time master data orchestration across 3+ enterprise systems.",
          "Implemented Java event handlers for 10+ instance change workflows: installation, modification, dismantling, and decommissioning.",
          "Enabled consumer-to-prosumer transitions; secured APIs with XSUAA and OAuth 2.0.",
          "Supported full SDLC across development, testing, Cloud Foundry deployment, and post-go-live stabilization.",
        ],
      },
      {
        title: "Associate Software Engineer – Backend & Cloud",
        client: null,
        current: false,
        period: "Jul 2023 – Jun 2025",
        techStack: [
          "Java",
          "Spring Boot",
          "Microservices",
          "REST API",
          "AWS EC2",
          "AWS S3",
          "AWS SQS",
          "AWS ECS",
          "Docker",
          "Kubernetes",
          "Jenkins",
          "Redis",
          "Nginx",
          "SonarQube",
        ],
        project: null,
        bullets: [
          "Developed and maintained 10+ Spring Boot microservices for high-performance distributed systems following Agile/Scrum methodology.",
          "Designed RESTful APIs using clean layered architecture, serving 5+ internal and external consumer applications.",
          "Deployed containerized services on AWS ECS using Docker and Kubernetes, achieving 99.9% uptime across production environments.",
          "Built Jenkins CI/CD pipelines automating build, test, and deployment — reducing release cycle time by 35%.",
          "Improved system response times by 40% using Redis caching and Nginx load balancing; reduced code issues by 60% with SonarQube.",
        ],
      },
    ],
  },
];

export const projects = [
  {
    name: "SADCAS",
    fullName: "National Accreditation Automation Platform",
    period: "Sep 2024 – Jan 2025",
    techStack: [
      "Java 11",
      "Spring Boot",
      "SAP CAP",
      "SAP BTP Cloud Foundry",
      "SAP HANA Cloud",
      "OData V4",
      "SAP MQ",
      "RabbitMQ",
      "XSUAA",
      "OAuth 2.0",
    ],
    bullets: [
      "Developed 20+ OData V4 REST APIs for multi-step accreditation workflows; reduced manual processing time by 60%.",
      "Built MTA on SAP BTP Cloud Foundry; implemented async processing via SAP MQ and RabbitMQ handling 1000+ daily transactions.",
      "Secured endpoints with XSUAA and OAuth 2.0; authored 15+ custom SAP CAP Java event handlers.",
    ],
    highlight: "60% reduction in manual processing",
  },
  {
    name: "Realize-365",
    fullName: "Medical Records & Research Platform",
    period: "Apr 2024 – Aug 2024",
    techStack: [
      "Java",
      "Spring Boot",
      "SAP CAP",
      "SAP BTP Cloud Foundry",
      "AWS SNS",
      "AWS Cognito",
      "AWS SQS",
      "AWS RDS MySQL",
      "AWS EKS",
    ],
    bullets: [
      "Built Spring Boot REST APIs integrating AWS SNS, Cognito, SQS, and RDS MySQL — reducing data retrieval time by 35%.",
      "Managed hybrid cloud deployments on AWS EKS and SAP BTP Cloud Foundry, maintaining 99.9% availability.",
    ],
    highlight: "99.9% availability",
  },
  {
    name: "AID-IPH",
    fullName: "AI-Powered Payroll & HR Platform",
    period: "Nov 2023 – Mar 2024",
    techStack: [
      "Java 11",
      "Spring Boot",
      "Spring WebFlux",
      "Apache Kafka",
      "MongoDB",
      "FeignClient",
      "JUnit",
    ],
    bullets: [
      "Built 8+ reactive microservices processing 5000+ events/day using Spring WebFlux and Apache Kafka.",
      "Achieved 85% code coverage with 100+ JUnit tests.",
    ],
    highlight: "5000+ events/day",
  },
  {
    name: "Book Einstein",
    fullName: "E-Learning Subscription Platform",
    period: "Jul 2023 – Oct 2023",
    techStack: [
      "Java 11",
      "Spring Boot",
      "Apache Kafka",
      "MongoDB",
      "Swagger",
      "REST API",
    ],
    bullets: [
      "Built 12+ REST APIs handling 2000+ daily transactions; reduced frontend integration issues by 50% via Swagger/OpenAPI.",
    ],
    highlight: "2000+ daily transactions",
  },
];

export const education = {
  degree: "Bachelor of Technology (B.Tech), Computer Science & Engineering",
  institution: "Jharkhand University of Technology",
  period: "2018 – 2022",
};

export const awards = [
  {
    title: "Third Prize, Build#thon 2026",
    org: "KIBA Labs",
    date: "October 2026",
    description:
      "Won third prize with team Vasistha-10 at Build#thon 2026, the AI hackathon organised by KIBA Labs at STPI Patna.",
    icon: "🥉",
  },
  {
    title: "Employee of the Year",
    org: "KIBA Labs",
    date: "January 2026",
    description:
      "Recognised as Employee of the Year at KIBA Labs 7th Anniversary (10 January 2026) for exceptional contributions to enterprise cloud application development on SAP BTP and SAP CAP.",
    icon: "🏆",
    link: "https://www.linkedin.com/posts/employee-of-the-year-we-are-proud-to-share-7424697274892496896-I717",
  },
  {
    title: "Platinum Award",
    org: "KIBA Labs",
    date: "October 2025",
    description:
      "Awarded Platinum Certificate of Achievement for consistently outstanding technical delivery, client satisfaction, and cross-team collaboration on enterprise SAP BTP projects.",
    icon: "🥇",
    link: "https://www.linkedin.com/posts/kiba-labs_kibalabs-platinumaward-employeerecognition-activity-7387041909912854528-CE1Y",
  },
];

export const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "15+", label: "OData V4 Services for MCM" },
  { value: "5+", label: "Utility Distributors Served" },
  { value: "10+", label: "Microservices Built" },
];
