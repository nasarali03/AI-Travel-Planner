"""
AI Travel Planning Bot using LangChain with Groq/Gemini API
"""

import os
from typing import Optional
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

try:
    from langchain_groq import ChatGroq
    from langchain_google_genai import ChatGoogleGenerativeAI
    from langchain.prompts import PromptTemplate
    from langchain_core.output_parsers import StrOutputParser
    from langchain.chains import SequentialChain, LLMChain
    LANGCHAIN_AVAILABLE = True
except ImportError as e:
    LANGCHAIN_AVAILABLE = False


def create_gemini_validator():
    """
    Create a Gemini 2.5 Flash model specifically for validation and grounding.
    """
    gemini_api_key = os.getenv("GEMINI_API_KEY")
    if not gemini_api_key:
        return None
    
    try:
        return ChatGoogleGenerativeAI(
            api_key=gemini_api_key,
            model="gemini-2.5-flash",
            temperature=0.3  # Lower temperature for validation tasks
        )
    except Exception as e:
        return None


def create_validation_chains():
    """
    Create LangChain chains for query validation, response correction, and location grounding.
    """
    validator_llm = create_gemini_validator()
    if not validator_llm:
        return None, None, None
    
    # Query validation chain
    query_validation_prompt = PromptTemplate(
        input_variables=["destination", "days", "budget", "preferences"],
        template="""You are a travel planning validator. Analyze this travel request for feasibility and completeness:

        Destination: {destination}
        Days: {days}
        Budget: {budget}
        Preferences: {preferences}

        Validate:
        1. Is the destination a real, visitable place?
        2. Is the number of days reasonable (1-30)?
        3. Is the budget category valid?
        4. Are the preferences clear and actionable?

        Respond with:
        - VALID: [brief confirmation] OR
        - INVALID: [specific issues to fix]

        Keep response under 100 words."""
            )
    
        # Response correction chain
    response_correction_prompt = PromptTemplate(
        input_variables=["destination", "days", "budget", "preferences", "itinerary"],
        template="""You are a travel expert corrector. Review and improve this itinerary:

Request: {days}-day trip to {destination}, budget: {budget}, preferences: {preferences}

Generated Itinerary:
{itinerary}

Improve the itinerary by:
1. Ensuring all activities are realistic and available in {destination}
2. Matching activities to the {budget} budget level
3. Aligning recommendations with user preferences: {preferences}
4. Making the daily schedule practical and feasible
5. Fixing any factual errors or unrealistic suggestions

Return ONLY the corrected, improved itinerary in the same format. No validation comments."""
    )
    
    # Location grounding chain
    location_grounding_prompt = PromptTemplate(
        input_variables=["itinerary"],
        template="""You are a geographical expert. Enhance this travel itinerary by adding precise location information for all places mentioned.

Original Itinerary:
{itinerary}

For EVERY place, attraction, restaurant, or location mentioned, add geographical context in this format:
- Place Name (City, State/Province, Country)
- Neighborhood/District information where relevant

Examples:
- "Visit the Louvre" → "Visit the Louvre Museum (1st Arrondissement, Paris, France)"
- "Explore downtown" → "Explore downtown area (Central Business District, City Center)"
- "Local restaurant" → "Local restaurant in [specific neighborhood/area]"

Requirements:
1. Add precise geographical location for every mentioned place
2. Include neighborhood/district/area information where helpful
3. Maintain the original itinerary structure and format
4. Don't add extra activities, just enhance existing ones with location details
5. Use accurate, real geographical information

Return the enhanced itinerary with location details added."""
    )
    
    query_chain = query_validation_prompt | validator_llm | StrOutputParser()
    correction_chain = response_correction_prompt | validator_llm | StrOutputParser()
    location_chain = location_grounding_prompt | validator_llm | StrOutputParser()
    
    return query_chain, correction_chain, location_chain


def get_llm():
    """
    Initialize and return the appropriate LLM based on available API keys.
    Priority: Groq > Gemini > None (mock)
    """
    if not LANGCHAIN_AVAILABLE:
        return None
    
    # Try Groq first
    groq_api_key = os.getenv("GROQ_API_KEY")
    if groq_api_key:
        try:
            return ChatGroq(
                api_key=groq_api_key,
                model="llama3-8b-8192",  # Fast and efficient model
                temperature=0.7
            )
        except Exception as e:
            pass
    
    # Try Gemini 2.5 Flash as fallback
    gemini_api_key = os.getenv("GEMINI_API_KEY")
    if gemini_api_key:
        try:
            return ChatGoogleGenerativeAI(
                api_key=gemini_api_key,
                model="gemini-2.5-flash",
                temperature=0.7
            )
        except Exception as e:
            pass
    
    return None


def create_itinerary_chain(llm):
    """Create LangChain chain for itinerary generation."""
    prompt_template = """You are a professional travel planner.
    Create a {days}-day itinerary for {destination}.
    Consider:

    Budget: {budget}
    Preferences: {preferences}

    Output format:
    Day 1: ...
    Day 2: ...

    Please provide a detailed, practical itinerary with specific activities, restaurants, and attractions for each day."""

    prompt = PromptTemplate(
        input_variables=["destination", "days", "budget", "preferences"],
        template=prompt_template
    )
    chain = prompt | llm | StrOutputParser()
    return chain


