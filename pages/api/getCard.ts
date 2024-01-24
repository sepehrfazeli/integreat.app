// pages/api/getCard.ts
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

  // Fetch the card with the specified title and language
  const card = await collection.findOne({ title: req.query.title, language: req.query.language });

  res.status(200).json(card);
}