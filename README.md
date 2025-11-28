# Kafka Demo Project

A Node.js demonstration project showcasing Apache Kafka producer and consumer functionality using KafkaJS library. This project simulates a rider location tracking system with partitioned message distribution.

## Overview

This application demonstrates:
- Kafka topic creation and administration
- Message production with partition routing
- Message consumption with consumer groups
- Real-time rider location updates

## Features

- **Producer**: Interactive command-line interface for sending rider location updates
- **Consumer**: Multiple consumer groups for processing messages
- **Admin**: Topic creation and management
- **Partitioning**: Location-based message partitioning (London vs Other locations)

## Prerequisites

Before running this project, ensure you have:

- Node.js (v14 or higher)
- Apache Kafka server running on `localhost|IP_ADDRESS`
- npm or yarn package manager

## Installation

1. Clone or download the project
2. Install dependencies:

```bash
npm install
```

## Project Structure

```
├── admin.js      # Kafka admin client for topic management
├── client.js     # Kafka client configuration
├── consumer.js   # Message consumer implementation
├── producer.js   # Interactive message producer
├── package.json  # Project dependencies
└── README.md     # This file
```

## Usage

### 1. Run Docker in terminal

First, install the docker desktop app and run kafka in terminal:

```bash
docker run -d --name=kafka -p 9092:9092 apache/kafka
```

### 2. Setup Kafka Topic

First, create the required topic with partitions:

```bash
node admin.js
```

This creates a topic called `rider-updates` with 2 partitions.

### 3. Start Consumers

Start one or more consumers in separate terminals:

```bash
# Consumer with default group
node consumer.js

# Consumer with specific group
node consumer.js user-1
node consumer.js user-2
```

### 4. Start Producer

In another terminal, start the producer:

```bash
node producer.js
```

### 5. Send Messages

The producer will prompt you to enter rider location updates in the format:
```
riderName,location
```

Examples:
```
john,london
sarah,paris
mike,london
anna,tokyo
```

Type `exit` to stop the producer.

## Message Partitioning

Messages are automatically partitioned based on location:
- **Partition 0**: Messages with location "london" (case-insensitive)
- **Partition 1**: Messages with all other locations

## Consumer Groups

Multiple consumers can be run with different group IDs to demonstrate:
- Load balancing within the same consumer group
- Independent message processing across different consumer groups

## Configuration

### Kafka Broker

The Kafka broker is configured in `client.js`:
```javascript
brokers: ["IP_ADDRESS"]
```

Update this to match your Kafka server configuration.

### Topic Configuration

The topic is configured in `admin.js`:
- **Topic Name**: `rider-updates`
- **Partitions**: 2
- **Replication Factor**: Default (depends on broker configuration)

## Example Output

### Producer
```
Kafka Producer connected
Enter rider location update (format: riderName,location) or 'exit' to quit:
john,london
Message sent successfully
sarah,paris
Message sent successfully
exit
Kafka Producer disconnected
```

### Consumer
```
Kafka Consumer connected
user-1:[rider-updates]: PART:0 {"riderName":"john","location":"london"}
user-1:[rider-updates]: PART:1 {"riderName":"sarah","location":"paris"}
```

## Troubleshooting

### Connection Issues
- Ensure Kafka broker is running on the specified address
- Check network connectivity to the broker
- Verify the broker address in `client.js`

### Topic Not Found
- Run `node admin.js` to create the required topic
- Verify topic creation using Kafka command-line tools

### Consumer Not Receiving Messages
- Ensure the topic exists
- Check that the producer is sending to the correct topic
- Verify consumer group configuration

## Dependencies

- **kafkajs**: ^2.2.4 - Apache Kafka client for Node.js

## License

MIT

## Development Notes

- The consumer runs indefinitely and processes messages as they arrive
- Messages are JSON-formatted with `riderName` and `location` fields
- Partition assignment is based on location string comparison
- Each consumer group maintains its own offset tracking

## Future Enhancements

- Add message serialization/deserialization
- Implement error handling and retry logic
- Add configuration file support
- Include Docker setup for local Kafka instance
- Add unit tests and integration tests
