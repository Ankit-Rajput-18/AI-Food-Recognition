from app.config import Config
import os

def allowed_file(filename):
    """
    Check if file extension is allowed
    """
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in Config.ALLOWED_EXTENSIONS

def format_file_size(size_bytes):
    """
    Format file size in human readable format
    """
    for unit in ['B', 'KB', 'MB', 'GB']:
        if size_bytes < 1024.0:
            return f"{size_bytes:.2f} {unit}"
        size_bytes /= 1024.0
    return f"{size_bytes:.2f} TB"

def create_response(success=True, message='', data=None, error=None):
    """
    Create standardized API response
    """
    response = {
        'success': success,
        'message': message
    }
    
    if data is not None:
        response['data'] = data
    
    if error is not None:
        response['error'] = error
    
    return response

def validate_image(file):
    """
    Validate uploaded image file
    """
    if not file:
        return False, "No file provided"
    
    if file.filename == '':
        return False, "No selected file"
    
    if not allowed_file(file.filename):
        return False, "File type not allowed"
    
    # Check file size (optional)
    file.seek(0, os.SEEK_END)
    size = file.tell()
    file.seek(0)
    
    if size > Config.MAX_CONTENT_LENGTH:
        return False, "File too large"
    
    return True, "Valid file"
