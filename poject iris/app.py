import os
import logging
import base64
import json
from datetime import datetime
from io import BytesIO

# Third-party imports
from flask import Flask, request, render_template, jsonify, send_file
import numpy as np
from PIL import Image, ImageEnhance

# TensorFlow
import tensorflow as tf
from tensorflow.keras.models import load_model

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__, template_folder="templates", static_folder="static")

# --- WINDOWS FIX: Use current directory instead of /tmp ---
# This gets the folder where app.py is located
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Define folders relative to your project
UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")
HISTORY_FOLDER = os.path.join(BASE_DIR, "history")
MODEL_PATH = os.path.join(BASE_DIR, "iris_tumor_cnn_model.keras") 

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Create directories if they don't exist
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(HISTORY_FOLDER, exist_ok=True)

# Load Model
print(f"Loading model from: {MODEL_PATH}")
try:
    # compile=False is safer for inference
    model = load_model(MODEL_PATH, compile=False)
    print("✅ Model loaded successfully!")
except Exception as e:
    print(f"❌ Error loading model: {e}")
    print("Make sure 'iris_tumor_cnn_model.keras' is in the same folder as app.py")
    model = None

IMG_SIZE = (224, 224)

def preprocess_image(img_path, brightness=1.0, contrast=1.0):
    """Preprocess image using PIL (Works on all TF versions)"""
    img = Image.open(img_path)
    # Ensure RGB (removes transparency/alpha channel if present)
    if img.mode != "RGB":
        img = img.convert("RGB")
    
    # Enhancements
    if brightness != 1.0:
        img = ImageEnhance.Brightness(img).enhance(brightness)
    if contrast != 1.0:
        img = ImageEnhance.Contrast(img).enhance(contrast)
    
    # Resize and Normalize
    img = img.resize(IMG_SIZE, Image.Resampling.LANCZOS)
    img_array = np.array(img)
    img_array = img_array / 255.0  # Normalize to 0-1
    img_array = np.expand_dims(img_array, axis=0)  # Add batch dimension
    return img_array

def save_to_history(filename, result, confidence, raw_value, image_data):
    try:
        history_file = os.path.join(HISTORY_FOLDER, "predictions.json")
        history = []
        if os.path.exists(history_file):
            try:
                with open(history_file, 'r') as f:
                    history = json.load(f)
            except:
                history = []
        
        entry = {
            "id": len(history) + 1,
            "filename": filename,
            "result": result,
            "confidence": confidence,
            "raw_value": raw_value,
            "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "image": image_data[:100] + "..."  # Truncate for preview
        }
        
        history.insert(0, entry)
        # Save only last 50
        with open(history_file, 'w') as f:
            json.dump(history[:50], f, indent=2)
        return True
    except Exception as e:
        print(f"History error: {e}")
        return False

@app.route("/", methods=["GET", "POST"])
def index():
    if request.method == "POST":
        if "files[]" not in request.files:
            return jsonify({"error": "No files"}), 400
        
        files = request.files.getlist("files[]")
        results = []
        
        for file in files:
            if file.filename == "": continue
            
            filepath = os.path.join(UPLOAD_FOLDER, file.filename)
            file.save(filepath)
            
            try:
                # Preprocess & Predict
                img_array = preprocess_image(filepath)
                
                if model:
                    prediction = model.predict(img_array)
                    val = float(prediction[0][0])
                    # Threshold logic (adjust if needed)
                    result = "Tumorous" if val > 0.3 else "Healthy"
                    conf_score = val if result == "Tumorous" else (1 - val)
                    conf = f"{conf_score * 100:.2f}%"
                else:
                    result, conf, val = "Error: Model Missing", "0%", 0.0

                # Read image for display
                with open(filepath, "rb") as f:
                    img_data = base64.b64encode(f.read()).decode('utf-8')

                save_to_history(file.filename, result, conf, f"{val:.4f}", img_data)
                
                results.append({
                    "filename": file.filename,
                    "result": result,
                    "confidence": conf,
                    "image": img_data
                })
            except Exception as e:
                print(f"Error processing {file.filename}: {e}")
                results.append({"filename": file.filename, "result": "Error", "confidence": "0%"})
            finally:
                # Clean up uploaded file
                if os.path.exists(filepath):
                    os.remove(filepath)

        if len(results) >= 1:
            return render_template("result.html", **results[0])
            
    return render_template("index.html")

if __name__ == "__main__":
    # Runs on localhost port 7860
    app.run(host="0.0.0.0", port=7860, debug=True)