import React from 'react'
import './World.css'
import Footer from "./Footer";
const World = () => {
  return (
    <>
     <div className=" World-banner">
      <h1 className=" World-title">World</h1>
    </div>

    <div className='container-fluid mt-5'>
      <div className='row'>
        <div className='col-md-8'>
          <h3>Travel International</h3>
          <p className='text-secondary'>A global adventure with Travel India Tourism, your gateway to an array of captivating destinations. Our diverse tour packages seamlessly blend convenience and excitement, offering everything from hotel accommodations to car rentals, visas, and air tickets. Explore the gleaming skyscrapers and bustling souks of Dubai, or unwind amidst the pristine beaches and lush landscapes of Thailand. Delve into the rich cultural tapestry of Indonesia, with its ancient temples and vibrant markets, or immerse yourself in the scenic beauty and rich history of Vietnam.

Experience the melting pot of cultures in Malaysia, where modernity meets tradition, or marvel at the breathtaking landscapes of Switzerland, with its snow-capped peaks and picturesque villages. Discover the tropical paradise of Sri Lanka, renowned for its stunning beaches, lush tea plantations, and ancient ruins.
Venture into the vibrant city-state of Singapore, where futuristic architecture coexists with lush greenery and bustling markets. Whatever your destination, Travel India Tourism ensures a seamless and unforgettable travel experience. With our expertly curated packages, you can explore the world with ease, creating memories to last a lifetime. Book your international adventure with Travel India Tourism today and let us guide you on the journey of a lifetime.</p>
         
        </div>
        <div className='col-md-4'> 
 <img src="./img/world.png" className='img-fluid' alt="" />
        </div>

      </div>

    </div>


    <div className="container-fluid mt-5">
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
            <img src="/img/dubai.png" alt="Dubai" className="img-fluid grid-img" />
          </div>
          <p className="mt-2 fw-bold">Dubai</p>
        </div>

        <div className="col-6 col-md-4 mb-4 text-center">
          <div className="img-container">
            <img src="/img/malesiya.png" alt="Malaysia" className="img-fluid grid-img" />
          </div>
          <p className="mt-2 fw-bold">Malaysia</p>
        </div>

        <div className="col-6 col-md-4 mb-4 text-center">
          <div className="img-container">
            <img src="/img/singapor.png" alt="Singapore" className="img-fluid grid-img" />
          </div>
          <p className="mt-2 fw-bold">Singapore</p>
        </div>

        <div className="col-6 col-md-4 mb-4 text-center">
          <div className="img-container">
            <img src="/img/srilanka.png" alt="Sri Lanka" className="img-fluid grid-img" />
          </div>
          <p className="mt-2 fw-bold">Sri Lanka</p>
        </div>

        <div className="col-6 col-md-4 mb-4 text-center">
          <div className="img-container">
            <img src="/img/thailand.png" alt="Thailand" className="img-fluid grid-img" />
          </div>
          <p className="mt-2 fw-bold">Thailand</p>
        </div>

        <div className="col-6 col-md-4 mb-4 text-center">
          <div className="img-container">
            <img src="/img/indonesia.png" alt="Indonesia" className="img-fluid grid-img" />
          </div>
          <p className="mt-2 fw-bold">Indonesia</p>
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

{/* Corsol */}

   <div
      id="googleReviewCarousel"
      className="carousel slide"
      data-bs-ride="carousel"
    >
      <div className="carousel-inner">

        {/* Review 1 */}
        <div className="carousel-item active">
          <div className="review-card">
            <div className="review-header">
              <img
                src="https://via.placeholder.com/50"
                alt="profile"
                className="profile-img"
              />
              <div>
                <h6 className="mb-0">Hira Menghwani</h6>
                <small className="text-muted">1 year ago</small>
                <div className="google-stars">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
            </div>

            <p className="review-text">
              Excellent job done by Meenakshi Ramani madam who is knowledgeable,
              sincere and polite. Best services rendered by Travel India Tourism
              Pvt. Ltd. for our UK Visa.
              <span className="read-more"> Read more</span>
            </p>
          </div>
        </div>

        {/* Review 2 */}
        <div className="carousel-item">
          <div className="review-card">
            <div className="review-header">
              <img
                src="https://via.placeholder.com/50"
                alt="profile"
                className="profile-img"
              />
              <div>
                <h6 className="mb-0">Yaseen Khan</h6>
                <small className="text-muted">1 year ago</small>
                <div className="google-stars">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
            </div>

            <p className="review-text">
              Excellent services and very supportive staff
            </p>
          </div>
        </div>

        {/* Review 3 */}
        <div className="carousel-item">
          <div className="review-card">
            <div className="review-header">
              <img
                src="https://via.placeholder.com/50"
                alt="profile"
                className="profile-img"
              />
              <div>
                <h6 className="mb-0">Anupma Sharma</h6>
                <small className="text-muted">1 year ago</small>
                <div className="google-stars">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
            </div>

            <p className="review-text">
              A very well planned trip. Thanks. I saw 3 rivers at one time and
              then slid.
            </p>
          </div>
        </div>

        {/* You can add up to MAX 8 reviews same format */}

      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#googleReviewCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#googleReviewCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>


{/* *****************8 */}
    


  <div>
    <Footer></Footer>
  </div>
    </>
  )
}

export default World