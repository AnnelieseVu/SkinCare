from fastapi import FastAPI

app = FastAPI()


@app.get("/")
def home():
    return {"message": "Skincare backend is running"}