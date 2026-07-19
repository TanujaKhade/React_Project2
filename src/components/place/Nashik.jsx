import React from 'react'
import './Nashik.css'
import { useState } from 'react'
import Footer from '../Footer'
import BookingForm from '../BookingForm '
import { NavLink } from 'react-router-dom'
const Nashik = () => {
    const images = [
            "/img/nashik1.png",
            "/img/nashik2.png",
            "/img/nashik3.png",
            "/img/nashik4.png",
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
 <div className="Nashik-banner">
      <h1 className="Nashik-title">Nashik Tour Package</h1>
     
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
      <h2 className="fw-bold">Nashik Tour Packages</h2>

      <div className="d-flex gap-4 my-3 text-muted">
        <div>⏱ Duration: <strong>3 days</strong></div>
        <div>🚶 Tour Type: <strong>Daily Tour</strong></div>
        <div>👥 Group Size: <strong>Unlimited</strong></div>
        <div>🌐 Language: <strong>English</strong></div>
      </div>

      <hr />

      <h4 className="fw-bold mt-4">About this tour</h4>
      <p className="text-secondary">
       The Nashik Shirdi Tour offers a captivating journey through Maharashtra’s spiritual heartland. Starting in Nashik, known for its ancient temples and vibrant Kumbh Mela, pilgrims embark on a sacred sojourn. The first Nashik Shirdi Tour stop is the Trimbakeshwar Temple, dedicated to Lord Shiva and renowned for its Jyotirlinga.

Next, the tour winds through the picturesque countryside to reach Shirdi, the hallowed abode of the revered Saint Sai Baba. Devotees flock to the Sai Baba Temple complex, seeking blessings and solace in the presence of the saint’s samadhi.
         </p>

      <h3 className="fw-bold mt-4">Highlights</h3>
      <ul className="tour-list">
        <li>Trimbakeshwar Temple: Visit the ancient Trimbakeshwar Temple, dedicated to Lord Shiva, housing one of the twelve Jyotirlingas.</li>
        <li>Sai Baba Temple Complex: Experience the sanctity of Shirdi's Sai Baba Temple, where devotees seek blessings at the saint's samadhi.</li>
        <li>Cultural Immersion: Immerse yourself in the vibrant local culture, savoring delectable cuisine and exploring bustling markets.</li>
        <li>Scenic Countryside: Enjoy picturesque landscapes as you travel between Nashik and Shirdi, soaking in the natural beauty of Maharashtra.</li>
        <li>Spiritual Reflection: Conclude your journey in Nashik, where you can reflect on the profound spiritual experiences of the tour.</li>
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
          <span className="day-text">Arrive Mumbai – Nashik</span>
          <span className="icon">{open === 1 ? "−" : "+"}</span>
        </div>

        {open === 1 && (
          <div className="itinerary-body">
          Arrive at Mumbai Airport / Railways Station. Proceed to Nashik. Welcome to Nashik, the third largest city in Maharashtra paves way to many fascinating forts and royally graceful temples that possess an aura of exuberance! you will be transferred to Hotel.
           </div>
        )}
      </div>

      {/* Day 2 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(2)}>
          <span className="day-badge">Day 2 :</span>
          <span className="day-text">
          Nashik – Shirdi
          </span>
          <span className="icon">{open === 2 ? "−" : "+"}</span>
        </div>

        {open === 2 && (
          <div className="itinerary-body">
           After breakfast drive to Shirdi. On arrival, check into your hotel. This holy town is visited by innumerable people every year for viewing the Samadhi Temple of Sri Sai Baba. After visiting this temple, walk over to Dwarkamayee Masjid which is the place where Sai Baba spent a major chunk of his lifetime. You can enjoy the Sai Baba Darshan during Aarti in the evening.
           </div>
        )}
      </div>

      {/* Day 3 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(3)}>
          <span className="day-badge">Day 3 :</span>
          <span className="day-text">Shirdi – Shanishinganapur – Mumbai Drop</span>
          <span className="icon">{open === 3 ? "−" : "+"}</span>
        </div>

        {open === 3 && (
          <div className="itinerary-body">
            After breakfast, leave from Shirdi and proceed to shanishingnapur . After visiting this temple proceed to Mumbai Airport or Railway Station for your onward journey. Tour ends with sweet memories & he
             </div>
        )}
      </div>

      {/* Day 4 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(4)}>
          <span className="day-badge">Day 4 :</span>
          <span className="day-text">
            Guwahati Local Sightseeing
          </span>
          <span className="icon">{open === 4 ? "−" : "+"}</span>
        </div>

        {open === 4 && (
          <div className="itinerary-body">
           The morning starts the Full day of sightseeing in and around this capital city of Assam, covering Kamakhya Temple - Situated on top of the Nilachal Hill, Maa Kamakhya Temple is the most sacred among the tantrik shrines of Shakti worship in the world; Balaji Temple, State Museum, Navagraha Temple – dedicated to the nine planets located on the top of Chitrasal Hill, Umananda Temple on Bhasmachal - a Shiva temple located at the Peacock Island - a smallest inhabited riverine island in the world, Sankardeva Kalakhetra - is a cultural institution in the Panjabari area, named after the medieval poet-playwright and reformer Srimanta Sankardev. Evening Experience the river cruise Jahajghat/ Mackhowa to Jahajghat/ 
           Mackhowa river Brahmaputra (On Direct Payment). Overnight at Guwahati.
          </div>
        )}
      </div>

      {/* Day 5 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(5)}>
          <span className="day-badge">Day 5 :</span>
          <span className="day-text">
           Departure
          </span>
          <span className="icon">{open === 5 ? "−" : "+"}</span>
        </div>

        {open === 5 && (
          <div className="itinerary-body">
          Morning Departure Transfer to Guwahati Airport / Station Tour Ends.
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

export default Nashik
