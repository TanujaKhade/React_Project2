import React from 'react'
import './Gujrat.css'
import { useState } from 'react'
import Footer from '../Footer'
import BookingForm from '../BookingForm '
import { NavLink } from 'react-router-dom'
const Gujrat = () => {

  const images = [
          "/img/Gujrat1.png",
          "/img/Gujrat2.png",
          "/img/Gujrat3.png",
          "/img/Gujrat4.png",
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
    <div className="Gujrat-banner">
      <h1 className="Gujrat-title">Gujrat Package</h1>
     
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
      <h2 className="fw-bold">Gujarat Tour Packages</h2>

      <div className="d-flex gap-4 my-3 text-muted">
        <div>⏱ Duration: <strong>5 days</strong></div>
        <div>🚶 Tour Type: <strong>Daily Tour</strong></div>
        <div>👥 Group Size: <strong>Unlimited</strong></div>
        <div>🌐 Language: <strong>English</strong></div>
      </div>

      <hr />

      <h4 className="fw-bold mt-4">About this tour</h4>
      <p className="text-secondary">
       A mesmerizing Gujarat Golden Triangle Tour, a journey that unveils the rich cultural tapestry and natural beauty of this western Indian state. The adventure begins in Ahmedabad, where you’ll be greeted by the architectural marvels of Sabarmati Ashram and the intricate carvings of Adalaj Stepwell.

Next, the tour takes you to Dwarka, a city steeped in Hindu mythology and spirituality. Visit the revered Dwarkadhish Temple, perched on the edge of the Arabian Sea, and immerse yourself in the divine aura.

From Dwarka, the journey continues to Somnath, home to the magnificent Somnath Temple, a place of immense religious significance. Witness the awe-inspiring evening aarti, where the temple is illuminated, creating a magical atmosphere.

The Gujarat tour then ventures into the heart of nature at Sasangir, the abode of the majestic Asiatic lions. Jeep safaris through the Gir Forest National Park offer a chance to spot these incredible creatures in their natural habitat.

As the Gujarat Golden Triangle Tour draws to a close, you’ll carry with you the memories of vibrant markets, sacred temples, and encounters with wildlife. This tour promises an unforgettable experience, showcasing the diverse and enchanting facets of Gujarat.
      </p>

      <h3 className="fw-bold mt-4">Highlights</h3>
      <ul className="tour-list">
        <li>Sabarmati Ashram in Ahmedabad: Begin your journey at this historic site where Mahatma Gandhi once lived. Explore the exhibits and learn about India's struggle for independence.</li>
        <li>Dwarkadhish Temple in Dwarka: Discover the spiritual heart of Dwarka at this ancient temple dedicated to Lord Krishna. Its coastal location adds to the enchanting ambiance.</li>
        <li>Somnath Temple by the Arabian Sea: Visit the legendary Somnath Temple, perched on the shores of the Arabian Sea. Experience the mesmerizing evening aarti and witness the temple's splendid architecture.</li>
        <li>Sasangir Wildlife Sanctuary: Go on thrilling jeep safaris through the Gir Forest National Park, home to the rare Asiatic lions. Marvel at the diverse flora and fauna in this natural haven.</li>
        <li>Adalaj Stepwell's Architectural Grandeur: Admire the stunning intricacies of Adalaj Stepwell, an ancient water reservoir showcasing the architectural brilliance of Gujarat.</li>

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
          <span className="day-text">Ahmedabad - Dwarka</span>
          <span className="icon">{open === 1 ? "−" : "+"}</span>
        </div>

        {open === 1 && (
          <div className="itinerary-body">
            Early Morning after breakfast we will move towards Dwarka which is around 9 hrs drive from Ahmedabad. We will cover en-route Jamnagar sightseeing Bala Hanuman Temple- This famous temple complex on the periphery of jamanagar’s central lake has resonated for 40 yers to the nonstop chant “Sri Ram,Jai Ram,Jai Jai Ram”performed in replays by priests and the devout. After that move towards Dwarka and Check-In to Hotel & visit famous Dwarkadeesh Temple.
          </div>
        )}
      </div>

      {/* Day 2 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(2)}>
          <span className="day-badge">Day 2 :</span>
          <span className="day-text">
          Dwarka Sightseeing
          </span>
          <span className="icon">{open === 2 ? "−" : "+"}</span>
        </div>

        {open === 2 && (
          <div className="itinerary-body">
           Early Morning after breakfast, depart for sightseeing

Bet Dwarka
Nageshwer Temple
Gopi Talav
          </div>
        )}
      </div>

      {/* Day 3 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(3)}>
          <span className="day-badge">Day 3 :</span>
          <span className="day-text">Dwarka – Porbandar - Somnath</span>
          <span className="icon">{open === 3 ? "−" : "+"}</span>
        </div>

        {open === 3 && (
          <div className="itinerary-body">
            After Breakfast check-out from hotel and depart for Somnath. We will cover on route sightseeing of Porbandar.

Sudama Temple
Kirti Mandir (Mahatma Gandhi’s Birth Place)
Madhavpur Beach
On reaching Somnath check-in to hotel. In evening we will go Historical Temple of Somnath for Aarti Darshan and light and sound show.

Night stay at Somnath.
          </div>
        )}
      </div>

      {/* Day 4 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(4)}>
          <span className="day-badge">Day 4 :</span>
          <span className="day-text">
            Somnath – Sasan Gir
          </span>
          <span className="icon">{open === 4 ? "−" : "+"}</span>
        </div>

        {open === 4 && (
          <div className="itinerary-body">
            

Early Morning after breakfast check out from hotel and depart for Sasan Gir.

We will cover Somnath Sightseeing,

Triveni Sangam
Bhalka Tirth
Gita Mandir
On reaching Sasan Gir check in to hotel and after fresh n up visit Devaliya Park in Evening.

Night stay at Sasan Gir.
          </div>
        )}
      </div>

      {/* Day 5 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(5)}>
          <span className="day-badge">Day 5 :</span>
          <span className="day-text">
          Ahmedabad Drop
          </span>
          <span className="icon">{open === 5 ? "−" : "+"}</span>
        </div>

        {open === 5 && (
          <div className="itinerary-body">
           

Early Morning depart for Gir Jungle Safari & after that depart towards Ahmedabad.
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

export default Gujrat
