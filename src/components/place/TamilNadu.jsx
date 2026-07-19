import React from 'react'
import './TamilNadu.css'
import BookingForm from '../BookingForm ';
import { useState } from 'react';
const TamilNadu = () => {

    const images = [
        "/img/TN1.png",
        "/img/TN2.png",
        "/img/TN3.png",
        "/img/TN4.png",
        "/img/tamilnadu.png",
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
    <div className="TamilNadu-banner">
        <h1 className="TamilNadu-title">TanulaNadu Tour Package</h1>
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
      <h2 className="fw-bold"> Tamil Nadu Tour Packages</h2>

      <div className="d-flex gap-4 my-3 text-muted">
        <div>⏱ Duration: <strong>5 days</strong></div>
        <div>🚶 Tour Type: <strong>Daily Tour</strong></div>
        <div>👥 Group Size: <strong>Unlimited</strong></div>
        <div>🌐 Language: <strong>English</strong></div>
      </div>

      <hr />

      <h4 className="fw-bold mt-4">About this tour</h4>
      <p className="text-secondary">
        Explore the enchanting beauty of the Himalayas with our Darjeeling and
        Gangtok tour packages. Immerse yourself in serene tea gardens, enjoy
        panoramic mountain views, visit monasteries, and experience local culture.
      </p>

      <h3 className="fw-bold mt-4">Darjeeling Gangtok Tour</h3>
      <ul className="tour-list">
        <li>Darjeeling Tea Gardens</li>
        <li>Tiger Hill Sunrise</li>
        <li>Batasia Loop</li>
        <li>Gangtok Monasteries</li>
        <li>Tsomgo Lake</li>
        <li>Nathula Pass (Permit Based)</li>
      </ul>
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
          <span className="day-text">Bagdogra / New Jalpaiguri - Darjeeling</span>
          <span className="icon">{open === 1 ? "−" : "+"}</span>
        </div>

        {open === 1 && (
          <div className="itinerary-body">
            Arrival at Bagdogra/NJP and transfer to Darjeeling. Check-in and rest.
          </div>
        )}
      </div>

      {/* Day 2 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(2)}>
          <span className="day-badge">Day 2 :</span>
          <span className="day-text">
            Darjeeling Local Sightseeing Best Points (9am To 5pm)
          </span>
          <span className="icon">{open === 2 ? "−" : "+"}</span>
        </div>

        {open === 2 && (
          <div className="itinerary-body">
            Visit Tiger Hill, Batasia Loop, Tea Gardens, and local attractions.
          </div>
        )}
      </div>

      {/* Day 3 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(3)}>
          <span className="day-badge">Day 3 :</span>
          <span className="day-text">Darjeeling To Gangtok</span>
          <span className="icon">{open === 3 ? "−" : "+"}</span>
        </div>

        {open === 3 && (
          <div className="itinerary-body">
            Scenic drive to Gangtok. Evening free for leisure.
          </div>
        )}
      </div>

      {/* Day 4 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(4)}>
          <span className="day-badge">Day 4 :</span>
          <span className="day-text">
            Excursion Trip To Tsomgo Lake & Baba Mandir
          </span>
          <span className="icon">{open === 4 ? "−" : "+"}</span>
        </div>

        {open === 4 && (
          <div className="itinerary-body">
            Full-day excursion to Tsomgo Lake and Baba Mandir.
          </div>
        )}
      </div>

      {/* Day 5 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(5)}>
          <span className="day-badge">Day 5 :</span>
          <span className="day-text">
            Gangtok To Bagdogra / New Jalpaiguri
          </span>
          <span className="icon">{open === 5 ? "−" : "+"}</span>
        </div>

        {open === 5 && (
          <div className="itinerary-body">
            Drop at Bagdogra Airport / NJP Railway Station.
          </div>
        )}
      </div>
    </div>

        {/* Booking Form */}
<BookingForm></BookingForm>
    </>
  )
}

export default TamilNadu
