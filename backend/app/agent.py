from dotenv import load_dotenv
load_dotenv()  # Load environment variables from .env file
from app.prompts import SYSTEM_PROMPT


from langchain_groq import ChatGroq
from langgraph.prebuilt import create_react_agent

from app.tools import (
    log_interaction,
    edit_interaction,
    schedule_followup,
    recommend_next_action,
    generate_summary,
)

llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    temperature=0
)

tools = [
    log_interaction,
    edit_interaction,
    schedule_followup,
    recommend_next_action,
    generate_summary,
]

agent = create_react_agent(
    llm,
    tools,
    prompt=SYSTEM_PROMPT
    
)