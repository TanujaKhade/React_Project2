import React from 'react'
import './Singapore.css'
import Footer from "./Footer";
import { useState } from 'react';
import BookingForm from './BookingForm ';
const Singapore = () => {

   const images = [
            "/img/SG1.png",
            "/img/SG2.png",
            "/img/SG3.png",
            "/img/SG.png",
            "/img/singapor.png",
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
   <div className="Singapore-banner">
      <h1 className="Singapore-title">Singapore</h1>
    </div>

    <div className='container-fluid mt-5'>
        <div className='row'>
            <div className='col-md-8'>
<h4>Singapore Tour</h4>
<p>
Enchanting journey to Singapore with Travel India Tourism’s thoughtfully designed tour package. Explore the futuristic skyline of the city-state, dominated by the iconic Marina Bay Sands and the mesmerizing Gardens by the Bay.

Discover the rich cultural heritage of Chinatown, bustling with markets and temples, and immerse yourself in the vibrant atmosphere of Little India. Visit Sentosa Island for a day of thrilling rides at Universal Studios and enjoy the serene beaches.

Explore the lush greenery of the Singapore Botanic Gardens, showcasing a diverse array of tropical flora. Take a stroll along the historic Clarke Quay and enjoy the lively nightlife.

Indulge in the delectable cuisine of Singapore, from mouthwatering hawker fare to Michelin-starred restaurants. Experience the blend of flavors in dishes like Hainanese Chicken Rice and Chili Crab.

Our tour package guarantees comfortable accommodation, expert guides, and seamless transportation for a hassle-free experience. Whether you’re captivated by the modern architecture or the cultural neighborhoods, Singapore promises a diverse range of experiences. Explore this dynamic city-state with our curated tour and create enduring memories in this Southeast Asian gem.

</p>
            </div>
           <div className="col-md-4 col-12">
  <div className="map-container">
    <iframe
      title="Singapore Map"
      src="https://www.google.com/maps?q=Singapore&output=embed"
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

  

    {/* LEFT CONTENT */}
   

    <div className="container my-5">
  <div className="row">

    {/* LEFT CONTENT */}
    <div className="col-lg-8 col-md-12">
      <h2 className="fw-bold">Singapore Tour Packages</h2>

      <div className="d-flex gap-4 my-3 text-muted">
        <div>⏱ Duration: <strong>4 days</strong></div>
        <div>🚶 Tour Type: <strong>Daily Tour</strong></div>
        <div>👥 Group Size: <strong>Unlimited</strong></div>
        <div>🌐 Language: <strong>English</strong></div>
      </div>

      <hr />

      <h4 className="fw-bold mt-4">About this tour</h4>
      <p className="text-secondary">
        Explore the enchanting city-state of Singapore with Travel India Tourism’s 4-day tour package. Witness the perfect blend of modernity and culture as you embark on a journey filled with iconic landmarks, thrilling adventures, and vibrant experiences.

Begin with a guided city tour, delving into Singapore’s rich heritage, followed by a relaxing Singapore River Cruise. Get ready for an action-packed day at Universal Studios, where you’ll unleash your inner child.

Discover the wonders of Sentosa Island, explore the fascinating Gardens by the Bay, and dive into the mesmerizing Sentosa S.E.A. Aquarium. Throughout your trip, enjoy comfortable accommodations, expert guidance, and seamless transfers.

This Singapore tour promises an unforgettable experience, combining fun, relaxation, and cultural immersion. Book now for your dream Singapore adventure!
         </p>

      <h3 className="fw-bold mt-4">Dubai Tour</h3>
      <ul className="tour-list">
        <li>Explore Singapore's iconic landmarks</li>
        <li>Visit Sentosa Island and its attractions.</li>
        <li>Cultural heritage tour.</li>
        <li>Enjoy a Singapore River Cruise</li>
        <li>Gardens by the Bay visit</li>
        <li>Sentosa S.E.A. Aquarium adventure.</li>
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
          <span className="day-text">Singapore (3 Nights)</span>
          <span className="icon">{open === 1 ? "−" : "+"}</span>
        </div>

        {open === 1 && (
          <div className="itinerary-body">
           Your exciting Singapore tour begins as you arrive in the vibrant city-state. 
           You will be greeted at the airport and transferred to your comfortable hotel. 
           The day is yours to relax and acclimate to your surroundings. 
           Singapore is known for its diverse culinary scene, so consider trying some 
           local cuisine at one of the many restaurants.
          </div>
        )}
      </div>

      {/* Day 2 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(2)}>
          <span className="day-badge">Day 2 :</span>
          <span className="day-text">
          Singapore
          </span>
          <span className="icon">{open === 2 ? "−" : "+"}</span>
        </div>

        {open === 2 && (
          <div className="itinerary-body">
            After a hearty breakfast at your hotel, embark on a guided city tour of Singapore.
             This tour provides you with an opportunity to explore the city's iconic landmarks, 
             such as Merlion Park, Marina Bay Sands, and Chinatown. You'll also delve into the rich cultural
              heritage of Singapore with visits to cultural gems like Little India and Kampong Glam. 
              In the evening, enjoy a delightful Singapore River Cruise,
             offering stunning views of the city's illuminated skyline.
          </div>
        )}
      </div>

      {/* Day 3 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(3)}>
          <span className="day-badge">Day 3 :</span>
          <span className="day-text"> Singapore – Universal Studios – Singapore</span>
          <span className="icon">{open === 3 ? "−" : "+"}</span>
        </div>

        {open === 3 && (
          <div className="itinerary-body">
           Today is filled with excitement as you head to Universal Studios Singapore,
            an entertainment mecca with thrilling rides, live shows, and movie-themed attractions.
             Explore different zones like Hollywood, Ancient Egypt, and Sci-Fi City. 
             You'll have a memorable day filled with adventure and entertainment. 
             After an exhilarating day at Universal Studios, 
           return to your hotel in Singapore for a comfortable overnight stay.
          </div>
        )}
      </div>

      {/* Day 4 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(4)}>
          <span className="day-badge">Day 4 :</span>
          <span className="day-text">
          Singapore – Departure
          </span>
          <span className="icon">{open === 4 ? "−" : "+"}</span>
        </div>

        {open === 4 && (
          <div className="itinerary-body">
            Enjoy your last breakfast in Singapore, and depending on your 
            departure time, you may have some free time for last-minute shopping or relaxation.
             Check out from the hotel and get ready to bid farewell to this wonderful city. 
             You will be transferred to the airport for your departure to your hometown,
              concluding your memorable Singapore tour. This Singapore tour package by Travel India Tourism offers 
              a perfect blend of culture, entertainment, and relaxation, 
            ensuring you make the most of your time in this dynamic city.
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

export default Singapore
