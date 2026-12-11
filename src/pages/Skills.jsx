import {
  Code2,
  Network,
  ShieldCheck,
  Globe,
  Bug,
  Eye,
  Siren,
  Search,
  BrainCircuit,
  Radio,
  LockKeyhole,
  Cloud,
  GitBranch,
  Fingerprint,
  Terminal,
  Activity,
  Database,
  FileSearch,
  Server,
  ScanSearch,
  Wrench,
} from "lucide-react";

const skillCategories = [
  {
    icon: Code2,
    title: "Programming & Scripting",
    skills: [
      "Python", "C", "JavaScript", "HTML", "CSS", "Bash", "SQL",
      "Programming Fundamentals", "Scripting Basics"
    ],
  },
  {
    icon: Network,
    title: "Networking",
    skills: [
      "TCP/IP", "OSI Model", "DNS", "DHCP", "HTTP/HTTPS",
      "Subnetting", "Routing", "Switching", "Network Ports",
      "Packet Analysis", "Firewalls", "VPN Fundamentals"
    ],
  },
  {
    icon: ShieldCheck,
    title: "Ethical Hacking",
    skills: [
      "Reconnaissance", "Information Gathering", "Port Scanning",
      "Enumeration", "Service Detection", "Exploitation Fundamentals",
      "Privilege Escalation Concepts", "Security Testing"
    ],
  },
  {
    icon: Globe,
    title: "Web Application Security",
    skills: [
      "OWASP Top 10", "SQL Injection", "Cross-Site Scripting (XSS)",
      "Authentication Testing", "Session Security",
      "Access Control Testing", "API Security",
      "Input Validation", "Web Security Fundamentals"
    ],
  },
  {
    icon: Bug,
    title: "Vulnerability Assessment & Penetration Testing",
    skills: [
      "Vulnerability Assessment", "Penetration Testing",
      "Vulnerability Identification", "Risk Assessment",
      "Security Testing", "Vulnerability Validation",
      "Remediation Recommendations", "Technical Reporting"
    ],
  },
  {
    icon: Eye,
    title: "SOC & Blue Team",
    skills: [
      "SOC Fundamentals", "SIEM Fundamentals", "Log Analysis",
      "Alert Triage", "Threat Monitoring", "Threat Detection",
      "IDS/IPS", "Security Auditing", "Incident Monitoring",
      "Defensive Security"
    ],
  },
  {
    icon: Siren,
    title: "Incident Response",
    skills: [
      "Incident Handling", "Incident Investigation",
      "Digital Evidence Collection", "Threat Identification",
      "Incident Documentation", "Security Event Analysis",
      "Incident Response Lifecycle"
    ],
  },
  {
    icon: Fingerprint,
    title: "Digital Forensics",
    skills: [
      "Disk Forensics", "Memory Forensics", "File System Analysis",
      "File Metadata Analysis", "Evidence Acquisition",
      "Evidence Preservation", "Timeline Analysis",
      "Digital Evidence Examination"
    ],
  },
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning in Cybersecurity",
    skills: [
      "Machine Learning Fundamentals", "Anomaly Detection",
      "Autoencoders", "Feature Engineering",
      "Model Evaluation", "Explainable AI",
      "SHAP Explainability", "Intrusion Detection"
    ],
  },
  {
    icon: Radio,
    title: "Network & CAN Security",
    skills: [
      "CAN Bus Fundamentals", "CAN Frame Analysis",
      "SocketCAN", "Vehicle Network Security",
      "Intrusion Detection Systems", "Network Traffic Analysis",
      "Anomaly Detection", "Real-Time Monitoring"
    ],
  },
  {
    icon: LockKeyhole,
    title: "Cryptography & Secure Protocols",
    skills: [
      "Symmetric Encryption", "AES-256-GCM", "SHA-256",
      "TLS 1.3", "Public-Key Cryptography",
      "Key Exchange", "Kyber / ML-KEM",
      "Secure Communication Protocols"
    ],
  },
  {
    icon: Cloud,
    title: "Cloud Security",
    skills: [
      "Cloud Security Fundamentals", "Cloud Infrastructure",
      "Identity & Access Management", "Access Control",
      "Cloud Configuration Security", "Data Protection",
      "Cloud Threat Fundamentals"
    ],
  },
  {
    icon: GitBranch,
    title: "Secure Development",
    skills: [
      "Secure Coding Fundamentals", "REST APIs",
      "React", "FastAPI", "SQLite",
      "Input Validation", "Authentication Concepts",
      "Git", "GitHub"
    ],
  },
  {
    icon: Search,
    title: "OSINT & Threat Intelligence",
    skills: [
      "OSINT Fundamentals", "Information Gathering",
      "Digital Footprint Analysis", "Domain Intelligence",
      "Threat Intelligence Fundamentals",
      "Public Information Analysis"
    ],
  },
];

