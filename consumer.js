const { kafka } = require("./client");
const group = process.argv[2] || "rider-group";
async function init() {
    const consumer = kafka.consumer({ groupId: group, fromBeginning: true });
    await consumer.connect();
    console.log("Kafka Consumer connected");

    await consumer.subscribe({ topic: "rider-updates" });

    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
            console.log(`GROUP: ${group}, TOPIC:[${topic}]: PARTITION:${partition}`, message.value.toString());
        }
    });


    // Note: In a real application, you would typically keep the consumer running
    // and handle messages as they arrive. For this example, we'll disconnect immediately.
    // await consumer.disconnect();
    // console.log("Kafka Consumer disconnected");
}

init();