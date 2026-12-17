import React, { useState, useEffect, useRef } from 'react';
import './Photo.css';

const STORAGE_KEY = 'nimjai_gallery_items';
const ACCESS_CODE = 'Nimjai2025';

export default function GalleryManager() {
  const [items, setItems] = useState([]);
  const [yearFilter, setYearFilter] = useState('all');
  const [uploadSectionVisible, setUploadSectionVisible] = useState(false);
  const [currentSelected, setCurrentSelected] = useState(null);
  const [yearInput, setYearInput] = useState('');
  const [message, setMessage] = useState('');
  const fileInputRef = useRef(); // ✅ added for file selection

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    setItems(stored);
  }, []);

  const saveItems = (list) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    setItems(list);
  };

  const getAllYears = () => {
    const now = new Date();
    const years = new Set(items.map(i => i.year));
    for (let y = now.getFullYear(); y >= now.getFullYear() - 5; y--) {
      years.add(String(y));
    }
    return Array.from(years).sort((a, b) => b - a);
  };

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(''), 3000);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const url = event.target.result;
      const type = file.type.startsWith('video/') ? 'video' :
                   file.type.startsWith('image/') ? 'photo' : null;
      if (!type) {
        showMessage('File type not supported.');
        return;
      }
      setCurrentSelected({ type, data: url });
    };
    reader.readAsDataURL(file);
  };

  const addToGallery = async () => {
    if (!currentSelected) {
      showMessage('Please choose a file first.');
      return;
    }
    if (!yearInput.match(/^\d{4}$/)) {
      showMessage('Enter a valid 4-digit year.');
      return;
    }

    const newItem = {
      ...currentSelected,
      year: yearInput,
      added: Date.now()
    };

    const updated = [...items, newItem];
    saveItems(updated);
    setCurrentSelected(null);
    setYearInput('');
    showMessage('Item added to gallery.');

    // ✅ Upload to backend
    const file = fileInputRef.current.files[0];
    if (file) {
      const form = new FormData();
      form.append('photo', file);
      form.append('title', 'Gallery Pic');
      form.append('description', 'From event');

      try {
        const token = localStorage.getItem('token'); // Make sure token is stored
        const res = await fetch('http://localhost:5000/api/photos', {
          method: 'POST',
          headers: {
            'Authorization': 'Bearer ' + token
          },
          body: form
        });

        if (!res.ok) throw new Error('Upload failed');
        console.log('Uploaded successfully');
      } catch (err) {
        console.error(err);
        showMessage('Upload to server failed.');
      }
    }
  };

  const handleDelete = (timestamp) => {
    if (!window.confirm('Delete this item?')) return;
    const updated = items.filter(item => item.added !== timestamp);
    saveItems(updated);
    showMessage('Item deleted.');
  };

  const filteredItems = yearFilter === 'all'
    ? items
    : items.filter(item => item.year === yearFilter);

  const handleUploadAccess = () => {
    const code = prompt('Enter access code to upload:');
    if (code && code.trim() === ACCESS_CODE) {
      setUploadSectionVisible(true);
      showMessage('Access granted.');
    } else {
      setUploadSectionVisible(false);
      showMessage('Wrong code. Upload not allowed.');
    }
  };

  return (
    <div className="container">
      {/* Controls */}
      <div className="controls">
        <div className="filter-box">
          <label>Year:</label>
          <select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)}>
            <option value="all">All</option>
            {getAllYears().map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
        <button className="btn-photo" onClick={handleUploadAccess}>
          Upload Photos / Videos
        </button>
      </div>

      {/* Upload Section */}
      {uploadSectionVisible && (
        <div className="upload-area">
          <div className="upload-title">Add New Item</div>
          {message && <div className="message">{message}</div>}

          <div className="row">
            <div className="field">
              <label>Photo or Video</label>
              <input
                type="file"
                accept="image/*,video/*"
                ref={fileInputRef} // ✅ linked ref
                onChange={handleFileChange}
              />
            </div>
            <div className="field">
              <label>Year</label>
              <select value={yearInput} onChange={(e) => setYearInput(e.target.value)}>
                <option value="">Select year</option>
                {getAllYears().map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="row">
            <button className="btn" onClick={addToGallery}>Add to Gallery</button>
            <div id="previewBox">
              {currentSelected && (
                currentSelected.type === 'video'
                  ? <video src={currentSelected.data} controls />
                  : <img src={currentSelected.data} alt="preview" />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Gallery */}
      <div className="gallery">
        {filteredItems.length > 0 ? (
          filteredItems.map(item => (
            <div className="item" key={item.added}>
              {item.type === 'video'
                ? <video className="thumb" src={item.data} controls />
                : <img className="thumb" src={item.data} alt="gallery" />}
              <div className="info">
                <div className="top-row">
                  <span className="type-label">{item.type === 'video' ? 'Video' : 'Photo'}</span>
                  <span className="year-tag">{item.year}</span>
                </div>
                <div className="added-text">
                  Added: {new Date(item.added).toLocaleDateString()}
                </div>
                <button className="delete-btn" onClick={() => handleDelete(item.added)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-data">No photos or videos to show.</div>
        )}
      </div>
    </div>
  );
}
