from langchain_groq import ChatGroq
from langchain.tools import tool
from database import SessionLocal
from models import Interaction
import os
from dotenv import load_dotenv

load_dotenv()

# llm = ChatGroq(model="llama-3.3-70b-versatile", api_key=os.getenv("GROQ_API_KEY"))
llm = ChatGroq(model="llama-3.1-8b-instant", api_key=os.getenv("GROQ_API_KEY"))

@tool
def log_interaction(hcp_name: str, interaction_type: str, topics_discussed: str, sentiment: str, outcomes: str = "Not specified") -> str:
    """Logs a new HCP interaction to the database."""
    db = SessionLocal()
    try:
        summary = llm.invoke(f"Summarize this HCP interaction in one sentence: HCP: {hcp_name}, Type: {interaction_type}, Topics: {topics_discussed}").content
        interaction = Interaction(
            hcp_name=hcp_name,
            interaction_type=interaction_type,
            topics_discussed=topics_discussed,
            sentiment=sentiment,
            outcomes=summary
        )
        db.add(interaction)
        db.commit()
        return f"Interaction with {hcp_name} logged successfully! Summary: {summary}"
    finally:
        db.close()

@tool
def edit_interaction(interaction_id: str, topics_discussed: str, outcomes: str, sentiment: str) -> str:
    """Edits an existing logged HCP interaction by ID."""
    db = SessionLocal()
    try:
        record = db.query(Interaction).filter(Interaction.id == int(interaction_id)).first()
        if not record:
            return f"Interaction with ID {interaction_id} not found."
        record.topics_discussed = topics_discussed
        record.outcomes = outcomes
        record.sentiment = sentiment
        db.commit()
        return f"Interaction {interaction_id} updated successfully."
    finally:
        db.close()

@tool
def get_hcp_history(hcp_name: str) -> str:
    """Retrieves all past interactions with a specific HCP."""
    db = SessionLocal()
    try:
        records = db.query(Interaction).filter(Interaction.hcp_name == hcp_name).all()
        if not records:
            return f"No interactions found for {hcp_name}."
        result = []
        for r in records:
            result.append(f"ID:{r.id} | Type:{r.interaction_type} | Topics:{r.topics_discussed} | Sentiment:{r.sentiment}")
        return "\n".join(result)
    finally:
        db.close()

@tool
def suggest_follow_up(hcp_name: str) -> str:
    """Suggests follow-up actions for an HCP based on past interactions."""
    db = SessionLocal()
    try:
        records = db.query(Interaction).filter(Interaction.hcp_name == hcp_name).all()
        if not records:
            return f"No interactions found for {hcp_name} to base suggestions on."
        context = " | ".join([r.topics_discussed or "" for r in records])
        suggestion = llm.invoke(f"As a pharma sales rep, suggest follow-up actions based on these past topics discussed with {hcp_name}: {context}").content
        return suggestion
    finally:
        db.close()

@tool
def analyze_sentiment(text: str) -> str:
    """Analyzes the sentiment of an HCP interaction description."""
    result = llm.invoke(f"Analyze the sentiment of this pharma sales interaction and reply with only one word - Positive, Neutral, or Negative: {text}").content
    return result.strip()