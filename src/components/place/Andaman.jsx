import React from 'react'
import './Andaman.css'
import BookingForm from '../BookingForm '
import { NavLink } from 'react-router-dom'
const Andaman = () => {
  return (
    <>
    <div className="Andaman-banner">
      <h1 className="Andaman-title">AndamanTour Package</h1>
     
    </div>

    <div className='container-fluid mt-5'>
        <div className='row'>
            <div className='col-md-12'>
                <h1>Exclusive Andaman Tour Packages</h1>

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


    </div>
    </div>

<div className='container-fluid mt-5'>
    <div className='row'>
        <div className='col-md-8'>
            <h3>Andaman Tour</h3>
<p className='text-secondary'>A captivating journey to the Andaman Islands, a paradisiacal destination in the Bay of Bengal. Explore the pristine beaches of Radhanagar in Havelock, known for their powdery white sands and crystal-clear waters. Witness the vibrant marine life at the Mahatma Gandhi Marine National Park and go snorkeling in the colorful coral reefs.

Visit the historic Cellular Jail in Port Blair, a poignant reminder of India’s freedom struggle. Take a boat ride to the picturesque Ross Island, once the administrative headquarters of the British. Marvel at the natural wonder of limestone caves in Baratang and explore the lush forests of Chidiya Tapu.

Indulge in water sports like scuba diving, parasailing, and jet-skiing for an adrenaline-pumping experience. Sample delectable seafood at local eateries and savor the island’s unique cuisine.

Our tour packages ensure comfortable accommodation, expert guides, and seamless transportation for an enriching travel experience. Whether you seek adventure, relaxation, or a mix of both, the Andaman Islands offer a diverse range of experiences. Explore this tropical paradise with Travel India Tourism for an unforgettable journey amidst the azure waters and lush landscapes.</p> </div>
        <div className='col-md-4'>
         <div className="container my-5">
  <h2 className="fw-bold text-center mb-4">Andaman Map</h2>
  <div className="ratio ratio-16x9 rounded shadow-sm">
    <iframe
      src="https://www.google.com/maps?q=Andaman+Islands,India&output=embed"
      title="Andaman Map"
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

export default Andaman
