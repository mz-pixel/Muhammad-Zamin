import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { AppWrap, MotionWrap } from "../../wrapper";
import { BsGithub, BsLinkedin, BsYoutube, BsFileText } from "react-icons/bs";
import { usePageTransition } from "../../components/PageTransition/PageTransitionContext";
import "./Footer.scss";

const EMAIL = "zaminjamal.zj@gmail.com";

const Footer = () => {
  const { triggerTransition } = usePageTransition();
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = EMAIL;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  const handleResume = (e) => {
    e.preventDefault();
    triggerTransition(() => {
      window.location.hash = "#resume";
    });
  };

  return (
    <div className="footer-section">
      {/* Headline */}
      <div className="footer-section__header-group">
        <motion.p
          className="footer-section__sub"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          Still scrolling?
        </motion.p>
        <motion.h2
          className="footer-section__headline"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          id="footer-heading"
        >
          You might as well say <em>hello!!</em>
        </motion.h2>
      </div>

      {/* Arrow & Links Container */}
      <div className="footer-section__email-container">
        <motion.span
          className="footer-section__arrow"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          ↓
        </motion.span>

        <div className="footer-section__links-group">
          <motion.button
            type="button"
            className={`footer-section__email ${copied ? "footer-section__email--copied" : ""}`}
            onClick={handleCopyEmail}
            id="footer-email"
            aria-label={copied ? "Email copied to clipboard" : `Copy ${EMAIL} to clipboard`}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.25 }}
          >
            {copied ? "Copied!" : EMAIL}
          </motion.button>

          <motion.span
            className="footer-section__divider"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            /
          </motion.span>

          <motion.a
            href="https://instagram.com/muhammad.z.j"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-section__instagram"
            id="footer-instagram"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.35 }}
          >
            Instagram
          </motion.a>
        </div>
      </div>

      {/* Social */}
      <motion.div
        className="footer-section__social"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.25 }}
      >
        <a
          href="https://github.com/mz-pixel"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-social-link"
          aria-label="GitHub"
          id="footer-github"
        >
          <BsGithub />
          <span>GitHub</span>
        </a>
        <a
          href="https://www.linkedin.com/in/mzamin/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-social-link"
          aria-label="LinkedIn"
          id="footer-linkedin"
        >
          <BsLinkedin />
          <span>LinkedIn</span>
        </a>
        <a
          href="https://www.youtube.com/@muhammad-zamin"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-social-link"
          aria-label="YouTube"
          id="footer-youtube"
        >
          <BsYoutube />
          <span>YouTube</span>
        </a>
        <a
          href="#resume"
          className="footer-social-link"
          aria-label="Resume"
          id="footer-resume"
          onClick={handleResume}
        >
          <BsFileText />
          <span>Resume</span>
        </a>
      </motion.div>
    </div>
  );
};

export default AppWrap(
  MotionWrap(Footer, "footer-section__wrapper"),
  "contact",
);
