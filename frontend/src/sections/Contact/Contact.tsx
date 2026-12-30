import { ArrowUpRight, Github, Linkedin, Mail, Code2 } from "lucide-react";
import "./Contact.css";

const contactLinks = [
  {
    label: "GitHub",
    description: "Projects & source code",
    href: "https://github.com/SakshamYadav1000",
    icon: Github,
    external: true,
  },
  {
    label: "LinkedIn",
    description: "Professional network",
    href: "https://www.linkedin.com/in/saksham-yadav-79666a258?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    icon: Linkedin,
    external: true,
  },
  {
    label: "LeetCode",
    description: "Problem-solving practice",
    href: "https://leetcode.com/u/SakshamYadav1000/",
    icon: Code2,
    external: true,
  },
  {
    label: "Email",
    description: "Get in touch directly",
    href: "mailto:sakshamyadav1000@gmail.com",
    icon: Mail,
    external: false,
  },
];

export function Contact() {
  return (
    <section
      className="contact-section"
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
    >
      <div className="contact-inner container">
        <header className="contact-header">
          <p className="contact-kicker eyebrow">
            <span>Chapter 04</span>
            <span className="contact-kicker-rule" aria-hidden="true" />
            <span>Open channel</span>
          </p>

          <h2 id="contact-heading">Let's connect.</h2>
        </header>

        <div className="contact-panel">
          <div className="contact-message">
            <span className="contact-message-label eyebrow">
              Final transmission
            </span>

            <h3>
              Have something
              <br />
              in mind?
            </h3>

            <p>
              I'm interested in software engineering opportunities, meaningful
              projects, and conversations about technology. If you'd like to
              connect, feel free to reach out.
            </p>

            <a
              className="contact-email-link"
              href="mailto:sakshamyadav1000@gmail.com"
            >
              <Mail size={19} aria-hidden="true" />
              Send me an email
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="contact-links-area">
            <p className="contact-links-label eyebrow">
              Find me across the network
            </p>

            <div className="contact-links">
              {contactLinks.map((link, index) => {
                const Icon = link.icon;

                return (
                  <a
                    className="contact-link-card"
                    href={link.href}
                    key={link.label}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noreferrer" : undefined}
                    aria-label={`${link.label}: ${link.description}`}
                  >
                    <span className="contact-link-number">0{index + 1}</span>

                    <span className="contact-link-icon">
                      <Icon size={21} aria-hidden="true" />
                    </span>

                    <span className="contact-link-copy">
                      <strong>{link.label}</strong>
                      <small>{link.description}</small>
                    </span>

                    <ArrowUpRight
                      className="contact-link-arrow"
                      size={19}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <footer className="contact-footer">
          <span className="eyebrow">End of transmission</span>
          <span className="contact-footer-star" aria-hidden="true">
            ✳
          </span>
          <span className="eyebrow">Until the next orbit</span>
        </footer>
      </div>
    </section>
  );
}
