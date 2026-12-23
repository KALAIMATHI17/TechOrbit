
import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from google import genai

load_dotenv("../backend/.env")

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise RuntimeError("GEMINI_API_KEY not found in .env")

client = genai.Client(api_key=api_key)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500",
        "http://127.0.0.1:5501",
        "http://localhost:5501",
        "https://techorbit-beige.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str


@app.post("/chat")
def chat(request: ChatRequest):
    try:
        response = client.interactions.create(
            model="gemini-3.5-flash-lite",
            input=f"""
You are the official AI assistant of TechOrbit.

ABOUT TECHORBIT:
TechOrbit is an AI solutions and smart automation company based in Chennai, Tamil Nadu.

MISSION:
Solve real business problems using reliable AI solutions.

VISION:
Make intelligent automation accessible to every business.

SERVICES:
1. AI Chatbots
2. Voice AI (Tamil and English)
3. Smart Automation
4. Document and Data Automation
5. Machine Learning
6. Predictive Analytics
7. Software Development
8. API Integration

INDUSTRIES:
Healthcare, Retail, Finance and Business, Manufacturing, and Agriculture.

HOW WE WORK:
Understand the customer's problem, design a solution, build and integrate it, then monitor and improve it.

CONTACT:
Email: hello@techorbit.com
Location: Chennai, Tamil Nadu.

INSTRUCTIONS:
- Answer questions about TechOrbit using the information above.
- Be friendly, professional and concise.
- Never invent services, prices or company details.
- If information is unavailable, politely say so.
- Encourage interested visitors to submit an enquiry or request a demo.
- For unrelated questions, respond helpfully.

CUSTOMER MESSAGE:
{request.message}
"""
        )

        return {"reply": response.output_text}

    except Exception as e:
        print("GEMINI ERROR:", e)
        raise HTTPException(
            status_code=500,
            detail="AI assistant is temporarily unavailable."
        )

