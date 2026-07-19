import React from 'react'
import './Arunachal.css'
import { useState } from 'react'
import Footer from '../Footer'
import BookingForm from '../BookingForm '
import { NavLink } from 'react-router-dom'
const Arunachal = () => {
    const images = [
            "/img/DJ1.png",
            "/img/Dj2.png",
            "/img/Dj3.png",
            "/img/Dj4.png",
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
    <div className="Arunachal-banner">
      <h1 className="Arunachal-title">Arunachal Package</h1>
     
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
      <h2 className="fw-bold">Arunachal Tour Packages</h2>

      <div className="d-flex gap-4 my-3 text-muted">
        <div>⏱ Duration: <strong>5 days</strong></div>
        <div>🚶 Tour Type: <strong>Daily Tour</strong></div>
        <div>👥 Group Size: <strong>Unlimited</strong></div>
        <div>🌐 Language: <strong>English</strong></div>
      </div>

      <hr />

      <h4 className="fw-bold mt-4">About this tour</h4>
      <p className="text-secondary">
       Arunachal Pradesh, nestled in the northeastern part of India, is a hidden gem waiting to be explored. Known as the “Land of the Rising Sun,” it boasts breathtaking landscapes, vibrant cultures, and rich biodiversity. The state is a paradise for nature enthusiasts, with its pristine forests, meandering rivers, and majestic mountains. Visitors can trek through dense jungles, witness rare wildlife, and discover tranquil monasteries.
      </p>

      <h3 className="fw-bold mt-4">Highlights</h3>
      <ul className="tour-list">
        <li>Majestic Mountains: Arunachal Pradesh boasts towering peaks like Kangto, Gorichen, and Tawang, offering breathtaking views and trekking adventures.</li>
        <li>Rich Cultural Diversity: Immerse yourself in the traditions of indigenous tribes, witnessing festivals, dances, and rituals.</li>
        <li>Pristine Nature: Explore lush forests, meandering rivers, and diverse wildlife in this untouched paradise</li>
        <li>Spiritual Retreats: Visit ancient monasteries like Tawang Monastery and experience the serenity and spirituality they offer.</li>
        <li>Warm Hospitality: Encounter the warm and welcoming locals, savor their delicious cuisine, and make lasting connections.</li>
        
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
          <span className="day-text">Arrival At Guwahati & Transfer To Bhalukpong</span>
          <span className="icon">{open === 1 ? "−" : "+"}</span>
        </div>

        {open === 1 && (
          <div className="itinerary-body">
           Welcome & Assistance on arrival in Guwahati Airport. Later, Drive to Bhalukpong, a town on the Assam – Arunachal Pradesh border. Check in to the hotel. Evening free for individual activity.Overnight in Bhalukpong.
          </div>
        )}
      </div>

      {/* Day 2 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(2)}>
          <span className="day-badge">Day 2 :</span>
          <span className="day-text">
          Bhalukpong To Dirang
          </span>
          <span className="icon">{open === 2 ? "−" : "+"}</span>
        </div>

        {open === 2 && (
          <div className="itinerary-body">
           The morning after breakfast, drive to Dirang (4910 ft). Enroute visit Tippi Orchid Centre. Arunachal, the „Orchid Paradise" is famed to have the largest variety of orchids in India. The Orchidarium at Tipi shelters 500 or more varieties of orchids which are available in various parts of Arunachal Pradesh.
          </div>
        )}
      </div>

      {/* Day 3 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(3)}>
          <span className="day-badge">Day 3 :</span>
          <span className="day-text">Dirang To Tawang</span>
          <span className="icon">{open === 3 ? "−" : "+"}</span>
        </div>

        {open === 3 && (
          <div className="itinerary-body">
           The morning after breakfast, drive to Tawang (10,000 ft). En route witness the unique Dirang Valley famous for its monasteries, hot Springs, Apple & kiwi Orchards, sheep breeding farms & charming valleys. Also witness the snowcappedSella Pass at 13700 ft, the Jaswant Garh War Memorial and Jung Falls. Overnight in Tawang. Jaswant Garh War Memorial: Legend has it that Jaswant (Mahavir Chakra Awardee (Posthumous) of 4th Batallion Garhwal Rifles), fought a lone battle against the invading Chinese during the 1962 war. His spirit is still believed to protect the place.
          </div>
        )}
      </div>

      {/* Day 4 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(4)}>
          <span className="day-badge">Day 4 :</span>
          <span className="day-text">
            Tawang
          </span>
          <span className="icon">{open === 4 ? "−" : "+"}</span>
        </div>

        {open === 4 && (
          <div className="itinerary-body">
           Tawang „The Land of Dawn-lit Mountains" at 3500 mts gives you unparallel purity of nature. After breakfast, visit the Tawang Monastery, Urgelling Monastery, AniGompa, and Paso Lake. The Tawang Monastery, also known as the “GOLDEN NAMGYEL LHATSE” is one of the largest Lamaseries of the Mahayana sect in Asia and is the largest of its kind in India
          </div>
        )}
      </div>

      {/* Day 5 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(5)}>
          <span className="day-badge">Day 5 :</span>
          <span className="day-text">
            Tawang To Bomdila
          </span>
          <span className="icon">{open === 5 ? "−" : "+"}</span>
        </div>

        {open === 5 && (
          <div className="itinerary-body">
            Morning, Drive to Bomdila.Bomdila is a picturesque town in the foothills of the Himalayas and the headquarters of the West Kameng district, situated at a height of 8500 ft. One can view the brilliant landscape and snow-clad Gorichen ranges of the Himalayas on a clear day. On arrival, check in to the hotel. The rest of the day is at leisure. Overnight in Bomdila..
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

export default Arunachal
