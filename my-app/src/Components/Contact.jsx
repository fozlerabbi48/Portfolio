import {
  MessageCircle,
  Mail,
  MapPin,
  UserRound,
  Send,
} from "lucide-react";

function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-header">

        <p className="section-label">
          Contact Me
        </p>

        <h2>
          Let's Connect & Build Something Great
        </h2>

        <p>
          Have a project idea, collaboration opportunity, or just want to
          say hello? I'd love to hear from you.
        </p>

      </div>


      {/* Contact Details */}

      <div className="contact-details">

        {/* WhatsApp */}

        <a
          href="https://wa.me/8801719466222"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >

          <div className="contact-icon">
            <MessageCircle size={24} />
          </div>

          <div>
            <span>WhatsApp</span>
            <strong>+880 1719-466222</strong>
          </div>

        </a>


        {/* Email */}

        <a
          href="mailto:fozle.rabby123@gmail.com"
          className="contact-card"
        >

          <div className="contact-icon">
            <Mail size={24} />
          </div>

          <div>
            <span>Email</span>
            <strong>fozle.rabby123@gmail.com</strong>
          </div>

        </a>


        {/* Location */}

        <div className="contact-card">

          <div className="contact-icon">
            <MapPin size={24} />
          </div>

          <div>
            <span>Location</span>
            <strong>Bogura, Bangladesh</strong>
          </div>

        </div>


        {/* Profession */}

        <div className="contact-card">

          <div className="contact-icon">
            <UserRound size={24} />
          </div>

          <div>
            <span>Profession</span>
            <strong>Full-Stack Developer</strong>
          </div>

        </div>

      </div>


      {/* Message Box */}

      <div className="message-box">

        <div className="message-header">

          <h3>
            Send Me a Message
          </h3>

          <p>
            Fill out the form below and I'll get back to you as soon as possible.
          </p>

        </div>


        <form className="contact-form">

          <div className="form-row">

            <div className="form-group">

              <label htmlFor="name">
                Your Name
              </label>

              <input
                type="text"
                id="name"
                placeholder="Enter your name"
              />

            </div>


            <div className="form-group">

              <label htmlFor="email">
                Your Email
              </label>

              <input
                type="email"
                id="email"
                placeholder="Enter your email"
              />

            </div>

          </div>


          <div className="form-group">

            <label htmlFor="message">
              Your Message
            </label>

            <textarea
              id="message"
              rows="6"
              placeholder="Write your message here..."
            ></textarea>

          </div>


          <button type="submit">

            Send Message

            <Send size={18} />

          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;