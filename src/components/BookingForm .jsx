import React, { useState } from "react";

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    travelers: 1,
    date: "",
    package: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const oldBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    localStorage.setItem(
      "bookings",
      JSON.stringify([...oldBookings, formData])
    );

    alert("Booking Submitted Successfully!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      destination: "",
      travelers: 1,
      date: "",
      package: "",
      message: "",
    });
  };

  return (
    <div className="container my-5">
      <h2 className="fw-bold text-center mb-4">Book Your Tour</h2>

      <form className="row g-3" onSubmit={handleSubmit}>
        <div className="col-md-6">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            id="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            id="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Phone</label>
          <input
            type="tel"
            className="form-control"
            id="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Destination</label>
          <input
            type="text"
            className="form-control"
            id="destination"
            placeholder="Thailand / Dubai / Kashmir"
            value={formData.destination}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Travelers</label>
          <input
            type="number"
            className="form-control"
            id="travelers"
            min="1"
            value={formData.travelers}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Start Date</label>
          <input
            type="date"
            className="form-control"
            id="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Tour Package</label>
          <select
            className="form-select"
            id="package"
            value={formData.package}
            onChange={handleChange}
            required
          >
            <option value="">Choose...</option>
            <option value="Kashmir Tour">
              Srinagar - Sonamarg - Gulmarg
            </option>
            <option value="Thailand Tour">Thailand Tour</option>
            <option value="Dubai Tour">Dubai Tour</option>
          </select>
        </div>

        <div className="col-12">
          <label className="form-label">Message</label>
          <textarea
            className="form-control"
            id="message"
            rows="3"
            value={formData.message}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="col-12 text-center">
          <button type="submit" className="btn btn-primary btn-lg">
            Submit Booking
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;