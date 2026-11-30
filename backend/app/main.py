
from fastapi import FastAPI

from app.api.routes.try_on import router as try_on_router


app = FastAPI(
    title="THREADS. & Co API",
    description="Backend API for THREADS. & Co",
    version="1.0.0",
)

# Register API routes
app.include_router(try_on_router)


@app.get("/")
async def root():
    return {
        "message": "THREADS. & Co API is running!"
    }


@app.get("/health")
async def health_check():
    return {
        "status": "healthy"
    }
