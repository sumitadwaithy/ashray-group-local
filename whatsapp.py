from fastapi import APIRouter
from pydantic import BaseModel
import requests
import os

router = APIRouter()

WHATSAPP_TOKEN = os.getenv("WHATSAPP_TOKEN")
PHONE_ID = os.getenv("WHATSAPP_PHONE_ID")

class Msg(BaseModel):
    to: str
    message: str

@router.post("/send")
def send_whatsapp(msg: Msg):

    url = f"https://graph.facebook.com/v19.0/{PHONE_ID}/messages"

    payload = {
        "messaging_product": "whatsapp",
        "to": msg.to,
        "type": "text",
        "text": {"body": msg.message}
    }

    headers = {
        "Authorization": f"Bearer {WHATSAPP_TOKEN}",
        "Content-Type": "application/json"
    }

    r = requests.post(url, json=payload, headers=headers)

    return {"ok": True, "status": r.status_code, "resp": r.text}