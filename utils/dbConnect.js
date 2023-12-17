import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

export default async function dbConnect() {
    try {
        // console.log('MongoDB URI:', process.env.MONGODB_URI);
        // console.log('Database name:', process.env.DB_NAME);

        await client.connect();
        const db = client.db(process.env.DB_NAME); // database name
        return { db, client };
    } catch (error) {
        console.error('Failed to connect to the database', error);
    }
}