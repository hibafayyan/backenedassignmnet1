
import { MongoClient } from "mongodb";

const uri = process.env.MONGO_DB_URI;
const client = new MongoClient(uri);

let dbConnection;

const connectDb = async () => {
    if (!dbConnection) {
        await client.connect();
        dbConnection = client.db();
        console.log("MongoDB Connected Successfully!");
    }

    return dbConnection;
};

export default connectDb;
