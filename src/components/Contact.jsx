import { Archive, ArrowUpRight, BookOpen, Facebook, Github, Linkedin, Youtube, MessageSquare, Mail } from 'lucide-react'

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
          <a href="https://www.facebook.com/salmananikAI" target="_blank" rel="noreferrer"><Facebook size={17} /> Facebook ↗</a>
          <a href="https://www.youtube.com/@salmananik-bd" target="_blank" rel="noreferrer"><Youtube size={17} /> YouTube ↗</a>
          <a href="https://www.quora.com/profile/Salman-Anik-2-1" target="_blank" rel="noreferrer"><MessageSquare size={17} /> Quora ↗</a>
          <a href="https://salmananik-me.blogspot.com/" target="_blank" rel="noreferrer"><BookOpen size={17} /> Blogger ↗</a>
          <a href="https://archive.org/details/@salman_anik" target="_blank" rel="noreferrer"><Archive size={17} /> Archive ↗</a>
        </div>
      </div>
    </section>
  )
}

export default Contact
