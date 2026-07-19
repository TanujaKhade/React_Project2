import React from 'react'
import './Rajasthan.css'
import BookingForm from '../BookingForm '
const Rajasthan = () => {
  return (
    
    <>
    <div className="Rajasthan-banner">
      <h1 className="Rajasthan-title"> Rajasthan Tour Package</h1>
     
    </div>

    <div className='container-fluid mt-5'>
      <div className='row'>
<div className='col-md-12'>
  <h2 className='text-center'>Rajasthan Tour Packages</h2>

</div>
        {/* card 1 */}
       <div className="col-md-4 mb-2 mt-4">

     <div className="travel-card">
      <img src="./img/scuba.png" alt="Bangalore Mysore Coorg Tour" className="card-img" />
      <div className="card-content">
        <h3>Port Blair Tour, Andaman</h3>
        <p className="reviews"><i class="bi bi-star-fill text-warning"></i>  0 (No Review)</p>
        <p className="price">
          From <span>₹16,690.00</span> 6 days 5 nights
        </p>
       </div>
      </div>
    </div>

    {/* card 2 */}

    <div className="col-md-4 mb-2 mt-4">

     <div className="travel-card">
      <img src="./img/scuba.png" alt="Bangalore Mysore Coorg Tour" className="card-img" />
      <div className="card-content">
        <h3>Port Blair Tour, Andaman</h3>
        <p className="reviews"><i class="bi bi-star-fill text-warning"></i>  0 (No Review)</p>
        <p className="price">
          From <span>₹16,690.00</span> 6 days 5 nights
        </p>
       </div>
      </div>
    </div>

      </div>

    </div>

    <div className='container-fluid mt-5'>
      <div className='row'>
        <div className='col-md-8'>
<h3>Rajasthan</h3>
<p>Embark on a mesmerizing Rajasthan tour and delve into the opulent heritage of India’s royal state. Begin in Jaipur, the ‘Pink City’, where magnificent palaces and vibrant bazaars await. Explore the awe-inspiring Amer Fort and the architectural marvels of City Palace.

Next, journey to Udaipur, the ‘City of Lakes’, known for its romantic ambiance and stunning palaces. Cruise the serene waters of Lake Pichola and visit the grand City Palace complex.

In Jodhpur, the ‘Blue City’, marvel at the imposing Mehrangarh Fort perched on a hill, offering panoramic views of the city below. Stroll through the bustling markets of Sardar Market and explore the elegant Umaid Bhawan Palace.

Pushkar beckons with its spiritual aura and the sacred Pushkar Lake, surrounded by ghats and temples. Experience the vibrant energy of the Pushkar Camel Fair if your visit aligns with this iconic event.

Ranthambore National Park, a haven for wildlife enthusiasts, offers the chance to spot majestic tigers amidst ancient ruins. Conclude your Rajasthan tour in the desert city of Jaisalmer, where the golden hues of the sandstone architecture glow in the setting sun.

This Rajasthan tour promises an unforgettable journey through a land steeped in history, culture, and natural beauty. Explore the timeless charm of Jaipur, Udaipur, Jodhpur, Pushkar, Ranthambore, and Jaisalmer, and create memories to last a lifetime.</p>
        </div>

        <div className='col-md-4 '>
           <div className="container my-5">
      <h3 className="text-center mb-3">Rajasthan Map</h3>

      <div className="map-container">
        <iframe
          title="Rajasthan Map"
          src="https://www.google.com/maps?q=Rajasthan,India&output=embed"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>

        </div>

      </div>

    </div>

    <section className="blog-section">
      <div className="blog-container">

        {/* Card 1 */}
        <div className="blog-card">
          <div className="blog-img">
            <span>600 × 400</span>
          </div>

          <div className="blog-content">
            <p className="meta">UNCATEGORIZED • 11 Feb 2026</p>
            <h3>
              Best Travel Agency of India | Corporate Tour Specialists – Travel
              India Tourism Pvt. Ltd.
            </h3>
            <p className="desc">
              Travel India Tourism: The Corporate Tour Specialists | Best Travel
              Agency of India Welcome to Travel India Tourism Pvt. Ltd., your
              trusted partner for unparalleled travel experiences across India
              and beyond...
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="blog-card">
          <div className="blog-img">
            <span>600 × 400</span>
          </div>

          <div className="blog-content">
            <p className="meta">UNCATEGORIZED • 10 Feb 2026</p>
            <h3>
              Bhopal’s Premier Group Tour Organizers: Best Travel Agency of India
              Travel India Tourism
            </h3>
            <p className="desc">
              Bhopal’s Premier Group Tour Organizers: Travel India Tourism
              Experience the excellence of the Best Travel Agency of India
              Travel India Tourism, your go-to experts for large-scale group
              travel...
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="blog-card">
          <div className="blog-img">
            <span>600 × 400</span>
          </div>

          <div className="blog-content">
            <p className="meta">UNCATEGORIZED • 09 Feb 2026</p>
            <h3>
              Find Unbeatable Travel Deals with Travel India Tourism Pvt. Ltd. –
              India’s Premier Travel Agency
            </h3>
            <p className="desc">
              Find Unbeatable Deals with Travel India Tourism Pvt. Ltd. If you're
              searching for the Best Travel Agency of India Travel India Tourism,
              you've arrived at the right place...
            </p>
          </div>
        </div>

      </div>
    </section>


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

    
    </>
  )
}

export default Rajasthan
