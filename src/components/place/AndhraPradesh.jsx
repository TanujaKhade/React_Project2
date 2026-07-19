import React from 'react'
import './AndhraPradesh.css'
import { useState } from 'react'
import BookingForm from '../BookingForm '
import Footer from '../Footer'
import { NavLink } from 'react-router-dom'
const AndhraPradesh = () => {

     const images = [
        "/img/AP1.png",
        "/img/AP2.png",
        "/img/AP3.png",
        "/img/AP4.png",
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
    <div className="AndhraPradesh-banner">
      <h1 className="AndhraPradesh-title">AndhraPradesh Package</h1>
     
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
      <h2 className="fw-bold">AndhraPradesh Tour Packages</h2>

      <div className="d-flex gap-4 my-3 text-muted">
        <div>⏱ Duration: <strong>4 days</strong></div>
        <div>🚶 Tour Type: <strong>Daily Tour</strong></div>
        <div>👥 Group Size: <strong>Unlimited</strong></div>
        <div>🌐 Language: <strong>English</strong></div>
      </div>

      <hr />

      <h4 className="fw-bold mt-4">About this tour</h4>
      <p className="text-secondary">
       Experience the enchanting beauty of Visakhapatnam with Araku Tour, a 3-night adventure that promises unforgettable memories. This exclusive tour package combines the coastal charm of Visakhapatnam with the lush greenery of Araku Valley.

Begin your journey in Visakhapatnam, where you’ll explore pristine beaches, visit historic sites, and savor delectable local cuisine. The bustling city offers a perfect blend of urban vibrancy and natural serenity.

Next, venture into the picturesque Araku Valley, nestled in the Eastern Ghats. The scenic drive takes you through winding roads, offering breathtaking views of coffee plantations and waterfalls. Immerse yourself in the tribal culture and witness the simplicity and warmth of the local communities.

Our Visakhapatnam with Aruku Tour ensures a seamless travel experience with comfortable accommodation and expert guides. Whether you’re a nature enthusiast, history buff, or simply seeking a tranquil escape, this tour caters to all.

With Travel India Tourism Pvt. Ltd., embark on a Visakhapatnam with Aruku Tour that unveils the hidden treasures of these two gems. Create cherished moments and leave with a heart full of memories. Book now and let the adventure begin!
      </p>

      <h3 className="fw-bold mt-4">Highlights</h3>
      <ul className="tour-list">
        <li>Borra Caves Exploration: Discover the awe-inspiring underground world of Borra Caves, adorned with stunning stalactite and stalagmite formations, as you journey from Visakhapatnam to Araku Valley.</li>
        <li>Araku Valley Bliss: Immerse yourself in the tranquil beauty of Araku Valley, surrounded by lush coffee plantations and dotted with charming tribal villages. Experience the unique culture and lifestyle of the indigenous tribes.</li>
        <li>Spiritual Serenity at Simachalam: Visit the sacred Simachalam Temple, a place of immense spiritual significance and architectural grandeur. Explore the temple's rich history and take in the serene ambiance.</li>
        <li>Visakhapatnam City Highlights: Discover the vibrant city of Visakhapatnam with visits to popular attractions like RK Beach, Submarine Museum, and Kailasagiri Hilltop Park. Enjoy panoramic views from Dolphin's Nose.</li>
        <li>Retail Therapy: Wrap up your tour with some retail therapy in Visakhapatnam's bustling markets. Shop for souvenirs, local handicrafts, and unique treasures to remember your journey by.</li>
    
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
          <span className="day-text">Visakhapatnam City Tour</span>
          <span className="icon">{open === 1 ? "−" : "+"}</span>
        </div>

        {open === 1 && (
          <div className="itinerary-body">
           Arrive in Visakhapatnam and embark on a city tour. 
           Visit the stunning RK Beach and explore the historic Submarine Museum.
           Enjoy the serene surroundings of Kailasagiri Hilltop Park, 
           and don't miss the scenic beauty of Dolphin's Nose.
          </div>
        )}
      </div>

      {/* Day 2 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(2)}>
          <span className="day-badge">Day 2 :</span>
          <span className="day-text">
           Visakhapatnam – Araku Valley, Borra Caves
          </span>
          <span className="icon">{open === 2 ? "−" : "+"}</span>
        </div>

        {open === 2 && (
          <div className="itinerary-body">
           Depart for Araku Valley, a picturesque hill station.
            En route, explore the magnificent Borra Caves with their stunning stalactite 
            and stalagmite formations. 
           In Araku Valley, unwind amidst lush coffee plantations and tribal villages.
          </div>
        )}
      </div>

      {/* Day 3 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(3)}>
          <span className="day-badge">Day 3 :</span>
          <span className="day-text">Araku to Visakhapatnam</span>
          <span className="icon">{open === 3 ? "−" : "+"}</span>
        </div>

        {open === 3 && (
          <div className="itinerary-body">
           Take a leisurely morning stroll through the coffee plantations.
            Visit the Araku Tribal Museum to learn about the rich tribal culture. 
           Later, return to Visakhapatnam and relax in your hotel.
          </div>
        )}
      </div>

      {/* Day 4 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(4)}>
          <span className="day-badge">Day 4 :</span>
          <span className="day-text">
           Simachalam Temple and Shopping
          </span>
          <span className="icon">{open === 4 ? "−" : "+"}</span>
        </div>

        {open === 4 && (
          <div className="itinerary-body">
            Begin your day with a visit to the sacred Simachalam Temple, 
            known for its spiritual significance and breathtaking architecture.
             Afterward, indulge in some souvenir shopping in Visakhapatnam's bustling markets.
              Your tour concludes with a 
            transfer to the airport or railway station for your departure.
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

export default AndhraPradesh
