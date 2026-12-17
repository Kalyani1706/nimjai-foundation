import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CourseRegistration.css';
import '../index.css';

const REG_KEY = 'nimjai_registration_list';
const INQ_KEY = 'nimjai_inquiry_list';

const readList = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    return [];
  }
};

const writeList = (key, list) => {
  localStorage.setItem(key, JSON.stringify(list));
};

// ✅ Professional Popup
const Popup = ({ message, onClose }) => {
  if (!message) return null;
  return (
    <div className="popup-overlay" onClick={onClose}>
      <div
        className="popup-box"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="popup-header">
          <h3>✅ Success</h3>
          <button className="popup-close" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="popup-body">
          <p>{message}</p>
        </div>
        <div className="popup-footer">
          <button className="popup-btn" onClick={onClose}>
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};

const CourseRegistration = () => {
  const navigate = useNavigate();
  const [popupMessage, setPopupMessage] = useState('');
  const [regData, setRegData] = useState({ name: '', email: '', phone: '', note: '', courses: [] });
  const [regErrors, setRegErrors] = useState({});
  const [inqData, setInqData] = useState({ name: '', email: '', phone: '', question: '' });
  const [inqErrors, setInqErrors] = useState({});

  const handleRegChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setRegData((prev) => {
        const newCourses = checked ? [...prev.courses, value] : prev.courses.filter((c) => c !== value);
        return { ...prev, courses: newCourses };
      });
    } else {
      setRegData({ ...regData, [name]: value });
    }
  };

  const handleInqChange = (e) => {
    const { name, value } = e.target;
    setInqData({ ...inqData, [name]: value });
  };

  const validateRegForm = () => {
    const errors = {};
    if (!regData.name) errors.name = 'Name is required.';
    if (!regData.email.includes('@')) errors.email = 'Valid email required.';
    if (!regData.phone) errors.phone = 'Phone is required.';
    if (regData.courses.length === 0) errors.courses = 'Pick at least one course.';
    return errors;
  };

  const handleRegSubmit = (e) => {
    e.preventDefault();
    const errors = validateRegForm();
    if (Object.keys(errors).length > 0) {
      setRegErrors(errors);
      return;
    }

    // Show popup immediately
    setPopupMessage('We have your registration. Someone will contact you shortly.');

    const selectedCourses = regData.courses.includes('Parlour Basic + Diploma')
      ? regData.courses.filter((c) => !['Parlour Basic', 'Parlour Diploma'].includes(c))
      : regData.courses;

    const formData = {
      name: regData.name.trim(),
      email: regData.email.trim(),
      phone: regData.phone.trim(),
      courses: selectedCourses,
      note: regData.note.trim()
    };

    // Save in local storage immediately
    const list = readList(REG_KEY);
    list.push(formData);
    writeList(REG_KEY, list);

    // Send to backend in background
    fetch('http://localhost:5000/api/registrations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    }).catch(err => console.error("Error sending to backend:", err));

    // Reset form
    setRegData({ name: '', email: '', phone: '', note: '', courses: [] });
    setRegErrors({});
  };

  const validateInqForm = () => {
    const errors = {};
    if (!inqData.name) errors.name = 'Name is required.';
    if (!inqData.email.includes('@')) errors.email = 'Valid email required.';
    if (!inqData.question) errors.question = 'Write your question.';
    return errors;
  };

  const handleInqSubmit = (e) => {
    e.preventDefault();
    const errors = validateInqForm();
    if (Object.keys(errors).length > 0) {
      setInqErrors(errors);
      return;
    }

    // Show popup immediately
    setPopupMessage('We got your question. Our team will answer you soon.');

    const formData = {
      name: inqData.name.trim(),
      email: inqData.email.trim(),
      phone: inqData.phone.trim(),
      message: inqData.question.trim()
    };

    // Save to local storage immediately
    const list = readList(INQ_KEY);
    list.push({ ...formData, date: Date.now() });
    writeList(INQ_KEY, list);

    // Send to backend in background
    fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    }).catch(err => console.error("Error sending to backend:", err));

    // Reset form
    setInqData({ name: '', email: '', phone: '', question: '' });
    setInqErrors({});
  };

  const courseOptions = [
    "Parlour Basic", "Parlour Diploma", "Parlour Basic + Diploma",
    "Fashion Designing", "Animation 2D", "Animation 3D",
    "Animation Diploma 2D+3D", "Graphics Designing", "Cooking and Baking",
    "Interior Designing", "Soft Toys", "Ai Courses",
    "Jewellery Making", "Spices Making"
  ];

  return (
    <div className="main">
      <div className="title-block">
        <h1>Course Registration</h1>
        <p>Fill in your details and pick the course you want to join.</p>
      </div>
      <div className="forms">
        {/* Registration Form */}
        <div className="box">
          <h2>Register for Course</h2>
          <div className="note-box">All fields are required. Pick one or more courses.</div>
          <form onSubmit={handleRegSubmit}>
            <div className="field">
              <label>Full Name</label>
              <input name="name" value={regData.name} onChange={handleRegChange} />
              <div className="error">{regErrors.name}</div>
            </div>
            <div className="field">
              <label>Email</label>
              <input name="email" value={regData.email} onChange={handleRegChange} />
              <div className="error">{regErrors.email}</div>
            </div>
            <div className="field">
              <label>Phone</label>
              <input name="phone" value={regData.phone} onChange={handleRegChange} />
              <div className="error">{regErrors.phone}</div>
            </div>
            <div className="field">
              <label>Choose Course(s)</label>
              <div className="courses">
                {courseOptions.map((course) => (
                  <label key={course} className="course-item">
                    <input
                      type="checkbox"
                      value={course}
                      name="course"
                      checked={regData.courses.includes(course)}
                      onChange={handleRegChange}
                    /> {course}
                  </label>
                ))}
              </div>
              <div className="error">{regErrors.courses}</div>
            </div>
            <div className="field">
              <label>Any note (optional)</label>
              <textarea name="note" value={regData.note} onChange={handleRegChange} rows="3" />
            </div>
            <div className="field">
              <button type="submit" className="btn">Submit Registration</button>
            </div>
          </form>
        </div>

        {/* Inquiry Form */}
        <div className="box">
          <h2>Quick Question</h2>
          <div className="note-box">If you want to ask something before joining, fill this.</div>
          <form onSubmit={handleInqSubmit}>
            <div className="field">
              <label>Name</label>
              <input name="name" value={inqData.name} onChange={handleInqChange} />
              <div className="error">{inqErrors.name}</div>
            </div>
            <div className="field">
              <label>Email</label>
              <input name="email" value={inqData.email} onChange={handleInqChange} />
              <div className="error">{inqErrors.email}</div>
            </div>
            <div className="field">
              <label>Phone</label>
              <input name="phone" value={inqData.phone} onChange={handleInqChange} />
            </div>
            <div className="field">
              <label>Your question</label>
              <textarea name="question" rows="4" value={inqData.question} onChange={handleInqChange} />
              <div className="error">{inqErrors.question}</div>
            </div>
            <div className="field">
              <button type="submit" className="btn">Send Question</button>
            </div>
          </form>
        </div>
      </div>

      <Popup message={popupMessage} onClose={() => setPopupMessage('')} />
    </div>
  );
};

export default CourseRegistration;
