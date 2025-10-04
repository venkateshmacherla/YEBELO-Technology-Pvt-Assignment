import csv
import json
from kafka import KafkaProducer

producer = KafkaProducer(
    bootstrap_servers='localhost:9092',
    value_serializer=lambda v: json.dumps(v).encode('utf-8')
)

with open('trades_data.csv', 'r') as file:
    reader = csv.DictReader(file)
    for row in reader:
        producer.send('trade-data', value=row)
        print(f"Sent: {row}")

producer.flush()
