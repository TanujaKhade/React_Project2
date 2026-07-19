import React, { useState } from "react";
import "./Contact.css";
import Footer from "./Footer";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    alert("Message Submitted ✅");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <>
    <div className="container py-5">
      <div className="row g-4">

        {/* Left Form */}
        <div className="col-lg-8">
          <h3 className="mb-4">Contact Us</h3>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="form-control custom-input"
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="form-control custom-input"
                  required
                />
              </div>

              <div className="col-12">
                <label className="form-label">Message</label>
                <textarea
                  rows="5"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className="form-control custom-input"
                  required
                ></textarea>
              </div>

              <div className="col-12">
                <button className="btn submit-btn">Submit</button>
              </div>
            </div>
          </form>
        </div>

        {/* Right Info */}
        <div className="col-lg-4">
          <div className="contact-info-card">

            <div className="info-box">
              <i className="bi bi-geo-alt"></i>
              <div>
                <h6>Office Address</h6>
                <p>Vande Matram Square, C-27 Parijat Complex Bittan Market, E-5, Arera Colony, Bhopal, Madhya Pradesh 462016</p>
              </div>
            </div>

            <div className="info-box">
              <i className="bi bi-envelope"></i>
              <div>
                <h6>Send Message</h6>
                <p>info@travelindiatourism.com</p>
              </div>
            </div>

            <div className="info-box">
              <i className="bi bi-telephone"></i>
              <div>
                <h6>Call Us</h6>
                <p>07552421243</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>

    {/* Google Map */}
<div className="container-fluid px-0 mt-5">
  <iframe
    title="Google Map"
    src="https://www.google.com/maps?q=California%20City%20USA&output=embed"
    width="100%"
    height="400"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>


  <section className="offer-section">
      <div className="offer-card">

        {/* Left Image */}
        <div className="offer-image">
          <img src="/img/sub.png" alt="Special Offer" />
        </div>

        {/* Right Content */}
        <div className="offer-content">
          <h2>
            Get special offers, and more <br />
            from Travel India Tourism
          </h2>

          <p>
            Subscribe to see secret deals prices drop the moment you sign up!
          </p>

          <div className="offer-form">
            <input
              type="email"
              placeholder="Enter your email address"
            />
            <button>Subscribe</button>
          </div>
        </div>

      </div>
    </section>

<div>
  <Footer></Footer>
</div>
    </>
  );
};

export default Contact;