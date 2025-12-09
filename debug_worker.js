const fetch = require('node-fetch');

async function testWorker() {
    try {
        const response = await fetch("https://anime-actua-translator.animeactua.workers.dev", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: "Hello" })
        });
        const text = await response.text();
        console.log("Raw Response:", text);
        try {
            console.log("Parsed JSON:", JSON.parse(text));
        } catch (e) {
            console.error("JSON Parse Error:", e.message);
        }
    } catch (e) {
        console.error("Fetch Error:", e);
    }
}

testWorker();
