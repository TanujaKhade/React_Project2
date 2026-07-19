import React from 'react'
import './Karnatak.css'
import { useState } from 'react'
import Footer from '../Footer'
import BookingForm from '../BookingForm '
import { NavLink } from 'react-router-dom'
const Karnatak = () => {

    const images = [
            "/img/KG1.png",
            "/img/KG2.png",
            "/img/KG3.png",
            "/img/KG4.png",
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
     <div className="Karnatak-banner">
      <h1 className="Karnatak-title"> Karnatak Package</h1>
     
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
      <h2 className="fw-bold">Karnatak Tour Packages</h2>

      <div className="d-flex gap-4 my-3 text-muted">
        <div>⏱ Duration: <strong>5 days</strong></div>
        <div>🚶 Tour Type: <strong>Daily Tour</strong></div>
        <div>👥 Group Size: <strong>Unlimited</strong></div>
        <div>🌐 Language: <strong>English</strong></div>
      </div>

      <hr />

      <h4 className="fw-bold mt-4">About this tour</h4>
      <p className="text-secondary">
        Explore the best of South India on our 5-night Bangalore, Mysore, and Coorg Tour. Discover Bangalore’s tech marvels and historic sites. In Mysore, witness royal grandeur at the opulent palace and ancient temples. Then, escape to Coorg’s lush coffee plantations and serene landscapes. Enjoy iconic sights like Abbey Falls and Raja’s Seat. Immerse in local culture and savor aromatic coffee. Our expertly crafted itinerary ensures a seamless journey through these vibrant destinations. Book now for an unforgettable experience in the heart of Karnataka!
      </p>

      <h3 className="fw-bold mt-4">Highlights</h3>
      <ul className="tour-list">
        <li>Historical Marvels in Bangalore: Explore Bangalore's rich heritage at Lalbagh Botanical Garden, Tipu Sultan's Summer Palace, and Bangalore Palace.</li>
        <li>Royal Splendor in Mysore: Witness the grandeur of Mysore Palace and soak in panoramic views from Chamundi Hill.</li>
        <li>Cultural Immersion in Mysore: Visit the Jayalakshmi Vilas Mansion, Rail Museum, and experience the tranquility of Brindavan Gardens.</li>
        <li>Scenic Beauty of Coorg: Revel in the lush greenery of Coorg with visits to Abbey Falls, Raja's Seat, and Namdroling Monastery.</li>
        <li>Coffee Estate Tour: Delve into the world of coffee with a visit to the aromatic coffee plantations in Coorg and savor the local coffee culture.</li>
       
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
          <span className="day-text">Arrival at Bangalore</span>
          <span className="icon">{open === 1 ? "−" : "+"}</span>
        </div>

        {open === 1 && (
          <div className="itinerary-body">
            Meet on arrival at Bangalore Airport / Railway station and transfer to hotel. Depending on the arrival proceed for half-day city tour to ISKCON temple - the Krishna temple is a blend of modern technology and spiritual harmony, Lalbagh - 240 acres of beautifully sculpted gardens, flowers abound, rare collection of tropical and sub-tropical plants, Vidhana Soudha - this massive building houses the State Legislature and the Secretariat, later on return to hotel and overnight.
          </div>
        )}
      </div>

      {/* Day 2 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(2)}>
          <span className="day-badge">Day 2 :</span>
          <span className="day-text">
           Bangalore To Mysor
          </span>
          <span className="icon">{open === 2 ? "−" : "+"}</span>
        </div>

        {open === 2 && (
          <div className="itinerary-body">
           Morning breakfast, checkout and proceed to Mysore - known for its magnificent palaces and majestic buildings, sprawling gardens and treelined boulevards, shimmering silks and sandalwood, the 'City Royale' always figures in the tourist's itinerary, enroute visit Srirangapatna - Island fortress of Tippu Sultan. Visit Tippu's Summer Palace, Mosque, and Sriranganatha temple.
          </div>
        )}
      </div>

      {/* Day 3 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(3)}>
          <span className="day-badge">Day 3 :</span>
          <span className="day-text">Mysore To Coorg</span>
          <span className="icon">{open === 3 ? "−" : "+"}</span>
        </div>

        {open === 3 && (
          <div className="itinerary-body">
           Morning breakfast, checkout and drive to Coorg, enroute visit Bylakuppe, The Golden Temple, Nisarghadhama. Check in on arrival, lunch and proceed to visit Later proceed to visit Abbey falls – Tucked away between private coffee and spice estate, Madikeri Fort - The 19th century Madikeri fort with its stone ramparts now houses the prison, Omkareshwara Temple – Built in 1820 and featuring a blend of red-tile roofed Kerala architecture and Islamic-style domes. Evening visit Raja Seat- is an enchanting picnic spot with a swathing in the nature's lap. Return to hotel and overnight.   
          </div>
        )}
      </div>

      {/* Day 4 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(4)}>
          <span className="day-badge">Day 4 :</span>
          <span className="day-text">
            Coorg – Madikeri
          </span>
          <span className="icon">{open === 4 ? "−" : "+"}</span>
        </div>

        {open === 4 && (
          <div className="itinerary-body">
          Breakfast, proceed to visit Bhagamandala - situated at the confluence of two rivers, the Cauvery and the Kanika. A third river, the Sujyothi is said to join from underground. It is considered sacred as a river confluence, visit Talacauvery - known as Dakshin Kashi is the birthplace of river Cauvery at the foot of the breath-taking Brahmagiri Hills, trek to Brahmagiri hills, on your return you may go for optional traditional thali meal and plantation walk. Back to hotel. Overnight.
          </div>
        )}
      </div>

      {/* Day 5 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(5)}>
          <span className="day-badge">Day 5 :</span>
          <span className="day-text">
           Coorg To Madikeri / Hassan
          </span>
          <span className="icon">{open === 5 ? "−" : "+"}</span>
        </div>

        {open === 5 && (
          <div className="itinerary-body">
            DEarly breakfast checkout and proceed to Dubare elephant camp (to reach the place before 08.30Hrs) offer the 3-hour experience with Elephants consisting of elephant Grooming, feeding, later drive to Hassan, enroute visit Belur - It is the only Hoysala temple still in active worship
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

export default Karnatak
