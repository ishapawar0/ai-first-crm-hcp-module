from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from pydantic import BaseModel
from app.agent import agent
from app.database import engine
from app.models import Base
from app.database import SessionLocal
from app.models import Interaction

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
    message : str
@app.get("/")
def home():
    return{"message":"AI-First CRM Backend is Running 🚀"}

@app.post("/chat")
async def chat(request: ChatRequest):
    try:
        result = agent.invoke({
            "messages": [
                {"role": "user", "content": request.message}
            ]
        })

        messages = result.get("messages", [])
        last_message = messages[-1] if messages else None

        content = getattr(last_message, "content", "")

        # Convert JSON string to dictionary
        import json
        data = json.loads(content)

        # Save to database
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