import React from 'react'
import './dubai.css'
import Footer from "./Footer";
import { useState } from 'react';
import BookingForm from './BookingForm ';
const Dubai = () => {


  const images = [
          "/img/D1.png",
          "/img/d2.png",
          "/img/D3.png",
          "/img/D4.png",
          "/img/dubai.png",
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
      <h1 className="dubai-title">Dubai</h1>
    </div>

    <div className='container-fluid mt-5'>
        <div className='row'>
            <div className='col-md-8'>
<h4>Dubai Tour</h4>
<p>Explore the dazzling city of Dubai with Travel India Tourism’s carefully curated tour package. Discover iconic landmarks like the Burj Khalifa, the world’s tallest skyscraper, and the stunning Dubai Fountain. Immerse yourself in the vibrant atmosphere of the Dubai Mall, a shopper’s paradise with an array of luxury brands and entertainment options.

Visit the historic district of Al Bastakiya, showcasing Dubai’s cultural heritage, and explore the Dubai Museum, housed in an ancient fort. Stroll along the picturesque Jumeirah Beach and capture breathtaking views of the Palm Jumeirah, an engineering marvel.

Experience the authentic flavors of Emirati cuisine at local eateries and indulge in a traditional desert safari, complete with dune bashing and a mesmerizing sunset over the golden sands. Take a tranquil abra ride along the Dubai Creek, witnessing the juxtaposition of old and new Dubai.

Our tour package guarantees comfortable accommodation, expert guides, and seamless transportation for a hassle-free experience. Whether you’re captivated by the opulent architecture or the bustling souks, Dubai promises a diverse range of experiences. Explore this cosmopolitan oasis with our curated tour and create enduring memories in this dynamic Emirati city.</p>
            </div>
           <div className="col-md-4 col-12">
  <div className="map-container">
    <iframe
      title="Dubai Map"
      src="https://www.google.com/maps?q=Dubai,UAE&output=embed"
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
       mbark on an unforgettable journey through the gleaming metropolis of Dubai and the cultural gem of Abu Dhabi with Travel India Tourism Pvt Ltd’s exclusive tour packages. Immerse yourself in the opulence and modernity of Dubai, where skyscrapers touch the sky and luxury knows no bounds. From the iconic Burj Khalifa to the vibrant souks, each day promises a new adventure.

In Abu Dhabi, discover a blend of tradition and modernity. Visit the stunning Sheikh Zayed Grand Mosque and witness the rich heritage of the UAE. Enjoy a leisurely stroll along the Corniche, or indulge in some retail therapy at the luxurious malls. Our meticulously crafted itinerary ensures you experience the best of both cities.
      </p>

      <h3 className="fw-bold mt-4">Dubai Tour</h3>
      <ul className="tour-list">
        <li>Ascend the Burj Khalifa for breathtaking panoramic views.</li>
        <li>Dhow cruise along Dubai Creek with a sumptuous dinner</li>
        <li>Desert safari for thrilling dune bashing and a mesmerizing sunset</li>
        <li>Explore the enchanting Dubai Mall and its famous Dubai Aquarium</li>
        <li>Visit the awe-inspiring Sheikh Zayed Grand Mosque in Abu Dhabi.</li>
        <li>Ferrari World Abu Dhabi for adrenaline-pumping rides</li>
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
          <span className="day-text">Arrival at Abu Dhabi – Dubai (3 Nights)</span>
          <span className="icon">{open === 1 ? "−" : "+"}</span>
        </div>

        {open === 1 && (
          <div className="itinerary-body">
           Arrive at Abu Dhabi International Airport and transfer to your hotel in Dubai.
Check in and spend the rest of the day at leisure, exploring the surroundings.
          </div>
        )}
      </div>

      {/* Day 2 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(2)}>
          <span className="day-badge">Day 2 :</span>
          <span className="day-text">
           Dubai
          </span>
          <span className="icon">{open === 2 ? "−" : "+"}</span>
        </div>

        {open === 2 && (
          <div className="itinerary-body">
            Begin the day with a delicious breakfast at the hotel.
Proceed for a guided city tour, visiting iconic landmarks like Burj Khalifa, Dubai Mall, and Jumeirah Beach.
In the evening, enjoy a Dhow Cruise along Dubai Creek with a sumptuous dinner.
          </div>
        )}
      </div>

      {/* Day 3 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(3)}>
          <span className="day-badge">Day 3 :</span>
          <span className="day-text"> Dubai</span>
          <span className="icon">{open === 3 ? "−" : "+"}</span>
        </div>

        {open === 3 && (
          <div className="itinerary-body">
           After breakfast, embark on a thrilling desert safari for dune bashing and a mesmerizing sunset experience.
Immerse yourself in the vibrant atmosphere of the local souks.
Return to the hotel for a comfortable overnight stay.
          </div>
        )}
      </div>

      {/* Day 4 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(4)}>
          <span className="day-badge">Day 4 :</span>
          <span className="day-text">
          Dubai – Abu Dhabi (2 Nights)
          </span>
          <span className="icon">{open === 4 ? "−" : "+"}</span>
        </div>

        {open === 4 && (
          <div className="itinerary-body">
            Enjoy breakfast and then proceed to Abu Dhabi by road.
Check-in to your Abu Dhabi hotel and spend the evening at leisure.
          </div>
        )}
      </div>

      {/* Day 5 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(5)}>
          <span className="day-badge">Day 5 :</span>
          <span className="day-text">
           Abu Dhabi
          </span>
          <span className="icon">{open === 5 ? "−" : "+"}</span>
        </div>

        {open === 5 && (
          <div className="itinerary-body">
         Start the day with breakfast and head out for a city tour of Abu Dhabi.
Visit the awe-inspiring Sheikh Zayed Grand Mosque and explore the cultural heritage of the city.
In the afternoon, explore the exhilarating rides at Ferrari World Abu Dhabi.
          </div>
        )}
      </div>
    </div>

        {/* Booking Form */}

 <div>
      <BookingForm></BookingForm>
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

export default Dubai
