import { Archive, ArrowUpRight, Facebook, Github, Linkedin, MessageCircle, Mail } from 'lucide-react'

function Contact() {
  return (
    <section className="section-shell section contact-section" id="contact">
      <div className="contact-panel reveal">
        <p className="eyebrow">06 / CONTACT</p>
        <h2>Let's Connect</h2>
        <p>Have an opportunity, idea, or simply want to connect?</p>

        <a className="email-link" href="mailto:salmananik.bd@gmail.com">
          <Mail size={19} />
          salmananik.bd@gmail.com
          <ArrowUpRight size={17} />
        </a>

        <div className="contact-links">
          <a href="https://github.com/salman-anik" target="_blank" rel="noreferrer"><Github size={17} /> GitHub ↗</a>
          <a href="https://www.linkedin.com/in/salman-anik-5a7015294" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn ↗</a>
          <a href="https://www.facebook.com/iamsalmananik" target="_blank" rel="noreferrer"><Facebook size={17} /> Facebook ↗</a>
          <a href="https://wa.me/8801342247108" target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp: 01342247108 ↗</a>
          <a href="https://archive.org/details/@salman_anik" target="_blank" rel="noreferrer"><Archive size={17} /> Archive ↗</a>
        </div>
      </div>
    </section>
  )
}

export default Contact
