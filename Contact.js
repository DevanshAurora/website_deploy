export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="section-label">Get In Touch</div>
      <h2>Contact Me</h2>

      <form>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" required />
        <button className="btn">Send Message</button>
      </form>
    </section>
  );
}