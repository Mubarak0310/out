# Use official Python image
FROM python:3.10

# Set working directory
WORKDIR /app

# Install system dependencies for OpenCV and image handling
RUN apt-get update && apt-get install -y \
    libgl1 \
    libglib2.0-0 \
    libsm6 \
    libxext6 \
    libxrender1 \
 && rm -rf /var/lib/apt/lists/*

# Copy project files
COPY . .
# Create necessary directories in /tmp (writable in Docker)
RUN mkdir -p /tmp/uploads /tmp/history

# Ensure templates directory exists
RUN mkdir -p templates

# Set permissions
RUN chmod -R 777 /tmp/uploads /tmp/history


# Install Python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Expose port for Hugging Face
EXPOSE 7860

# Run the Flask app
CMD ["python", "app.py"]
