import { useState, type ChangeEvent, type FormEvent } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { motion, useReducedMotion } from "framer-motion";
import { IoMdMail } from "react-icons/io";
import { BsLinkedin, BsGithub } from "react-icons/bs";
import {
  FaArrowUpRightFromSquare,
  FaCheck,
  FaCopy,
  FaFileArrowDown,
  FaGlobe,
  FaLocationDot,
} from "react-icons/fa6";
import Resume from "./assets/document/Kuralarasi.pdf";
import { fadeUpItem, staggerContainer, VIEWPORT_CONFIG } from "./animations";
import { sendContactEmail } from "./services/emailService";
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from "./utils/contactValidation";

const INITIAL_VALUES: ContactFormValues = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
};

const Contact = () => {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactFormValues, boolean>>>({});
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("kuralarasi21@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const field = name as keyof ContactFormValues;
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (touched[field]) {
      const nextErrors = validateContactForm(nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field: keyof ContactFormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateContactForm(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Silent honeypot check for automated bots
    if (honeypot.trim() !== "") return;

    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      email: true,
      subject: true,
      message: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      setSubmitStatus("idle");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setSubmitMessage("");

    try {
      await sendContactEmail({
        from_name: values.fullName,
        from_email: values.email,
        subject: values.subject,
        message: values.message,
      });

      setSubmitStatus("success");
      setSubmitMessage("Your message has been sent successfully. Thank you for reaching out!");
      setValues(INITIAL_VALUES);
      setErrors({});
      setTouched({});
    } catch (err) {
      setSubmitStatus("error");
      setSubmitMessage(
        err instanceof Error && err.message
          ? err.message
          : "Unable to send your message right now. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="glass-photo py-5">
      <Container className="py-2">
        <Row className="g-4 g-lg-5 align-items-stretch">
          {/* Left Half: Personal Introduction & Interactive Contact Details */}
          <Col xs={12} lg={5} className="d-flex">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="contact-editorial-left w-100 d-flex flex-column justify-content-between p-4 p-md-5"
            >
              <div>
                <motion.div variants={fadeUpItem} className="mb-3">
                  <span className="contact-availability-pill">
                    <span
                      className={`contact-availability-dot ${
                        shouldReduceMotion ? "" : "is-pulsing"
                      }`}
                      aria-hidden="true"
                    />
                    Open to Opportunities
                  </span>
                </motion.div>

                <motion.h2 variants={fadeUpItem} className="fw-bold mb-3 contact-main-heading">
                  Let&apos;s build something meaningful.
                </motion.h2>

                <motion.p variants={fadeUpItem} className="text-secondary-theme mb-4">
                  Whether you have a job opportunity, an interesting project, or simply
                  want to connect, I&apos;d love to hear from you.
                </motion.p>
              </div>

              <div className="d-flex flex-column gap-3 mt-2">
                {/* Email + Copy to Clipboard */}
                <motion.div variants={fadeUpItem} className="contact-info-row">
                  <div className="contact-info-icon">
                    <IoMdMail size={18} />
                  </div>
                  <div className="flex-grow-1 min-w-0">
                    <div className="contact-info-label">Email</div>
                    <a
                      href="mailto:kuralarasi21@gmail.com"
                      className="contact-info-value text-decoration-none text-truncate d-block"
                    >
                      kuralarasi21@gmail.com
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="contact-copy-btn"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <FaCheck size={12} /> Copied
                      </>
                    ) : (
                      <>
                        <FaCopy size={12} /> Copy
                      </>
                    )}
                  </button>
                </motion.div>

                {/* LinkedIn */}
                <motion.a
                  variants={fadeUpItem}
                  whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                  transition={{ duration: 0.18 }}
                  href="https://www.linkedin.com/in/kuralarasi-m"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-row contact-info-link text-decoration-none"
                >
                  <div className="contact-info-icon">
                    <BsLinkedin size={17} />
                  </div>
                  <div className="flex-grow-1 min-w-0">
                    <div className="contact-info-label">LinkedIn</div>
                    <div className="contact-info-value text-truncate">
                      linkedin.com/in/kuralarasi-m
                    </div>
                  </div>
                  <FaArrowUpRightFromSquare size={13} className="accent-icon flex-shrink-0" />
                </motion.a>

                {/* GitHub */}
                <motion.a
                  variants={fadeUpItem}
                  whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                  transition={{ duration: 0.18 }}
                  href="https://github.com/Kuralarasi-M"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-row contact-info-link text-decoration-none"
                >
                  <div className="contact-info-icon">
                    <BsGithub size={18} />
                  </div>
                  <div className="flex-grow-1 min-w-0">
                    <div className="contact-info-label">GitHub</div>
                    <div className="contact-info-value text-truncate">
                      github.com/Kuralarasi-M
                    </div>
                  </div>
                  <FaArrowUpRightFromSquare size={13} className="accent-icon flex-shrink-0" />
                </motion.a>

                {/* Portfolio */}
                <motion.a
                  variants={fadeUpItem}
                  whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                  transition={{ duration: 0.18 }}
                  href="https://kural-portfolio434.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-row contact-info-link text-decoration-none"
                >
                  <div className="contact-info-icon">
                    <FaGlobe size={17} />
                  </div>
                  <div className="flex-grow-1 min-w-0">
                    <div className="contact-info-label">Portfolio</div>
                    <div className="contact-info-value text-truncate">
                      kural-portfolio434.vercel.app
                    </div>
                  </div>
                  <FaArrowUpRightFromSquare size={13} className="accent-icon flex-shrink-0" />
                </motion.a>

                {/* Location */}
                <motion.div variants={fadeUpItem} className="contact-info-row">
                  <div className="contact-info-icon">
                    <FaLocationDot size={17} />
                  </div>
                  <div>
                    <div className="contact-info-label">Location</div>
                    <div className="contact-info-value">Chennai, Tamil Nadu, India</div>
                  </div>
                </motion.div>

                {/* Resume Download */}
                <motion.div variants={fadeUpItem} className="pt-1">
                  <a
                    href={Resume}
                    download="Kuralarasi.pdf"
                    className="contact-resume-link text-decoration-none"
                  >
                    <FaFileArrowDown size={16} />
                    <span>Download Resume</span>
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </Col>

          {/* Right Half: Functional Contact Form */}
          <Col xs={12} lg={7} className="d-flex">
            <motion.div
              variants={fadeUpItem}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="contact-form-panel w-100 p-4 p-md-5"
            >
              <h4 className="fw-bold mb-1">Send a Message</h4>
              <p className="small text-secondary-theme mb-4">
                Fill out the form below and your message will be delivered directly to my inbox.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                {/* Honeypot anti-spam input */}
                <input
                  type="text"
                  name="website"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="contact-honeypot"
                />

                <Row className="g-3">
                  <Col xs={12} md={6}>
                    <label htmlFor="contact-fullName" className="contact-field-label">
                      Full Name <span className="accent-icon">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      value={values.fullName}
                      onChange={handleChange}
                      onBlur={() => handleBlur("fullName")}
                      placeholder="Your full name"
                      maxLength={50}
                      className={`contact-input ${errors.fullName ? "is-invalid" : ""}`}
                    />
                    {errors.fullName && (
                      <div className="contact-error-text">{errors.fullName}</div>
                    )}
                  </Col>

                  <Col xs={12} md={6}>
                    <label htmlFor="contact-email" className="contact-field-label">
                      Email Address <span className="accent-icon">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={() => handleBlur("email")}
                      placeholder="you@example.com"
                      className={`contact-input ${errors.email ? "is-invalid" : ""}`}
                    />
                    {errors.email && (
                      <div className="contact-error-text">{errors.email}</div>
                    )}
                  </Col>

                  <Col xs={12}>
                    <label htmlFor="contact-subject" className="contact-field-label">
                      Subject <span className="accent-icon">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={handleChange}
                      onBlur={() => handleBlur("subject")}
                      placeholder="Job opportunity, project inquiry, or hello"
                      maxLength={100}
                      className={`contact-input ${errors.subject ? "is-invalid" : ""}`}
                    />
                    {errors.subject && (
                      <div className="contact-error-text">{errors.subject}</div>
                    )}
                  </Col>

                  <Col xs={12}>
                    <div className="d-flex justify-content-between align-items-center">
                      <label htmlFor="contact-message" className="contact-field-label">
                        Message <span className="accent-icon">*</span>
                      </label>
                      <span className="small text-secondary-theme">
                        {values.message.length}/1000
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={handleChange}
                      onBlur={() => handleBlur("message")}
                      placeholder="Write your message here..."
                      maxLength={1000}
                      className={`contact-input contact-textarea ${
                        errors.message ? "is-invalid" : ""
                      }`}
                    />
                    {errors.message && (
                      <div className="contact-error-text">{errors.message}</div>
                    )}
                  </Col>
                </Row>

                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="contact-feedback contact-feedback-success mt-3"
                    role="status"
                  >
                    <FaCheck className="me-2" />
                    {submitMessage}
                  </motion.div>
                )}

                {submitStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="contact-feedback contact-feedback-error mt-3"
                    role="alert"
                  >
                    {submitMessage}
                  </motion.div>
                )}

                <div className="mt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="contact-submit-btn w-100 w-md-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="contact-spinner" aria-hidden="true" />
                        Sending...
                      </>
                    ) : (
                      "Send Message ↗"
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Contact;
