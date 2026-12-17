from pathlib import Path
from pydoc import text
from dotenv import load_dotenv
from langchain_chroma import Chroma
from langchain_google_genai import ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings

BACKEND_DIR = Path(__file__).resolve().parents[2]
CHROMA_DIR = BACKEND_DIR / "vectorstore"
load_dotenv(BACKEND_DIR / ".env")


def ask(question: str, k: int = 3) -> str:
    embeddings = GoogleGenerativeAIEmbeddings(model="models/gemini-embedding-001")
    db = Chroma(
        persist_directory=str(CHROMA_DIR),
        embedding_function=embeddings,
    )

    docs = db.similarity_search(question, k=k)
    context = "\n\n".join(doc.page_content for doc in docs)

    llm = ChatGoogleGenerativeAI(model="gemini-3.5-flash-lite")
    prompt = f"Answer using only the context below. and answer within 150 words:\n\nContext:\n{context}\n\nQuestion: {question}"

    response = llm.invoke(prompt)

    if isinstance(response.content, list):
        return "".join(
            block["text"] for block in response.content
            if isinstance(block, dict) and "text" in block
        )

    return response.content


if __name__ == "__main__":
    answer = ask("What is Google?")
    print(answer)