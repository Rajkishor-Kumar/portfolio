const express = require('express');
const router = express.Router();
const Profile = require('../models/Profile');

// GET all profiles (we'll only have one)
router.get('/profile', async (req, res) => {
  try {
    const profile = await Profile.findOne();
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// CREATE profile (POST)
router.post('/profile', async (req, res) => {
  try {
    // Check if profile already exists
    const existingProfile = await Profile.findOne();
    if (existingProfile) {
      return res.status(400).json({ message: 'Profile already exists. Use PUT to update.' });
    }

    const profile = new Profile(req.body);
    await profile.save();
    res.status(201).json(profile);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE profile (PUT)
router.put('/profile', async (req, res) => {
  try {
    const profile = await Profile.findOneAndUpdate(
      {},
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    
    res.json(profile);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE profile
router.delete('/profile', async (req, res) => {
  try {
    const profile = await Profile.findOneAndDelete();
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    res.json({ message: 'Profile deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET projects filtered by skill
router.get('/projects', async (req, res) => {
  try {
    const { skill } = req.query;
    
    const profile = await Profile.findOne();
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    let projects = profile.projects;
    
    if (skill) {
      projects = projects.filter(project => 
        project.skills.map(s => s.toLowerCase()).includes(skill.toLowerCase())
      );
    }
    
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET top skills (most frequently used in projects)
router.get('/skills/top', async (req, res) => {
  try {
    const profile = await Profile.findOne();
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    const skillCount = {};
    
    // Count skills from profile skills array
    profile.skills.forEach(skill => {
      const key = skill.toLowerCase();
      skillCount[key] = (skillCount[key] || 0) + 2; // Give extra weight to main skills
    });
    
    // Count skills from projects
    profile.projects.forEach(project => {
      project.skills.forEach(skill => {
        const key = skill.toLowerCase();
        skillCount[key] = (skillCount[key] || 0) + 1;
      });
    });
    
    // Convert to array and sort
    const topSkills = Object.entries(skillCount)
      .map(([skill, count]) => ({ skill, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10); // Top 10 skills
    
    res.json(topSkills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// SEARCH across profile
router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return res.status(400).json({ message: 'Query parameter "q" is required' });
    }

    const profile = await Profile.findOne({
      $text: { $search: q }
    });
    
    if (!profile) {
      // Fallback to regex search if text index doesn't find anything
      const regex = new RegExp(q, 'i');
      const fallbackProfile = await Profile.findOne({
        $or: [
          { name: regex },
          { email: regex },
          { 'projects.description': regex },
          { 'projects.title': regex },
          { 'work.description': regex },
          { 'work.company': regex },
          { 'education.institution': regex }
        ]
      });
      
      if (!fallbackProfile) {
        return res.status(404).json({ message: 'No results found' });
      }
      
      return res.json(fallbackProfile);
    }
    
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;