import React from 'react'
import './Assam.css'
import { useState } from 'react'
import Footer from '../Footer'
import BookingForm from '../BookingForm '
import { NavLink } from 'react-router-dom'
const Assam = () => {
    const images = [
            "/img/asam1.png",
            "/img/asam2.png",
            "/img/asam3.png",
            "/img/asam4.png",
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
 <div className="Assam-banner">
      <h1 className="Assam-title">Assam Tour Package</h1>
     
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
      <h2 className="fw-bold">Assam Tour Packages</h2>

      <div className="d-flex gap-4 my-3 text-muted">
        <div>⏱ Duration: <strong>5 days</strong></div>
        <div>🚶 Tour Type: <strong>Daily Tour</strong></div>
        <div>👥 Group Size: <strong>Unlimited</strong></div>
        <div>🌐 Language: <strong>English</strong></div>
      </div>

      <hr />

      <h4 className="fw-bold mt-4">About this tour</h4>
      <p className="text-secondary">
       The Guwahati & Kaziranga Tour is a remarkable journey through the northeastern wonders of India, offering a unique blend of wildlife adventure and cultural exploration. Guwahati, the gateway to the northeast, welcomes you with its vibrant markets, ancient temples, and the tranquil Brahmaputra River. Explore the Kamakhya Temple, Umananda Island, and enjoy a serene river cruise.

Kaziranga National Park, a UNESCO World Heritage Site, is the highlight of this tour, renowned for its population of the endangered one-horned rhinoceros. Embark on thrilling safaris to witness these magnificent creatures in their natural habitat, along with tigers, elephants, and a myriad of bird species.

This tour is a perfect fusion of cultural immersion and wildlife discovery, making it an unforgettable experience for those seeking adventure and a deep connection with nature in the heart of Assam.
      </p>

      <h3 className="fw-bold mt-4">Highlights</h3>
      <ul className="tour-list">
        <li>Kaziranga National Park: Witness the extraordinary wildlife of Kaziranga, home to the one-horned rhinoceros, tigers, elephants, and diverse bird species on thrilling safaris.</li>
        <li>Kamakhya Temple: Explore the sacred Kamakhya Temple in Guwahati, dedicated to the goddess Kamakhya, with its unique architecture and spiritual significance.</li>
        <li>Brahmaputra River Cruise: Enjoy a serene cruise on the mighty Brahmaputra River, offering picturesque views and a tranquil experience.</li>
        <li>Cultural Exploration: Immerse yourself in the rich culture of Assam as you visit local markets, sample traditional cuisine, and witness the vibrant traditions of the region.</li>
        <li>Tea Gardens: Discover the lush tea gardens of Assam, where you can witness the tea-making process and savor some of the finest Assam tea.</li>
        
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
          <span className="day-text">Guwahati & Kaziranga</span>
          <span className="icon">{open === 1 ? "−" : "+"}</span>
        </div>

        {open === 1 && (
          <div className="itinerary-body">
           Welcome on arrival at Guwahati Airport / Station and transfer to Kaziranga (250Kms / 5hrs). Kaziranga was declared a National Park in 1974 and UNESCO declared Kaziranga a World Heritage Site in 1985. The park hosts two-thirds of the world's population of Rhinos
          </div>
        )}
      </div>

      {/* Day 2 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(2)}>
          <span className="day-badge">Day 2 :</span>
          <span className="day-text">
            Kaziranga Jungle Safari
          </span>
          <span className="icon">{open === 2 ? "−" : "+"}</span>
        </div>

        {open === 2 && (
          <div className="itinerary-body">
            Enjoy morning Jeep Safari. Apart from the Rhino, other species found are hog deer, swamp deer, wild buffalo, elephants, and if you are lucky, the tiger. It is virtually a paradise for bird watchers, with a variety of migratory and resident birds. It is also home to pelicans, storks, and darters as there are a number of water bodies inside the Park. After breakfast at hotel, you can visit tea plantations, rubber plantations. Afternoon enjoys a Jeep safari in the Central Range. Kaziranga is a vast expanse of tall elephant grass, marshland, and dense tropical moist broadleaf forests, crisscrossed by four major rivers, including the Brahmaputra, and the park includes numerous small bodies of water. Overnight at Kaziranga.
          </div>
        )}
      </div>

      {/* Day 3 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(3)}>
          <span className="day-badge">Day 3 :</span>
          <span className="day-text">Kaziranga To Guwahati</span>
          <span className="icon">{open === 3 ? "−" : "+"}</span>
        </div>

        {open === 3 && (
          <div className="itinerary-body">
            Morning enjoys your breakfast and check out for transfer to Guwahati. Situated on the South Bank of river Brahmaputra this is the largest city of Assam, a major riverine port city, and one of the fastest-growing cities in India. Many ancient Hindu temples are in the city, giving it the name "City of Temples" the most important being Kamakhya Temple. Evening at leisure. Overnight at the hotel.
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

export default Assam
