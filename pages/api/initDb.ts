// pages/api/initDb.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '../../utils/dbConnect';
import data from '../../data/data.json';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const dbConnection = await dbConnect();

    if (!dbConnection) {
        res.status(500).json({ status: 'Database connection failed' });
        return;
    }

    const { client } = dbConnection;

    // Connect to the 'cards' database
    const db = client.db(process.env.DB_NAME);

    // Get the 'cards' collection
    const collection = db.collection('cards');

    // Check if the 'cards' collection is empty
    const count = await collection.countDocuments({});
    if (count === 0) {
        // If it's empty, insert the initial data
        await collection.insertMany(data);
    }

    res.status(200).json({ status: 'Database initialized' });
}