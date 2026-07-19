import React from 'react'
import './Ladak.css'
// import Footer from "./Footer";
import BookingForm from '../BookingForm '
import { NavLink } from 'react-router-dom'
const Ladak = () => {
  return (
    <>
     <div className="Ladak-banner">
      <h1 className="Ladak-title">Ladakh Tour Package</h1>
     
    </div>


    <div className='container-fluid mt-5'>
        <div className='row'>
            <div className='col-md-12'>
                <h1>Exclusive Ladakh Tour Packages</h1>

            </div>

           

    <div className="col-md-4  mb-2">
      <div className="travel-card">
      <img src="./img/srinagar.png" alt="Bangalore Mysore Coorg Tour" className="card-img" />
      <div className="card-content">
        <NavLink to="/Gulmarg"><h3>Leh Ladakh Package With Airfaire</h3></NavLink>
        <p className="reviews"><i class="bi bi-star-fill text-warning"></i>  0 (No Review)</p>
        <p className="price">
          From <span>₹14,601.60</span> 6 days 5 nights
        </p>
       
      </div>
    </div>
</div>
<div className="col-md-4  mb-2">
      <div className="travel-card">
      <img src="./img/ladak.png" alt="Bangalore Mysore Coorg Tour" className="card-img" />
      <div className="card-content">
        <h3>Ladakh Summer Holiday Package</h3>
        <p className="reviews"><i class="bi bi-star-fill text-warning"></i>  0 (No Review)</p>
        <p className="price">
          From <span>₹12,500.00</span> 6 days 5 nights
        </p>
       
      </div>
    </div>
    </div>

<div className="col-md-4 mb-2">
      <div className="travel-card">
      <img src="./img/darjing.png" alt="Bangalore Mysore Coorg Tour" className="card-img" />
      <div className="card-content">
        <h3>Ladakh Tour Packages</h3>
        <p className="reviews"><i class="bi bi-star-fill text-warning"></i>  0 (No Review)</p>
        <p className="price">
          From <span>₹22,139.10</span> 6 days 5 nights
        </p>
       
      </div>
    </div>
    </div>
    </div>
    </div>

<div className='container-fluid mt-5'>
    <div className='row'>
        <div className='col-md-8'>
            <h3>Leh Ladakh</h3>
<p className='text-secondary'>Leh Ladakh tour packages offer an awe-inspiring adventure in the northernmost region of India. Nestled amidst the majestic Himalayas, Ladakh is renowned for its surreal landscapes, ancient monasteries, and vibrant culture. These packages typically include accommodation, transportation, guided tours, and permits to restricted areas.

Travelers can explore the iconic Pangong Lake, famous for its ever-changing hues, and visit the ancient monasteries of Thiksey and Hemis, immersing themselves in Buddhist spirituality. Nubra Valley, with its stunning sand dunes and the world’s highest motorable road, Khardung La, is another highlight. Adventurers can opt for thrilling activities like river rafting, mountain biking, and trekking in the rugged terrains.

Cultural enthusiasts can engage with the warm-hearted locals, experiencing Ladakhi traditions and cuisine. Packages often cater to various preferences, including luxury, budget, and adventure tours. A trip to Leh Ladakh promises an unforgettable blend of natural beauty and cultural richness in this remote, Himalayan paradise.</p>
        </div>
        <div className='col-md-4'>
            <div className="container my-5">
  
  <div className="ratio ratio-16x9 rounded shadow-sm">
    <iframe
      src="https://www.google.com/maps?q=Ladakh,India&output=embed"
      title="Ladakh Map"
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
    {/* <Footer></Footer> */}
  </div>
    </>
  )
}

export default Ladak
