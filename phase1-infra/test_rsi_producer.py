from kafka import KafkaProducer
import json

producer = KafkaProducer(
    bootstrap_servers='localhost:9092',
    value_serializer=lambda v: json.dumps(v).encode('utf-8')
)

test_message = {"token": "TEST", "rsi": 55.2, "timestamp": "2025-10-04T13:45:00"}
producer.send('rsi-data', value=test_message)
producer.flush()
print("Test message sent to rsi-data")
