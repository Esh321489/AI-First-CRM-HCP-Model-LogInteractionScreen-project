from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import Interaction
from schemas import InteractionCreate, InteractionResponse, ChatMessage
from agents.graph import graph
from langchain_core.messages import HumanMessage
from typing import List

router = APIRouter()

# 🟢 CREATE INTERACTION (DB INSERT)
@router.post("/log", response_model=InteractionResponse)
def log_interaction(data: InteractionCreate, db: Session = Depends(get_db)):
    interaction = Interaction(**data.model_dump())
    db.add(interaction)
    db.commit()
    db.refresh(interaction)
    return interaction


# 🟢 GET ALL INTERACTIONS
@router.get("/interactions", response_model=List[InteractionResponse])
def get_all_interactions(db: Session = Depends(get_db)):
    return db.query(Interaction).all()


# 🟢 UPDATE INTERACTION
@router.put("/interactions/{interaction_id}", response_model=InteractionResponse)
def edit_interaction(interaction_id: int, data: InteractionCreate, db: Session = Depends(get_db)):
    interaction = db.query(Interaction).filter(Interaction.id == interaction_id).first()

    if not interaction:
        raise HTTPException(status_code=404, detail="Interaction not found")

    for key, value in data.model_dump().items():
        setattr(interaction, key, value)

    db.commit()
    db.refresh(interaction)
    return interaction


# 🟢 DELETE INTERACTION
@router.delete("/interactions/{interaction_id}")
def delete_interaction(interaction_id: int, db: Session = Depends(get_db)):
    interaction = db.query(Interaction).filter(Interaction.id == interaction_id).first()

    if not interaction:
        raise HTTPException(status_code=404, detail="Interaction not found")

    db.delete(interaction)
    db.commit()

    return {"message": "Interaction deleted successfully"}


# 🟢 AI CHAT ENDPOINT (FIXED)
@router.post("/chat")
def chat(payload: ChatMessage):
    try:
        result = graph.invoke({
            "messages": [HumanMessage(content=payload.message)]
        })

        ai_message = result["messages"][-1].content

        return {
            "response": ai_message
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
