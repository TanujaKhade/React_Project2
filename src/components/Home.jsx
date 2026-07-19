import React, { useState } from "react";
import "./Home.css";
import Footer from "./Footer";
import { NavLink } from "react-router-dom";
import { useRef } from "react";

import { useNavigate } from "react-router-dom";
const Home = () => {
  const [location, setLocation] = useState("Pune");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

 const nav = useNavigate();

 const About=()=>{
  nav('/About')
 }


  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({ left: -350, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({ left: 350, behavior: "smooth" });
  };



  return (
    <>
      {/* ================= HERO ================= */}
      <div className="container-fluid hero">
        <div className="container hero-content text-center">
          <p className="fs-5 text-dark">Make Your Hassle-free Travel Plan Now!</p>
          <h1 className="text-dark">
            It's Time To <span className="text-primary">Travel</span> India
          </h1>
          <p className="text-dark fw-500">Start Your Next Adventure Today</p>

          {/* SEARCH */}
          <div className="search-box mt-4">
            <div className="row g-3 align-items-end">
              <div className="col-12 col-md-3">
                <label className="fw-bold">Location</label>
                <select
                  className="form-select"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                >
                  <option>Pune</option>
                  <option>Mumbai</option>
                  <option>Delhi</option>
                  <option>Bangalore</option>
                  <option>Hyderabad</option>
                  <option>Chennai</option>
                  <option>Jaipur</option>
                </select>
              </div>

              <div className="col-12 col-md-3">
                <label className="fw-bold">Check In</label>
                <input
                  type="date"
                  className="form-control"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                />
              </div>

              <div className="col-12 col-md-3">
                <label className="fw-bold">Check Out</label>
                <input
                  type="date"
                  className="form-control"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                />
              </div>

              <div className="col-12 col-md-3 d-grid">
                <button className="btn btn-primary">Search</button>
              </div>




              
            </div>
          </div>
        </div>
      </div>

      {/* ================= SERVICES ================= */}
      <div className="container my-5">
        <h2 className="text-center fw-bold mb-4">Our Services</h2>
        <div className="row g-4 justify-content-center">

          <div className="col-6 col-md-2">
            <NavLink to="/India" className="text-decoration-none">
              <div className="service-card">
                <img src="./img/ind.png" alt="" />
                <p>India Tour</p>
              </div>
            </NavLink>
          </div>

          <div className="col-6 col-md-2">
            <NavLink to="/World" className="text-decoration-none">
              <div className="service-card">
                <img src="./img/inter.png" alt="" />
                <p>International Tour</p>
              </div>
            </NavLink>
          </div>

          <div className="col-6 col-md-2">
            <NavLink to="/World" className="text-decoration-none">
              <div className="service-card">
                <img src="./img/air.png" alt="" />
                <p>Air Ticket</p>
              </div>
            </NavLink>
          </div>

          <div className="col-6 col-md-2">
            <NavLink to="/Visa_Services" className="text-decoration-none">
              <div className="service-card">
                <img src="./img/vs.png" alt="" />
                <p>Visa Services</p>
              </div>
            </NavLink>
          </div>

          <div className="col-6 col-md-2">
            <NavLink to="/World" className="text-decoration-none">
              <div className="service-card">
                <img src="./img/hm.png" alt="" />
                <p>Honeymoon</p>
              </div>
            </NavLink>
          </div>

        </div>
      </div>

      {/* ================= ABOUT ================= */}
      <div className="container my-5">
        <div className="row align-items-center g-4">

          <div className="col-12 col-lg-6">
            <div className="carousel slide rounded overflow-hidden">
              <img src="./img/Beach.png" className="about-img w-100" alt="" />
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <h6 className="text-warning fw-bold">ABOUT US</h6>
            <h3 className="fw-bold">Travel India Tourism Pvt. Ltd</h3>
            <p className="text-secondary">
              Leading travel agency providing memorable journeys
              across India and worldwide.
            </p>
            <ul className="list-unstyled mb-4"> <li className="mb-2">✔ Travel Packages</li> <li className="mb-2">✔ Hotel Booking</li> <li className="mb-2">✔ Transportation</li> <li className="mb-2">✔ Air Ticket</li> <li className="mb-2">✔ Visa Services</li> </ul>
            <button className="btn btn-info px-4" onClick={ ()=>About()}>Discover More</button>
          </div>

        </div>
      </div>

      {/* ================= GALLERY ================= */}
  
    <div className="container my-5">
      <div className="row g-4">

        {/* LEFT BIG OFFER CARD */}
       <div className="col-12 col-lg-4">
  <div className="offer-card">
    <img
      src="./img/sun.png"
      alt="Offer"
      className="img-fluid offer-img"
    />
  </div>
</div>

        {/* RIGHT TOUR CARDS */}
        <div className="col-12 col-lg-8">
          <div className="row g-4">

            <div className="col-6 col-md-4">
              <NavLink to="/Kashmir" className="text-decoration-none">
                <div className="tour-card">
                  <img src="./img/kashmir.png" alt="Kashmir" />
                  <h6>Kashmir Tour</h6>
                  <span>5 Tour Packages</span>
                </div>
              </NavLink>
            </div>

            <div className="col-6 col-md-4">
              <NavLink to="/Ladak" className="text-decoration-none">
                <div className="tour-card">
                  <img src="./img/ladakh.png" alt="Ladakh" />
                  <h6>Ladakh Tour</h6>
                  <span>4 Tour Packages</span>
                </div>
              </NavLink>
            </div>

            <div className="col-6 col-md-4">
              <NavLink to="/Darjeeling" className="text-decoration-none">
                <div className="tour-card">
                  <img src="./img/Darjeeling.png" alt="Darjeeling" />
                  <h6>Darjeeling Tour</h6>
                  <span>6 Tour Packages</span>
                </div>
              </NavLink>
            </div>

            <div className="col-6 col-md-4">
              <NavLink to="/Andaman" className="text-decoration-none">
                <div className="tour-card">
                  <img src="./img/Andaman.png" alt="Andaman" />
                  <h6>Andaman Tour</h6>
                  <span>4 Tour Packages</span>
                </div>
              </NavLink>
            </div>

            <div className="col-6 col-md-4">
              <NavLink to="/Rajasthan" className="text-decoration-none">
                <div className="tour-card">
                  <img src="./img/Rajasthan.png" alt="Rajasthan" />
                  <h6>Rajasthan Tour</h6>
                  <span>5 Tour Packages</span>
                </div>
              </NavLink>
            </div>

            <div className="col-6 col-md-4">
              <NavLink to="/Kerala" className="text-decoration-none">
                <div className="tour-card">
                  <img src="./img/Kerala.png" alt="Kerala" />
                  <h6>Kerala Tour</h6>
                  <span>6 Tour Packages</span>
                </div>
              </NavLink>
            </div>

          </div>
        </div>

      </div>
    </div>
  




      {/* ***********************8 */}
      <div className="holiday-section" >
  <div className="holiday-overlay">
    <div className="holiday-content">
      <h2>
        <span className="line"></span>
        Holidays Designed For You
      </h2>

      <p>
        Travel India Tourism offers you the expertise of our consultants who
        have personally visited all our destinations. They are eager to share
        their extensive knowledge and provide valuable advice. With their
        in-depth familiarity with our destinations, they can guide you on the
        must-see places, best routes, accommodation options, and exciting
        activities.
      </p>

      <p>
        Our Travel Experts understand your preferences and will seamlessly
        organize your accommodation, tours, and travel arrangements for you.
        For inquiries, please reach out to
        <a href="mailto:info@travelindiatourism.com">
          info@travelindiatourism.com
        </a>
        or call
        <a href="tel:+91755242143"> +91 755242143</a>
      </p>
    </div>
  </div>
</div>

<div className="container-fluid my-5">
  
  <section className="destinations-section">
      <div className="destinations-header">
        <h2 className="text-center text-warning fs-5">DESTINATIONS</h2>
        <h3 className="text-center text-info">TOP DESTINATIONS</h3>
        <p className="text-center text-secondary">
          Discover India’s enchanting destinations, from the tranquil seas to
          majestic mountains. With Travel India Tourism Pvt. Ltd.
        </p>
      </div>
     
    </section>
  
  
  <div className="row g-3">

    {/* ROW 1 */}
    <div className="col-md-6 col-lg-4">
      <div className="place-card">
        <img src="/img/rajasthan.png" alt="" />
        <div className="overlay">
          <h5>Rajasthan</h5>
          <NavLink to='/Rajasthan'><p>5 Tour Packages</p></NavLink>
        </div>
      </div>
    </div>

    <div className="col-md-3 col-lg-4">
      <div className="place-card">
        <img src="/img/ladakh.png" alt="" />
        <div className="overlay">
          <h5>Leh Ladakh</h5>
           <NavLink to='/Ladak'><p>6 Tour Packages</p></NavLink>
        </div>
      </div>
    </div>

    <div className="col-md-3 col-lg-4">
      <div className="place-card">
        <img src="/img/Andaman.png" alt="" />
        <div className="overlay">
          <h5>Andaman</h5>
           <NavLink to='/Andaman'><p>5 Tour Packages</p></NavLink>
        </div>
      </div>
    </div>

    {/* ROW 2 */}
    <div className="col-md-4">
      <div className="place-card">
        <img src="/img/kashmir.png" alt="" />
        <div className="overlay">
          <h5>Kashmir</h5>
          <NavLink to='/Kashmir'><p>5 Tour Packages</p></NavLink> 
        </div>
      </div>
    </div>

    <div className="col-md-4">
      <div className="place-card">
        <img src="/img/madhyapradesh.png" alt="" />
        <div className="overlay">
          <h5>Madhya Pradesh</h5>
          <NavLink to='/MadhaPradesh'><p>10 Tour Packages</p></NavLink> 
        </div>
      </div>
    </div>

    <div className="col-md-4">
      <div className="place-card">
        <img src="/img/Kerala.png" alt="" />
        <div className="overlay">
          <h5>Kerala</h5>
           <NavLink to='/Kerala'><p>5 Tour Packages</p></NavLink>
        </div>
      </div>
    </div>

    {/* ROW 3 */}
    <div className="col-md-3">
      <div className="place-card">
        <img src="/img/westbegol.png" alt="" />
        <div className="overlay">
          <h5>West Bengal</h5>
           <NavLink to='/WestBengal'><p>5 Tour Packages</p></NavLink>
        </div>
      </div>
    </div>

    <div className="col-md-3">
      <div className="place-card">
        <img src="/img/tamilnadu.png" alt="" />
        <div className="overlay">
          <h5>Tamil Nadu</h5>
           <NavLink to='/TamilNadu'><p>5 Tour Packages</p></NavLink>
        </div>
      </div>
    </div>

    <div className="col-md-3">
      <div className="place-card">
        <img src="/img/himachal.png" alt="" />
        <div className="overlay">
          <h5>Himachal Pradesh</h5>
          <NavLink to='/Himachal'><p>6 Tour Packages</p></NavLink> 
        </div>
      </div>
    </div>

    {/* EXPLORE CARD */}
    <div className="col-md-3">
      <div className="explore-card">
        <h4>EXPLORE INDIA</h4>
        <p>
          India, a country of diverse heritage, from ancient temples to colonial
          architecture.
        </p>
        <span>Explore Now →</span>
      </div>
    </div>

  </div>
</div>

<div className="container-fluid">

  <div className="row">

  

      <div className="destinations-header">
        <h2 className="text-center text-warning fs-5">_______INDIA TRIP</h2>
        <h3 className="text-center text-info">BEST TOUR PACKAGES</h3>
        <p className="text-center text-secondary">
          Travel India Tourism Services Provide Best Tours Packages For You, Catering to Your Unique Preferences and Interests
        </p>
      </div>
     
<div className="col-md-4 mb-2">

     <div className="travel-card">
      <img src="./img/scuba.png" alt="Bangalore Mysore Coorg Tour" className="card-img" />
      <div className="card-content">
      <NavLink to='/Andaman'> <h3>Port Blair Tour, Andaman</h3></NavLink> 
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
       <NavLink to='/Gujrat'><h3>Gujarat Golden Triangle Tour</h3></NavLink> 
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
       <NavLink to='/Kolkata'><h3>Kolkata Tour</h3></NavLink> 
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
       <NavLink to='/Darjeeling'><h3>Darjeeling Gangtok Tour Packages</h3></NavLink> 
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
        <NavLink to='/Kashmir'><h3>Srinagar Pahalgam Gulmarg Kashmir Tour</h3></NavLink>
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
       <NavLink to='/Jaipur'><h3>Jaipur Ranthmabhore Tour</h3></NavLink> 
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
       <NavLink to='/Nashik'> <h3>Nashik Shirdi Tour</h3></NavLink>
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
      <NavLink to='/Kerala'><h3>Munnar Alleppey Kerala Tour</h3></NavLink>  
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
       <NavLink to='/Bangalore'><h3>Bangalore Mysore Coorg Tour Package</h3></NavLink> 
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
        <NavLink to='/Srilanka'><h3>Madurai Rameswaram Kanyakumari Tour</h3></NavLink>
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
    <NavLink to='/Ladak'><h3>Ladakh Tour Packages</h3></NavLink>    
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
     <NavLink to='/Shimla'><h3>Shimla Manali Tour Packages</h3></NavLink>   
        <p className="reviews"><i class="bi bi-star-fill text-warning"></i>  0 (No Review)</p>
        <p className="price">
          From <span>₹16,690.00</span> 6 days 5 nights
        </p>
       
      </div>
    </div>
    </div>
    
</div>
</div>

<div className="container-fluid">
  <div className="row">
    <div className="col-md-12">
      <div className="destinations-header">
        <h2 className="text-center text-warning fs-5">_______OVERSEAS JOURNEY</h2>
        <h3 className="text-center text-info">INTERNATIONAL TOUR</h3>
        <p className="text-center text-secondary">
         Travel India Tourism Services offer the finest tour packages, custom-tailored to your unique international travel plans and preferences.</p>
      </div>

    </div>

  <div className="col-6 col-md-4 mb-4 text-center">
          <div className="img-container">
           <NavLink to='/Dubai'> <img src="/img/dubai.png" alt="Dubai" className="img-fluid grid-img" /></NavLink>
          </div>
          <p className="mt-2 fw-bold">Dubai</p>
        </div>

        <div className="col-6 col-md-4 mb-4 text-center">
          <div className="img-container">
       <NavLink to='/Malaysia'>    <img src="/img/malesiya.png" alt="Malaysia" className="img-fluid grid-img" /></NavLink> 
          </div>
          <p className="mt-2 fw-bold">Malaysia</p>
        </div>

        <div className="col-6 col-md-4 mb-4 text-center">
          <div className="img-container">
          <NavLink to='/Singapore'>  <img src="/img/singapor.png" alt="Singapore" className="img-fluid grid-img" /></NavLink> 
          </div>
          <p className="mt-2 fw-bold">Singapore</p>
        </div>

        <div className="col-6 col-md-4 mb-4 text-center">
          <div className="img-container">
           <NavLink to='/Srilanka'> <img src="/img/srilanka.png" alt="Sri Lanka" className="img-fluid grid-img" /></NavLink> 
          </div>
          <p className="mt-2 fw-bold">Sri Lanka</p>
        </div>

        <div className="col-6 col-md-4 mb-4 text-center">
          <div className="img-container">
           <NavLink to='/Thailand'> <img src="/img/thailand.png" alt="Thailand" className="img-fluid grid-img" /></NavLink> 
          </div>
          <p className="mt-2 fw-bold">Thailand</p>
        </div>

        <div className="col-6 col-md-4 mb-4 text-center">
          <div className="img-container">
           <NavLink to='/india'> <img src="/img/indonesia.png" alt="Indonesia" className="img-fluid grid-img" /></NavLink>
          </div>
          <p className="mt-2 fw-bold">Indonesia</p>
        </div>
  </div>

</div>
{/* HERO SECTION */}
<div className="container Explor my-5">
  <div className="hero-card p-4 p-lg-5">
    <div className="row align-items-center gy-4">

      {/* Image */}
      <div className="col-lg-6 text-center">
        <img
          src="/img/beach2.png"
          alt="Travel"
          className="img-fluid hero-img"
        />
      </div>

      {/* Content */}
      <div className="col-lg-6 text-center text-lg-start">
        <h2 className="hero-title">
          <span className="line"></span>
          Explore India & International Destination
        </h2>

        <h3 className="hero-subtitle">
          With Travel India Tourism Pvt. Ltd
        </h3>

        <p className="hero-text">
          Our specialized holidays division fulfills all your travel
          requirements — accommodation, flights, visas, tours, and more.
        </p>

        <p className="hero-note">
          Tell us what you want and we will design it for you.
        </p>

        <div className="hero-actions d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start">
          <button className="btn btn-primary px-4">
            Enquiry Now
          </button>

          <div className="phone fw-semibold">
            +91 75524 21243
          </div>
        </div>
      </div>

    </div>
  </div>
</div>


{/* CONTENT SECTION */}
<div className="container my-5 travel-content p-4 p-md-5">
  <h2 className="text-center text-primary mb-4">
    Find The Best Travel Packages At Travel India Tourism Pvt Limited
  </h2>

  <p className="lead text-center">
    Travel India Tourism Pvt Limited is your gateway to unforgettable journeys
    across India, Dubai, Singapore, Malaysia, Thailand, and Sri Lanka.
  </p>

  <h4 className="mt-4">Discover the Wonders of India:</h4>
  <p>
    Explore India’s iconic landmarks like the Taj Mahal, Varanasi, and Delhi
    with expertly crafted itineraries.
  </p>

  <h4 className="mt-4">Unveil the Charms of Dubai:</h4>
  <p>
    From skyscrapers to desert safaris, experience Dubai in luxury and style.
  </p>

  <h4 className="mt-4">Sensational Southeast Asia:</h4>
  <p>
    Discover Singapore, Malaysia, Thailand, and Sri Lanka with fixed or
    customized tour packages.
  </p>

  <h4 className="mt-4">Travel India Tourism Services:</h4>
  <p>
    Contact us at{" "}
    <a href="mailto:info@travelindiatourism.com">
      info@travelindiatourism.com
    </a>{" "}
    or{" "}
    <a href="tel:+917552421243">+91 7552421243</a>.
  </p>
</div>

      <section className="inclusive-section">
      <h2 className="section-title">All-inclusive tours</h2>

      <div className="container">
        <div className="row g-4">

          <div className="col-lg-4 col-md-6">
            <div className="inclusive-card">
              <div className="icon">🏨</div>
              <h4>Accommodation</h4>
              <p>
                Comfortable & convenient hotels cherry picked by our hotel
                management team
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="inclusive-card">
              <div className="icon">🍽️</div>
              <h4>All meals</h4>
              <p>
                Indulge in satisfying meals from dawn to dusk: Breakfast,
                Lunch, and Dinner.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="inclusive-card">
              <div className="icon">🚗</div>
              <h4>On-Tour Transport</h4>
              <p>
                Our itineraries encompass comprehensive rail, sea, and road
                transport, ensuring a worry-free experience.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="inclusive-card">
              <div className="icon">🧳</div>
              <h4>Tour Assistance</h4>
              <p>
                We provide tour assistance and support throughout your journey
                to enhance your travel experience.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="inclusive-card">
              <div className="icon">📍</div>
              <h4>Best tour plan</h4>
              <p>
                We offer the best-value itineraries at affordable prices to
                ensure you get the most out of your travel budget.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="inclusive-card">
              <div className="icon">🎧</div>
              <h4>Reach us for 24/7</h4>
              <p>
                Support via email at
                <span> info@travelindiatourism.com</span> or by phone at
                <span> +91 7552421243</span>.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>


    {/* Coursol */}

     <section className="rec-section">
      {/* Header */}
      <div className="rec-header">
        <div>
          <h2>Recommended for you</h2>
          <div className="zigzag"></div>
        </div>

        <div className="nav-btns">
          <button onClick={scrollLeft}>‹</button>
          <button onClick={scrollRight}>›</button>
        </div>
      </div>

      {/* Slider */}
      <div className="rec-slider" ref={sliderRef}>

        {/* Card 1 */}
        <div className="rec-card">
          <div className="img-box">
            <span className="badge">Featured</span>
            <span className="heart">♡</span>
            <img src="/img/kovalam.png" alt="tour" />
          </div>
          <div className="content">
            <h4>Cochin, Alleppey, Varkala, & Kovalam Tour</h4>
            <div className="rating">⭐ 0 (No Review)</div>
            <div className="price">
              <span>From ₹24,000.00</span>
            </div>
            <div className="days">🕒 7 days 6 nights</div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="rec-card">
          <div className="img-box">
            <span className="badge">Featured</span>
            <span className="heart">♡</span>
            <img src="/img/munar.png" alt="tour" />
          </div>
          <div className="content">
            <h4>Munnar Tour Package</h4>
            <div className="rating">⭐ 0 (No Review)</div>
            <div className="price">
              <span>From ₹8,900.00</span>
            </div>
            <div className="days">🕒 3 days 2 nights</div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="rec-card">
          <div className="img-box">
            <span className="badge">Featured</span>
            <span className="badge discount">-10%</span>
            <span className="heart">♡</span>
            <img src="/img/thery.png" alt="tour" />
          </div>
          <div className="content">
            <h4>Munnar Thekkady Alleppey Tour</h4>
            <div className="rating">⭐ 0 (No Review)</div>
            <div className="price">
              <del>₹18,900.00</del>
              <span>From ₹17,010.00</span>
            </div>
            <div className="days">🕒 5 days 4 nights</div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="rec-card">
          <div className="img-box">
            <span className="badge">Featured</span>
            <span className="badge discount">-20%</span>
            <span className="heart">♡</span>
            <img src="/img/Kerala.png" alt="tour" />
          </div>
          <div className="content">
            <h4>Munnar Alleppey Kerala Tour</h4>
            <div className="rating">⭐ 0 (No Review)</div>
            <div className="price">
              <del>₹19,900.00</del>
              <span>From ₹15,920.00</span>
            </div>
            <div className="days">🕒 4 days</div>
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


  <div>
    <Footer></Footer>
  </div>

    </>
  );
};

export default Home;