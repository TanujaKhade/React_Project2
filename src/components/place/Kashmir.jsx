import React from 'react'
import './Kashmir.css'
import Footer from '../Footer'
import BookingForm from '../BookingForm '
import { NavLink } from 'react-router-dom'

const Kashmir = () => {
  return (
    <>
     <div className="Kashmir-banner">
      <h1 className="Kashmir-title">Kashmir Tour Package</h1>
     
    </div>

    <div className='container-fluid mt-5'>
        <div className='row'>
            <div className='col-md-12'>
                <h1>Exclusive Kashmir Tour Packages</h1>

            </div>

           

    <div className="col-md-4  mb-2">
      <div className="travel-card">
      <img src="./img/srinagar.png" alt="Bangalore Mysore Coorg Tour" className="card-img" />
      <div className="card-content">
        <NavLink to="/Gulmarg"><h3>Srinagar Sonamarg Pahalgam Gulmarg Tour</h3></NavLink>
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
        <h3>Srinagar Pahalgam Tour Packages</h3>
        <p className="reviews"><i class="bi bi-star-fill text-warning"></i>  0 (No Review)</p>
        <p className="price">
          From <span>₹22,139.10</span> 6 days 5 nights
        </p>
       
      </div>
    </div>
    </div>
    </div>
    </div>

    <div className='container-fluid mt-5 bg bg-info'>
        <div className='row ' >
            <div className='col-md-9'>
                <h2 className='pt-5 text-light'>Jammu & Kashmir Tour</h2>
                <p className='pt-3 text-light'>Kashmir, often dubbed as “Paradise on Earth,” is a destination that never fails to captivate the hearts of travelers. Nestled in the lap of the Himalayas, this enchanting region in northern India is renowned for its breathtaking landscapes, serene lakes, and vibrant culture. Whether you’re a nature enthusiast, an adventure seeker, or simply someone in search of tranquility, Kashmir has something for everyone. So, pack your bags and get ready to explore the myriad wonders of this heavenly land.

Our package includes comfortable accommodation, expert guides, and seamless transportation to ensure a hassle-free trip. Immerse yourself in the rich cultural tapestry of the region, from the vibrant markets of Srinagar to the spiritual aura of Vaishno Devi. Whether you seek adventure or seek solace in nature’s embrace, our Jammu and Kashmir tour package promises an unforgettable experience in this paradise on Earth.</p>

            </div>

        </div>

    </div>

    <div className='container-fluid mt-5'>
        <div className='row'>
            <div className='col-md-8'>
                <h4>Places to Visit Kashmir: A Wonderland of Beauty and Adventure</h4>
                    <h5>Srinagar:</h5>
                    <p>No visit to Kashmir is complete without experiencing the timeless charm of Srinagar, the summer capital of Jammu and Kashmir. Embark on a leisurely shikara ride on the iconic Dal Lake, where you can marvel at the floating gardens, ornate houseboats, and majestic views of the surrounding mountains. Don’t forget to explore the bustling markets of old Srinagar, where you can shop for exquisite Kashmiri handicrafts, aromatic spices, and colorful phirans (traditional Kashmiri attire).</p>
            </div>
            <div className='col-md-4'>
                <img src="./img/srinagar.png" className='img-fluid' alt="" />

            </div></div></div>

             <div className='container-fluid mt-5'>
        <div className='row'>
            <div className='col-md-8'>
            
                    <h5>Sonamarg:</h5>
                    <p>
As the name suggests, Sonamarg is a picturesque valley adorned with golden meadows, towering glaciers, and gushing rivers. Situated at the base of the Zoji La Pass, this stunning destination is a gateway to some of the most scenic treks in the region, including the famous Amarnath Yatra. During the summer months, you can embark on a horse ride to the Thajiwas Glacier, where you can marvel at the cascading waterfalls and enjoy a picnic amidst the breathtaking scenery.</p>
                       </div>
            <div className='col-md-4'>
                <img src="./img/Sonamagar.png" className='img-fluid' alt="" />

            </div></div></div>

             <div className='container-fluid mt-5'>
        <div className='row'>
            <div className='col-md-8'>
                
                    <h5>Pahalgam:</h5>
                    <p>Nestled amidst pine forests and meandering rivers, Pahalgam is a tranquil haven that offers a perfect blend of natural beauty and outdoor adventures. Explore the breathtaking Betaab Valley, named after the Bollywood film “Betaab” which was shot here, or embark on a thrilling white-water rafting expedition on the Lidder River. For those seeking spiritual solace, a visit to the ancient Mamleshwar Temple or the serene Aru Valley is a must.</p> </div>
            <div className='col-md-4'>
                <img src="./img/pahalga.png" className='img-fluid' alt="" />

            </div></div></div>

             <div className='container-fluid mt-5'>
        <div className='row'>
            <div className='col-md-8'>
               
                    <h5>Gulmarg:</h5>
                    <p>If you’re a thrill-seeker, then Gulmarg is the place for you. Situated at an altitude of 2,650 meters above sea level, this picturesque hill station is a paradise for skiing enthusiasts during the winter months. Glide down the powdery slopes of the Gulmarg Ski Resort, surrounded by pristine snow-capped peaks. In the summer, embark on a scenic trek through lush meadows adorned with wildflowers, or take a ride on the Gulmarg Gondola, the highest cable car in the world, for panoramic views of the Himalayas.</p>
            </div>
            <div className='col-md-4'>
                <img src="./img/Gumnar.png" className='img-fluid' alt="" />

            </div></div></div>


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

export default Kashmir
