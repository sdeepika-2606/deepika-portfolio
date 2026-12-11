import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const domains = [
  "SOC Operations",
  "Networking",
  "Ethical Hacking",
  "Blue Team",
  "Vulnerability Assessment & Penetration Testing (VAPT)",
  "Cloud Security",
  "Cyber Forensics",
  "Digital Evidence",
  "AI in Digital Forensics",
  "Cryptography",
  "Security Protocols",
];

export default function Home() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="home-content">
          <p className="home-greeting">Hello, I'm</p>
          <h1 className="home-name">Deepika <span>S.</span></h1>
          <h2 className="home-role">Cybersecurity Enthusiast</h2>
          <p className="home-tagline">Explore. Learn. Secure.</p>

          <p className="home-intro">
            I’m a Cybersecurity Enthusiast passionate about understanding how
            digital systems work and how they can be protected. My interests
            span security operations, networking, ethical hacking, blue teaming,
            vulnerability assessment, cloud security, and digital forensics.
            I enjoy exploring security challenges through hands-on projects,
            practical labs, and research while continuously developing my
            technical skills and learning to build more secure digital environments.
          </p>

          <div className="home-buttons">
            <Link to="/projects" className="home-btn home-btn-primary">
              Explore My Work <ArrowRight size={17} />
            </Link>
            <Link to="/contact" className="home-btn home-btn-outline">
              Contact Me
            </Link>
          </div>
        </div>

        <div className="home-visual">
          <div className="portrait-halo" />
          <div className="portrait-circle">
            <img
              src="/images/deepika-profile.png"
              alt="Portrait of Deepika S."
              className="home-profile-image"
            />
          </div>
        </div>
      </section>

      <section className="home-domains">
        <div className="domains-heading">
          <p className="section-kicker">MY LEARNING JOURNEY</p>
          <h2>Exploring the World of Cybersecurity</h2>
          <p>
            My learning journey brings together different areas of cybersecurity,
            from identifying vulnerabilities and understanding network threats
            to exploring defensive security and digital investigations. I’m
            interested in developing practical skills in SOC operations,
            penetration testing, cyber forensics, digital evidence analysis,
            AI-assisted investigations, and secure communication protocols.
            Each area gives me an opportunity to understand real-world security
            challenges and explore how different technologies contribute to a
            safer digital environment.
          </p>
        </div>

        <div className="domain-marquee">
          <div className="domain-marquee-track">
            {[...domains, ...domains].map((domain, index) => (
              <span className="domain-chip" key={`${domain}-${index}`}>
                {domain}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
