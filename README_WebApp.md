# 🌍 AI Travel Planning Bot - Web Application

A beautiful, responsive web application for AI-powered travel planning using FastAPI, HTML, CSS, and JavaScript.

## 🎨 Design Features

### Color Scheme

- **Primary Color**: `#E1A36F` - Warm amber for buttons and highlights
- **Secondary Color**: `#E2D8A5` - Soft cream for backgrounds and accents
- **Text Color**: `#3E5B6B` - Deep blue-gray for readability

### UI Components

- ✅ **Modern Hero Section** with gradient background
- ✅ **Interactive Form** with validation and smooth animations
- ✅ **Features Showcase** with hover effects
- ✅ **Responsive Design** for all screen sizes
- ✅ **Loading Animations** and user feedback
- ✅ **Beautiful Typography** using Poppins font

## 📁 Project Structure

```
travel/
├── app.py                 # FastAPI backend application
├── run.py                 # Launch script
├── ai.py                  # AI travel planning module
├── requirements.txt       # Python dependencies
├── templates/
│   └── index.html        # Main web interface
├── static/
│   ├── style.css         # Styling with your color scheme
│   └── script.js         # Frontend JavaScript
└── README_WebApp.md      # This file
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Set Up API Keys (Optional)

Create a `.env` file:

```env
GROQ_API_KEY=your_groq_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Launch the Web Application

```bash
python run.py
```

### 4. Open in Browser

Visit: `http://127.0.0.1:8000`

## 🎯 Features

### Frontend Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Smooth Animations**: Hover effects and transitions
- **Form Validation**: Real-time input validation
- **Loading States**: Beautiful loading spinner and progress indicators
- **Error Handling**: User-friendly error messages
- **Autocomplete**: Destination suggestions
- **Formatted Output**: Beautifully formatted itineraries

### Backend Features

- **FastAPI Framework**: Modern, fast Python web framework
- **RESTful API**: Clean API endpoints
- **Input Validation**: Server-side validation using Pydantic
- **Error Handling**: Comprehensive error responses
- **Health Checks**: System status endpoint
- **AI Integration**: Seamless integration with AI travel planning

### AI Features

- **Silent Validation**: Automatic query and response validation
- **Location Grounding**: Precise geographical information
- **Auto-Correction**: AI improves and corrects itineraries
- **Multi-Model Support**: Groq and Gemini API integration

## 🛠️ API Endpoints

### Web Interface

- `GET /` - Main travel planning interface

### API Endpoints

- `POST /generate-itinerary` - Generate travel itinerary
- `GET /api/destinations` - Get popular destinations
- `GET /api/budget-info` - Get budget category information
- `GET /health` - Health check

### Example API Usage

```javascript
// Generate itinerary
const response = await fetch("/generate-itinerary", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    destination: "Tokyo",
    days: 5,
    budget: "medium",
    preferences: "anime, technology, traditional culture",
  }),
});
```

## 🎨 Customization

### Colors

Update CSS variables in `static/style.css`:

```css
:root {
  --primary-color: #e1a36f; /* Your primary color */
  --secondary-color: #e2d8a5; /* Your secondary color */
  --text-color: #3e5b6b; /* Your text color */
}
```

### Styling

- Modify `static/style.css` for visual changes
- Update `templates/index.html` for structure changes
- Enhance `static/script.js` for functionality

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🔧 Configuration

### Environment Variables

- `PORT`: Server port (default: 8000)
- `HOST`: Server host (default: 127.0.0.1)
- `GROQ_API_KEY`: Groq API key for AI
- `GEMINI_API_KEY`: Gemini API key for validation

### FastAPI Settings

- Auto-reload enabled in development
- CORS enabled for cross-origin requests
- Static file serving for CSS/JS
- Jinja2 templates for HTML rendering

## 🚀 Deployment

### Local Development

```bash
python run.py
```

### Production Deployment

```bash
uvicorn app:app --host 0.0.0.0 --port 8000
```

### Docker (Optional)

```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
```

## 🎉 User Experience

1. **Landing**: Beautiful hero section with clear call-to-action
2. **Planning**: Intuitive form with helpful hints and validation
3. **Processing**: Engaging loading animation with progress updates
4. **Results**: Beautifully formatted itinerary with location details
5. **Interaction**: Smooth animations and responsive feedback

## 🔗 Integration Ready

The web app is designed to be easily:

- **Hosted**: Deploy to any cloud platform
- **Extended**: Add new features and pages
- **Customized**: Modify colors, fonts, and layout
- **Integrated**: Connect with other services and APIs

Your AI Travel Planning Bot is now a complete, beautiful web application! 🌟
