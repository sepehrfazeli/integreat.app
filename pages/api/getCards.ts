// pages/api/getCards.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '../../utils/dbConnect';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const dbConnection = await dbConnect();

  if (!dbConnection) {
    res.status(500).json({ status: 'Database connection failed' });
    return;
  }

  const { client } = dbConnection;

  // Connect to the 'content' database
  const db = client.db(process.env.DB_NAME);

  // Get the 'cards' collection
  const collection = db.collection('cards');

  // Fetch all cards from the 'cards' collection
  const cards = await collection.find({ language: req.query.language }).toArray();

  res.status(200).json(cards);
}