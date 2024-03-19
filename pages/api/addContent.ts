// pages/api/addContent.ts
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

  // Get the 'content' collection
  const collection = db.collection('cards');

  // Extract the content from the request body
  const { title, language, content, visibility } = req.body;

  //sample image directory
  const imgDir = '/sample.png';

  // Insert the content into the 'content' collection
  await collection.insertOne({ title, language, content, visibility, imgDir });

  res.status(200).json({ status: 'Content added' });
}