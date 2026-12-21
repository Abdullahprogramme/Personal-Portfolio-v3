import { useState, useRef } from "react";
import { motion } from "motion/react";
import emailjs from "@emailjs/browser";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import CyberNode from "../ui/CyberNode";
import { SectionHeading, ScrollRule, ScrollParallax, EASE_EXPO, VIEWPORT_ONCE } from "../ui/ScrollPrimitives";

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    const form = e.target as HTMLFormElement;
    const name = form.user_name.value;
    const email = form.user_email.value;
    const message = form.message.value;
    
    const fullMessage = `${name} with email ${email}. ${message}`;
    form.message.value = fullMessage;
    
    setStatus("loading");

    const serviceId = import.meta.env.PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.PUBLIC_EMAILJS_USER_ID;

    if (!serviceId || !templateId || !publicKey) {
      console.error("Missing EmailJS environment variables.");
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
      return;
    }

    emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
      .then(() => {
        setStatus("success");
        formRef.current?.reset();
        setTimeout(() => setStatus("idle"), 5000);
      })
      .catch((err) => {
        console.error("Failed to send email:", err);
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        backgroundColor: "var(--bg-base)",
        padding: "clamp(64px, 8vw, 96px) clamp(16px, 5vw, 40px)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <ScrollRule style={{ marginBottom: "48px" }} />
        <SectionHeading number="12" label="CONTACT" title="LET'S TALK" marginBottom="64px" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column: Info */}
          <ScrollParallax offset={16}>
          <motion.div
            initial={{ opacity: 0, x: -34 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.78, delay: 0.08, ease: EASE_EXPO }}
            style={{ display: "flex", flexDirection: "column", gap: "32px" }}
          >
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "clamp(16px, 2vw, 18px)", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              I'm always open to discussing product design work or partnership opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <FiMail size={24} color="var(--accent)" />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "14px", color: "var(--text-primary)" }}>abdtariq78@gmail.com</span>
              </div>
            </div>

            <div style={{ display: "flex", gap: "24px", marginTop: "16px" }}>
              <a href="https://github.com/Abdullahprogramme" style={{ color: "var(--text-muted)", transition: "color 0.2s ease" }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--accent)"} onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-muted)"}>
                <FiGithub size={24} />
              </a>
              <a href="https://www.linkedin.com/in/abdullahtariq78/" style={{ color: "var(--text-muted)", transition: "color 0.2s ease" }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--accent)"} onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-muted)"}>
                <FiLinkedin size={24} />
              </a>
            </div>

            {/* Custom High-Tech Cyber Node Component */}
            <CyberNode />
          </motion.div>
          </ScrollParallax>

          {/* Right Column: Form */}
          <ScrollParallax offset={-16}>
          <motion.div
            initial={{ opacity: 0, x: 34, clipPath: "inset(0% 0% 10% 0%)" }}
            whileInView={{ opacity: 1, x: 0, clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.82, delay: 0.16, ease: EASE_EXPO }}
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "2px solid var(--border-strong)",
              boxShadow: "8px 8px 0px var(--border-strong)",
              padding: "clamp(24px, 4vw, 40px)",
            }}
          >
            <form ref={formRef} onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label htmlFor="user_name" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "var(--text-secondary)", textTransform: "uppercase" }}>Name</label>
                <input 
                  type="text" 
                  name="user_name" 
                  id="user_name"
                  required
                  style={{
                    backgroundColor: "var(--bg-base)",
                    border: "2px solid var(--border-strong)",
                    padding: "16px",
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "16px",
                    color: "var(--text-primary)",
                    outline: "none",
                    transition: "border-color 0.2s ease, box-shadow 0.2s ease"
                  }}
                  onFocus={(e) => { e.target.style.borderColor = "var(--accent)"; e.target.style.boxShadow = "4px 4px 0px var(--accent)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--border-strong)"; e.target.style.boxShadow = "none"; }}
                />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label htmlFor="user_email" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "var(--text-secondary)", textTransform: "uppercase" }}>Email</label>
                <input 
                  type="email" 
                  name="user_email" 
                  id="user_email"
                  required
                  style={{
                    backgroundColor: "var(--bg-base)",
                    border: "2px solid var(--border-strong)",
                    padding: "16px",
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "16px",
                    color: "var(--text-primary)",
                    outline: "none",
                    transition: "border-color 0.2s ease, box-shadow 0.2s ease"
                  }}
                  onFocus={(e) => { e.target.style.borderColor = "var(--accent)"; e.target.style.boxShadow = "4px 4px 0px var(--accent)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--border-strong)"; e.target.style.boxShadow = "none"; }}
                />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label htmlFor="message" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "var(--text-secondary)", textTransform: "uppercase" }}>Message</label>
                <textarea 
                  name="message" 
                  id="message"
                  required
                  rows={4}
                  style={{
                    backgroundColor: "var(--bg-base)",
                    border: "2px solid var(--border-strong)",
                    padding: "16px",
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "16px",
                    color: "var(--text-primary)",
                    outline: "none",
                    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                    resize: "vertical"
                  }}
                  onFocus={(e) => { e.target.style.borderColor = "var(--accent)"; e.target.style.boxShadow = "4px 4px 0px var(--accent)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--border-strong)"; e.target.style.boxShadow = "none"; }}
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === "loading"}
                whileHover={{ y: -4, x: -4, boxShadow: "8px 8px 0px var(--accent)" }}
                whileTap={{ y: 0, x: 0, boxShadow: "0px 0px 0px var(--accent)" }}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "var(--bg-surface)",
                  backgroundColor: status === "loading" ? "var(--text-secondary)" : "var(--accent)",
                  padding: "16px",
                  border: "2px solid var(--accent)",
                  boxShadow: "4px 4px 0px var(--accent)",
                  cursor: status === "loading" ? "not-allowed" : "pointer",
                  transition: "background-color 0.2s ease",
                  marginTop: "8px"
                }}
              >
                {status === "loading" ? "SENDING..." : "SEND MESSAGE"}
              </motion.button>

              {status === "success" && (
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "14px", color: "var(--accent)", marginTop: "8px" }}>
                  Your message has been sent successfully!
                </p>
              )}
              {status === "error" && (
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "14px", color: "var(--error)", marginTop: "8px" }}>
                  Something went wrong. Please try again later.
                </p>
              )}

            </form>
          </motion.div>
          </ScrollParallax>
        </div>
      </div>
    </section>
  );
}
