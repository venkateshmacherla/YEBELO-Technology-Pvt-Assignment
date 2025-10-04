use std::collections::HashMap;
use rdkafka::consumer::{StreamConsumer, Consumer};
use rdkafka::config::ClientConfig;
use rdkafka::message::Message;
use rdkafka::producer::{FutureProducer, FutureRecord};
use serde::{Deserialize, Serialize};
use tokio_stream::StreamExt;

#[derive(Debug, Deserialize)]
struct Trade {
    token: String,
    price: f64,
    timestamp: String,
}

#[derive(Debug, Serialize)]
struct RSI {
    token: String,
    rsi: f64,
    timestamp: String,
}

fn calculate_rsi(prices: &[f64]) -> f64 {
    let mut gains = 0.0;
    let mut losses = 0.0;
    for i in 1..prices.len() {
        let diff = prices[i] - prices[i - 1];
        if diff > 0.0 {
            gains += diff;
        } else {
            losses -= diff;
        }
    }
    let avg_gain = gains / 14.0;
    let avg_loss = losses / 14.0;
    let rs = avg_gain / avg_loss;
    100.0 - (100.0 / (1.0 + rs))
}

#[tokio::main]
async fn main() {
    let consumer: StreamConsumer = ClientConfig::new()
        .set("bootstrap.servers", "localhost:9092")
        .set("group.id", "rsi-group")
        .set("auto.offset.reset", "earliest")
        .create()
        .expect("Consumer creation failed");

    consumer.subscribe(&["trade-data"]).unwrap();

    let producer: FutureProducer = ClientConfig::new()
        .set("bootstrap.servers", "localhost:9092")
        .create()
        .expect("Producer creation failed");

    let mut price_map: HashMap<String, Vec<f64>> = HashMap::new();

    let mut stream = consumer.stream();
    while let Some(Ok(msg)) = stream.next().await {
        if let Some(payload) = msg.payload_view::<str>().unwrap() {
            let trade: Trade = serde_json::from_str(payload).unwrap();
            let prices = price_map.entry(trade.token.clone()).or_insert(vec![]);
            prices.push(trade.price);
            if prices.len() >= 14 {
                let rsi_val = calculate_rsi(&prices[prices.len()-14..]);
                let rsi = RSI {
                    token: trade.token.clone(),
                    rsi: rsi_val,
                    timestamp: trade.timestamp.clone(),
                };
                let rsi_json = serde_json::to_string(&rsi).unwrap();
                producer.send(
                    FutureRecord::to("rsi-data").payload(&rsi_json),
                    0,
                ).await.unwrap();
                println!("Published RSI: {:?}", rsi);
            }
        }
    }
}
