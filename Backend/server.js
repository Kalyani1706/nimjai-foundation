// ===== Imports =====
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

// Utils & Models
import sendEmail from './utils/mailer.js';
import Contact from './models/Contact.js';
import Volunteer from './models/Volunteer.js';
import Registration from './models/Registration.js';

// Routes
import contactRoutes from './routes/contact.js';
import volunteerRoutes from './routes/volunteers.js';
import registrationRoutes from './routes/registration.js';

// ===== Config =====
dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// ===== Middlewares =====
app.use(cors());
app.use(express.json());

// Serve uploads
const uploadsPath = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath, { recursive: true });
}
app.use('/uploads', express.static(uploadsPath));

// ===== Multer Storage =====
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});
const upload = multer({ storage });

// ===== Temporary Gallery =====
let galleryItems = [];
if (fs.existsSync('gallery.json')) {
  galleryItems = JSON.parse(fs.readFileSync('gallery.json'));
}

app.post('/api/photos', upload.single('photo'), (req, res) => {
  const { title, description, year } = req.body;
  const fileUrl = `/uploads/${req.file.filename}`;
  const newItem = {
    type: req.file.mimetype.startsWith('video/') ? 'video' : 'photo',
    year,
    data: fileUrl,
    added: Date.now(),
    title,
    description
  };
  galleryItems.push(newItem);
  fs.writeFileSync('gallery.json', JSON.stringify(galleryItems, null, 2));
  res.json({ success: true, item: newItem });
});

app.get('/api/photos', (req, res) => {
  res.json(galleryItems);
});

// ===== API Routes =====
app.use('/api/contact', contactRoutes);
app.use('/api/volunteers', volunteerRoutes);
app.use('/api/registrations', registrationRoutes);


mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

// ===== Email Helper =====
async function notifyAdmin(subject, formData) {
  const htmlContent = `
    <h2>${subject}</h2>
    <ul>
      ${Object.entries(formData)
      .map(([key, value]) => `<li><strong>${key}:</strong> ${value}</li>`)
      .join('')}
    </ul>
  `;
  try {
    await sendEmail(process.env.ADMIN_EMAIL, subject, htmlContent);
    console.log(`✅ Email sent to ${process.env.ADMIN_EMAIL}`);
  } catch (err) {
    console.error(`❌ Email send failed:`, err);
  }
}

// ===== POST APIs =====
app.post('/api/contact', async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    await notifyAdmin('📩 New Contact Form Submission', req.body);
    res.status(201).json({ message: 'Contact saved & email sent' });
  } catch {
    res.status(500).json({ error: 'Failed to save contact' });
  }
});

app.post('/api/volunteers', async (req, res) => {
  try {
    const volunteer = new Volunteer(req.body);
    await volunteer.save();
    await notifyAdmin('🙌 New Volunteer Submission', req.body);
    res.status(201).json({ message: 'Volunteer saved & email sent' });
  } catch {
    res.status(500).json({ error: 'Failed to save volunteer' });
  }
});

app.post('/api/registrations', async (req, res) => {
  try {
    const registration = new Registration(req.body);
    await registration.save();
    await notifyAdmin('📝 New Registration', req.body);
    res.status(201).json({ message: 'Registration saved & email sent' });
  } catch {
    res.status(500).json({ error: 'Failed to save registration' });
  }
});

// ===== GET APIs for Dashboard =====
app.get('/api/contact', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ date: -1 });
    res.json(contacts);
  } catch {
    res.status(500).json({ error: 'Failed to fetch contacts' });
  }
});

app.get('/api/volunteers', async (req, res) => {
  try {
    const volunteers = await Volunteer.find().sort({ date: -1 });
    res.json(volunteers);
  } catch {
    res.status(500).json({ error: 'Failed to fetch volunteers' });
  }
});

app.get('/api/registrations', async (req, res) => {
  try {
    const registrations = await Registration.find().sort({ date: -1 });
    res.json(registrations);
  } catch {
    res.status(500).json({ error: 'Failed to fetch registrations' });
  }
});

