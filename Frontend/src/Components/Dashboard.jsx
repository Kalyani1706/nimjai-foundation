import React, { useEffect, useState } from 'react';
import './Dashboard.css';

const Dashboard = () => {
  const [contactData, setContactData] = useState([]);
  const [volunteerData, setVolunteerData] = useState([]);
  const [courseData, setCourseData] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    async function fetchAllData() {
      try {
        const [contactRes, volunteerRes, registrationRes] = await Promise.all([
          fetch('http://localhost:5000/api/contact'),
          fetch('http://localhost:5000/api/volunteers'),
          fetch('http://localhost:5000/api/registrations')
        ]);

        const contact = await contactRes.json();
        const volunteer = await volunteerRes.json();
        const registrations = await registrationRes.json();

        setContactData(contact.data || contact);
        setVolunteerData(volunteer.data || volunteer);
        setCourseData(registrations.data || registrations);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
      }
    }

    fetchAllData();

    // Poll every 10 seconds
    const interval = setInterval(fetchAllData, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
        <button
          className="toggle-btn"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          {isSidebarOpen ? '←' : '→'}
        </button>

        {isSidebarOpen && (
          <>
            <h2>Admin Panel</h2>
            <ul>
              <li><a href="#gallery">📷 Gallery</a></li>
              <li><a href="#contact">📩 Contact Data</a></li>
              <li><a href="#courses">📚 Courses</a></li>
              <li><a href="#volunteer">🤝 Volunteer</a></li>
            </ul>
          </>
        )}
      </aside>

      {/* Main Content */}
      <div className="main-content">
        <header className="topbar">
          <h1>Welcome!</h1>
          <div className="user-info">👤 Admin</div>
        </header>

        <div className="content">
          {/* Contact Data */}
          <section id="contact" className="data-section">
            <h2>Contact Form Data</h2>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
              
                  <th>Message</th>
                </tr>
              </thead>
              <tbody>
                {contactData.length > 0 ? (
                  contactData.map((item, idx) => (
                    <tr key={idx}>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>{item.message}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4">No contact data available</td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>

          {/* Courses */}
          <section id="courses" className="data-section">
            <h2>Course Registrations</h2>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Course</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {courseData.length > 0 ? (
                  courseData.map((item, idx) => (
                    <tr key={idx}>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>{item.phone}</td>
                      <td>{item.courses?.join(', ') || item.course}</td>
                      <td>{new Date(item.date).toLocaleDateString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5">No course registration data available</td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>

          {/* Volunteers */}
          <section id="volunteer" className="data-section">
            <h2>Volunteer Applications</h2>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Roles</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {volunteerData.length > 0 ? (
                  volunteerData.map((item, idx) => (
                    <tr key={idx}>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>{item.phone}</td>
                      <td>{item.roles?.join(', ')}</td>
                      <td>{new Date(item.date).toLocaleDateString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5">No volunteer applications available</td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
