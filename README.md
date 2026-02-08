# Me-API Playground

A personal profile API playground that stores candidate information in MongoDB and exposes it via RESTful API with a basic frontend.

## Live Demo
- Frontend: [Your Deployed URL]
- API Base URL: [Your API URL]
- Health Check: [Your API URL]/health

## Features
- ✅ RESTful API for profile CRUD operations
- ✅ Query endpoints for projects, skills, and search
- ✅ MongoDB database with proper schema
- ✅ Basic frontend with EJS templates
- ✅ Health check endpoint
- ✅ CORS configured
- ✅ Sample data seeding

## API Endpoints

### Profile Operations
- `GET /api/profile` - Get full profile
- `POST /api/profile` - Create profile
- `PUT /api/profile` - Update profile
- `DELETE /api/profile` - Delete profile

### Query Endpoints
- `GET /api/projects?skill=javascript` - Filter projects by skill
- `GET /api/skills/top` - Get top 10 skills
- `GET /api/search?q=nodejs` - Search across profile

### Health Check
- `GET /health` - API health status

## Database Schema

### Profile Document Structure
```javascript
{
  name: String,
  email: String,
  education: [{
    institution: String,
    degree: String,
    year: String
  }],
  skills: [String],
  projects: [{
    title: String,
    description: String,
    links: [String],
    skills: [String]
  }],
  work: [{
    company: String,
    role: String,
    duration: String,
    description: String
  }],
  links: {
    github: String,
    linkedin: String,
    portfolio: String
  }
}