def generate_mock_itinerary(destination: str, days: int, budget: str, preferences: str) -> str:
    """
    Generate a mock itinerary when no API is available.
    """
    mock_itinerary = f"""🗺️ {days}-Day Travel Itinerary for {destination}
Budget: {budget} | Preferences: {preferences}

"""
    
    # Generate basic mock days
    for day in range(1, days + 1):
        if day == 1:
            mock_itinerary += f"Day {day}: Arrival and City Orientation\n"
            mock_itinerary += f"- Arrive in {destination} (Main Airport/Station)\n"
            mock_itinerary += f"- Check into accommodation (City Center)\n"
            mock_itinerary += f"- Explore nearby area and get oriented (Downtown District)\n"
            if "food" in preferences.lower():
                mock_itinerary += f"- Try local cuisine at a nearby restaurant (Local Dining Area)\n"
        elif day == days:
            mock_itinerary += f"Day {day}: Final Exploration and Departure\n"
            mock_itinerary += f"- Last-minute shopping or sightseeing (Main Shopping District)\n"
            mock_itinerary += f"- Pack and check out (Hotel/Accommodation)\n"
            mock_itinerary += f"- Departure from {destination} (Main Airport/Station)\n"
        else:
            mock_itinerary += f"Day {day}: Explore {destination}\n"
            if "culture" in preferences.lower() or "art" in preferences.lower():
                mock_itinerary += f"- Visit museums and cultural sites (Cultural District)\n"
            if "food" in preferences.lower():
                mock_itinerary += f"- Food tour or cooking class (Local Food Quarter)\n"
            mock_itinerary += f"- Explore main attractions (Tourist Area)\n"
            mock_itinerary += f"- Leisure time for {preferences} (City Center)\n"
        
        mock_itinerary += "\n"
    
    mock_itinerary += "Note: This is a mock itinerary. For detailed planning, please configure your API key.\n"
    return mock_itinerary


def generate_itinerary(destination: str, days: int, budget: str, preferences: str) -> str:
    """
    Generate a travel itinerary using LangChain with Groq/Gemini API and validation.
    
    Args:
        destination (str): Travel destination
        days (int): Number of days for the trip
        budget (str): Budget level (low, medium, high)
        preferences (str): User preferences (e.g., "art, culture, and local food")
    
    Returns:
        str: Structured travel itinerary with validation
    """
    
    # Input validation
    if not destination or not destination.strip():
        return "Error: Destination cannot be empty."
    
    if days <= 0:
        return "Error: Number of days must be positive."
    
    if days > 30:
        return "Error: Maximum 30 days supported."
    
    # Clean inputs
    clean_destination = destination.strip()
    clean_budget = budget.strip() if budget else "medium"
    clean_preferences = preferences.strip() if preferences else "general sightseeing"
    
    # Try to get LLM
    llm = get_llm()
    
    if llm is None:
        return generate_mock_itinerary(clean_destination, days, clean_budget, clean_preferences)
    
    try:
        # Step 1: Silent query validation
        query_chain, correction_chain, location_chain = create_validation_chains()
        
        # Validate query silently - if invalid, use fallback
        if query_chain:
            try:
                validation_result = query_chain.invoke({
                    "destination": clean_destination,
                    "days": days,
                    "budget": clean_budget,
                    "preferences": clean_preferences
                })
                
                # If query is invalid, fall back to mock response silently
                if "INVALID" in validation_result:
                    return generate_mock_itinerary(clean_destination, days, clean_budget, clean_preferences)
            except:
                pass  # Continue with generation if validation fails
        
        # Step 2: Generate initial itinerary
        chain = create_itinerary_chain(llm)
        
        itinerary = chain.invoke({
            "destination": clean_destination,
            "days": days,
            "budget": clean_budget,
            "preferences": clean_preferences
        })
        
        # Step 3: Auto-correct and improve the response silently
        if correction_chain:
            try:
                corrected_itinerary = correction_chain.invoke({
                    "destination": clean_destination,
                    "days": days,
                    "budget": clean_budget,
                    "preferences": clean_preferences,
                    "itinerary": itinerary
                })
                
                # Step 4: Add location grounding to all places
                if location_chain:
                    try:
                        final_itinerary = location_chain.invoke({
                            "itinerary": corrected_itinerary
                        })
                        return final_itinerary
                    except:
                        # If location grounding fails, return corrected itinerary
                        return corrected_itinerary
                
                return corrected_itinerary
            except:
                # If correction fails, try location grounding on original
                if location_chain:
                    try:
                        final_itinerary = location_chain.invoke({
                            "itinerary": itinerary
                        })
                        return final_itinerary
                    except:
                        pass
                
                return itinerary
        
        # If no correction chain, try location grounding directly
        if location_chain:
            try:
                final_itinerary = location_chain.invoke({
                    "itinerary": itinerary
                })
                return final_itinerary
            except:
                pass
        
        return itinerary
        
    except Exception as e:
        return generate_mock_itinerary(clean_destination, days, clean_budget, clean_preferences)


if __name__ == "__main__":
    # Quick test
    test_itinerary = generate_itinerary(
        destination="Islamabad",
        days=3,
        budget="medium",
        preferences="art, culture, and local food"
    )
    print(test_itinerary)
