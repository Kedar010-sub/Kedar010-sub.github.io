import { FormEvent, useMemo, useState } from "react";
import {
  MdArrowOutward,
  MdContentCopy,
  MdCopyright,
  MdSend,
} from "react-icons/md";
import { profile } from "../data/portfolio";
import "./styles/Contact.css";

const socialLinks = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "YouTube", href: profile.youtube },
  { label: "Instagram", href: profile.instagram },
].filter((social) => social.href);

type ContactForm = {
  name: string;
  email: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
};

const initialForm: ContactForm = {
  name: "",
  email: "",
  service: "AI automation",
  budget: "$1k - $5k",
  timeline: "This month",
  message: "",
};

const Contact = () => {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [status, setStatus] = useState("");

  const emailBody = useMemo(
    () =>
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Project type: ${form.service}`,
        `Budget: ${form.budget}`,
        `Timeline: ${form.timeline}`,
        "",
        "Project details:",
        form.message,
      ].join("\n"),
    [form]
  );

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const lead = {
      ...form,
      createdAt: new Date().toISOString(),
    };
    const storedLeads = JSON.parse(
      window.localStorage.getItem("portfolio-leads") || "[]"
    );
    window.localStorage.setItem(
      "portfolio-leads",
      JSON.stringify([lead, ...storedLeads].slice(0, 20))
    );

    const subject = encodeURIComponent(
      `Portfolio inquiry from ${form.name || "a new lead"}`
    );
    const body = encodeURIComponent(emailBody);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("Lead saved locally and your email app is opening.");
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    setStatus("Email copied.");
  };

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box contact-details">
            <h4>Connect</h4>
            <p>
              <a
                href={`mailto:${profile.email}`}
                data-cursor="disable"
              >
                {profile.email}
              </a>
            </p>
            <button
              type="button"
              className="contact-copy"
              onClick={copyEmail}
              data-cursor="disable"
            >
              <MdContentCopy /> Copy email
            </button>
            <h4>Location</h4>
            <p>{profile.location}</p>
            <h4>Education</h4>
            {profile.education.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>

          <form className="contact-form" onSubmit={submitForm}>
            <div className="contact-form-row">
              <label>
                Name
                <input
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Your name"
                  required
                  data-cursor="disable"
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="you@example.com"
                  required
                  data-cursor="disable"
                />
              </label>
            </div>
            <div className="contact-form-row">
              <label>
                Project
                <select
                  value={form.service}
                  onChange={(event) =>
                    updateField("service", event.target.value)
                  }
                  data-cursor="disable"
                >
                  <option>AI automation</option>
                  <option>Portfolio website</option>
                  <option>Business dashboard</option>
                  <option>Full stack app</option>
                </select>
              </label>
              <label>
                Budget
                <select
                  value={form.budget}
                  onChange={(event) => updateField("budget", event.target.value)}
                  data-cursor="disable"
                >
                  <option>$1k - $5k</option>
                  <option>$5k - $10k</option>
                  <option>$10k+</option>
                  <option>Not sure yet</option>
                </select>
              </label>
            </div>
            <label>
              Timeline
              <select
                value={form.timeline}
                onChange={(event) => updateField("timeline", event.target.value)}
                data-cursor="disable"
              >
                <option>This month</option>
                <option>Next 1-3 months</option>
                <option>Flexible</option>
              </select>
            </label>
            <label>
              Project details
              <textarea
                value={form.message}
                onChange={(event) => updateField("message", event.target.value)}
                placeholder="Tell me what you want to automate or build."
                rows={5}
                required
                data-cursor="disable"
              />
            </label>
            <button className="contact-submit" type="submit" data-cursor="disable">
              <MdSend /> Start the conversation
            </button>
            {status && <p className="contact-status">{status}</p>}
          </form>

          <div className="contact-box">
            <h4>Social</h4>
            {socialLinks.map((social) => (
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
                key={social.label}
              >
                {social.label} <MdArrowOutward />
              </a>
            ))}
            <h2>
              Designed and developed <br /> by{" "}
              <span>
                {profile.firstName} {profile.lastName}
              </span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
