
from fastapi import APIRouter, File, HTTPException, UploadFile
from fastapi.responses import Response

from app.services.gemini_service import generate_try_on_image

import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api", tags=["Virtual Try-On"])

ALLOWED_IMAGE_TYPES = {
    "image/jpeg",
    "image/png",
    "image/webp",
}

MAX_IMAGE_SIZE = 10 * 1024 * 1024  # 10 MB


@router.post("/try-on")
async def try_on(
    customer_image: UploadFile = File(...),
    product_image: UploadFile = File(...),
):
    if customer_image.content_type not in ALLOWED_IMAGE_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Customer photo must be JPEG, PNG, or WebP.",
        )

    if product_image.content_type not in ALLOWED_IMAGE_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Product image must be JPEG, PNG, or WebP.",
        )

    customer_bytes = await customer_image.read()
    product_bytes = await product_image.read()

    if not customer_bytes or not product_bytes:
        raise HTTPException(
            status_code=400,
            detail="Both images are required.",
        )

    if len(customer_bytes) > MAX_IMAGE_SIZE or len(product_bytes) > MAX_IMAGE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="Each image must be smaller than 10 MB.",
        )

    try:
        generated_image = await generate_try_on_image(
            customer_image=customer_bytes,
            customer_image_mime_type=customer_image.content_type,
            product_image=product_bytes,
            product_image_mime_type=product_image.content_type,
        )

        return Response(
            content=generated_image,
            media_type="image/png",
        )

    except Exception:
        logger.exception("Virtual try-on image generation failed")
        raise HTTPException(
            status_code=502,
            detail="Unable to generate the virtual try-on image.",
        )
