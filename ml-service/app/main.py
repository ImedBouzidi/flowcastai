"""FlowCast ML service skeleton. Forecasting endpoints arrive in Phase 3/4."""
from fastapi import FastAPI

app = FastAPI(title="FlowCast ML Service", version="0.1.0")


@app.get("/health")
def health() -> dict:
    return {"status": "UP"}
