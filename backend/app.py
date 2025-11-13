from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import cv2
import numpy as np
import mediapipe as mp
from PIL import Image
import io
import base64
import os

app = Flask(__name__)
CORS(app)

# Initialize MediaPipe Pose
mp_pose = mp.solutions.pose
mp_drawing = mp.solutions.drawing_utils
pose = mp_pose.Pose(
    static_image_mode=False,
    model_complexity=1,
    smooth_landmarks=True,
    min_detection_confidence=0.5,
    min_tracking_confidence=0.5
)

class ClothProcessor:
    """Process cloth images untuk VTO"""
    
    def remove_background(self, cloth_img):
        """Remove background dari gambar baju"""
        # Convert to grayscale
        if len(cloth_img.shape) == 3:
            gray = cv2.cvtColor(cloth_img, cv2.COLOR_BGR2GRAY)
        else:
            gray = cloth_img
        
        # Threshold untuk masking
        _, mask = cv2.threshold(gray, 240, 255, cv2.THRESH_BINARY_INV)
        
        # Morphological operations untuk clean up
        kernel = np.ones((5,5), np.uint8)
        mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, kernel)
        mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, kernel)
        
        # Apply mask
        if len(cloth_img.shape) == 3:
            result = cv2.bitwise_and(cloth_img, cloth_img, mask=mask)
            # Add alpha channel
            b, g, r = cv2.split(result)
            rgba = cv2.merge([b, g, r, mask])
            return rgba
        return cloth_img
    
    def resize_cloth(self, cloth_img, target_width, target_height):
        """Resize cloth dengan maintain aspect ratio"""
        h, w = cloth_img.shape[:2]
        aspect = w / h
        
        if target_width / target_height > aspect:
            new_height = target_height
            new_width = int(new_height * aspect)
        else:
            new_width = target_width
            new_height = int(new_width / aspect)
        
        resized = cv2.resize(cloth_img, (new_width, new_height), 
                           interpolation=cv2.INTER_LANCZOS4)
        return resized
    
    def process_cloth(self, cloth_path, width, height):
        """Main processing untuk cloth"""
        cloth_img = cv2.imread(cloth_path, cv2.IMREAD_UNCHANGED)
        
        if cloth_img is None:
            return None
        
        # Remove background jika belum ada alpha
        if cloth_img.shape[2] != 4:
            cloth_img = self.remove_background(cloth_img)
        
        # Resize
        cloth_img = self.resize_cloth(cloth_img, width, height)
        
        return cloth_img

class PoseProcessor:
    """Process pose untuk mendapatkan landmark points"""
    
    def __init__(self):
        self.pose_detector = pose
    
    def get_pose_landmarks(self, image_data):
        """Deteksi pose dari base64 image"""
        try:
            # Decode base64
            img_data = base64.b64decode(image_data.split(',')[1])
            nparr = np.frombuffer(img_data, np.uint8)
            frame = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
            
            # Convert to RGB
            frame_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            
            # Process
            results = self.pose_detector.process(frame_rgb)
            
            if not results.pose_landmarks:
                return None
            
            # Extract landmarks
            h, w = frame.shape[:2]
            landmarks = []
            
            for landmark in results.pose_landmarks.landmark:
                landmarks.append({
                    'x': landmark.x,
                    'y': landmark.y,
                    'z': landmark.z,
                    'visibility': landmark.visibility
                })
            
            # Calculate key points untuk cloth placement
            left_shoulder = results.pose_landmarks.landmark[mp_pose.PoseLandmark.LEFT_SHOULDER]
            right_shoulder = results.pose_landmarks.landmark[mp_pose.PoseLandmark.RIGHT_SHOULDER]
            left_hip = results.pose_landmarks.landmark[mp_pose.PoseLandmark.LEFT_HIP]
            right_hip = results.pose_landmarks.landmark[mp_pose.PoseLandmark.RIGHT_HIP]
            
            # Calculate measurements
            shoulder_width = abs(right_shoulder.x - left_shoulder.x) * w
            hip_width = abs(right_hip.x - left_hip.x) * w
            torso_height = abs(left_shoulder.y - left_hip.y) * h
            
            # Center points
            center_x = (left_shoulder.x + right_shoulder.x) / 2 * w
            top_y = left_shoulder.y * h
            
            return {
                'landmarks': landmarks,
                'measurements': {
                    'shoulder_width': shoulder_width,
                    'hip_width': hip_width,
                    'torso_height': torso_height,
                    'center_x': center_x,
                    'top_y': top_y
                },
                'keypoints': {
                    'left_shoulder': {'x': left_shoulder.x * w, 'y': left_shoulder.y * h},
                    'right_shoulder': {'x': right_shoulder.x * w, 'y': right_shoulder.y * h},
                    'left_hip': {'x': left_hip.x * w, 'y': left_hip.y * h},
                    'right_hip': {'x': right_hip.x * w, 'y': right_hip.y * h}
                }
            }
            
        except Exception as e:
            print(f"Error in pose detection: {e}")
            return None

# Initialize processors
cloth_processor = ClothProcessor()
pose_processor = PoseProcessor()

@app.route('/api/process-cloth', methods=['POST'])
def process_cloth():
    """Endpoint untuk preprocess cloth image"""
    try:
        if 'cloth_image' not in request.files:
            return jsonify({'error': 'No cloth image provided'}), 400
        
        cloth_file = request.files['cloth_image']
        width = int(request.form.get('width', 300))
        height = int(request.form.get('height', 400))
        
        # Save temporary
        os.makedirs('temp', exist_ok=True)
        cloth_path = 'temp/cloth_temp.png'
        cloth_file.save(cloth_path)
        
        # Process
        processed_cloth = cloth_processor.process_cloth(cloth_path, width, height)
        
        if processed_cloth is None:
            return jsonify({'error': 'Failed to process cloth'}), 400
        
        # Convert to base64
        _, buffer = cv2.imencode('.png', processed_cloth)
        cloth_base64 = base64.b64encode(buffer).decode('utf-8')
        
        # Cleanup
        os.remove(cloth_path)
        
        return jsonify({
            'success': True,
            'cloth_data': f'data:image/png;base64,{cloth_base64}',
            'width': processed_cloth.shape[1],
            'height': processed_cloth.shape[0]
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/detect-pose', methods=['POST'])
def detect_pose():
    """Endpoint untuk deteksi pose dari frame"""
    try:
        data = request.json
        if 'frame' not in data:
            return jsonify({'error': 'No frame provided'}), 400
        
        # Process pose
        pose_data = pose_processor.get_pose_landmarks(data['frame'])
        
        if pose_data is None:
            return jsonify({'error': 'No pose detected'}), 400
        
        return jsonify({
            'success': True,
            'pose': pose_data
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'healthy'})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)