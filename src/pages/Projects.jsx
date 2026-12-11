import {
  Shield,
  Archive,
  Car,
  Landmark,
  Recycle,
  TrendingUp,
  Bug,
  Activity,
  ScanSearch,
  Microscope,
  Cloud,
  ListTodo,
  MessageSquare,
  Cpu,
  Workflow,
  Building2,
  Siren,
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Personal Firewall Using Python",
    category: "Network Security",
    icon: Shield,
    description:
      "A Python-based personal firewall project focused on monitoring network traffic and applying firewall filtering concepts to improve system security.",
    technologies: ["Python", "Network Security", "Firewall Concepts"],
  },
  {
    number: "02",
    title: "Social Media Archival Tool",
    category: "Digital Forensics",
    icon: Archive,
    description:
      "A social media archival project designed to preserve social media information and support the examination of potentially fraudulent and normal activity.",
    technologies: ["TypeScript", "Social Media Archival", "Activity Analysis"],
  },
  {
    number: "03",
    title: "CANVIGIL",
    category: "AI & Automotive Security",
    icon: Car,
    description:
      "A generalizable and explainable intrusion detection system for in-vehicle CAN networks. It combines rule-based detection, machine learning and explainable alerts to identify suspicious vehicle network activity.",
    technologies: [
      "Python",
      "Machine Learning",
      "Autoencoders",
      "SHAP",
      "FastAPI",
      "React",
      "SocketCAN",
    ],
  },
  {
    number: "04",
    title: "Tamira – Tamil Nadu Tourism App",
    category: "AI & Tourism",
    icon: Landmark,
    description:
      "An AI-powered cultural tourism platform designed to support immersive heritage exploration and intelligent pilgrimage experiences across Tamil Nadu.",
    technologies: ["TypeScript", "AI-powered Application", "Tourism Technology"],
  },
  {
    number: "05",
    title: "ReLoop AI",
    category: "AI & Sustainability",
    icon: Recycle,
    description:
      "An AI-powered circular economy platform focused on intelligent waste management and sustainable resource recovery.",
    technologies: ["TypeScript", "AI-powered Platform", "Circular Economy"],
  },
  {
    number: "06",
    title: "Employee Salary Prediction",
    category: "Machine Learning",
    icon: TrendingUp,
    description:
      "A predictive modelling project exploring the use of employee-related data to estimate salary outcomes.",
    technologies: ["Predictive Modelling", "Data Analysis"],
  },
  {
    number: "07",
    title: "VulnGuard – Web Vulnerability Scanner",
    category: "Web Application Security",
    icon: Bug,
    description:
      "A lightweight web-based vulnerability assessment tool for authorized targets. It identifies open ports, exposed software versions and common security weaknesses, then presents risk scores and scan reports.",
    technologies: [
      "Python",
      "Flask",
      "HTML",
      "CSS",
      "JavaScript",
      "SQLite",
      "ReportLab",
    ],
  },
  {
    number: "08",
    title: "Mini-SOC – Threat Detection & Incident Investigation",
    category: "SOC & Blue Team",
    icon: Activity,
    description:
      "A security operations platform concept for analysing security logs, identifying suspicious activity through rule-based detection, generating alerts and supporting incident investigation.",
    technologies: ["TypeScript", "React", "Vite", "Tailwind CSS", "Log Analysis"],
  },
  {
    number: "09",
    title: "TrustLens AI",
    category: "Digital Trust & Forensics",
    icon: ScanSearch,
    description:
      "An explainable digital trust verification platform that examines websites, URLs, documents, emails and QR codes using verification checks, metadata analysis and AI-assisted reasoning. It generates trust scores and investigation reports.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Express.js",
      "Python",
      "OpenCV",
      "Tesseract OCR",
      "PyMuPDF",
      "Docker",
    ],
  },
  {
    number: "10",
    title: "Enterprise Asset Intelligence & Information Exposure",
    category: "Threat Intelligence & Analysis",
    icon: ScanSearch,
    description:
      "Research into enterprise asset discovery concepts, information exposure risks, threat behaviour, indicators of compromise and defensive detection approaches.",
    technologies: [
      "Threat Analysis",
      "IoC Analysis",
      "YARA",
      "Sigma",
      "Detection Engineering",
    ],
  },
  {
    number: "11",
    title: "Multi-Source Surveillance Threat Analysis",
    category: "Threat Behaviour Analysis",
    icon: Activity,
    description:
      "Research into multi-source data exposure risks, conceptual threat architecture, execution-flow analysis and defensive detection opportunities.",
    technologies: [
      "Threat Analysis",
      "IoC Analysis",
      "YARA",
      "Sigma",
      "Reverse Engineering",
    ],
  },
  {
    number: "12",
    title: "PowerShell-Based Fileless Threat Analysis",
    category: "Windows Security Research",
    icon: Microscope,
    description:
      "Research into PowerShell abuse, suspicious scripting behaviour, fileless execution concepts and endpoint detection approaches.",
    technologies: [
      "PowerShell",
      "Windows Security",
      "IoC Analysis",
      "YARA",
      "Sigma",
    ],
  },
  {
    number: "13",
    title: "WMI-Based Fileless Threat Analysis",
    category: "Windows Threat Detection",
    icon: Shield,
    description:
      "Research into Windows Management Instrumentation, suspicious WMI activity, persistence-related risks and defensive monitoring approaches.",
    technologies: [
      "WMI",
      "Windows Security",
      "IoC Analysis",
      "YARA",
      "Sigma",
      "Detection Engineering",
    ],
  },
  {
    number: "14",
    title: "Kimai-TechForce – Cloud-Native Infrastructure & CI/CD",
    category: "Cloud & DevSecOps",
    icon: Cloud,
    description:
      "A cloud-native deployment project involving the containerization and migration of Kimai time-tracking software, automated CI/CD, infrastructure as code and multi-cloud monitoring.",
    technologies: [
      "Docker",
      "Jenkins",
      "Terraform",
      "AWS",
      "GCP",
      "PostgreSQL",
      "Prometheus",
      "Grafana",
    ],
  },
  {
    number: "15",
    title: "Taskaroa – AI-Powered Productivity Workspace",
    category: "AI & Productivity",
    icon: ListTodo,
    description:
      "An AI-powered productivity workspace designed to bring task planning, notes, schedules and focus-related activities together in one organised environment.",
    technologies: ["AI-powered Application", "Task Management", "Productivity Tools"],
  },
  {
    number: "16",
    title: "Incident Communications Generator",
    category: "Incident Response",
    icon: MessageSquare,
    description:
      "A Python-based tool that transforms structured incident information into audience-specific communications for technical responders, management and staff. It validates JSON input and generates Markdown outputs.",
    technologies: ["Python", "JSON", "Markdown Generation", "Incident Communication"],
  },
  {
    number: "17",
    title: "E-Waste Classification Using ResNet50",
    category: "AI & Image Classification",
    icon: Cpu,
    description:
      "An image classification project using transfer learning with ResNet50 to classify electronic waste into ten categories, supporting technology-assisted e-waste identification.",
    technologies: [
      "Python",
      "TensorFlow",
      "ResNet50",
      "Transfer Learning",
      "Image Classification",
      "Jupyter Notebook",
    ],
  },
  {
    number: "18",
    title: "SOAR–EDR Automation Lab",
    category: "Security Automation",
    icon: Workflow,
    description:
      "A practical security automation lab exploring how Security Orchestration, Automation and Response (SOAR) workflows can work alongside Endpoint Detection and Response (EDR) capabilities.",
    technologies: ["SOAR", "EDR", "Security Automation", "Incident Response"],
  },
  {
    number: "19",
    title: "Enterprise Security Assessment & Threat Intelligence",
    category: "VAPT & Threat Intelligence",
    icon: Building2,
    description:
      "An enterprise-focused security assessment and threat intelligence project involving reconnaissance, vulnerability assessment and the analysis of security risks.",
    technologies: [
      "Nmap",
      "Kali Linux",
      "Metasploitable 2",
      "Reconnaissance",
      "Vulnerability Assessment",
      "Threat Intelligence",
    ],
  },
  {
    number: "20",
    title: "SOC Operations & Incident Response",
    category: "SOC & Blue Team",
    icon: Siren,
    description:
      "A practical SOC-focused project covering security monitoring, log analysis, incident investigation and response workflows.",
    technologies: [
      "SOC Operations",
      "Log Analysis",
      "Security Monitoring",
      "Incident Investigation",
      "Incident Response",
    ],
  },

  {
    number: "21",
    title: "Password Strength Analyzer",
    category: "Password Security",
    icon: Shield,
    description:
      "A password analysis tool that evaluates password length, complexity and uniqueness, and provides suggestions to help users create stronger passwords.",
    technologies: [
      "Password Security",
      "Password Analysis",
      "Cryptography Concepts",
    ],
  },
  {
    number: "22",
    title: "Phishing Email Detection Model",
    category: "AI & Email Security",
    icon: ScanSearch,
    description:
      "A machine learning model that analyses email content and URL-related features to classify messages as phishing or legitimate, with performance evaluation using accuracy and a confusion matrix.",
    technologies: [
      "Python",
      "Scikit-learn",
      "Machine Learning",
      "Feature Extraction",
      "Model Evaluation",
    ],
  },
  {
    number: "23",
    title: "Secure Login System",
    category: "Application Security",
    icon: Shield,
    description:
      "A secure login application featuring user registration, password hashing, input validation, session management and protection against common authentication vulnerabilities.",
    technologies: [
      "Password Hashing",
      "bcrypt / Argon2",
      "Input Validation",
      "Session Management",
      "SQL Injection Prevention",
    ],
  },

];

function ProjectCard({ project }) {
  const Icon = project.icon;

  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-number">{project.number}</span>
        <span className="project-icon">
          <Icon size={23} strokeWidth={1.8} />
        </span>
      </div>

      <p className="project-category">{project.category}</p>
      <h2>{project.title}</h2>
      <p className="project-description">{project.description}</p>

      <div className="project-tech">
        <h3>Tools & Technologies</h3>
        <div className="project-tags">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section className="projects-page">
      <div className="projects-heading">
        <p className="eyebrow">DEEPIKA S. | PORTFOLIO</p>
        <h1>Projects</h1>
        <p>
          A collection of projects exploring cybersecurity, digital forensics,
          artificial intelligence, networking, cloud technologies and software
          development.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.number} project={project} />
        ))}
      </div>
    </section>
  );
}
