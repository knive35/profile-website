"use client";

import { useState, type FormEvent } from "react";
import { profileData } from "@/data/profile";
import { Globe } from "./globe";

export function Contact() {
  const [opened, setOpened] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${form.get("message")}\n\n${name} (${form.get("email")})`);
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <section id="contact" className="band">
      <h2>Let’s build something meaningful</h2>
      <div className="contact">
        <div>
          <Globe />
          <ul>
            <li>
              <a href={`mailto:${profileData.email}`}>{profileData.email}</a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/kamesh35/" target="_blank" rel="noreferrer">
                linkedin.com/in/kamesh35
              </a>
            </li>
            <li>
              <a href={profileData.github.url} target="_blank" rel="noreferrer">
                github.com/{profileData.github.username}
              </a>
            </li>
            <li>
              <a href={profileData.resumeUrl} target="_blank" rel="noreferrer">
                Resume (PDF)
              </a>
            </li>
          </ul>
        </div>
        <form onSubmit={submit}>
          <label>
            Name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows={4} required />
          </label>
          <button className="btn solid">Write the email</button>
          <p role="status">
            {opened && `Your email app should open with the message ready to send. If it doesn’t, write to ${profileData.email}.`}
          </p>
        </form>
      </div>
    </section>
  );
}