app.get('/api/courses', (req, res) => {
  res.json([
    {
      title: "Agriculture Training",
      duration: "3 months",
      category: ["farm", "women"],
      image: "agriculture.jpg",
      highlights: [
        "Modern and eco-friendly farming techniques"
      ]
    },
    {
      title: "Parlour Basic Diploma",
      duration: "4 months",
      category: ["women", "health"],
      image: "parlour basic-diploma.jpg",
      highlights: [
        "Hair styling, cutting, and coloring techniques"
      ]
    },
    {
      title: "Animation 2D",
      duration: "6 months",
      category: ["tech"],
      image: "animation 2D.jpg",
      highlights: [
        "Fundamentals of 2D animation and storytelling"
      ]
    },
    {
      title: "Animation 3D",
      duration: "8 months",
      category: ["tech"],
      image: "animation 3D.jpg",
      highlights: [
        "3D modeling, texturing, and lighting"
      ]
    },
    {
      title: "Beauty Products Making",
      duration: "2 months",
      category: ["women", "health"],
      image: "beautyproducts.jpg",
      highlights: [
        "Formulating natural skin-care products"
      ]
    },
    {
      title: "Cake Making",
      duration: "2 months",
      category: ["culinary", "women"],
      image: "cakemaking.jpg",
      highlights: [
        "Baking sponge, butter, and layered cakes"
      ]
    },
    {
      title: "Cooking & Baking",
      duration: "3 months",
      category: ["culinary", "women"],
      image: "cooking and baking.jpg",
      highlights: [
        "Multi-cuisine cooking skills"
      ]
    },
    {
      title: "Fashion Designing",
      duration: "6 months",
      category: ["women"],
      image: "fashion designing.jpg",
      highlights: [
        "Sketching and garment design"
      ]
    },
    {
      title: "Graphics Designing",
      duration: "4 months",
      category: ["tech"],
      image: "graphics desgining.jpg",
      highlights: [
        "Design principles and color theory"
      ]
    },
    {
      title: "Green Jobs Training",
      duration: "3 months",
      category: ["farm"],
      image: "greenjob.jpg",
      highlights: [
        "Eco-friendly business opportunities"
      ]
    },
    {
      title: "Ice Cream Making",
      duration: "1 month",
      category: ["culinary"],
      image: "icecream.jpg",
      highlights: [
        "Traditional & modern ice cream recipes"
      ]
    },
    {
      title: "Interior Designing",
      duration: "6 months",
      category: ["tech", "women"],
      image: "iterior designing.jpg",
      highlights: [
        "Space planning and design concepts"
      ]
    },
    {
      title: "Panchakarma Therapy",
      duration: "3 months",
      category: ["health"],
      image: "panchakrma.jpg",
      highlights: [
        "Ayurvedic detox & cleansing techniques"
      ]
    },
    {
      title: "Pickle Making",
      duration: "1 month",
      category: ["culinary"],
      image: "pickle making.jpg",
      highlights: [
        "Traditional and modern pickle recipes"
      ]
    },
    {
      title: "Soft Toy Making",
      duration: "2 months",
      category: ["women"],
      image: "soft toys.jpg",
      highlights: [
        "Pattern designing for soft toys"
      ]
    },
    {
      title: "Spice Making",
      duration: "1 month",
      category: ["culinary"],
      image: "spice making.jpg",
      highlights: [
        "Blending and grinding spice mixes"
      ]
    },
    {
      title: "AI Courses",
      duration: "6 months",
      category: ["tech"],
      image: "ai courses.jpg",
      highlights: [
        "Machine learning fundamentals"
      ]
    },
    {
      title: "Animation Diploma",
      duration: "12 months",
      category: ["tech"],
      image: "animation diploma.jpg",
      highlights: [
        "Complete 2D & 3D animation pipeline"
      ]
    }
  ]);
});


// ===== Health Check =====
app.get('/', (req, res) => res.send('Nimjai backend running'));

// ===== Start Server =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
