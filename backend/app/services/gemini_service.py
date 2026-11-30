
from google import genai
from google.genai import types

from app.core.config import GEMINI_API_KEY


MODEL_NAME = "gemini-3.1-flash-lite-image"


async def generate_try_on_image(
    customer_image: bytes,
    customer_image_mime_type: str,
    product_image: bytes,
    product_image_mime_type: str,
) -> bytes:
    prompt = """
    Create a realistic virtual try-on photograph.

    IMAGE 1 is the customer. Preserve their identity, face,
    body appearance, and pose as closely as possible.

    IMAGE 2 is the exact T-shirt product reference.
    Show the customer wearing this T-shirt.

    Preserve the T-shirt's colour, graphic, print, neckline,
    sleeves, and overall design as closely as possible.

    Generate a natural-looking photograph.
    Do not add text, logos, or accessories that are not
    present in the reference images.
    """

    client = genai.Client(api_key=GEMINI_API_KEY)

    response = await client.aio.models.generate_content(
            model=MODEL_NAME,
            contents=[
                prompt,
                types.Part.from_bytes(
                    data=customer_image,
                    mime_type=customer_image_mime_type,
                ),
                types.Part.from_bytes(
                    data=product_image,
                    mime_type=product_image_mime_type,
                ),
            ],
            config=types.GenerateContentConfig(
                response_modalities=["IMAGE"],
            ),
        )

    for part in response.parts:
        if part.inline_data is not None:
            return part.inline_data.data

    raise RuntimeError("Gemini did not return a generated image.")
