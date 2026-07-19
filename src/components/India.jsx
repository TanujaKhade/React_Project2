import React from 'react'
import './India.css'
 import Footer from "./Footer";
import { NavLink } from 'react-router-dom';
const India = () => {
  return (
    <>
     <div className="India-banner">
      <h1 className="India-title">India</h1>
    </div>

    <div className='container-fluid mt-5'>
<div className='row'>
  <div className='col-md-6'>
<h4>Travel India</h4>
<p>Exploring India's tourist destinations and culture festivals promises an enriching journey filled with diversity and warmth. India's vast landscape is a canvas of experiences waiting to be discovered. Begin your adventure by visiting the Taj Mahal in Agra, a stunning symbol of love, and immerse yourself in the cultural tapestry of Delhi's historic sites. Dive into Rajasthan's royal heritage in Jaipur and Udaipur, where you'll encounter majestic palaces and vibrant bazaars. Travel to Kerala to unwind in tranquil backwaters or bask in the sun on Goa's beautiful beaches. Experience the spiritual essence of Varanasi along the sacred Ganges River.
But it's not just about the destinations; India's culture festivals are a vibrant tapestry. Witness Diwali's dazzling lights, Holi's colorful celebrations, and the unity of Eid. Embrace the welcoming spirit of the Indian people who greet you with open hearts. Explore bustling markets, savor mouthwatering cuisine, and be captivated by traditional dance and music performances. India's blend of tradition and modernity creates an unforgettable experience for travelers seeking both cultural immersion and warm hospitality. Come, explore, and discover the incredible India.</p>
  </div>
  <div className='col-md-6'>
<img src="./img/tajmahal.png" alt="" />
  </div>

</div>
    </div>


    {/*  */}

    <section className="destinations">
      <div className="destinations-container">

        <div className="destinations-header">
          <span className="subtitle">DESTINATIONS</span>
          <h2>EXPLORE INDIA</h2>
          <p>
            Discover India’s enchanting destinations with Travel India Tourism.
          </p>
        </div>

        <div className="destinations-grid">

          <div className="destination-card">
            <img src="/img/andrapradesh.png" alt="Andhra Pradesh" />
            <div className="overlay">
              <h3>Andhra Pradesh</h3>
             <NavLink to='/AndhraPradesh'><span>2 Tours</span></NavLink> 
            </div>
          </div>

          <div className="destination-card">
            <img src="/img/karnatak.png" alt="Karnataka" />
            <div className="overlay">
              <h3>Karnataka</h3>
              <NavLink to='/Karnatak'><span>2 Tours</span></NavLink>
            </div>
          </div>

          <div className="destination-card">
            <img src="/img/arunachar.png" alt="Arunachal Pradesh" />
            <div className="overlay">
              <h3>Arunachal Pradesh</h3>
             <NavLink to='/Arunachal'><span> 1 Tours</span></NavLink>
            </div>
          </div>

          <div className="destination-card">
            <img src="/img/Kerala.png" alt="Kerala" />
            <div className="overlay">
              <h3>Kerala</h3>
             <NavLink to='/Kerala'><span>3 Tours</span></NavLink>
            </div>
          </div>

          <div className="destination-card">
            <img src="/img/kashmir.png" alt="Jammu & Kashmir" />
            <div className="overlay">
              <h3>Jammu & Kashmir</h3>
              <NavLink to='/Kashmir'><span>4 Tours</span></NavLink>
            </div>
          </div>

          <div className="destination-card">
            <img src="/img/Andaman.png" alt="Andaman" />
            <div className="overlay">
              <h3>Andaman</h3>
              <NavLink to='/Andaman'><span>2 Tours</span></NavLink>
            </div>
          </div>

          <div className="destination-card">
            <img src="/img/asam.png" alt="Assam" />
            <div className="overlay">
              <h3>Assam</h3>
             <NavLink to='/Assam'><span>2 Tours</span></NavLink>
            </div>
          </div>

          <div className="destination-card">
            <img src="/img/Gujrat.png" alt="Gujarat" />
            <div className="overlay">
              <h3>Gujarat</h3>
              <NavLink to='/Gujrat'><span>2 Tours</span></NavLink>
            </div>
          </div>

          

        </div>
      </div>
    </section>


{/*  */}
     <div className="destinations-header">
        <h2 className="text-center text-warning fs-5">_______INDIA TRIP</h2>
        <h3 className="text-center text-info">BEST TOUR PACKAGES</h3>
        <p className="text-center text-secondary">
          Travel India Tourism Services Provide Best Tours Packages For You, Catering to Your Unique Preferences and Interests
        </p>
      </div>

<div className='row'>
      <div className="col-md-4 mb-2">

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
<div className="col-md-4  mb-2">
      <div className="travel-card">
      <img src="./img/Gujrat.png" alt="Bangalore Mysore Coorg Tour" className="card-img" />
      <div className="card-content">
        <h3>Gujarat Golden Triangle Tour</h3>
        <p className="reviews"><i class="bi bi-star-fill text-warning"></i>  0 (No Review)</p>
        <p className="price">
          From <span>₹14,601.60</span> 6 days 5 nights
        </p>
       
      </div>
    </div>
</div>
<div className="col-md-4  mb-2">
      <div className="travel-card">
      <img src="./img/Kolkata.png" alt="Bangalore Mysore Coorg Tour" className="card-img" />
      <div className="card-content">
        <h3>Kolkata Tour</h3>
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
        <h3>Darjeeling Gangtok Tour Packages</h3>
        <p className="reviews"><i class="bi bi-star-fill text-warning"></i>  0 (No Review)</p>
        <p className="price">
          From <span>₹22,139.10</span> 6 days 5 nights
        </p>
       
      </div>
    </div>
    </div>

<div className="col-md-4  mb-2">
      <div className="travel-card">
      <img src="./img/srinagar.png" alt="Bangalore Mysore Coorg Tour" className="card-img" />
      <div className="card-content">
        <h3>Srinagar Pahalgam Gulmarg Kashmir Tour</h3>
        <p className="reviews"><i class="bi bi-star-fill text-warning"></i>  0 (No Review)</p>
        <p className="price">
          From <span>₹25,900.00</span> 6 days 5 nights
        </p>
       
      </div>
    </div>
    </div>

<div className="col-md-4  mb-2">
      <div className="travel-card">
      <img src="./img/jaipur.png" alt="Bangalore Mysore Coorg Tour" className="card-img" />
      <div className="card-content">
        <h3>Jaipur Ranthmabhore Tour</h3>
        <p className="reviews"><i class="bi bi-star-fill text-warning"></i>  0 (No Review)</p>
        <p className="price">
          From <span>₹18,999.00</span> 6 days 5 nights
        </p>
       
      </div>
    </div>
</div>
<div className="col-md-4 mb-2 ">
      <div className="travel-card">
      <img src="./img/nashik.png" alt="Bangalore Mysore Coorg Tour" className="card-img" />
      <div className="card-content">
        <h3>Nashik Shirdi Tour</h3>
        <p className="reviews"><i class="bi bi-star-fill text-warning"></i>  0 (No Review)</p>
        <p className="price">
          From <span>₹6,999.00</span> 6 days 5 nights
        </p>
       
      </div>
    </div>
    </div>

<div className="col-md-4  mb-2">
      <div className="travel-card">
      <img src="./img/munar.png" alt="Bangalore Mysore Coorg Tour" className="card-img" />
      <div className="card-content">
        <h3>Munnar Alleppey Kerala Tour</h3>
        <p className="reviews"><i class="bi bi-star-fill text-warning"></i>  0 (No Review)</p>
        <p className="price">
          From <span>₹15,920.00</span> 6 days 5 nights
        </p>
       
      </div>
    </div>
    </div>
<div className="col-md-4  mb-2">
      <div className="travel-card">
      <img src="./img/baglor.png" alt="Bangalore Mysore Coorg Tour" className="card-img" />
      <div className="card-content">
        <h3>Bangalore Mysore Coorg Tour Package</h3>
        <p className="reviews"><i class="bi bi-star-fill text-warning"></i>  0 (No Review)</p>
        <p className="price">
          From <span>₹16,690.00</span> 6 days 5 nights
        </p>
       
      </div>
    </div></div>
<div className="col-md-4  mb-2">
      <div className="travel-card">
      <img src="./img/madurai.png" alt="Bangalore Mysore Coorg Tour" className="card-img" />
      <div className="card-content">
        <h3>Madurai Rameswaram Kanyakumari Tour</h3>
        <p className="reviews"><i class="bi bi-star-fill text-warning"></i>  0 (No Review)</p>
        <p className="price">
          From <span>₹24,585.00</span> 6 days 5 nights
        </p>
       
      </div>
    </div>
</div>

<div className="col-md-4  mb-2">
      <div className="travel-card">
      <img src="./img/ladak.png" alt="Bangalore Mysore Coorg Tour" className="card-img" />
      <div className="card-content">
        <h3>Ladakh Tour Packages</h3>
        <p className="reviews"><i class="bi bi-star-fill text-warning"></i>  0 (No Review)</p>
        <p className="price">
          From <span>₹27,999.00</span> 6 days 5 nights
        </p>
       
      </div>
    </div>
    </div>


<div className="col-md-4 mb-2">
      <div className="travel-card">
      <img src="./img/shimla.png" alt="Bangalore Mysore Coorg Tour" className="card-img" />
      <div className="card-content">
        <h3>Shimla Manali Tour Packages</h3>
        <p className="reviews"><i class="bi bi-star-fill text-warning"></i>  0 (No Review)</p>
        <p className="price">
          From <span>₹16,690.00</span> 6 days 5 nights
        </p>
       
      </div>
    </div>
    </div>
</div>

<div className='container-fluid mt-5'>
  <div className='row'>
    <div className='col-md-12'>
      <h2>Stories, tips, and guides</h2>

    </div>
    <div>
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
<div>
    <Footer></Footer>
  </div>
    

    </>
  )
}

export default India
