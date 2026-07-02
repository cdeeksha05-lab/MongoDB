const { MongoClient } = require("mongodb");

// MongoDB Connection URL
const url = "mongodb://127.0.0.1:27017";

// Create MongoClient
const client = new MongoClient(url);

async function main() {
    try {
        // Connect to MongoDB
        await client.connect();
        console.log("Connected Successfully!");

        // Create/Open Database
        const db = client.db("mydb");

        // Create/Open Collection
        const collection = db.collection("Customers");

        // Document to Insert
        const myobj = {
            name: "Chaithanya",
            age: 21
        };

        // Insert Document
        const result = await collection.insertOne(myobj);

        console.log("1 document created!");
        console.log("Inserted ID:", result.insertedId);

    } catch (err) {
        console.error("Error:", err);
    } finally {
        // Close Connection
        await client.close();
        console.log("Connection Closed.");
    }
}

// Call the function
main();