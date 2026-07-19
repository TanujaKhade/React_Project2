import React from 'react'
import './Srilanka.css'
import Footer from "./Footer";
import { useState } from 'react';
import BookingForm from './BookingForm ';
const Srilanka = () => {

   const images = [
            "/img/sri1.png",
            "/img/sri2.png",
            "/img/sri3.png",
            "/img/sri4.png",
            "/img/srilanka.png",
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
   <div className=" Srilanka-banner">
      <h1 className=" Srilanka-title">Srilanka</h1>
    </div>

    <div className='container-fluid mt-5'>
        <div className='row'>
            <div className='col-md-8'>
<h4> Srilanka Tour</h4>
<p>An extraordinary journey to Sri Lanka with Travel India Tourism’s meticulously crafted tour package. Explore the cultural riches of Kandy, home to the revered Temple of the Tooth Relic, and witness a traditional Kandyan dance performance.

Discover the historic city of Galle, with its well-preserved colonial architecture and the stunning Galle Fort. Visit the ancient rock fortress of Sigiriya, a UNESCO World Heritage Site, offering panoramic views of the surrounding landscapes.

Explore the lush greenery of Nuwara Eliya, known as Little England, and savor a cup of world-renowned Ceylon tea. Bask in the serenity of the Pinnawala Elephant Orphanage and witness these majestic creatures up close.

Relax on the golden beaches of Bentota and enjoy water sports or simply soak in the sun. Experience the wildlife wonders of Yala National Park, known for its leopard population and diverse flora and fauna.

Indulge in the delectable Sri Lankan cuisine, rich in flavors and spices. Sample local specialties like hoppers, kottu roti, and fresh seafood dishes.

Our tour package ensures comfortable accommodation, expert guides, and seamless transportation for a hassle-free experience. Whether you’re captivated by ancient history, natural beauty, or cultural traditions, Sri Lanka offers a diverse range of experiences. Explore this island paradise with our curated tour and create lasting memories in this jewel of the Indian Ocean.</p>
            </div>
           <div className="col-md-4 col-12">
  <div className="map-container">
    <iframe
      title="Sri Lanka Map"
      src="https://www.google.com/maps?q=Sri+Lanka&output=embed"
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
      <h2 className="fw-bold">Sri Lanka Tour</h2>

      <div className="d-flex gap-4 my-3 text-muted">
        <div>⏱ Duration: <strong>4 days</strong></div>
        <div>🚶 Tour Type: <strong>Daily Tour</strong></div>
        <div>👥 Group Size: <strong>Unlimited</strong></div>
        <div>🌐 Language: <strong>English</strong></div>
      </div>

      <hr />

      <h4 className="fw-bold mt-4">About this tour</h4>
      <p className="text-secondary">
        Embark on an extraordinary adventure through the awe-inspiring vistas of Sri Lanka with Travel India Tourism Pvt Ltd. Our thoughtfully designed tour packages seamlessly weave together cultural immersion, natural marvels, and serene moments of reprieve. Dive deep into the intricate tapestry of ancient temples, be captivated by the verdant expanse of tea plantations, and bask in the golden rays on the pristine beaches.

With Travel India Tourism Pvt Ltd, every step of your journey is meticulously planned to ensure an experience that transcends the ordinary. We invite you to explore the historical treasures and architectural marvels that echo with centuries of stories. Traverse the undulating terrain of tea-covered hillsides, where the air is crisp and the scenery, breathtaking. Then, let the gentle lull of waves on sun-kissed shores serenade your senses, offering a sanctuary of tranquility.

Our tour packages are not just about seeing, but about feeling, absorbing, and connecting with the heart of Sri Lanka. Each itinerary is a symphony of curated experiences, from guided tours of ancient wonders to leisurely strolls through vibrant local markets. Delight in the aroma of freshly brewed Ceylon tea and savor authentic Sri Lankan cuisine, a true gastronomic delight.

As you traverse this captivating island nation, rest assured that every detail, from accommodations to transport, is handled with utmost care. With Travel India Tourism Pvt Ltd, your Sri Lankan sojourn promises to be an unforgettable odyssey, leaving you with cherished memories etched in your heart forever.
        </p>

      <h3 className="fw-bold mt-4">Highlights</h3>
      <ul className="tour-list">
        <li>Visit UNESCO World Heritage Sites like Sigiriya Rock Fortress</li>
        <li>Explore the ancient city of Polonnaruwa with its archaeological treasures..</li>
        <li>Safari adventure in Yala National Park for wildlife enthusiasts.</li>
        <li>Experience the spiritual aura of Kandy's Temple of the Tooth Relic.</li>
        <li>Relax on the palm-fringed beaches of Mirissa and Unawatuna</li>
        <li>Wander through the scenic tea plantations of Nuwara Eliya.</li>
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
          <span className="day-text">Colombo – Kandy (2 Nights)</span>
          <span className="icon">{open === 1 ? "−" : "+"}</span>
        </div>

        {open === 1 && (
          <div className="itinerary-body">
          Your adventure begins in the bustling city of Colombo. 
          From there, we'll journey to the cultural heart of Sri Lanka, Kandy, where you'll 
          spend the next two nights. En route, soak in the diverse landscapes,
           from urban centers to verdant countryside.
          </div>
        )}
      </div>

      {/* Day 2 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(2)}>
          <span className="day-badge">Day 2 :</span>
          <span className="day-text">
       Kandy
          </span>
          <span className="icon">{open === 2 ? "−" : "+"}</span>
        </div>

        {open === 2 && (
          <div className="itinerary-body">
           Today is dedicated to exploring Kandy, a city steeped in history and natural beauty.
            Begin with a visit to the Temple of the Tooth Relic, a UNESCO World Heritage site, housing a sacred relic of Buddha. Take a leisurely stroll around Kandy Lake, immersing in its tranquil atmosphere. 
           Later, witness a vibrant cultural show featuring traditional music and dance performances.
          </div>
        )}
      </div>

      {/* Day 3 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(3)}>
          <span className="day-badge">Day 3 :</span>
          <span className="day-text">Kandy – Nuwara Eliya</span>
          <span className="icon">{open === 3 ? "−" : "+"}</span>
        </div>

        {open === 3 && (
          <div className="itinerary-body">
           Embark on a scenic journey to Nuwara Eliya, often referred to as 
           'Little England'. En route, stop at a tea plantation and factory to witness the art of tea-making, 
           a quintessential part of Sri Lanka's heritage. In Nuwara Eliya,
            enjoy the cool climate and explore the picturesque surroundings.
         
          </div>
        )}
      </div>

      {/* Day 4 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(4)}>
          <span className="day-badge">Day 4 :</span>
          <span className="day-text">
         Nuwara Eliya – Bentota (2 Nights)
          </span>
          <span className="icon">{open === 4 ? "−" : "+"}</span>
        </div>

        {open === 4 && (
          <div className="itinerary-body">
          Travel to the coastal haven of Bentota, where golden beaches meet azure waters.
           You'll have two nights here to unwind, indulge in water sports, or simply bask in the sun. 
          The day is yours to tailor as you wish.
          </div>
        )}
      </div>


      
      {/* Day 5 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(4)}>
          <span className="day-badge">Day 5 :</span>
          <span className="day-text">
         Bentota
          </span>
          <span className="icon">{open === 4 ? "−" : "+"}</span>
        </div>

        {open === 5 && (
          <div className="itinerary-body">
        Immerse yourself in the coastal bliss of Bentota. Whether you opt for a boat 
        safari along the Bentota River or a visit to the Turtle Hatchery, there's an array of 
        activities to choose from. Alternatively,
         relish uninterrupted relaxation on the pristine beaches.
          </div>
        )}
      </div>


      
      {/* Day 6 */}
      <div className="itinerary-card">
        <div className="itinerary-header" onClick={() => toggle(4)}>
          <span className="day-badge">Day 6 :</span>
          <span className="day-text">
         Bentota – Colombo
          </span>
          <span className="icon">{open === 6 ? "−" : "+"}</span>
        </div>

        {open === 6 && (
          <div className="itinerary-body">
          Return to Colombo, the vibrant capital. Explore its dynamic urban landscape, 
          visiting landmarks such as the National Museum, Galle Face Green promenade, and Independence Square. 
          Take in the city's blend of modernity and history.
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

export default Srilanka