const toolCategories = [
  {
    icon: Network,
    title: "Network Analysis & Scanning Tools",
    skills: ["Nmap", "Masscan", "Wireshark", "tcpdump", "Netcat", "Zeek"],
  },
  {
    icon: Globe,
    title: "Web Security Testing Tools",
    skills: ["Burp Suite", "OWASP ZAP", "Nikto", "SQLmap", "Gobuster", "FFUF"],
  },
  {
    icon: Bug,
    title: "Penetration Testing & Vulnerability Tools",
    skills: [
      "Metasploit", "Hydra", "John the Ripper", "Hashcat",
      "Nessus", "OpenVAS", "Nuclei"
    ],
  },
  {
    icon: Activity,
    title: "SOC & Network Defence Tools",
    skills: ["Splunk", "Wazuh", "ELK Stack", "Snort", "Suricata"],
  },
  {
    icon: FileSearch,
    title: "Digital Forensics Tools",
    skills: ["Autopsy", "FTK Imager", "Volatility", "Sleuth Kit", "ExifTool"],
  },
  {
    icon: Terminal,
    title: "Malware Analysis & Security Utilities",
    skills: ["Ghidra", "YARA", "REMnux", "CyberChef", "OpenSSL"],
  },
  {
    icon: ScanSearch,
    title: "OSINT, Cloud & Development Tools",
    skills: [
      "Maltego", "theHarvester", "SpiderFoot",
      "Prowler", "ScoutSuite", "Trivy", "Semgrep",
      "Docker", "Git", "GitHub"
    ],
  },
];

function SkillCard({ icon: Icon, title, skills }) {
  return (
    <article className="skill-card">
      <div className="skill-icon">
        <Icon />
      </div>

      <h3>{title}</h3>

      <div className="skill-tags">
        {skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </article>
  );
}

export default function Skills() {
  return (
    <main className="skills-page">
      <section className="skills-hero">
        <p className="skills-kicker">MY TECHNICAL EXPERTISE</p>
        <h1>Skills <span>& Technologies</span></h1>
        <p>
          Technical knowledge, security concepts and tools I explore
          across different areas of cybersecurity.
        </p>
      </section>

      <section className="skills-content">
        <div className="skills-heading">
          <p className="skills-kicker">WHAT I WORK WITH</p>
          <h2>Technical Skills</h2>
          <p>
            An overview of the programming languages, technical concepts
            and cybersecurity domains I have explored through learning,
            practical labs and projects.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <SkillCard key={category.title} {...category} />
          ))}
        </div>
      </section>

      <section className="tools-content">
        <div className="skills-heading">
          <p className="skills-kicker">MY CYBERSECURITY TOOLKIT</p>
          <h2>Tools & Platforms</h2>
          <p>
            Security tools and platforms across network analysis,
            penetration testing, defensive security and digital forensics.
          </p>
        </div>

        <div className="skills-grid">
          {toolCategories.map((category) => (
            <SkillCard key={category.title} {...category} />
          ))}
        </div>
      </section>
    </main>
  );
}
