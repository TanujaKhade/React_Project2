import React from 'react'
import './Shimla.css'
import { useState } from 'react'
import Footer from '../Footer'
import BookingForm from '../BookingForm '
import { NavLink } from 'react-router-dom'
const Shimla = () => {
    const images = [
            "/img/simla1.png",
            "/img/simla2.png",
            "/img/simla3.png",
            "/img/simla4.png",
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
 <div className="Shimla-banner">
      <h1 className="Shimla-title">Shimla Tour Package</h1>
     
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
      <h2 className="fw-bold">Shimla Tour Packages</h2>

      <div className="d-flex gap-4 my-3 text-muted">
        <div>⏱ Duration: <strong>5 days</strong></div>
        <div>🚶 Tour Type: <strong>Daily Tour</strong></div>
        <div>👥 Group Size: <strong>Unlimited</strong></div>
        <div>🌐 Language: <strong>English</strong></div>
      </div>

      <hr />

      <h4 className="fw-bold mt-4">About this tour</h4>
      <p className="text-secondary">
       Discover the perfect Shimla Manali tour package, a captivating journey through the Himalayas. This Shimla Manali tour package promises an unforgettable escape with the keywords “Shimla Manali tour package” featured prominently. Immerse yourself in the serene landscapes, colonial charm, and ancient temples of Shimla and Manali.

Our meticulously planned package ensures a seamless and enjoyable adventure, offering comfortable accommodations and delightful local cuisine. Whether you seek relaxation, adventure, or cultural exploration, our Shimla Manali tour package has it all. Explore the natural wonders, indulge in thrilling activities, and create lasting memories amidst the beauty of Shimla and Manali
        </p>

      <h3 className="fw-bold mt-4">Highlights</h3>
      <ul className="tour-list">
       <li>Scenic Beauty:Revel in the breathtaking landscapes of Shimla and Manali, surrounded by lush greenery and snow-capped peaks.</li>
       <li>Adventure Activities: Engage in thrilling adventures like paragliding, trekking, and skiing, perfect for adrenaline junkies.</li>
       <li>Cultural Exploration: Discover the rich culture of Himachal Pradesh by visiting ancient temples, traditional markets, and historic sites.</li>
       <li>Romantic Getaway: Shimla and Manali offer a romantic ambiance with charming streets, cozy cafes, and tranquil settings for couples.</li>
       <li>Shopping Spree: Shop for souvenirs and handicrafts in local markets, bringing back unique treasures from your trip.</li>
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
          <span className="day-text">Delhi to Shimla</span>
          <span className="icon">{open === 1 ? "−" : "+"}</span>
        </div>

        {open === 1 && (
          <div className="itinerary-body">
          Pick up from Delhi airport / Railway Station and drive to Shimla. Overnight stay in hotel at Shimla .
          </div>
        )}
      </div>

      {/* Day 2 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(2)}>
          <span className="day-badge">Day 2 :</span>
          <span className="day-text">
           Shimla
          </span>
          <span className="icon">{open === 2 ? "−" : "+"}</span>
        </div>

        {open === 2 && (
          <div className="itinerary-body">
            After Breakfast Excursion to Kufri. Kufri is famous for its Himalayan National Park, Pony and Yak Ride and One can see the endless Himalayan Panorama from Kufri, after lunch sightseeing of various places in and around. Shimla mosques , Vice regal Lodge, Christ Church , The Gaiety Theatre- the first beauty contest of world , The Grindlays Bank , The Scandal Point and The famous Shopping Plaza of the North The Mall. Overnight stay in hotel at Shimla
             </div>
        )}
      </div>

      {/* Day 3 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(3)}>
          <span className="day-badge">Day 3 :</span>
          <span className="day-text">Shimla to Manali</span>
          <span className="icon">{open === 3 ? "−" : "+"}</span>
        </div>

        {open === 3 && (
          <div className="itinerary-body">
            After breakfast check out from the hotel a distance of 265 km 7 hrs. Overnight stay in hotel in Manali.
             </div>
        )}
      </div>

      {/* Day 4 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(4)}>
          <span className="day-badge">Day 4 :</span>
          <span className="day-text">
          Manali Local Sightseeing
          </span>
          <span className="icon">{open === 4 ? "−" : "+"}</span>
        </div>

        {open === 4 && (
          <div className="itinerary-body">
          After breakfast check out from the hotel a distance of 265 km 7 hrs. Overnight stay in hotel in Manali.
          </div>
        )}
      </div>

      {/* Day 5 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(5)}>
          <span className="day-badge">Day 5 :</span>
          <span className="day-text">
          Manali- Solang valley & Kullu
          </span>
          <span className="icon">{open === 5 ? "−" : "+"}</span>
        </div>

        {open === 5 && (
          <div className="itinerary-body">
          Excursion to Rohtang Pass till snow point (Excursion to Rohtang Pass (Guest Own on direct payment & Subject to Permit). Situated at an altitude of 3979 mtrs above sea level and 51 kms outside Manali is the mighty Rohtang Pass - the gateway to Lahaul- Spiti valley.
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

export default Shimla
