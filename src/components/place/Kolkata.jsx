import React from 'react'
import './Kolkata.css'
import { useState } from 'react'
import Footer from '../Footer'
import BookingForm from '../BookingForm '
import { NavLink } from 'react-router-dom'
const Kolkata = () => {
    const images = [
            "/img/k1.png",
            "/img/k2.png",
            "/img/k3.png",
            "/img/Kolkata.png",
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
 <div className="Kolkata-banner">
      <h1 className="Kolkata-title">Kolkata Tour Package</h1>
     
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
      <h2 className="fw-bold">Kolkata Tour Packages</h2>

      <div className="d-flex gap-4 my-3 text-muted">
        <div>⏱ Duration: <strong>3 days</strong></div>
        <div>🚶 Tour Type: <strong>Daily Tour</strong></div>
        <div>👥 Group Size: <strong>Unlimited</strong></div>
        <div>🌐 Language: <strong>English</strong></div>
      </div>

      <hr />

      <h4 className="fw-bold mt-4">About this tour</h4>
      <p className="text-secondary">

        Kolkata, formerly known as Calcutta, is a city that embodies the rich tapestry of India’s history, culture, and intellect. Nestled in the eastern state of West Bengal, Kolkata is a city of contrasts, where colonial-era architecture coexists with modern developments.

The city is renowned for its cultural heritage, with attractions like the Victoria Memorial, Howrah Bridge, and Indian Museum reflecting its colonial past. Kolkata’s intellectual prowess shines through its literary and artistic contributions, with figures like Rabindranath Tagore and Satyajit Ray hailing from this city.

Kolkata is a gastronomic delight, offering delectable street food and traditional Bengali cuisine. Don’t miss trying sweets like rasgulla and sandesh.

The annual Durga Puja festival transforms Kolkata into a vibrant carnival of art and devotion, attracting visitors from all over the world.

With its warmth, charm, and cultural vibrancy, Kolkata offers a unique and immersive experience for travelers seeking to explore the soul of India.
         </p>

      <h3 className="fw-bold mt-4">Highlights</h3>
      <ul className="tour-list">
        <li>Victoria Memorial: Explore the iconic Victoria Memorial, a splendid marble edifice that houses a museum and beautifully landscaped gardens, offering a glimpse into Kolkata's colonial past.</li>
        <li>Howrah Bridge: Visit the famous Howrah Bridge, an engineering marvel and an emblem of Kolkata. Stroll along its walkway to enjoy panoramic views of the Hooghly River.</li>
        <li>Dakshineswar Kali Temple: Seek spiritual solace at Dakshineswar Kali Temple, dedicated to the goddess Kali. Its serene setting along the river makes it a tranquil escape.</li>
        <li>Indian Museum: Immerse yourself in history and culture at the Indian Museum, one of the oldest and largest museums in India, featuring a diverse collection of artifacts.</li>
        <li>Culinary Delights: Indulge in Kolkata's culinary treats, from mouthwatering street food like kathi rolls and puchkas (pani puri) to traditional Bengali sweets like rasgulla and mishti doi.</li>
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
          <span className="day-text">Arrival At Kolkata</span>
          <span className="icon">{open === 1 ? "−" : "+"}</span>
        </div>

        {open === 1 && (
          <div className="itinerary-body">
            Welcome on arrival at Kolkata and Transfer to Hotel, Overnight at Hotel. Evening free for leisure.

Kolkata is the city of Joy, contrast and culture. Once it was the capital of India and now is the capital of Bengal. A visit to Kolkata may bring visitors to be in touch with combination of a rich 300 years old cultural heritage, vibrant modern life and cultures of different communities. Situated on the banks of river Hooghly, Kolkata was the first headquarter of the East India Company and later served as the capital of British India until 1912.
            </div>
        )}
      </div>

      {/* Day 2 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(2)}>
          <span className="day-badge">Day 2 :</span>
          <span className="day-text">
           Kolkata Sightseeing
          </span>
          <span className="icon">{open === 2 ? "−" : "+"}</span>
        </div>

        {open === 2 && (
          <div className="itinerary-body">
            Morning at 9.30 AM starts the full day city tour, drive by the old heritage building of BBD Bagh and visit the bank of the River Ganga to understand the significance of the mighty river in our life. Also visit the famous Howrah Bridge, Victoria Memorial (museum closed on Monday and National Holidays), St. Paul’s Cathedral and Kalighat Temple; you will finish the day’s tour at the Mother Teresa’s House, the headquarter of the Missionaries of Charity. Overnight at Hotel.
             </div>
        )}
      </div>

      {/* Day 3 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(3)}>
          <span className="day-badge">Day 3 :</span>
          <span className="day-text">Departure Transfer.</span>
          <span className="icon">{open === 3 ? "−" : "+"}</span>
        </div>

        {open === 3 && (
          <div className="itinerary-body">
            
            Check out and Transfer to airport to connect your flight to the next destination, TOUR ENDS.
              </div>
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

<BookingForm></BookingForm>

  <div>
    <Footer></Footer>
  </div>
</>
  )
}

export default Kolkata
