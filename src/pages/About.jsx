import {
  ShieldCheck,
  Network,
  Code,
  Search,
  BookOpen,
  Target,
  Cloud,
  LockKeyhole,
  BrainCircuit,
  Bug,
} from "lucide-react";

const interests = [
  {
    icon: ShieldCheck,
    title: "Defensive Security",
    text: "SOC operations, threat monitoring and blue team practices.",
  },
  {
    icon: Network,
    title: "Network Security",
    text: "Understanding networks, communication and security protocols.",
  },
  {
    icon: Code,
    title: "Ethical Hacking & VAPT",
    text: "Exploring vulnerabilities and practical security testing.",
  },
  {
    icon: Search,
    title: "Digital Forensics",
    text: "Cyber forensics, digital evidence and digital investigations.",
  },
  {
    icon: Cloud,
    title: "Cloud Security",
    text: "Exploring cloud infrastructure, security configurations and access protection.",
  },
  {
    icon: LockKeyhole,
    title: "Cryptography & Secure Protocols",
    text: "Understanding encryption, secure communication and security protocols.",
  },
  {
    icon: BrainCircuit,
    title: "AI in Digital Forensics",
    text: "Exploring AI-assisted investigations and digital evidence analysis.",
  },
  {
    icon: Bug,
    title: "Security Research & CTF",
    text: "Practising through hands-on security challenges, CTFs and technical research.",
  },
];

export default function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <p className="about-kicker">GET TO KNOW ME</p>
        <h1>About <span>Me</span></h1>
        <p className="about-subtitle">
          A little about my background, interests and approach to cybersecurity.
        </p>
      </section>

      <section className="about-introduction">
        <div className="about-intro-heading">
          <p className="about-kicker">WHO I AM</p>
          <h2>Curious about technology. Passionate about security.</h2>
        </div>

        <div className="about-intro-text">
          <p>
            I am Deepika S., a Computer Science and Engineering student
            specialising in Cybersecurity at Jerusalem College of Engineering.
            I am passionate about understanding how digital systems operate,
            identifying security challenges and exploring ways to protect them.
          </p>
          <p>
            My interests cover defensive and offensive security, networking,
            cloud security, vulnerability assessment, cyber forensics and
            secure communication. I enjoy exploring how these areas connect
            and how security concepts can be applied to practical problems.
          </p>
        </div>
      </section>

      <section className="about-approach">
        <div className="about-section-heading">
          <p className="about-kicker">MY APPROACH</p>
          <h2>Learning Beyond the Classroom</h2>
          <p>
            I believe cybersecurity skills grow through curiosity,
            experimentation and consistent hands-on practice.
          </p>
        </div>

        <div className="about-approach-grid">
          <article className="about-approach-card">
            <BookOpen />
            <h3>Continuous Learning</h3>
            <p>
              Exploring new concepts, security technologies and research
              across different cybersecurity domains.
            </p>
          </article>

          <article className="about-approach-card">
            <Code />
            <h3>Hands-on Practice</h3>
            <p>
              Applying what I learn through technical projects, practical
              labs and security challenges.
            </p>
          </article>

          <article className="about-approach-card">
            <Target />
            <h3>Problem Solving</h3>
            <p>
              Understanding real-world security problems and exploring
              practical ways to approach them.
            </p>
          </article>
        </div>
      </section>

      <section className="about-interests">
        <div className="about-section-heading">
          <p className="about-kicker">AREAS I EXPLORE</p>
          <h2>My Cybersecurity Interests</h2>
        </div>

        <div className="about-interest-grid">
          {interests.map(({ icon: Icon, title, text }) => (
            <article className="about-interest-card" key={title}>
              <div className="about-interest-icon">
                <Icon />
              </div>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-goal">
        <p className="about-kicker">LOOKING AHEAD</p>
        <h2>Building Skills. Exploring Possibilities.</h2>
        <p>
          My goal is to keep strengthening my technical foundation,
          gain practical exposure to cybersecurity challenges and
          contribute to developing safer digital environments.
          I look forward to learning, collaborating and growing
          through meaningful projects and real-world experiences.
        </p>
      </section>
    </main>
  );
}
