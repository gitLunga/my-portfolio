import React, { useState } from "react";
import { PROFILE } from "../site/profile";
import SocialLinks from "../components/SocialLinks";

const EMPTY = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [opened, setOpened] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const subject = form.subject || `Portfolio contact from ${form.name}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <div className="wrap contact">
      <div>
        <h1>Contact</h1>
        <p className="lead">Open to full-stack roles and to project work.</p>
        <p>
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        </p>
        <p className="muted">{PROFILE.location}</p>
        <SocialLinks labels />
      </div>

      <form className="form" onSubmit={submit}>
        <div className="form-row">
          <label>
            Your name
            <input name="name" type="text" autoComplete="name" value={form.name} onChange={update} required />
          </label>
          <label>
            Your email
            <input name="email" type="email" autoComplete="email" value={form.email} onChange={update} required />
          </label>
        </div>
        <label>
          Subject
          <input name="subject" type="text" value={form.subject} onChange={update} />
        </label>
        <label>
          Message
          <textarea name="message" rows={6} value={form.message} onChange={update} required />
        </label>
        <button type="submit" className="btn btn-primary">
          Open in your email app
        </button>
        <p className="muted" role="status">
          {opened
            ? `Your email app should now have the message ready to send. If nothing opened, write to ${PROFILE.email}.`
            : "This prepares the message in your own email app. Nothing is sent until you send it."}
        </p>
      </form>
    </div>
  );
}
