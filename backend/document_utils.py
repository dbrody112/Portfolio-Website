import io
from pathlib import Path

from fastapi import HTTPException, UploadFile
from pypdf import PdfReader
from docx import Document

from constants import (
    MAX_FILE_SIZE,
    MAX_DOCUMENT_CHARS,
    ALLOWED_EXTENSIONS,
)


async def extract_document_text(file: UploadFile) -> str:

    filename = file.filename or ""
    extension = Path(filename).suffix.lower()

    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Unsupported file type. Upload PDF, DOCX, or TXT."
        )

    # Read at most the allowed size plus one byte.
    contents = await file.read(MAX_FILE_SIZE + 1)

    if len(contents) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="File exceeds the 5 MB upload limit."
        )

    if not contents:
        raise HTTPException(
            status_code=400,
            detail="The uploaded file is empty."
        )

    try:

        if extension == ".pdf":

            reader = PdfReader(io.BytesIO(contents))

            extracted_text = []

            total_chars = 0

            for page in reader.pages:

                text = page.extract_text() or ""

                remaining = MAX_DOCUMENT_CHARS - total_chars

                if remaining <= 0:
                    break

                text = text[:remaining]

                extracted_text.append(text)

                total_chars += len(text)

            document_text = "\n".join(extracted_text)

        elif extension == ".docx":

            document = Document(io.BytesIO(contents))

            parts = []

            for paragraph in document.paragraphs:
                if paragraph.text.strip():
                    parts.append(paragraph.text)

            for table in document.tables:
                for row in table.rows:
                    parts.append(
                        " | ".join(
                            cell.text for cell in row.cells
                        )
                    )

            document_text = "\n".join(parts)

        elif extension == ".txt":

            document_text = contents.decode("utf-8-sig")

        else:
            raise HTTPException(
                status_code=400,
                detail="Unsupported document type."
            )

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Unable to read the uploaded document."
        )

    document_text = document_text.strip()

    if not document_text:
        raise HTTPException(
            status_code=400,
            detail="No readable text was found in the document."
        )

    return document_text[:MAX_DOCUMENT_CHARS]