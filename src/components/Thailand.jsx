import React from 'react'
import './Thailand.css'
import { useState } from 'react';
import Footer from "./Footer";
import BookingForm from './BookingForm ';
const Thailand = () => {

   const images = [
            "/img/TH1.png",
            "/img/TH2.png",
            "/img/TH3.png",
            "/img/TH4.png",
            "/img/thailand.png",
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
   <div className="dubai-banner">
      <h1 className="dubai-title">Thailand</h1>
    </div>

    <div className='container-fluid mt-5'>
        <div className='row'>
            <div className='col-md-8'>
<h4>Thailand Tour</h4>
<p>Incredible journey to Thailand with Travel India Tourism’s meticulously designed tour package. Explore the bustling city of Bangkok, where the grandeur of the Grand Palace and the serenity of Wat Pho temple await.

Discover the cultural richness of Chiang Mai, known for its historic temples like Wat Phra Singh and the revered Doi Suthep. Immerse yourself in the vibrant markets and lively atmosphere of the Night Bazaar.

Visit the ancient city of Ayutthaya, a UNESCO World Heritage Site, with its stunning temple ruins and rich historical significance. Witness the unique Maeklong Railway Market, where vendors swiftly clear their stalls for passing trains.

Relax on the pristine beaches of Phuket or Koh Samui, indulging in water sports or simply unwinding on the sandy shores. Explore the Phi Phi Islands, renowned for their crystal-clear waters and breathtaking limestone cliffs.

Indulge in the flavorful Thai cuisine, from aromatic street food to exquisite dishes like Pad Thai and Green Curry. Experience the bustling markets and enjoy a taste of local life.

Our tour package ensures comfortable accommodation, expert guides, and seamless transportation for a hassle-free experience. Whether you’re captivated by ancient temples, vibrant markets, or idyllic beaches, Thailand offers a diverse range of experiences. Explore this Southeast Asian gem with our curated tour and create cherished memories in the Land of Smiles.</p>      </div>
           <div className="col-md-4 col-12">
  <div className="map-container">
      <iframe
        title="Thailand Map"
        src="https://www.google.com/maps?q=Thailand&output=embed"
        width="100%"
        height="350"
        style={{ border: 0, borderRadius: "10px" }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
</div>

        </div>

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
      <h2 className="fw-bold"> ThaiLand Tour Packages</h2>

      <div className="d-flex gap-4 my-3 text-muted">
        <div>⏱ Duration: <strong>4 days</strong></div>
        <div>🚶 Tour Type: <strong>Daily Tour</strong></div>
        <div>👥 Group Size: <strong>Unlimited</strong></div>
        <div>🌐 Language: <strong>English</strong></div>
      </div>

      <hr />

      <h4 className="fw-bold mt-4">About this tour</h4>
      <p className="text-secondary">
        Explore the vibrant cities of Bangkok and Pattaya with our carefully crafted tour package. Begin your journey in Bangkok, where you’ll immerse yourself in the rich culture and bustling markets. Enjoy a night in this dynamic city before heading to Pattaya, known for its stunning beaches and vibrant nightlife. Spend two nights in Pattaya, experiencing its thrilling attractions and picturesque scenery. On Day 4, return to Bangkok for your departure to your hometown, carrying unforgettable memories of Thailand.
      </p>

      <h3 className="fw-bold mt-4">Highlights</h3>
      <ul className="tour-list">
        <li>rand Palace and Wat Pho: Immerse in Bangkok's cultural heritage.</li>
        <li>Pattaya Beaches: Relax on pristine sands and soak up the sun.</li>
        <li>Nong Nooch Tropical Garden: Explore lush gardens and cultural shows.</li>
        <li>Coral Island Tour: Snorkel in crystal-clear waters and enjoy water sports.</li>
        <li>Alcazar Cabaret Show: Witness a dazzling display of performance art in Pattaya.</li>
       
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
          <span className="day-text">Bangkok (1 Night)</span>
          <span className="icon">{open === 1 ? "−" : "+"}</span>
        </div>

        {open === 1 && (
          <div className="itinerary-body">
          Arrive at Bangkok's Suvarnabhumi Airport and transfer to your hotel.
Check-in and freshen up.
In the afternoon, visit the Grand Palace and Wat Pho to admire stunning Thai architecture.
Explore the vibrant markets in the evening.
Overnight stay in Bangkok.
          </div>
        )}
      </div>

      {/* Day 2 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(2)}>
          <span className="day-badge">Day 2 :</span>
          <span className="day-text">
         Bangkok - Pattaya (2 Nights)
          </span>
          <span className="icon">{open === 2 ? "−" : "+"}</span>
        </div>

        {open === 2 && (
          <div className="itinerary-body">
           After breakfast, depart for Pattaya.
En route, visit the Sriracha Tiger Zoo for a unique wildlife experience.
Arrive in Pattaya and check in at your hotel.
Evening at leisure to explore Pattaya's bustling nightlife.
Overnight stay in Pattaya.
          </div>
        )}
      </div>

      {/* Day 3 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(3)}>
          <span className="day-badge">Day 3 :</span>
          <span className="day-text">Pattaya</span>
          <span className="icon">{open === 3 ? "−" : "+"}</span>
        </div>

        {open === 3 && (
          <div className="itinerary-body">
           After breakfast, head to Nong Nooch Tropical Garden for a day of natural beauty and cultural shows.
In the afternoon, enjoy the Coral Island Tour with opportunities for snorkeling and water sports.
Return to Pattaya in the evening.
Optional: Explore Walking Street for vibrant nightlife (own expense).
Overnight stay in Pattaya.
          </div>
        )}
      </div>

      {/* Day 4 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(4)}>
          <span className="day-badge">Day 4 :</span>
          <span className="day-text">
         Pattaya - Bangkok - Departure
          </span>
          <span className="icon">{open === 4 ? "−" : "+"}</span>
        </div>

        {open === 4 && (
          <div className="itinerary-body">
            After breakfast, check out from the hotel.
Transfer back to Bangkok for departure.
Depending on your flight schedule, explore Bangkok's shopping or cultural spots.
Depart from Suvarnabhumi Airport for your hometown, carrying cherished memories of Thailand.
          </div>
        )}
      </div>

      
    </div>

        {/* Booking Form */}
<BookingForm></BookingForm>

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

export default Thailand
