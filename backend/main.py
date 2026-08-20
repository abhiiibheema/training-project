from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import random

from database import engine, get_db
import models
import schemas

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Medical Cost Prediction API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/predict", response_model=schemas.PredictionResponse)
def predict_cost(request: schemas.PredictionRequest, db: Session = Depends(get_db)):
    # Dummy ML logic: just generating a plausible random medical cost
    # In a real scenario, you would load your ML model and pass the request data
    base_cost = 5000.0
    if request.smoker == "Yes":
        base_cost += 10000.0
    if request.age > 50:
        base_cost += 5000.0

    dummy_prediction = base_cost + random.uniform(-1000.0, 1000.0)

    # Save to database
    db_record = models.PredictionRecord(
        **request.model_dump(), annual_medical_cost=dummy_prediction
    )
    db.add(db_record)
    db.commit()
    db.refresh(db_record)

    return schemas.PredictionResponse(annual_medical_cost=dummy_prediction)


@app.get("/")
def read_root():
    return {"message": "Welcome to Medical Cost Prediction API"}
