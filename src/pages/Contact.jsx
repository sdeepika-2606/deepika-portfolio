import {
  Mail,
  Phone,
  Globe,
  Code,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const contactDetails = [
  {
    label: "Email",
    value: "deepikasubramani2606@gmail.com",
    href: "mailto:deepikasubramani2606@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "9840584712",
    href: "tel:+919840584712",
    icon: Phone,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/deepika-s2606",
    href: "https://www.linkedin.com/in/deepika-s2606",
    icon: Globe,
  },
  {
    label: "GitHub",
    value: "github.com/sdeepika-2606",
    href: "https://github.com/sdeepika-2606",
    icon: Code,
  },
];

export default function Contact() {
  return (
    <section className="page-container contact-page">
      <div className="contact-orb contact-orb-one"></div>
      <div className="contact-orb contact-orb-two"></div>
      <div className="contact-orb contact-orb-three"></div>
      <div className="contact-orb contact-orb-four"></div>

      <div className="contact-content">
        <p className="eyebrow">DEEPIKA S. | PORTFOLIO</p>

        <div className="contact-heading">
          <h1>Let's Connect</h1>
          <p>Have an idea, opportunity, or simply want to talk?</p>
        </div>

        <div className="contact-layout">
          <div className="contact-profile">
            <div className="contact-image-wrapper">
              <img
                src="/images/deepika-profile.png"
                alt="Deepika S."
                className="contact-profile-image"
              />
            </div>

            <h2>Deepika S.</h2>
            <p className="contact-designation">Cybersecurity Enthusiast</p>

            <div className="contact-degree">
              B.E. Computer Science and Engineering
              <span>(Cybersecurity)</span>
              <small>Jerusalem College of Engineering</small>
            </div>

            <div className="contact-profile-line"></div>

            <p className="contact-intro">
              I'm always interested in connecting with people who share a
              passion for cybersecurity, technology, and innovation. Whether
              it's discussing security projects, exploring collaboration
              opportunities, or exchanging ideas, feel free to reach out.
              Let's connect, share knowledge, and grow together!
            </p>
          </div>

          <div className="contact-details">
            <div className="contact-details-heading">
              <span>GET IN TOUCH</span>
              <h2>Contact Information</h2>
              <p>
                You can reach me through any of the platforms below. I'll be
                glad to hear from you.
              </p>
            </div>

            <div className="contact-links">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    className="contact-link-card"
                    href={item.href}
                    target={item.label === "Email" || item.label === "Phone" ? undefined : "_blank"}
                    rel="noreferrer"
                    key={item.label}
                  >
                    <span className="contact-link-icon">
                      <Icon size={22} />
                    </span>

                    <span className="contact-link-text">
                      <small>{item.label}</small>
                      <strong>{item.value}</strong>
                    </span>

                    <ArrowUpRight
                      className="contact-link-arrow"
                      size={19}
                    />
                  </a>
                );
              })}
            </div>

            <div className="contact-bottom-note">
              <Sparkles size={18} />
              <span>Open to meaningful connections and opportunities.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
