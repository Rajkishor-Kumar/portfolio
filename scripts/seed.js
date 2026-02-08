const mongoose = require('mongoose');
const Profile = require('../models/Profile');
require('dotenv').config();

const sampleProfile = {
  name: "Rajkishor kumar",
  email: "rajkishorkumarjan04@gmail.com",
  education: [
    {
      institution: "Nims University Jaipur Rajasthan",
      degree: "Bachelor of Computer Science",
      year: "2022-2026"
    },
    {
      institution: "Anugrah Narayan College Patna Bihar",
      degree: "Intermediate",
      year: "2019-2021"
    }
  ],
  skills: ["JavaScript", "Node.js", "Express", "MongoDB", "React", "Python", "Git", "Docker", "HTML", "CSS", "Github", "REST Api", "ejs"],
  projects: [
    {
      title: "Wanderhaus",
      description: "Wanderlust is a travel-based web application where users can explore different tourist destinations, view listings, and add their own places or properties. Its main goal is to provide a simple platform for discovering and sharing travel locations.",
      links: ["https://github.com/Rajkishor-Kumar/WanderHaus", "https://wanderhaus.onrender.com"],
      skills: ["JavaScript", "Node.js", "Express", "MongoDB", "ejs", "passport", "MVC"]
    },
    {
      title: "Zerodha",
      description: "The Zerodha Clone Project is a web-based trading platform designed to replicate the core features of Zerodha, such as stock listings, portfolio management, and order placement. It helps users learn and practice stock market operations through an easy-to-use interface.",
      links: ["https://github.com/Rajkishor-Kumar/InvestoX"],
      skills: ["Node.js", "Express", "MongoDB", "JWT", "React", "passport",]
    },
    
  ],
  work: [
    {
      company: "My Space Tech.",
      role: "Full Stack Developer",
      duration: "2026-Present",
      description: "Developing web applications and APIs using modern technologies"
    },
    
  ],
  links: {
    github: "https://github.com/Rajkishor-Kumar",
    linkedin: "https://www.linkedin.com/in/rajkishor-kumar-9a4698218/",
  }
};

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/me_api');

    // Clear existing data
    await Profile.deleteMany({});

    // Insert sample profile
    const profile = new Profile(sampleProfile);
    await profile.save();

    console.log('Database seeded successfully!');
    console.log('Profile created:', profile);

    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();