import base64
import requests
import json
from fastapi import HTTPException
from fastapi.responses import JSONResponse
import anthropic
from elevenlabs.play import play
# from TTS.api import TTS
from elevenlabs.client import ElevenLabs



def get_response(user_message: str):
    client = anthropic.Anthropic(
    api_key="",
    )
    data = """Here is the sales data:
                Region    | Product   | Sales ($) | Revenue ($) | Price ($)
                North     | Product A | 500       | 25000       | 50
                South     | Product B | 300       | 15000       | 50
                East      | Product C | 700       | 35000       | 50
                West      | Product A | 400       | 20000       | 50  """
    
    try:
    #     message = client.messages.create(
    #     model="claude-3-5-sonnet-20241022",  
    #     max_tokens=220,
    #     messages=[
    #         {"role": "user", "content": f"Assume you are a sales analyst chatbot working with this data {data} but dont mention it to the user. Answer the user's question which is: {user_message}. If the question it is irrelevant to the data or small talk try your best to answer OR mention that you handle only sales related questions but dont do both. Use a informative and professional tone and match the user's sentiment and energy. Also try to keep the response short. Respond in english or spanish based on the user's input."}
    #     ]
    # )
    #     value = json.loads(message.json())
    
    #     print(value)
    
    #     text = value['content'][0]['text']
        
        # audio_path = text_to_speech_elevenlabs(text)
        # video = get_video()
        return {
            "text": "Hello world",
            "audio": "",
            # "audio": audio_path,
            # "video": video
        }
    
    except Exception as e:
        print("Error occurred:", str(e))
        text="Sorry, I'm having trouble processing your request right now."
        audio_path = text_to_speech_elevenlabs(text)

        # video = get_video()
        return {
            "text": text,
            "audio": audio_path,
            # "video": video
        }

def get_video():
     
    try: 
        resp = requests.post(
            "https://f462c583d78b.ngrok-free.app/run_inference/",
            files={"audio": open('temp.wav', "rb")}
        )

        result = resp.json()

        return result.get("mp4_base64")  
    
    except Exception as e:
        print("Error occurred while getting video:", str(e))
        return None
         

          

# def text_to_speech_corqui(text):
#     tts = TTS("tts_models/en/jenny/jenny")

#     temp_wav_path = "temp.wav"
#     tts.tts_to_file(text=text, file_path=temp_wav_path)

#     # Read WAV file and encode as base64
#     with open(temp_wav_path, "rb") as f:
#         audio_base64 = base64.b64encode(f.read()).decode("utf-8")

#     return audio_base64


async def get_text_from_audio(audio):

    elevenlabs = ElevenLabs(
        api_key="",
    ) 

    audio_data = await audio.read()

    # Transcribe audio
    transcription = elevenlabs.speech_to_text.convert(
        file=audio_data,           # raw audio file content
        model_id="scribe_v1",      # model to use
        tag_audio_events=True,     # detect laughter, applause, etc.
        language_code="eng",       # or None to auto-detect
        diarize=True,              # diarization (who is speaking)
    )

    return transcription.text




def text_to_speech_elevenlabs(text):
    url = "https://api.elevenlabs.io/v1/text-to-speech/Xb7hH8MSUJpSbSDYk0k2"
    headers = {
        "xi-api-key":"",
        "Content-Type": "application/json"
    }
    data = {
        "text": text,
        "voice_settings": {"stability": 0.75, "similarity_boost": 0.45},
        "model_id": "eleven_multilingual_v2",
    }
    response = requests.post(url, headers=headers, json=data)
    if response.status_code == 200:
        path = "output_audio.mp3"
        with open(path, "wb") as f:
            f.write(response.content)
        audio_base64 = base64.b64encode(response.content).decode("utf-8")
        return audio_base64
    else:
        print("Text-to-speech API error:", response.text)
        raise HTTPException(status_code=500, detail="Failed to generate audio")
    

