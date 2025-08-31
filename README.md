# 🌍 AI Travel Planning Bot

A Python-based AI travel planning bot using **LangChain** with **Groq** and **Gemini** API support.

## 🚀 Features

- **LangChain Integration**: Uses LangChain LLMChain for structured AI workflows
- **Multi-API Support**: Supports both Groq and Gemini APIs with automatic fallback
- **Mock Mode**: Works without API keys for testing and development
- **Input Validation**: Robust error handling and input validation
- **Structured Output**: Day-by-day itinerary format

## 📋 Requirements

- Python 3.8+
- API key for Groq or Gemini (optional for testing)

## 🛠️ Installation

1. **Clone and navigate to the project directory**
2. **Install dependencies:**

   ```bash
   pip install -r requirements.txt
   ```

3. **Set up environment variables** (optional):
   Create a `.env` file in the project root:

   ```env
   # Groq API Key (Primary)
   GROQ_API_KEY=your_groq_api_key_here

   # Google Gemini API Key (Fallback)
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

## 📖 Usage

### Basic Usage

```python
from ai import generate_itinerary

# Generate a 5-day Paris itinerary
itinerary = generate_itinerary(
    destination="Paris",
    days=5,
    budget="medium",
    preferences="art, culture, and local food"
)

print(itinerary)
```

### Function Parameters

- **destination** (str): Travel destination (required)
- **days** (int): Number of days (1-30)
- **budget** (str): Budget level - "low", "medium", or "high"
- **preferences** (str): User preferences (e.g., "art, culture, food")

## 🧪 Testing

### Run All Tests

```bash
python test_ai.py
```

### Interactive Test

```bash
python test_ai.py --interactive
```

### Quick Test

```bash
python ai.py
```

## 🔧 Configuration

### API Priority

1. **Groq API** (Primary) - Fast and reliable
2. **Gemini API** (Fallback) - Google's AI model
3. **Mock Mode** - Testing without API keys

### Environment Variables

- `GROQ_API_KEY`: Your Groq API key
- `GEMINI_API_KEY`: Your Google Gemini API key

## 📁 Project Structure

```
travel/
├── ai.py              # Main AI module with generate_itinerary function
├── test_ai.py         # Comprehensive test script
├── requirements.txt   # Python dependencies
└── README.md         # This file
```

## 🎯 Example Output

```
🗺️ 5-Day Travel Itinerary for Paris
Budget: medium | Preferences: art, culture, and local food

Day 1: Arrival and City Orientation
- Arrive in Paris
- Check into accommodation
- Explore nearby area and get oriented
- Try local cuisine at a nearby restaurant

Day 2: Explore Paris
- Visit museums and cultural sites
- Food tour or cooking class
- Explore main attractions
- Leisure time for art, culture, and local food
...
```

## 🚨 Error Handling

The bot includes comprehensive error handling for:

- Empty destinations
- Invalid day counts (negative or too large)
- API failures with automatic fallback to mock mode
- Missing dependencies

## 🔗 API Keys Setup

### Groq API

1. Visit [Groq Console](https://console.groq.com/)
2. Create an account and generate an API key
3. Add `GROQ_API_KEY=your_key` to your `.env` file

### Gemini API

1. Visit [Google AI Studio](https://aistudio.google.com/)
2. Generate an API key
3. Add `GEMINI_API_KEY=your_key` to your `.env` file

## 📝 Notes

- The bot works in mock mode without API keys for testing
- LangChain dependencies are automatically handled
- All API calls include error handling and fallbacks
- Input validation ensures robust operation

## 🎨 Integration Ready

This module is designed to be easily integrated into:

- FastAPI web applications
- Streamlit apps
- Discord/Telegram bots
- Command-line tools

Simply import `generate_itinerary` from `ai.py` and start using it!
