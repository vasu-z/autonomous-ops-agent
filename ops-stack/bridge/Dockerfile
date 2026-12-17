FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
RUN pip install pytest
COPY main.py .
ENV BRIDGE_PORT=8765
EXPOSE 8765
CMD ["python", "main.py"]
