from flask import Flask, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return "Server is running!"

@app.route('/upload', methods=['POST'])
def upload_file():
    file = request.files['file']

    if file:
        content = file.read().decode('utf-8')
        return {
            "name": file.filename,
            "content": content[:200]
        }

    return {"error": "No file"}

if __name__ == "__main__":
    print("Starting Flask app...")
    app.run(debug=True)