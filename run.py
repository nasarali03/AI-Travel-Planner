#!/usr/bin/env python3
"""
Launch script for AI Travel Planning Bot Web Application
"""

import uvicorn
import os

if __name__ == "__main__":
    # Get port from environment or default to 8000
    port = int(os.getenv("PORT", 8000))
    host = os.getenv("HOST", "127.0.0.1")
    
    print(f"""
🌍 AI Travel Planning Bot Web Application
==========================================
🚀 Starting server at: http://{host}:{port}
📁 Project structure ready
🎨 Beautiful UI with your color scheme
🤖 AI-powered travel planning ready

Press Ctrl+C to stop the server
""")
    
    # Run the FastAPI application
    uvicorn.run(
        "app:app",
        host=host,
        port=port,
        reload=True,
        log_level="info"
    )
