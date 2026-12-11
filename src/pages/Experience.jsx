import {
  ShieldCheck,
  Cloud,
  Network,
  Search,
  FileSearch,
  CalendarDays,
  Monitor,
  MapPin,
  Clock3,
  BriefcaseBusiness,
} from "lucide-react";

const experiences = [
  {
    number: "01",
    role: "Cyber Forensic Intern",
    organization: "LEGILOOM",
    period: "November 01 – November 30, 2026",
    duration: "1 Month",
    mode: "Online",
    icon: FileSearch,
    definition:
      "Cyber forensics focuses on identifying, collecting, preserving and analysing digital evidence from computers, devices and other digital sources. It helps support investigations while maintaining the integrity of evidence.",
    areas: ["Digital Evidence", "Evidence Preservation", "Forensic Analysis", "Investigation"],
  },
  {
    number: "02",
    role: "Cybersecurity Intern",
    organization: "Thiranex",
    period: "August 31 – September 30, 2026",
    duration: "1 Month",
    mode: "Online",
    icon: ShieldCheck,
    definition:
      "Cybersecurity involves protecting systems, applications, networks and data from digital threats. It includes understanding security weaknesses, identifying risks and applying suitable defensive practices.",
    areas: ["Cybersecurity Fundamentals", "Threat Awareness", "Security Practices", "Risk Analysis"],
  },
  {
    number: "03",
    role: "Network Security Intern",
    organization: "Cyber Ledger",
    period: "May – August 2026",
    duration: "4 Months",
    mode: "Online",
    icon: Network,
    definition:
      "Network security focuses on protecting network infrastructure, monitoring communication and controlling access to network resources. It involves understanding network threats, security controls and defensive monitoring.",
    areas: ["Network Security", "Network Monitoring", "Threat Analysis", "Security Controls"],
  },
  {
    number: "04",
    role: "Cybersecurity Intern",
    organization: "Tamil Nadu Police – Cyber Crime Wing",
    period: "June 01 – July 30, 2026",
    duration: "2 Months",
    mode: "Offline",
    icon: Search,
    definition:
      "Cybercrime investigation focuses on understanding digital offences, examining electronic information and supporting the investigation of cyber incidents. Digital evidence handling and awareness of cybercrime investigation procedures are important areas.",
    areas: ["Cybercrime Awareness", "Digital Investigation", "Evidence Handling", "Incident Analysis"],
  },
  {
    number: "05",
    role: "Cloud Security & DevOps Intern",
    organization: "TechForce Services",
    period: "June 25 – July 15, 2025",
    duration: "Approximately 3 Weeks",
    mode: "Offline",
    icon: Cloud,
    definition:
      "Cloud security protects cloud-hosted infrastructure, applications and data through access controls, secure configurations and monitoring. DevOps combines development and operations practices to support reliable software delivery and automation.",
    areas: ["Cloud Security", "DevOps", "Infrastructure", "CI/CD Concepts"],
  },
  {
    number: "06",
    role: "Cybersecurity Intern",
    organization: "Elevate Labs",
    period: "June – July 2025",
    duration: "2 Months",
    mode: "Online",
    icon: ShieldCheck,
    definition:
      "Cybersecurity focuses on identifying and reducing digital security risks through security assessment, threat awareness and defensive techniques. It builds an understanding of how systems and information can be protected against cyber threats.",
    areas: ["Security Fundamentals", "Threat Awareness", "Risk Identification", "Defensive Security"],
  },
];

export default function Experience() {
  return (
    <main className="experience-page">
      <section className="experience-hero">
        <p className="experience-kicker">DEEPIKA S. | PORTFOLIO</p>
        <h1>Internship <span>Experience</span></h1>
        <p>
          My professional learning journey through cybersecurity, network
          security, cloud security, DevOps and digital forensics.
        </p>
      </section>

      <section className="experience-content">
        <div className="experience-section-heading">
          <p className="experience-label">PROFESSIONAL JOURNEY</p>
          <h2>Where I've Gained Experience</h2>
          <p>
            Each experience introduced me to different areas of technology
            and helped me understand practical security concepts.
          </p>
        </div>

        <div className="experience-grid">
          {experiences.map((item) => {
            const Icon = item.icon;

            return (
              <article className="experience-card" key={item.number}>
                <div className="experience-card-top">
                  <span className="experience-number">{item.number}</span>
                  <div className="experience-icon">
                    <Icon />
                  </div>
                </div>

                <p className="experience-type">INTERNSHIP</p>
                <h3>{item.role}</h3>
                <h4>{item.organization}</h4>

                <div className="experience-meta">
                  <span><CalendarDays /> {item.period}</span>
                  <span><Clock3 /> {item.duration}</span>
                  <span>
                    {item.mode === "Online" ? <Monitor /> : <MapPin />}
                    {item.mode}
                  </span>
                </div>

                <div className="experience-definition">
                  <h5><ShieldCheck /> Role Overview</h5>
                  <p>{item.definition}</p>
                </div>

                <div className="experience-focus">
                  <h5>Key Focus Areas</h5>
                  <div className="experience-tags">
                    {item.areas.map((area) => (
                      <span key={area}>{area}</span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
