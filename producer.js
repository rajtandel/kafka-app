const { kafka } = require("./client");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function init() {
    const producer = kafka.producer();
    await producer.connect();
    console.log("Kafka Producer connected");

    rl.setPrompt("Enter rider location update (format: riderName,location) or 'exit' to quit:\n");
    rl.prompt();

    rl.on("line", async function (line) {
        const [riderName, location] = line.split(",");
        if (line.toLowerCase() === "exit") {
            rl.close();
            await producer.disconnect();
            console.log("Kafka Producer disconnected");
        }

        await producer.send({
            topic: "rider-updates",
            messages: [
                {
                    partition: location.toLocaleLowerCase() === "london" ? 0 : 1,
                    key: "location-update",
                    value: JSON.stringify({ riderName: riderName, location: location })
                },
            ]
        });

    }).on("close", async function () {
        await producer.disconnect();
        console.log("Kafka Producer disconnected");
    });




}
init();