import React, { useState } from "react";
import "./Volunteering.css";
import qrcode from "../assets/qrcode.png";

function VolunteerForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    roles: [],
    donationAmount: "",
    note: "",
  });

  const [errors, setErrors] = useState({});
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [qrCodeUrl, setQrCodeUrl] = useState("");

  const handleChange = (e) => {
    const { name, value, checked } = e.target;
    if (name === "roles") {
      setForm((f) => {
        let newRoles = [...f.roles];
        if (checked) newRoles.push(value);
        else newRoles = newRoles.filter((r) => r !== value);
        return { ...f, roles: newRoles };
      });
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  };

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Name is required.";
    if (!form.email.includes("@")) err.email = "Valid email required.";
    if (form.roles.length === 0) err.roles = "Select at least one role.";
    if (form.roles.includes("Donate")) {
      const amt = Number(form.donationAmount);
      if (!amt || amt < 1) err.donationAmount = "Valid donation amount required.";
    }
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const submission = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      roles: form.roles,
      donationAmount: form.donationAmount.trim(),
      note: form.note.trim(),
    };

    // ✅ Show popup immediately before backend call
    if (form.roles.includes("Donate")) {
      const upiLink = `upi://pay?pa=nimjai@upi&pn=Nimjai%20Foundation&am=${form.donationAmount}`;
      const qrUrl = `https://chart.googleapis.com/chart?cht=qr&chs=250x250&chl=${encodeURIComponent(
        upiLink
      )}&chld=L|0`;
      setQrCodeUrl(qrUrl);
    } else {
      setPopupMessage("Thank you for volunteering! We’ll get in touch soon.");
      setShowPopup(true);
    }

    // ✅ Send to backend in background
    fetch("http://localhost:5000/api/volunteers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submission),
    }).catch((error) => {
      console.error("Error submitting form:", error);
    });

    // ✅ Reset form immediately
    setForm({
      name: "",
      email: "",
      phone: "",
      roles: [],
      donationAmount: "",
      note: "",
    });
    setErrors({});
  };

  const presetAmounts = [500, 1000, 2000];

  return (
    <div className="volunteer-container">
      <h1 className="page-title">Volunteer With Us</h1>
      <p className="page-subtitle">
        Join hands with <strong>Nimjai Foundation</strong> to make a difference in the community.
      </p>

      <form className="volunteer-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input name="name" value={form.name} onChange={handleChange} />
          {errors.name && <small className="error-text">{errors.name}</small>}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} />
          {errors.email && <small className="error-text">{errors.email}</small>}
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input type="tel" name="phone" value={form.phone} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Choose Roles</label>
          <div className="checkbox-group">
            {["Mentor", "Guest Speaker", "Admin Support", "Donate"].map((role) => (
              <label key={role} className="checkbox-item">
                <input
                  type="checkbox"
                  name="roles"
                  value={role}
                  checked={form.roles.includes(role)}
                  onChange={handleChange}
                />
                {role}
              </label>
            ))}
          </div>
          {errors.roles && <small className="error-text">{errors.roles}</small>}
        </div>

        {form.roles.includes("Donate") && (
          <div className="form-group">
            <label>Donation Amount</label>
            <div className="preset-amounts">
              {presetAmounts.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  className={`preset-btn ${form.donationAmount === amt.toString() ? "active" : ""}`}
                  onClick={() => setForm((f) => ({ ...f, donationAmount: amt.toString() }))}
                >
                  ₹{amt}
                </button>
              ))}
            </div>
            <input
              type="number"
              name="donationAmount"
              placeholder="Custom Amount"
              value={form.donationAmount}
              onChange={handleChange}
            />
            {errors.donationAmount && <small className="error-text">{errors.donationAmount}</small>}
          </div>
        )}

        <div className="form-group">
          <label>Why do you want to help?</label>
          <textarea name="note" rows={3} value={form.note} onChange={handleChange}></textarea>
        </div>

        <button type="submit" className="submit-btn">Submit Application</button>
      </form>

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h3>Thank You</h3>
            <p>{popupMessage}</p>
            <button onClick={() => setShowPopup(false)}>OK</button>
          </div>
        </div>
      )}

      {qrCodeUrl && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h3>Scan to Donate</h3>
            <img src={qrcode} alt="Donation QR" />
            <p>UPI: nimjai@upi</p>
            <button onClick={() => setQrCodeUrl("")}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default VolunteerForm;
