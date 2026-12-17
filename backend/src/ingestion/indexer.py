from pathlib import Path
from dotenv import load_dotenv
from langchain_chroma import Chroma
from langchain_google_genai import GoogleGenerativeAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter

BACKEND_DIR = Path(__file__).resolve().parents[2]
FILE_PATH = BACKEND_DIR / "data" / "google_overview.txt"
CHROMA_DIR = BACKEND_DIR / "vectorstore"
load_dotenv(BACKEND_DIR / ".env")


def load_and_chunk(file_path: Path = FILE_PATH) -> list[str]:
    text = file_path.read_text(encoding="utf-8")
    splitter = RecursiveCharacterTextSplitter(chunk_size=3400, chunk_overlap=120)
    return splitter.split_text(text)


def build_vector_store():
    chunks = load_and_chunk()
    embeddings = GoogleGenerativeAIEmbeddings(model="models/gemini-embedding-001")

    Chroma.from_texts(
        texts=chunks,
        embedding=embeddings,
        persist_directory=str(CHROMA_DIR),
    )
    print(f"Saved {len(chunks)} chunks to {CHROMA_DIR}")


if __name__ == "__main__":
    build_vector_store()