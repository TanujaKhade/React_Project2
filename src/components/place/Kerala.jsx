import React from "react";
import "./Kerala.css";
import { useState } from 'react'
import Footer from '../Footer'
import BookingForm from "../BookingForm ";
const Kerala = () => {

  const images = [
    "/img/Kerala.png",
    "/img/K1.png",
    "/img/k2.png",
    "/img/k3.png",
  ];

  const [index, setIndex] = useState(1);

  const prevSlide = () => {
    setIndex(index === 0 ? images.length - 1 : index - 1);
  };

  const nextSlide = () => {
    setIndex(index === images.length - 1 ? 0 : index + 1);
  };

const [open, setOpen] = useState(null);

  const toggle = (index) => {
    setOpen(open === index ? null : index);
  }

  return (
    <>
       <div className="Kerala-banner">
      <h1 className="Kerala-title">Kerala Tour Package</h1>
     
    </div>

      <div className="gallery-wrapper">
        <button className="nav left" onClick={prevSlide}>‹</button>
        <button className="nav right" onClick={nextSlide}>›</button>

        <div className="gallery">
          <img
            className="side-img"
            src={images[index === 0 ? images.length - 1 : index - 1]}
            alt="Previous"
          />

          <img
            className="main-img"
            src={images[index]}
            alt="Current"
          />

          <img
            className="side-img"
            src={images[index === images.length - 1 ? 0 : index + 1]}
            alt="Next"
          />
        </div>

        <div className="counter">
          {index + 1} / {images.length}
        </div>

        <button className="all-photos">📷 All photos</button>
      </div>


      {/*  */}

      <div className="container my-5">
  <div className="row">

    {/* LEFT CONTENT */}
    <div className="col-lg-8 col-md-12">
      <h2 className="fw-bold">Kerala Tour Packages</h2>

      <div className="d-flex gap-4 my-3 text-muted">
        <div>⏱ Duration: <strong>5 days</strong></div>
        <div>🚶 Tour Type: <strong>Daily Tour</strong></div>
        <div>👥 Group Size: <strong>Unlimited</strong></div>
        <div>🌐 Language: <strong>English</strong></div>
      </div>

      <hr />

      <h4 className="fw-bold mt-4">About this tour</h4>
      <p className="text-secondary">
       
Kerala Tour
An extraordinary journey through the lush landscapes of Kerala, often referred to as “God’s Own Country.” Explore the serene backwaters of Alleppey on a traditional houseboat, and witness the captivating Kathakali dance performances in Kochi.

Visit the picturesque hill station of Munnar, known for its sprawling tea plantations and misty mountains. Relax on the palm-fringed beaches of Kovalam and take a rejuvenating Ayurvedic spa treatment. Immerse yourself in the rich cultural heritage of Thrissur, and marvel at the ancient temples and churches.

Savor the delectable Kerala cuisine, known for its aromatic spices and seafood delicacies. Our tour ensures comfortable accommodation, expert guides, and seamless transportation for an enriching travel experience. Kerala promises a harmonious blend of nature’s bounty and cultural riches, offering an unforgettable journey through India’s southern gem.
      </p>

     
    </div>

    {/* RIGHT SIDEBAR */}
    <div className="col-lg-4 col-md-12">
      <div className="booking-box shadow-sm">
        <p className="text-muted text-decoration-line-through mb-1">
          ₹24,599.00
        </p>

        <h4 className="fw-bold mb-3">
          From: <span className="text-primary">₹22,139.10</span>
        </h4>

        <form>
          <input className="form-control mb-3" placeholder="Name *" />
          <input className="form-control mb-3" placeholder="Email *" />
          <input className="form-control mb-3" placeholder="Phone *" />
          <textarea className="form-control mb-3" placeholder="Note *"></textarea>

          <button className="btn btn-primary w-100">Send</button>
        </form>
      </div>
    </div>

  </div>
</div>

{/* Iteretion */}

<div className="container my-5">
  <h2 className="itinerary-title">Itinerary</h2>

  {/* Day 1 */}
  <div className="itinerary-card">
    <div className="itinerary-header" onClick={() => toggle(1)}>
      <span className="day-badge">Day 1 :</span>
      <span className="day-text">Arrival at Cochin:</span>
      <span className="icon">{open === 1 ? "−" : "+"}</span>
    </div>

    {open === 1 && (
      <div className="itinerary-body">
        Pick up from Cochin Airport/ Ernakulum Railway Station and transfer to hotel. Cochin- commercial capital and the most cosmopolitan city of Kerala, Kochi is also known as the Queen of the Arabian Sea. Proceed for sightseeing to tour visit to St. Francis Church - built completely of timber and later reconstructed in stone masonry, Pierce Leslie Bungalow - this charming mansion was the office of Pierce Leslie, this building reflects Portuguese, Dutch and local influences, Loafer's Corner/Princess Street - the traditional meeting place and hangout of the jovial fun-loving people of the area. Return to hotel and rest overnight.
      </div>
    )}
  </div>

  {/* Day 2 */}
  <div className="itinerary-card">
    <div className="itinerary-header" onClick={() => toggle(2)}>
      <span className="day-badge">Day 2 :</span>
      <span className="day-text">
      Cochin To Alleppey – (53Kms – 1Hr 15 Minutes) – House Boat Stay
      </span>
      <span className="icon">{open === 2 ? "−" : "+"}</span>
    </div>

    {open === 2 && (
      <div className="itinerary-body">
       After Morning breakfast, check out at 10.30hrs and drive to Alleppey.  Upon arrival, board your House Boat. The Houseboat takes you around the backwaters of Alleppey. All meals on board the houseboat. Rest overnight in the house boat.   </div>
    )}
  </div>

  {/* Day 3 */}
  <div className="itinerary-card">
    <div className="itinerary-header" onClick={() => toggle(3)}>
      <span className="day-badge">Day 3 :</span>
      <span className="day-text">Alleppey To Varkala</span>
      <span className="icon">{open === 3 ? "−" : "+"}</span>
    </div>

    {open === 3 && (
      <div className="itinerary-body">
       Morning breakfast, checkout and proceed to Varkala - is a seaside resort and spa. It is also an important Hindu centre of pilgrimage. Check into a resort on arrival and relax at the beach. Overnight.
         </div>
    )}
  </div>

  {/* Day 4 */}
  <div className="itinerary-card">
    <div className="itinerary-header" onClick={() => toggle(4)}>
      <span className="day-badge">Day 4 :</span>
      <span className="day-text">
    Varkala
      </span>
      <span className="icon">{open === 4 ? "−" : "+"}</span>
    </div>

    {open === 4 && (
      <div className="itinerary-body">
       Morning breakfast and full day free to relax at the beach. Overnight.  </div>
    )}
  </div>

  {/* Day 5 */}
  <div className="itinerary-card">
    <div className="itinerary-header" onClick={() => toggle(5)}>
      <span className="day-badge">Day 5 :</span>
      <span className="day-text">
        Varkala To Kovalam
      </span>
      <span className="icon">{open === 5 ? "−" : "+"}</span>
    </div>

    {open === 5 && (
      <div className="itinerary-body">
       Morning breakfast, check and proceed to Trivandrum - Kovalam- is an internationally renowned beach with three adjacent crescent beaches. It has been a favorite haunt of tourists, on arrival transfer to a beach resort and rest of the day free. Relax overnight.     </div>
    )}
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
        {/* Booking Form */}
<BookingForm></BookingForm>/


<div>
    <Footer></Footer>
  </div>
    </>
  );
};

export default Kerala;
