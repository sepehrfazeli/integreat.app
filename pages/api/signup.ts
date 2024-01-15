// pages/api/signup.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '../../utils/dbConnect';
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

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const dbConnection = await dbConnect();

    if (!dbConnection) {
        res.status(500).json({ status: 'Database connection failed' });
        return;
    }

    const { client } = dbConnection;

    // Connect to the 'users' database
    const db = client.db(process.env.DB_NAME);

    // Get the 'myUsers' collection
    const collection = db.collection('myUsers');

    if (req.method === 'POST') {
        const { username, password, email } = req.body;

        // Log the request method and body
        logger.info(`Request method: ${req.method}`);
        logger.info(`Request body: ${JSON.stringify(req.body)}`);

        // Check if a user with the same username or email already exists
        const existingUser = await collection.findOne({ $or: [{ name: username }, { email }] });

        if (existingUser) {
            res.status(400).json({ status: 'A user with this username or email already exists.' });

            // Log the response status
            logger.error(`Response status: 400, A user with this username or email already exists.`);

            client.close();
            return;
        }

        // Add the new user to the database
        const result = await collection.insertOne({ name: username, pass: password, email });

        if (result) {
            res.status(201).json({ status: 'User created successfully.' });

            // Log the response status
            logger.info(`Response status: 201, User created successfully.`);
        } else {
            res.status(500).json({ status: 'An error occurred while creating the user.' });

            // Log the response status
            logger.error(`Response status: 500, An error occurred while creating the user.`);
        }

        // Close the connection
        client.close();
    } else {
        // Handle any other HTTP method
        res.setHeader('Allow', ['POST']);
        res.status(405).end(`Method ${req.method} Not Allowed`);

        // Log the response status
        logger.error(`Response status: 405, Method ${req.method} Not Allowed`);
    }
}