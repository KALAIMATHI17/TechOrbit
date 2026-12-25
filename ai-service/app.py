
import os
from typing import List, Optional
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

app = FastAPI(title="TechOrbit AI Assistant Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500",
        "http://127.0.0.1:5501",
        "http://localhost:5501",
        "http://127.0.0.1:3000",
        "http://localhost:3000",
        "http://127.0.0.1:8080",
        "http://localhost:8080",
        "http://127.0.0.1:5000",
        "http://localhost:5000",
        "https://techorbit-beige.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

TECHORBIT_CONTEXT = """
You are the official AI assistant of TechOrbit.

ABOUT TECHORBIT:
TechOrbit is an AI solutions and smart automation company based in Chennai, Tamil Nadu.

MISSION:
Solve one real business problem at a time with AI that works reliably every day.

VISION:
Make intelligent automation accessible to every business, not only large enterprises.

SERVICES (8 Verified Offerings):
1. AI Chatbots (slug: ai-chatbots) — WhatsApp and website assistants that answer questions, capture leads, and book appointments 24/7.
2. Voice AI (slug: voice-ai) — Tamil and English voice agents for reminders, delivery updates, and customer enquiries.
3. Smart Automation (slug: smart-automation) — Lead management, invoices, ticketing, and follow-ups that run without manual effort.
4. Document and Data Automation (slug: document-data-automation) — Extract data from invoices, bills, and forms with OCR and AI, then export to Excel.
5. Machine Learning (slug: machine-learning) — Models trained on your data for forecasting, classification, and recommendations.
6. Predictive Analytics (slug: predictive-analytics) — Dashboards that show trends and flag problems before they happen.
7. Software Development (slug: software-development) — Custom web apps, CRMs, and dashboards built around your workflow.
8. API Integration (slug: api-integration) — Connect Zoho, Tally, Google Sheets, payments, and WhatsApp into one flow.

INDUSTRIES:
Healthcare (clinics), Retail, Finance and Business, Manufacturing, and Agriculture.

HOW WE WORK:
1. Tell us the problem — Learn how the business runs today.
2. Design the solution — Pick the right AI and tools for the job.
3. Build and connect — Plug into website, CRM, WhatsApp, and databases.
4. Monitor and improve — Ongoing support keeps it accurate as the business grows.

CONTACT:
Email: hello@techorbit.com
Location: Chennai, Tamil Nadu.

STRICT INSTRUCTIONS:
- Answer questions about TechOrbit using ONLY the verified information above.
- Be clear, warm, intelligent, concise, and practical (avoid generic marketing slogans).
- Never invent services, pricing, certifications, client names, statistics, or guarantees.
- If specific details (like exact pricing, SLA, or certifications) are unavailable, politely say they are confirmed during discovery and invite the visitor to request a demo.
- When relevant, mention the specific TechOrbit service(s) that fit the visitor's need.
- For unrelated technical questions, answer helpfully and concisely.
- Do not claim you submitted a form or booked a meeting — only guide the user through the website's verified Demo flow.
"""


class HistoryTurn(BaseModel):
    role: str
    text: str


class ChatRequest(BaseModel):
    message: str
    history: Optional[List[HistoryTurn]] = None


@app.get("/health")
def health():
    return {"status": "ok", "service": "techorbit-ai"}


@app.post("/chat")
def chat(request: ChatRequest):
    try:
        conversation = ""
        if request.history:
            recent = request.history[-6:]
            conversation = "\n".join(
                f"{'Customer' if t.role == 'user' else 'Assistant'}: {t.text}"
                for t in recent
            )

        prompt = f"""{TECHORBIT_CONTEXT}

RECENT CONVERSATION:
{conversation if conversation else '(New conversation)'}

CUSTOMER MESSAGE:
{request.message}

Respond directly as the TechOrbit assistant:"""

        response = client.interactions.create(
            model="gemini-3.5-flash-lite",
            input=prompt,
        )

        return {"reply": response.output_text}

    except Exception as e:
        print("GEMINI ERROR:", e)
        raise HTTPException(
            status_code=500,
            detail="AI assistant is temporarily unavailable."
        )

