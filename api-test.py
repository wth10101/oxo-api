import requests

url = "http://127.0.0.1:5000/api/move"

payload = {
    "board": ["X", None, None, None, None, None, None, None, None],
    "player": "O"
}

# Using the `json` parameter automatically sets the Content-Type header to application/json
response = requests.post(url, json=payload)

print(f"Status Code: {response.status_code}")
print("Response Body:", response.json())