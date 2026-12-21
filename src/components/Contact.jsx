'use client'

import { useState } from 'react'
import { Archive, ArrowUpRight, Check, Copy, Facebook, Github, Linkedin, Mail } from 'lucide-react'

const EMAIL = 'salmananik.bd@gmail.com'

function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="section-shell section contact-section" id="contact">
      <div className="contact-panel reveal">
        <p className="eyebrow">08 / CONTACT</p>
        <h2>Let's Connect</h2>
        <p>Have an opportunity, idea, or simply want to connect?</p>

        <div className="email-row">
          <a className="email-link" href={`mailto:${EMAIL}`}>
            <Mail size={19} />
            {EMAIL}
            <ArrowUpRight size={17} />
          </a>
          <button
            type="button"
            className={`copy-email-btn ${copied ? 'is-copied' : ''}`}
            onClick={handleCopy}
            aria-label="Copy email address"
          >
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <div className="contact-links">
          <a href="https://github.com/salman-anik" target="_blank" rel="noreferrer"><Github size={17} /> GitHub ↗</a>
          <a href="https://www.linkedin.com/in/salman-anik-5a7015294" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn ↗</a>
          <a href="https://www.facebook.com/iamsalmananik" target="_blank" rel="noreferrer"><Facebook size={17} /> Facebook ↗</a>
          <a href="https://archive.org/details/@salman_anik" target="_blank" rel="noreferrer"><Archive size={17} /> Archive ↗</a>
        </div>
      </div>
    </section>
  )
}

export default Contact
