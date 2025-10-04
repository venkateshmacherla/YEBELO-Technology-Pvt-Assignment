PumpFun Real-Time Analytics
A real-time cryptocurrency analytics system using Redpanda, Python, Docker, and Next.js. It streams trade data, calculates RSI (Relative Strength Index), and shows live charts on a web dashboard.

🧱 What’s Inside
Redpanda: Kafka-compatible broker for streaming data

Python Producers: Send trade data and RSI values to Redpanda

Redpanda Console: Web UI to inspect topics and messages

Next.js Frontend: Live dashboard to visualize RSI data

Docker Compose: Runs everything with one command

🚀 How to Run
1. Clone the Project
bash
git clone https://github.com/your-username/pumpfun-analytics.git
cd pumpfun-analytics/phase1-infra
2. Create bootstrap.yml
Make a file called bootstrap.yml in the same folder:

yaml
kafka:
  brokers:
    - redpanda:9092
  schemaRegistry:
    enabled: false
3. Start the System
bash
docker-compose up -d
This starts Redpanda and the Console UI.

4. Open Console
Go to http://localhost:8080 You’ll see your Kafka topics and messages.

🐍 Send Test Data (Python)
Create a file called test_rsi_producer.py:

python
from kafka import KafkaProducer
import json

producer = KafkaProducer(
    bootstrap_servers='localhost:9092',
    value_serializer=lambda v: json.dumps(v).encode('utf-8')
)

test_message = {"token": "TEST", "rsi": 55.2, "timestamp": "2025-10-04T13:45:00"}
producer.send('rsi-data', value=test_message)
producer.flush()
print("Test message sent")
Run it:

bash
python test_rsi_producer.py
Now refresh the Console—you’ll see the rsi-data topic.

🖥️ Frontend Dashboard
Go to the frontend folder and run:

bash
npm install
npm run dev
Visit http://localhost:3000 to see live RSI charts.

🧪 Troubleshooting
If Console shows “Backend API Error”:

Make sure Redpanda advertises localhost:9092

Console should use redpanda:9092 in bootstrap.yml

Restart cleanly:

bash
docker-compose down -v
docker-compose up -d

👨‍💻 Built By
Venkatesh Macharla Full-stack developer focused on real-time systems, clean architecture, and user-friendly design.