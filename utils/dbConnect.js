import { MongoClient } from 'mongodb';
import pino from 'pino';

const logger = pino({
    level: 'info',
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true
      }
    }
})

const client = new MongoClient(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

export default async function dbConnect() {
    try {
        logger.info('Connecting to MongoDB...');
        // console.log('MongoDB URI:', process.env.MONGODB_URI);
        // console.log('Database name:', process.env.DB_NAME);

        await client.connect();
        const db = client.db(process.env.DB_NAME); // database name
        logger.info('Successfully connected to MongoDB');
        return { db, client };
    } catch (error) {
        logger.error('Failed to connect to the database', error);
        //console.error('Failed to connect to the database', error);
    }
}