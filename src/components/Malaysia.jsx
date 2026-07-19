import React from 'react'
import './Malaysia.css'
import Footer from "./Footer";
import { useState } from 'react';
import BookingForm from './BookingForm ';
const Malaysia = () => {

   const images = [
            "/img/md1.png",
            "/img/md2.png",
            "/img/md3.png",
            "/img/md4.png",
            "/img/malesiya.png",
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
   <div className="Malaysia-banner">
      <h1 className="Malaysia-title">Malaysia</h1>
    </div>

    <div className='container-fluid mt-5'>
        <div className='row'>
            <div className='col-md-8'>
<h4>Malaysia Tour</h4>
<p>An unforgettable journey to Malaysia with Travel India Tourism’s carefully crafted tour package. Explore the bustling capital city of Kuala Lumpur, where the iconic Petronas Twin Towers dominate the skyline. Visit the Batu Caves, a sacred Hindu site nestled within limestone caves.

Discover the cultural tapestry of Penang, known for its historic George Town and vibrant street art. Enjoy the tranquil beauty of Langkawi Island, with its pristine beaches and lush rainforests.

Immerse yourself in the rich biodiversity of Borneo’s Kinabalu Park, a UNESCO World Heritage Site, and explore the vibrant markets of Kota Kinabalu. Witness the breathtaking beauty of the Batang Ai National Park, home to indigenous tribes and stunning wildlife.

Indulge in the diverse cuisine of Malaysia, from delectable street food to traditional dishes like Nasi Lemak. Experience a taste of local life at bustling markets and immerse yourself in the warm hospitality of the people.

Our tour package ensures comfortable accommodation, expert guides, and seamless transportation for a hassle-free experience. Whether you’re drawn to the vibrant city life or the serene natural landscapes, Malaysia promises a diverse range of experiences. Explore this melting pot of cultures with our curated tour and create lasting memories in this Southeast Asian gem.

</p>
            </div>
           <div className="col-md-4 col-12">
  <div className="map-container">
    <iframe
      title="Malaysia Map"
      src="https://www.google.com/maps?q=Malaysia&output=embed"
      width="100%"
      height="300"
      style={{ border: 0 }}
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
      <h2 className="fw-bold">Dubai Tour Packages</h2>

      <div className="d-flex gap-4 my-3 text-muted">
        <div>⏱ Duration: <strong>5 days</strong></div>
        <div>🚶 Tour Type: <strong>Daily Tour</strong></div>
        <div>👥 Group Size: <strong>Unlimited</strong></div>
        <div>🌐 Language: <strong>English</strong></div>
      </div>

      <hr />

      <h4 className="fw-bold mt-4">About this tour</h4>
      <p className="text-secondary">
       Discover the enchanting beauty of Malaysia with our meticulously crafted tour package from Travel India Tourism. This 6-day journey takes you through the best of Malaysia, combining the modern allure of Kuala Lumpur, the natural splendor of Langkawi, and the exciting excursion to Genting Highlands.

In Kuala Lumpur, witness the breathtaking skyline from the iconic Petronas Twin Towers and explore the cultural marvel of Batu Caves. We ensure your stay in Kuala Lumpur is comfortable and filled with memorable experiences.

Fly to Langkawi, where pristine beaches and lush landscapes await. Our city tour introduces you to Langkawi’s charms, and the island hopping adventure allows you to soak in its beauty from different perspectives.

A visit to Genting Highlands and its thrilling attractions adds an exciting twist to your journey. Throughout, our expert guides and seamless logistics ensure a hassle-free experience. </p>

      <h3 className="fw-bold mt-4">Dubai Tour</h3>
      <ul className="tour-list">
        <li>Visit the iconic Petronas Twin Towers in Kuala Lumpur.</li>
        <li>Explore the Batu Caves and Genting Highlands</li>
        <li>Relax and enjoy Langkawi's picturesque beaches</li>
        <li>Island hopping adventure in Langkawi</li>
        <li>Scenic city tour of Kuala Lumpur</li>
        <li>Comfortable accommodation throughout</li>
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
          <span className="day-text">Arrival in Kuala Lumpur</span>
          <span className="icon">{open === 1 ? "−" : "+"}</span>
        </div>

        {open === 1 && (
          <div className="itinerary-body">
           Welcome to the Capital City Of Malaysia.
Transfer to your hotel for check-in.
Rest and prepare for the exciting days ahead.
          </div>
        )}
      </div>

      {/* Day 2 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(2)}>
          <span className="day-badge">Day 2 :</span>
          <span className="day-text">
         City Tour Of Kuala Lumpur
          </span>
          <span className="icon">{open === 2 ? "−" : "+"}</span>
        </div>

        {open === 2 && (
          <div className="itinerary-body">
            After breakfast, embark on a city tour.
Visit iconic landmarks, including the Petronas Twin Towers.
Enjoy unparalleled views from the skybridge.
Explore the cultural richness of Batu Caves.
Return to the hotel for overnight stay.
          </div>
        )}
      </div>

      {/* Day 3 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(3)}>
          <span className="day-badge">Day 3 :</span>
          <span className="day-text">Excursion to Genting Highlands With Batu Caves | Fly to Langkawi</span>
          <span className="icon">{open === 3 ? "−" : "+"}</span>
        </div>

        {open === 3 && (
          <div className="itinerary-body">
         Check out from the hotel after breakfast.
Begin the day with a visit to Genting Highlands.
Explore the attractions and casinos.
In the afternoon, transfer to the airport.
Fly to Langkawi, an island paradise.
Check in to your Langkawi hotel and relax.
          </div>
        )}
      </div>

      {/* Day 4 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(4)}>
          <span className="day-badge">Day 4 :</span>
          <span className="day-text">
         City Tour Of Langkawi
          </span>
          <span className="icon">{open === 4 ? "−" : "+"}</span>
        </div>

        {open === 4 && (
          <div className="itinerary-body">
            After breakfast, set off on a city tour of Langkawi.
Discover local culture and history.
Visit popular spots and enjoy scenic views.
Return to the hotel for relaxation.
          </div>
        )}
      </div>

      {/* Day 5 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(5)}>
          <span className="day-badge">Day 5 :</span>
          <span className="day-text">
         Island Hopping Tour Of Langkawi
          </span>
          <span className="icon">{open === 5 ? "−" : "+"}</span>
        </div>

        {open === 5 && (
          <div className="itinerary-body">
        Today, embark on an island hopping adventure.
Explore the beautiful Langkawi archipelago.
Enjoy activities like snorkeling and swimming.
Experience the pristine beaches and clear waters.
Return to the hotel in the evening.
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

export default Malaysia
