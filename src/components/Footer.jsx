import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">

        {/* Quick Contact */}
        <div className="footer-col">
          <h4>Quick Contact</h4>
          <p>
            Best Travel agency In Bhopal, Madhya Pradesh, 462016
          </p>
          <p>+91 7552421243</p>
          <p>info@travelindiatourism.com</p>

          <div className="currency">
            <label>Currencies</label>
            <select>
              <option>INR</option>
              <option>USD</option>
              <option>EUR</option>
            </select>
          </div>
        </div>

        {/* Company */}
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li>About us</li>
            <li>Community Blog</li>
            <li>Privacy policy</li>
            <li>Terms of service</li>
            <li>Cancellation & Refund Policy</li>
            <li>Shipping & Delivery Policy</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li>FAQ</li>
            <li>Get in touch</li>
            <li>Careers</li>
          </ul>
        </div>

        {/* Social + Partner */}
        <div className="footer-col">
          <h4>Social</h4>
          <div className="social-icons">
            <span className="fb">f</span>
            <span className="x">X</span>
            <span className="ig">◎</span>
            <span className="yt">▶</span>
          </div>

          
        </div>
      </div>

      <hr />

      <div className="footer-bottom">
        <p>© Copyright Travel India Tourism Pvt.Ltd 2023</p>

        <div className="payments">
          <img src="/img/visa.png" alt="visa" />
          <img src="/img/master.png" alt="mastercard" />
          <img src="/img/discover.png" alt="discover" />
          <img src="/img/paypal.png" alt="paypal" />
          <img src="/img/upi.png" alt="upi" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;