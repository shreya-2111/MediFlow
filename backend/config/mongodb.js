import mongoose from "mongoose";
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoServer;

const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => console.log("Database Connected"))
        
        let uri = process.env.MONGODB_URI;
        
        // If it's the placeholder URI, spin up a local in-memory mongodb
        if (uri.includes('cluster0.mongodb.net') || uri === '') {
            console.log("Placeholder MongoDB URI detected. Spinning up local MongoMemoryServer for development...");
            mongoServer = await MongoMemoryServer.create();
            uri = mongoServer.getUri();
        }

        await mongoose.connect(uri)
    } catch (error) {
        console.log("Failed to connect to MongoDB.");
        console.log(error);
    }
}

export default connectDB;
