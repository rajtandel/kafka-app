
const { kafka } = require("./client");


async function init() {
    const admin = kafka.admin();
    await admin.connect();
    console.log("Kafka Admin connected");

    await admin.createTopics({
        topics: [
            {
                topic: "rider-updates",
                numPartitions: 2,

            }
        ]
    });

    await admin.disconnect();
    console.log("Kafka Admin disconnected");
}

init();