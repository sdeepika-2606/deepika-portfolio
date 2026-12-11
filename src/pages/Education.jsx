import {
  School,
  GraduationCap,
  MapPin,
  CalendarDays,
  BookOpen,
  Award,
} from "lucide-react";

const education = [
  {
    type: "HIGHER SECONDARY EDUCATION",
    icon: School,
    institution: "Government Higher Secondary School",
    location: "Okkiyam Thoraipakkam, Chennai – 600097",
    duration: "2022 – 2023",
    course: "Bio-Maths",
    subjects: "Biology with Mathematics",
    score: "451 / 600",
    percentage: "75.17%",
    description:
      "Completed Higher Secondary education with Biology and Mathematics as my major subjects.",
  },
  {
    type: "UNDERGRADUATE EDUCATION",
    icon: GraduationCap,
    institution: "Jerusalem College of Engineering",
    location: "Chennai – 600100",
    duration: "2023 – 2027",
    course: "B.E. Computer Science and Engineering",
    specialization: "Cybersecurity",
    score: "8.09 / 10",
    percentage: "80.9%",
    description:
      "Pursuing a Bachelor of Engineering in Computer Science and Engineering with a specialization in Cybersecurity.",
  },
];

export default function Education() {
  return (
    <main className="education-page">
      <section className="education-hero">
        <p className="education-kicker">MY ACADEMIC BACKGROUND</p>
        <h1>Education <span>& Learning</span></h1>
        <p>
          My academic journey and the foundation behind my interest in technology
          and cybersecurity.
        </p>
      </section>

      <section className="education-content">
        <div className="education-heading">
          <p className="education-kicker">ACADEMIC JOURNEY</p>
          <h2>Where My Journey Began</h2>
        </div>

        <div className="education-list">
          {education.map((item) => {
            const Icon = item.icon;

            return (
              <article className="education-card" key={item.type}>
                <div className="education-card-icon">
                  <Icon />
                </div>

                <div className="education-card-content">
                  <p className="education-type">{item.type}</p>
                  <h3>{item.institution}</h3>

                  <div className="education-meta">
                    <span><MapPin /> {item.location}</span>
                    <span><CalendarDays /> {item.duration}</span>
                  </div>

                  <div className="education-course">
                    <BookOpen />
                    <div>
                      <strong>{item.course}</strong>
                      {item.specialization && (
                        <p>Specialization: {item.specialization}</p>
                      )}
                      {item.subjects && <p>{item.subjects}</p>}
                    </div>
                  </div>

                  <p className="education-description">{item.description}</p>

                  <div className="education-results">
                    <div>
                      <span>MARKS / CGPA</span>
                      <strong>{item.score}</strong>
                    </div>
                    <div>
                      <span>EQUIVALENT PERCENTAGE</span>
                      <strong>{item.percentage}</strong>
                    </div>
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
