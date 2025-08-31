# 🚀 Setup Guide for AI Travel Planning Bot

## Quick Start

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Set Up API Keys (Optional)

Create a `.env` file in the project root:

```env
# Choose one or both API providers

# Option 1: Groq API (Recommended - Fast & Free)
GROQ_API_KEY=your_groq_api_key_here

# Option 2: Google Gemini API (Fallback)
GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Get API Keys

#### Groq API (Recommended)

1. Visit [https://console.groq.com/](https://console.groq.com/)
2. Create a free account
3. Generate an API key
4. Add to `.env` file

#### Google Gemini API

1. Visit [https://aistudio.google.com/](https://aistudio.google.com/)
2. Create a Google account if needed
3. Generate an API key
4. Add to `.env` file

### 4. Test the Bot

#### Test with Mock Data (No API Key Required)

```bash
python test_ai.py
```

#### Test with Real AI (API Key Required)

```bash
python ai.py
```

#### Interactive Testing

```bash
python test_ai.py --interactive
```

## Key Features

✅ **Modern LangChain**: Uses latest LangChain syntax with LCEL (LangChain Expression Language)  
✅ **Dual API Support**: Groq (primary) + Gemini 2.5 Flash (validation & grounding)  
✅ **Silent AI Grounding**: Gemini 2.5 Flash validates and auto-corrects behind the scenes  
✅ **Automatic Validation**: Silently checks destination validity and feasibility  
✅ **Auto-Correction**: Improves itinerary accuracy and practicality automatically  
✅ **Mock Mode**: Works without API keys for development  
✅ **Error Handling**: Robust fallback mechanisms

## Usage Example

```python
from ai import generate_itinerary

# Generate itinerary
itinerary = generate_itinerary(
    destination="Tokyo",
    days=5,
    budget="medium",
    preferences="anime, technology, traditional culture"
)

print(itinerary)
```

## Troubleshooting

### "LangChain not installed" Warning

- Run: `pip install -r requirements.txt`
- Install specific packages: `pip install langchain-groq langchain-google-genai`

### API Key Issues

- Verify `.env` file exists in project root
- Check API key format (no quotes needed)
- Test API key at provider's console

### Import Errors

- Update to latest LangChain: `pip install -U langchain langchain-core`
- Ensure all dependencies installed: `pip install -r requirements.txt`

## Next Steps

1. **Test the bot** in mock mode
2. **Get an API key** (Groq recommended)
3. **Test with real AI**
4. **Integrate** into your application (FastAPI, Streamlit, etc.)

🎉 **You're ready to build amazing travel experiences!**
