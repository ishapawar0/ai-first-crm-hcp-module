from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from pydantic import BaseModel
from app.agent import agent
from app.database import engine, SessionLocal
from app.models import Base, Interaction
import json

app = FastAPI(
    title="AI-First CRM API",
    version="1.0.0"
)

Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

class ChatRequest(BaseModel):
    message: str

@app.get("/")
def home():
    return {"message": "AI-First CRM Backend is Running 🚀"}

@app.post("/chat")
async def chat(request: ChatRequest):
    try:
        result = agent.invoke({
            "messages": [
                {"role": "user", "content": request.message}
            ]
        })
        print("FULL RESULT:", result)

        messages = result.get("messages", [])

# Find the last AI message that contains actual text
        content = ""
        for msg in reversed(messages):
            if hasattr(msg, "content") and msg.content:
               content = msg.content
               break

        print("LLM OUTPUT:")
        print(content)

        # Try to parse JSON safely
        try:
            data = json.loads(content)
        except Exception:
            data = {}

        # Save to database only if valid JSON exists
        if data:
            db = SessionLocal()

            interaction = Interaction(
                hcpName=data.get("hcpName", ""),
                interactionType=data.get("interactionType", ""),
                date=data.get("date", ""),
                time=data.get("time", ""),
                attendees=data.get("attendees", ""),
                topicsDiscussed=data.get("topicsDiscussed", ""),
                materialsShared=data.get("materialsShared", ""),
                samplesDistributed=data.get("samplesDistributed", ""),
                sentiment=data.get("sentiment", ""),
                outcomes=data.get("outcomes", ""),
                followUpAction=data.get("followUpAction", ""),
                notes=data.get("notes", ""),
            )

            db.add(interaction)
            db.commit()
            db.close()

        return {
            "status": "success",
            "data": content
        }

    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }