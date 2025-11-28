const { Kafka } = require("kafkajs")

exports.kafka = new Kafka({
    brokers: ["<ADD_IP_ADDRESS>:9092"],
    clientId: "admin-client"
});