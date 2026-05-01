from langgraph.graph import StateGraph, END
from langgraph.prebuilt import ToolNode
from langchain_groq import ChatGroq
from langchain_core.messages import SystemMessage
from agents.tool import log_interaction, edit_interaction, get_hcp_history, suggest_follow_up, analyze_sentiment
from typing import TypedDict, Annotated
import operator
import os
from dotenv import load_dotenv

load_dotenv()

tools = [log_interaction, edit_interaction, get_hcp_history, suggest_follow_up, analyze_sentiment]

llm = ChatGroq(
    model="llama-3.1-8b-instant",
    api_key=os.getenv("GROQ_API_KEY")
).bind_tools(tools)

SYSTEM_PROMPT = """You are an AI assistant for a pharmaceutical CRM system. 
You help field representatives log and manage HCP (Healthcare Professional) interactions.

When the user asks to:
- Log/record/save an interaction → use the log_interaction tool
- Edit/update an interaction → use the edit_interaction tool  
- Get history/past interactions → use the get_hcp_history tool
- Suggest follow-up/next steps → use the suggest_follow_up tool
- Analyze sentiment → use the analyze_sentiment tool

Always use the appropriate tool based on the user's request.
"""

class AgentState(TypedDict):
    messages: Annotated[list, operator.add]

def agent_node(state):
    messages = [SystemMessage(content=SYSTEM_PROMPT)] + state["messages"]
    response = llm.invoke(messages)
    return {"messages": [response]}

def should_continue(state):
    last_message = state["messages"][-1]
    if hasattr(last_message, "tool_calls") and last_message.tool_calls:
        return "tools"
    return END

graph = StateGraph(AgentState)
graph.add_node("agent", agent_node)
graph.add_node("tools", ToolNode(tools))
graph.set_entry_point("agent")
graph.add_conditional_edges("agent", should_continue)
graph.add_edge("tools", "agent")

graph=graph.compile()