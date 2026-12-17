from fastapi import FastAPI
from pydantic import BaseModel

from src.generation.qa import ask

app = FastAPI(title="Local RAG API")


class ChatRequest(BaseModel):
    question: str


class ChatResponse(BaseModel):
    answer: str


@app.post("/chat", response_model=ChatResponse)
def chat(req: ChatRequest):
    return ChatResponse(answer=ask(req.question))