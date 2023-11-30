// pages/api/login.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '../../utils/dbConnect';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { db, client } = await dbConnect();

  if (req.method === 'POST') {
    const { username, password } = req.body;

    // Get the users collection
    const collection = db.collection('users');

    // Find the user with the given username
    const user = await collection.findOne({ username });

    // Check the password
    if (user && user.password === password) {
      res.status(200).json({ status: 'Logged in' });
    } else {
      res.status(401).json({ status: 'Invalid credentials' });
    }

    // Close the connection
    client.close();
  } else {
    // Handle any other HTTP method
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}