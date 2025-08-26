import jwt
from fastapi import HTTPException, Header

PUBLIC_KEY_PATH = "keys/public.key"

with open(PUBLIC_KEY_PATH, "r") as f:
	PUBLIC_KEY = f.read()

def verify_token(authorization: str = Header(...)):
	if not authorization.startswith("Bearer "):
		raise HTTPException(status_code=401, detail="Invalid authorization header")
	
	token = authorization.split(" ")[1]

	try:
		payload = jwt.decode(token, PUBLIC_KEY, algorithms=["RS256"])

		# Normalize expected fields: prefer explicit username, fallback to subject (sub)
		if "username" not in payload and "sub" in payload:
			payload["username"] = payload["sub"]

		return payload
	except jwt.ExpiredSignatureError:
		raise HTTPException(status_code=401, detail="Token expired")
	except jwt.InvalidTokenError:
		raise HTTPException(status_code=401, detail="Invalid token")