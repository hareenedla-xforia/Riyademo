from fastapi import APIRouter, HTTPException,  UploadFile, File


from models.message import *

from controller.response import *

router = APIRouter()

@router.post("/chat")
async def get_chat_response(user_input: Message):
    try:
        user_message = user_input.message
        response = get_response(user_message)
        return {"response": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/audio")
async def get_audio(user_input: Message):
    try:
        user_message = user_input.message
        audio_path = text_to_speech_elevenlabs(user_message)
        video = get_video()
        response = {
            "text": user_input.message,
            # "audio": audio_path,
            # "video": video
        }
        return {"response": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    

@router.post("/text")
async def get_text(audio: UploadFile = File(...)):
    try:
        user_message = await get_text_from_audio(audio)
        response = {
            "text": user_message
        }
        return {"response": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))