const achievements = [
  {
    category: "Certification & Training",
    title: "ThunderCipher – VAPT Practitioner",
    description:
      "Achieved the VAPT Practitioner credential, demonstrating learning and practical engagement with vulnerability assessment and penetration testing concepts.",
    icon: "🛡️",
  },
  {
    category: "CTF Competition",
    title: "SecLeaf Q4 Operations CTF",
    description:
      "Participated in the SecLeaf Q4 Operations CTF and secured 322nd rank with 1,030 points through cybersecurity challenges.",
    result: "Rank 322 | 1,030 Points",
    icon: "🏆",
  },
  {
    category: "AI Hackathon",
    title: "TCS iON AI Hackathon – Factory Shield",
    description:
      "Proposed Factory Shield, an AI-powered industrial OT/ICS security monitoring and attack correlation platform designed to identify industrial cybersecurity threats and support security monitoring.",
    icon: "🤖",
  },
  {
    category: "Digital Forensics",
    title: "Decode the Crime – ForensicsPedia",
    description:
      "Participated in Decode the Crime, a digital forensics-focused competition organised by ForensicsPedia, exploring investigative approaches to understanding cybercrime.",
    icon: "🔎",
  },
  {
    category: "Article Writing",
    title: "Cybersecurity Awareness Week 2026 – Cyber Chronicles",
    description:
      "Participated in the article-writing activity with the submission titled “Beyond the Screen: How Digital Forensics Uncovers the Truth Behind Cybercrime”, highlighting the role of digital forensics in cybercrime investigations.",
    icon: "📝",
  },
  {
    category: "Cybersecurity Summit",
    title: "OWASP Security Summit 2026",
    description:
      "Participated in the OWASP Security Summit 2026, organised by Knight Secured in collaboration with Cyber Leelawat, to engage with cybersecurity discussions and security practices.",
    icon: "🌐",
  },
  {
    category: "CTF Competition",
    title: "Hackerverse CTF – EC-Council",
    description:
      "Participated in the Hackerverse CTF competition focused on Digital Forensics and Incident Response, organised by EC-Council.",
    icon: "🚩",
  },
  {
    category: "Hackathon – Finalist",
    title: "IEEE SmartAithon 2026 – ReLoop",
    description:
      "Shortlisted for the final round with teammate Divya J. to develop the ReLoop application. The hackathon was conducted by IEEE KCE SB CIS Chapter in association with the Department of Artificial Intelligence and Data Science under the IEEE Smart Cities Ambassador Program.",
    result: "Shortlisted for Final Round",
    icon: "♻️",
  },
  {
    category: "Learning Challenge",
    title: "14 Days – 14 Challenges | Ping My Network",
    description:
      "Completed the 14-day, 14-challenge learning programme conducted by Ping My Network as part of its Helpdesk to Network Engineer learning path, exploring networking concepts and practical challenges.",
    result: "14-Day Challenge",
    icon: "🌐",
  },
  {
    category: "Space Technology Hackathon",
    title: "Bharatiya Antariksh Hackathon 2026",
    description:
      "Participated in the Bharatiya Antariksh Hackathon 2026, presented by the Indian Space Research Organisation (ISRO) and powered by Hack2skill, by submitting an idea addressing the hackathon theme.",
    icon: "🚀",
  },
  {
    category: "National-Level Hackathon",
    title: "HackHazards 2026",
    description:
      "Participated in HackHazards 2026 and worked with teammate(s) on two project ideas: ReLoop AI and Tamira, a tourism application.",
    icon: "💡",
  },
  {
    category: "Learning Challenge",
    title: "TryHackMe Hacker Holidays 2026 – The Bytes Lotus",
    description:
      "Completed the 14-day Hacker Holidays learning challenge, finishing 14 challenges and 14 rooms to strengthen cybersecurity knowledge through hands-on learning.",
    result: "14 Days | 14 Challenges | 14 Rooms",
    icon: "🎯",
  },
  {
    category: "AI Hackathon",
    title: "ChatGPT Codex Hackathon 2026 – Taskaroa",
    description:
      "Participated in the hackathon organised by BlockseBlock and developed Taskaroa, an AI-powered productivity platform designed to make task management more intelligent and personalised.",
    icon: "⚙️",
  },
  {
    category: "Technical Bootcamp",
    title: "Windows Forensics Analysis Bootcamp – C-DAC",
    description:
      "Successfully completed the Windows Forensics Analysis Bootcamp conducted by the Centre for Development of Advanced Computing (C-DAC), Thiruvananthapuram, from 25 May 2026 to 19 June 2026.",
    result: "25 May – 19 June 2026",
    icon: "💻",
  },
  {
    category: "CTF Competition",
    title: "Cyber Apocalypse CTF 2026",
    description:
      "Participated as part of Team Flagger United in Cyber Apocalypse CTF 2026, competing in cybersecurity challenges and securing the team's overall ranking.",
    result: "Team Rank 1565 | 5,250 Points | 24–29 July 2026",
    icon: "🚩",
  },
  {
    category: "National-Level Hackathon",
    title: "Zentrix 2026 – Aspire Code AI",
    description:
      "Participated in Zentrix 2026, a national-level online hackathon conducted by Aspire Code AI, gaining experience in collaborative problem-solving and hackathon participation.",
    icon: "💡",
  },
  {
    category: "CTF Competition",
    title: "Hackildo – CTF Challenge",
    description:
      "Achieved 22nd rank with 100 points in the Hackildo CTF challenge through solving cybersecurity tasks.",
    result: "Rank 22 | 100 Points",
    icon: "🏅",
  },
  {
    category: "CTF Competition",
    title: "CREST CTF 2026",
    description:
      "Participated in the eight-hour CTF challenge organised by CREST Cyber Club, School of Computer Applications, Pimpri Chinchwad University, testing cybersecurity problem-solving skills.",
    result: "8-Hour CTF",
    icon: "🛡️",
  },
  {
    category: "CTF Competition",
    title: "HackQuest 2K26",
    description:
      "Participated in the CTF challenge conducted by Jamal Mohamed College and CyberHeals Infotech Pvt. Ltd., securing 191st position among 336 participants.",
    result: "Rank 191 / 336",
    icon: "🏆",
  },
  {
    category: "CTF Competition",
    title: "Holmes CTF 2025",
    description:
      "Participated in Holmes CTF 2025 as part of Team Flagger United, earning 2,200 points and securing 1,837th rank.",
    result: "Rank 1837 | 2,200 Points",
    icon: "🔍",
  },
  {
    category: "CTF Competition",
    title: "ACN CTF – Amrita Cyber Nation, 4th Edition",
    description:
      "Participated in the fourth edition of ACN CTF conducted by Amrita Cyber Nation from 15 to 18 September 2025, securing 98th place with 410 points.",
    result: "Rank 98 | 410 Points | 15–18 September 2025",
    icon: "🚩",
  },
  {
    category: "Internship Recognition",
    title: "Elevate Labs – Top 50 Performer Selection",
    description:
      "Selected among the top 50 performers in the Cybersecurity Internship category at Elevate Labs, recognising performance during the internship programme.",
    result: "Top 50 Selection",
    icon: "🌟",
  },
  {
    category: "CTF Competition",
    title: "TEXUS 2025 – Capture the Flag",
    description:
      "Participated in the Capture the Flag competition held by SRM Institute of Science and Technology, securing 27th place with 495 points.",
    result: "Rank 27 | 495 Points",
    icon: "🏅",
  },
  {
    category: "Cybersecurity Event",
    title: "Escape Room – ACSP & Cyber Nexus Club",
    description:
      "Participated in the Escape Room event organised by ACSP and the Cyber Nexus Club at Jerusalem College of Engineering, engaging in a cybersecurity-themed problem-solving activity.",
    icon: "🔐",
  },
  {
    category: "Skill Competition",
    title: "Altruisty Skill Hunt Challenge",
    description:
      "Participated in the Altruisty Skill Hunt Challenge and received recognition through the competition's participant awards.",
    icon: "🎖️",
  },
  {
    category: "College Event",
    title: "Technovanza 2024–2025 – Volunteer",
    description:
      "Served as a volunteer for the national-level technical symposium Technovanza 2024–2025 at Jerusalem College of Engineering, contributing to the organisation of the college hackathon.",
    icon: "🤝",
  },
  {
    category: "National-Level CTF",
    title: "HackathonX – IIT Madras / NCSRC",
    description:
      "Participated in the CTF challenge conducted by the National Cyber Security Research Council at IIT Madras as part of HackathonX.",
    icon: "🏛️",
  },
  {
    category: "Technical Symposium",
    title: "XENIOZ 2K25 – RMK College",
    description:
      "Participated in the national-level technical symposium conducted by RMK College of Engineering and Technology, taking part in the non-technical event Code Gamble.",
    icon: "🎲",
  },
  {
    category: "CTF Competition",
    title: "The Defender Connect CTF",
    description:
      "Participated in The Defender Connect CTF challenge and secured 75th place with 1,100 points.",
    result: "Rank 75 | 1,100 Points",
    icon: "🛡️",
  },
  {
    category: "Personal Learning Challenge",
    title: "30 Days of TryHackMe Consistency",
    description:
      "Undertook a personal 30-day consistency challenge by completing TryHackMe rooms, combining learning and practical exercises to build a regular cybersecurity practice routine.",
    result: "30-Day Learning Challenge",
    icon: "📅",
  },
  {
    category: "Innovation & Entrepreneurship",
    title: "EUREKA 24 – Intra-Department Pitch Deck Competition",
    description:
      "Participated in the EUREKA 24 intra-department pitch deck competition organised by the Entrepreneurship Development Cell (ED-Cell) at Jerusalem College of Engineering.",
    icon: "💼",
  },
  {
    category: "AI Learning Programme",
    title: "GUVI – SAWiT.AI Learnathon",
    description:
      "Completed the Generative AI fundamentals learning programme through the SAWiT.AI Learnathon conducted by GUVI, an HCL Group company.",
    icon: "🧠",
  },
  {
    category: "College CTF Competition",
    title: "BIT REBELS – JCE CTF Challenge",
    description:
      "Participated in the CTF challenge conducted by BIT REBELS, the cybersecurity club at Jerusalem College of Engineering, organised by the Department of Cybersecurity.",
    icon: "🚩",
  },
];

export default function Achievements() {
  return (
    <section className="page-container achievements-page">
      <p className="eyebrow">DEEPIKA S. | PORTFOLIO</p>

      <div className="achievements-heading">
        <h1>Achievements & Activities</h1>
        <p>
          A record of my participation, learning milestones, cybersecurity
          competitions, hackathons, technical events, and project experiences.
          Each activity has contributed to my practical knowledge, problem-solving
          abilities, and continuous growth in cybersecurity and technology.
        </p>
      </div>

      <div className="achievements-list">
        {achievements.map((item, index) => (
          <article className="achievement-card" key={item.title}>
            <div className="achievement-number">
              {String(index + 1).padStart(2, "0")}
            </div>

            <div className="achievement-icon" aria-hidden="true">
              {item.icon}
            </div>

            <div className="achievement-content">
              <span className="achievement-category">{item.category}</span>
              <h2>{item.title}</h2>
              <p>{item.description}</p>

              {item.result && (
                <span className="achievement-result">{item.result}</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
