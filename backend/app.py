from flask import Flask, request, jsonify, Response
from flask_cors import CORS
from ultralytics import YOLO
import cv2
import numpy as np
import os
import threading

app = Flask(__name__)
CORS(app)

print("Loading YOLO models...")

weapon_model = YOLO("models/weapon_model.pt")
person_model = YOLO("models/yolov8n.pt")

try:
    weapon_model.fuse()
    person_model.fuse()
except:
    pass

print("Models loaded successfully")



WEAPON_CLASSES = ["grenade", "knife", "missile", "pistol", "rifle"]



latest_detections = []
is_validating = False



def run_validation():

    global is_validating

    if is_validating:
        return

    is_validating = True

    print("Running FAST validation...")

    os.system(
        "yolo task=detect mode=val "
        "model=models/weapon_model.pt "
        "data=datasets/VisionX_Final_Dataset/data.yaml "
        "project=results "
        "name=latest "
        "plots=True "
        "exist_ok=True "
        "batch=8 "
        "imgsz=640 "
        "workers=0 "
    )

    print("Validation complete")
    is_validating = False




@app.route("/")
def home():
    return {"message": "VisionX Backend Running"}




@app.route("/predict", methods=["POST"])
def predict():

    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files["image"]

    try:
        img_bytes = np.frombuffer(file.read(), np.uint8)
        img = cv2.imdecode(img_bytes, cv2.IMREAD_COLOR)

        if img is None:
            return jsonify({"error": "Invalid image"}), 400

        detections = []

        
        results_person = person_model(img, conf=0.25, verbose=False)[0]

        person_detected = False
        weapon_detected = False

        for box in results_person.boxes:
            cls = int(box.cls[0])
            label = person_model.names[cls]

            if label == "person":
                person_detected = True

                x1, y1, x2, y2 = map(int, box.xyxy[0])
                conf = float(box.conf[0])

                detections.append({
                    "label": "Person",
                    "confidence": round(conf, 2),
                    "bbox": [x1, y1, x2, y2],
                    "color": "green"
                })

       
        results_weapon = weapon_model(img, conf=0.10, verbose=False)[0]

        for box in results_weapon.boxes:
            cls = int(box.cls[0])

            
            label = weapon_model.names[cls].lower()

            weapon_detected = True

            x1, y1, x2, y2 = map(int, box.xyxy[0])
            conf = float(box.conf[0])

            color = "red" if label in WEAPON_CLASSES else "green"

            detections.append({
                "label": label.capitalize(),
                "confidence": round(conf, 2),
                "bbox": [x1, y1, x2, y2],
                "color": color
            })

        print("Detections:", detections)

        
        threat = "LOW"
        if person_detected and weapon_detected:
            threat = "HIGH ⚠️"
        elif weapon_detected:
            threat = "MEDIUM"
        elif person_detected:
            threat = "NORMAL"

        threading.Thread(target=run_validation, daemon=True).start()

        return jsonify({
            "detections": detections,
            "threat_level": threat
        })

    except Exception as e:
        print("Error:", str(e))
        return jsonify({"error": str(e)}), 500




def generate_stream():

    cap = cv2.VideoCapture(0)

    while True:
        success, frame = cap.read()
        if not success:
            break

        results_person = person_model(frame, conf=0.30, verbose=False)[0]
        results_weapon = weapon_model(frame, conf=0.30, verbose=False)[0]

        # PERSON (GREEN)
        for box in results_person.boxes:
            cls = int(box.cls[0])
            label = person_model.names[cls]

            if label == "person":
                x1, y1, x2, y2 = map(int, box.xyxy[0])
                conf = float(box.conf[0])

                cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 0), 2)
                cv2.putText(frame, f"Person {conf:.2f}", (x1, y1 - 10),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 255, 0), 2)

        
        for box in results_weapon.boxes:
            cls = int(box.cls[0])

           
            label = weapon_model.names[cls].lower()

            x1, y1, x2, y2 = map(int, box.xyxy[0])
            conf = float(box.conf[0])

            color = (0, 0, 255) if label in WEAPON_CLASSES else (0, 255, 0)

            cv2.rectangle(frame, (x1, y1), (x2, y2), color, 2)
            cv2.putText(frame, f"{label} {conf:.2f}", (x1, y1 - 10),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.6, color, 2)

        ret, buffer = cv2.imencode(".jpg", frame)
        frame_bytes = buffer.tobytes()

        yield (b"--frame\r\n"
               b"Content-Type: image/jpeg\r\n\r\n" +
               frame_bytes +
               b"\r\n")

    cap.release()


@app.route("/video_feed")
def video_feed():
    return Response(generate_stream(),
                    mimetype="multipart/x-mixed-replace; boundary=frame")




if __name__ == "__main__":
    app.run(debug=True)