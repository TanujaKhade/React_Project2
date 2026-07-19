import React from 'react'
import './About.css'
import Footer from "./Footer";
import { useState } from 'react';
import { NavLink } from "react-router-dom";
const About = () => {

   const [active, setActive] = useState(null);

  const handleClick = (num) => {
    setActive(active === num ? null : num);
  };

  return (
   <>
     <div className="about-banner">
      <h1 className="about-title">About Us</h1>
    </div>

    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <h2 className="fw-bold mb-4 text-center text-lg-start">
            Travel India Tourism Pvt. Ltd. : Best Travel Agency In Bhopal
          </h2>

          <p className="text-muted fs-6 fs-md-5">
            Travel India Tourism Pvt. Ltd. offers premier travel services as the
            top travel agents in Bhopal, ensuring unforgettable experiences
            tailored to your preferences and needs.
          </p>

          <p className="text-muted fs-6 fs-md-5">
            Planning your next getaway? Well, don't sweat it! Finding the right
            travel agency can be a game-changer, especially in the bustling city
            of Bhopal. Lucky for you, there's a gem in town – Travel India Tourism
            Pvt. Ltd. Since 2005, we've been rocking the tourism scene, thanks to
            our founder, Mr. Mahendra Pratap Singh, who's known for his wizardry
            in travel planning.
          </p>

          <p className="text-muted fs-6 fs-md-5">
            Now, what makes us stand out? It's our knack for personalized service
            and attention to detail. Whether you're planning a family vacation,
            a romantic getaway, or a business trip, our team of experienced
            travel experts is dedicated to creating unforgettable experiences
            tailored to your needs and preferences.
          </p>
        </div>
      </div>
    </div>


     {/* ================= SERVICES ================= */}
      <div className="container my-5">
        <h2 className="text-center fw-bold mb-4">Our Services</h2>
        <div className="row g-4 justify-content-center">

          <div className="col-6 col-md-2">
            <NavLink to="/World" className="text-decoration-none">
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
            <NavLink to="/World" className="text-decoration-none">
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


     <div  className="container my-5">
      <div className="row g-5">

        {/* LEFT COLUMN */}
        <div className="col-12 col-md-6">
          <h5 className="fw-bold mb-3">Tour Packages:</h5>
          <p className="text-muted">
            Our meticulously designed tour packages cater to a wide spectrum
            of preferences and interests. From the bustling streets of Delhi
            to the tranquil backwaters of Kerala, we, the Best Travel Agents
            In Bhopal, offer a diverse array of experiences that capture the
            essence of India's myriad landscapes, cultures, and traditions.
          </p>

          <h5 className="fw-bold mt-4 mb-3">Transport Services:</h5>
          <p className="text-muted">
            Seamless transportation is the backbone of any successful travel
            experience. We are best Travel Agency In Bhopal, Travel India
            Tourism provides a range of transport options, including private
            cars, buses, and trains, ensuring that our clients can explore
            India at their own pace and convenience.
          </p>

          <h5 className="fw-bold mt-4 mb-3">Visa Assistance:</h5>
          <p className="text-muted">
            Navigating the complexities of visa applications can be a daunting
            task. Our dedicated team of experts, recognized as the Best Visa
            Agents In Bhopal, provides comprehensive assistance in securing
            visas for both domestic and international travel, simplifying the
            process for our clients.
          </p>
        </div>

        {/* RIGHT COLUMN */}
        <div className="col-12 col-md-6">
          <h5 className="fw-bold mb-3">Hotel Booking:</h5>
          <p className="text-muted">
            We, the Best Travel Agents In Bhopal, understand the importance of
            comfortable accommodation while traveling. Through our extensive
            network of partner hotels, we ensure that our clients have access
            to a range of options, from budget-friendly stays to luxurious
            resorts.
          </p>

          <h5 className="fw-bold mt-4 mb-3">Flight Booking:</h5>
          <p className="text-muted">
            With access to a vast database of airlines and flight routes, we,
            as the Best Travel Agents In Bhopal, facilitate hassle-free flight
            bookings, ensuring that our clients can reach their desired
            destinations with ease.
          </p>

          <h5 className="fw-bold mt-4 mb-3">Tour India and International:</h5>
          <p className="text-muted">
            Whether it's the vibrant streets of New York or the serene
            landscapes of Bali, Travel India Tourism extends its expertise in
            curating international travel experiences. Our itineraries are
            designed to offer a perfect blend of exploration, relaxation, and
            cultural immersion.
          </p>
        </div>

      </div>
    </div>

   <div className="container-fluid py-5">
  <div className="row align-items-center">

    {/* LEFT SIDE */}
    <div className='col-md-6'>
    <div className="container my-5">
      <h2 className="fw-bold text-center mb-4">Our Expertise</h2>

      {/* ITEM 1 */}
      <div className="mb-3">
        <div
          className="p-4 border rounded d-flex align-items-center gap-4"
          style={{ cursor: "pointer" }}
          onClick={() => handleClick(1)}
        >
          <h1 className="text-primary fw-bold m-0">1</h1>
          <h5 className="fw-bold m-0">Personalized Experiences</h5>
        </div>

        {active === 1 && (
          <div className="p-3 border-start border-4 border-primary bg-light mt-2 rounded">
            <p className="mb-0 text-muted">
              One thing that sets us apart from other travel agencies is our
              commitment to providing personalized experiences for each and
              every one of our customers. We understand that no two travelers
              are alike, which is why we take the time to get to know you and
              your preferences before crafting the perfect itinerary. Whether
              you're a thrill-seeker looking for adrenaline-pumping adventures
              or a laid-back traveler in search of serenity, we'll tailor-make
              a package just for you.
            </p>
          </div>
        )}
      </div>

      {/* ITEM 2 */}
      <div className="mb-3">
        <div
          className="p-4 border rounded d-flex align-items-center gap-4"
          style={{ cursor: "pointer" }}
          onClick={() => handleClick(2)}
        >
          <h1 className="text-primary fw-bold m-0">2</h1>
          <h5 className="fw-bold m-0">Expert Guidance</h5>
        </div>

        {active === 2 && (
          <div className="p-3 border-start border-4 border-primary bg-light mt-2 rounded">
            <p className="mb-0 text-muted">
              Our experienced travel professionals guide you through every
              step of your journey, ensuring smooth planning and execution.
            </p>
          </div>
        )}
      </div>

      {/* ITEM 3 */}
      <div className="mb-3">
        <div
          className="p-4 border rounded d-flex align-items-center gap-4"
          style={{ cursor: "pointer" }}
          onClick={() => handleClick(3)}
        >
          <h1 className="text-primary fw-bold m-0">3</h1>
          <h5 className="fw-bold m-0">
            Customer Satisfaction Guaranteed
          </h5>
        </div>

        {active === 3 && (
          <div className="p-3 border-start border-4 border-primary bg-light mt-2 rounded">
            <p className="mb-0 text-muted">
              We are committed to delivering exceptional service and ensuring
              complete customer satisfaction at every stage of your travel.
            </p>
          </div>
        )}
      </div>

      {/* ITEM 4 */}
      <div className="mb-3">
        <div
          className="p-4 border rounded d-flex align-items-center gap-4"
          style={{ cursor: "pointer" }}
          onClick={() => handleClick(4)}
        >
          <h1 className="text-primary fw-bold m-0">4</h1>
          <h5 className="fw-bold m-0">
            Embark on Your Next Adventure
          </h5>
        </div>

        {active === 4 && (
          <div className="p-3 border-start border-4 border-primary bg-light mt-2 rounded">
            <p className="mb-0 text-muted">
              Let us help you explore the world with confidence and comfort,
              creating memories that last a lifetime.
            </p>
          </div>
        )}
      </div>
      </div>
    </div>

    {/* RIGHT SIDE IMAGE */}
    <div className="col-12 col-lg-6 text-center">
      <img
        src="/img/our_expertice.png"
        alt="Our Expertise"
        className="img-fluid rounded"
      />
    </div>

  </div>
</div>


<div className="container my-5">
  <div className="row justify-content-center">
    <div className="col-lg-10 col-md-12">

      <h2 className="fw-bold text-center mb-4">
        Recognized By
      </h2>

      <p className="text-muted">
        <strong>Travel India Tourism Pvt. Ltd.</strong> is a prestigious travel agency,
        proudly approved by the <strong>Ministry of Tourism</strong>, Government of India,
        and the <strong>Madhya Pradesh Tourism Board</strong>.
        With a commitment to excellence, we offer a wide range of travel services that promise
        to transform your journeys into unforgettable experiences.
      </p>

      <p className="text-muted">
        As a distinguished player in the travel industry, we hold accreditations and active
        memberships with renowned organizations such as
        <strong> MOT-GOI</strong>,
        <strong> IATA</strong>,
        <strong> TAAI</strong>,
        <strong> ADTOI</strong>,
        <strong> IATO</strong>,
        <strong> OTOAI</strong>,
        <strong> MPSTDC</strong>,
        and <strong> MP Tours</strong>.
        This recognition underscores our dedication to upholding the highest standards in the
        travel and tourism sector.
      </p>

      <p className="text-muted">
        Our expertise extends to serving B2B markets worldwide, catering to a diverse clientele.
        We specialize in curating <strong>Group Tours</strong>, <strong>MICE Tours</strong>
        (Meetings, Incentives, Conferences, and Exhibitions), <strong>Student Tours</strong>,
        <strong> Educational Tours</strong>, and <strong>VIP Travels</strong>.
      </p>

      <p className="text-muted mb-0">
        At Travel India Tourism, we believe that travel is not just about reaching a destination
        but also about discovering its culture and people. With us, you can expect top-notch
        services that allow you to immerse yourself in India’s diverse landscapes, traditions,
        and heritage.
      </p>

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

export default About
