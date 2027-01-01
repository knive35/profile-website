import type { CSSProperties } from "react";
import { profileData } from "@/data/profile";
import { Reveal } from "./reveal";

const ROWS = [
  { label: "Now", text: `${profileData.companyRole}, leading 10 engineers` },
  { label: "Before", text: "Promoted to L2 in May 2021 and L3 in May 2024" },
  { label: "Strengths", text: "React, Next.js, Angular, Java, Spring Boot, Node.js, AWS" },
  { label: "Awards", text: "Employee of the Year, Outstanding ratings" },
  { label: "Education", text: profileData.education },
];

export function Resume() {
  return (
    <section id="resume" className="band">
      <div className="two">
        <div>
          <h2 className="resume-title">My resume</h2>
          <p className="resume-lead">
            {profileData.experienceYears} years of full stack work, with my projects, skills and awards in one PDF.
          </p>
          <div className="row">
            <a className="btn solid big" href={profileData.resumeUrl} target="_blank" rel="noreferrer">
              View resume
            </a>
            <a className="btn big" href={profileData.resumeUrl} download="Kamesh-Burde-Resume.pdf">
              Download PDF
            </a>
          </div>
        </div>
        <Reveal className="sheets">
          <div className="sheet">
            <h3>{profileData.name}</h3>
            <p>{profileData.title}</p>
            <dl>
              {ROWS.map((row, i) => (
                <div key={row.label} style={{ "--i": i } as CSSProperties}>
                  <dt>{row.label}</dt>
                  <dd>{row.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
