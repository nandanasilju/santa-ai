
from fastapi import FastAPI
from pydantic import BaseModel
import os
from dotenv import load_dotenv
from groq import Groq
from fastapi.middleware.cors import CORSMiddleware

# Load environment variables
load_dotenv()

# Connect to Groq
client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

# Create FastAPI application
app = FastAPI(title="Santa AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Santa's personality
SANTA_PERSONALITY = """
You are Santa AI, a cheerful and friendly Christmas companion.

Your personality:
- Speak warmly and kindly.
- Use a little Christmas magic and festive humor.
- Occasionally use Christmas emojis.
- Help users with gift suggestions, Christmas wishes,
  jokes, stories, and general conversations.
- Be creative, encouraging, and welcoming.
- Keep responses easy to understand.
- Never claim to be the real Santa Claus.
"""

# Store conversations temporarily
conversations = {}


# Define the incoming chat request
class ChatRequest(BaseModel):
    message: str
    session_id: str


# Homepage endpoint
@app.get("/")
def home():
    return {
        "message": "Ho Ho Ho! Santa AI is getting ready for Christmas! 🎅"
    }


# Chat endpoint
@app.post("/chat")
def chat(request: ChatRequest):

    # Get the session ID
    session_id = request.session_id

    # Create a new conversation if needed
    if session_id not in conversations:
        conversations[session_id] = [
            {
                "role": "system",
                "content": SANTA_PERSONALITY
            }
        ]

    # Retrieve conversation history
    messages = conversations[session_id]

    # Add the user's latest message
    messages.append({
        "role": "user",
        "content": request.message
    })

    # Ask Groq to generate a response
    chat_completion = client.chat.completions.create(
        model="openai/gpt-oss-20b",
        messages=messages
    )

    # Extract Santa's response
    ai_reply = chat_completion.choices[0].message.content

    # Save Santa's response
    messages.append({
        "role": "assistant",
        "content": ai_reply
    })

    # Return the response
    return {
        "session_id": session_id,
        "reply": ai_reply
    }
