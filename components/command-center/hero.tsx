import { profileData } from "@/data/profile";
import { DotConsole } from "./dot-console";

export function Hero() {
  return (
    <header id="home" className="band hero">
      <div className="hero-text">
        <p className="available">{profileData.availability}</p>
        <h1>{profileData.name}</h1>
        <p className="role">{profileData.title}</p>
        <p>{profileData.tagline}</p>
        <div className="row">
          <a className="btn resume-btn" href={profileData.resumeUrl} target="_blank" rel="noreferrer">
            View resume
          </a>
          {profileData.socials
            .filter((social) => social.iconName !== "mail")
            .map((social) => (
              <a key={social.name} className="btn" href={social.url} target="_blank" rel="noreferrer">
                {social.name}
              </a>
            ))}
          <a className="btn" href="#contact">
            Contact
          </a>
        </div>
      </div>
      <DotConsole />
    </header>
  );
}
