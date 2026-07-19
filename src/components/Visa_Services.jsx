import React from 'react'
 import './visa_service.css'
 import Footer from "./Footer";
const Visa_Services = () => {
  return (
   <>
   <div className="visa-banner">
      <h1 className="visa-title">Visa Services</h1>
    </div>

    <div className="container-fluid visa-section">
  <div className="container">
    <div className="row align-items-center g-4">

      {/* LEFT CONTENT */}
      <div className="col-lg-6 col-md-12">
        <h1 className="visa-title">Visa Biometric Services In Bhopal</h1>
        <p className="visa-text">
          Welcome to <strong>Travel India Tourism Pvt. Ltd.</strong>, your premier destination
          for UK visa services in Bhopal, Madhya Pradesh. We specialize in assisting individuals
          to secure permanent residency through top-notch immigration consultation services.
          <br /><br />
          Our services include UK tourist visas and visa assistance for France and Switzerland,
          ensuring complete support throughout the visa application journey.
        </p>
      </div>

      {/* RIGHT CONTACT BOX */}
      <div className="col-lg-6 col-md-12">
        <div className="contact-container">
          <h2 className="contact-title">Contact Us</h2>

          {/* Phone */}
          <div className="contact-row">
            <span className="icon">📞</span>
            <div>
              <h4>Phone</h4>
              <p>+91 98935 74731</p>
              <p>+91 98931 21733</p>
            </div>
          </div>

          {/* Email */}
          <div className="contact-row">
            <span className="icon">📧</span>
            <div>
              <h4>Mail</h4>
              <p>visa@travelindiatourism.com</p>
            </div>
          </div>

          {/* Address */}
          <div className="contact-row">
            <span className="icon">📍</span>
            <div>
              <h4>Address</h4>
              <p>
                Vande Matram Square, C-27 Parijat Complex,<br />
                Bittan Market, E-5, Arera Colony,<br />
                Bhopal, Madhya Pradesh – 462016
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  </div>
</div>

<div className='contaner-fluid mt-5'>
<div className='row'>
  <div className='col-md-8'>
<h2>Visa Biometric Services With VFS</h2>
<p>At Travel India Tourism’s office in Bhopal, our collaborative partnership with VFS Global ensures hassle-free biometric and document verification for visa applications. With their expertise, we simplify the process, making it straightforward and effortless for travelers. Count on us for a seamless experience, where your visa needs are met with efficiency and professionalism. Rest assured, our combined efforts guarantee a smooth journey, allowing you to focus on your travel plans with confidence. Trust Travel India Tourism and VFS Global for simplified visa processing, ensuring your trip starts on the right note.</p>
  </div>
  <div className='col-md-4'>
<h5>Partnership With</h5>
<img src="./img/vfs.png" className='img-fluid' alt="" />
  </div>
   </div>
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
  )
}

export default Visa_Services