"""
FastAPI Travel Planning Bot Web Application
"""

from fastapi import FastAPI, Request, HTTPException
from fastapi.templating import Jinja2Templates
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
from typing import Optional
import uvicorn
import os

# Import our AI module
from ai import generate_itinerary

# Initialize FastAPI app
app = FastAPI(
    title="AI Travel Planning Bot",
    description="Generate personalized travel itineraries using AI",
    version="1.0.0"
)

# Mount static files and templates
app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")

# Pydantic models for request/response
class TravelRequest(BaseModel):
    destination: str
    days: int
    budget: str
    preferences: str

class TravelResponse(BaseModel):
    success: bool
    itinerary: str
    message: Optional[str] = None

# Routes
@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    """Serve the main travel planning interface."""
    return templates.TemplateResponse("index.html", {"request": request})

@app.post("/generate-itinerary", response_model=TravelResponse)
async def create_itinerary(travel_request: TravelRequest):
    """Generate a travel itinerary based on user input."""
    try:
        # Validate input
        if not travel_request.destination.strip():
            raise HTTPException(status_code=400, detail="Destination is required")
        
        if travel_request.days < 1 or travel_request.days > 30:
            raise HTTPException(status_code=400, detail="Days must be between 1 and 30")
        
        if travel_request.budget.lower() not in ["low", "medium", "high"]:
            raise HTTPException(status_code=400, detail="Budget must be 'low', 'medium', or 'high'")
        
        # Generate itinerary using our AI module
        itinerary = generate_itinerary(
            destination=travel_request.destination,
            days=travel_request.days,
            budget=travel_request.budget,
            preferences=travel_request.preferences or "general sightseeing"
        )
        
        return TravelResponse(
            success=True,
            itinerary=itinerary,
            message="Itinerary generated successfully!"
        )
        
    except HTTPException:
        raise
    except Exception as e:
        return TravelResponse(
            success=False,
            itinerary="",
            message=f"An error occurred while generating your itinerary. Please try again."
        )

@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "service": "AI Travel Planning Bot"}

# Additional API endpoints
@app.get("/api/destinations")
async def get_popular_destinations():
    """Get a list of popular travel destinations."""
    destinations = [
        "Paris, France", "Tokyo, Japan", "New York, USA", "London, UK",
        "Rome, Italy", "Barcelona, Spain", "Amsterdam, Netherlands",
        "Istanbul, Turkey", "Bangkok, Thailand", "Sydney, Australia",
        "Dubai, UAE", "Singapore", "Berlin, Germany", "Prague, Czech Republic",
        "Lisbon, Portugal", "Vienna, Austria", "Mumbai, India", "Cairo, Egypt"
    ]
    return {"destinations": destinations}

@app.get("/api/budget-info")
async def get_budget_info():
    """Get information about budget categories."""
    budget_info = {
        "low": {
            "description": "Budget-friendly options, hostels, local transport, street food",
            "daily_range": "$30-60 per day"
        },
        "medium": {
            "description": "Mid-range hotels, mix of local and tourist restaurants, some tours",
            "daily_range": "$60-150 per day"
        },
        "high": {
            "description": "Luxury hotels, fine dining, private tours, premium experiences",
            "daily_range": "$150+ per day"
        }
    }
    return {"budget_categories": budget_info}

# if __name__ == "__main__":
#     # Get port from environment variable or default to 8000
#     port = int(os.getenv("PORT", 8000))
    
#     # Run the application
#     uvicorn.run(
#         "app:app",
#         host="0.0.0.0",
#         port=port,
#         reload=True,
#         log_level="info"
#     )
