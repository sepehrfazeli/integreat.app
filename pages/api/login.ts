// pages/api/login.ts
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

  if (req.method === 'POST') {
    const { username, password } = req.body;

    // Log the request method and body
    logger.info(`Request method: ${req.method}`);
    logger.info(`Request body: ${JSON.stringify(req.body)}`);

    // Get the 'myUsers' collection
    const collection = db.collection('myUsers');

    // Find the user with the given username
    const user = await collection.findOne({ name: username });

    // Check the password
    if (user && user.pass === password) {
      res.status(200).json({ status: 'Logged in', username });

      // Log the response status
      logger.info(`Response status: 200, Logged in`);
    } else {
      res.status(401).json({ status: 'Invalid credentials' });

      // Log the response status
      logger.error(`Response status: 401, Invalid credentials`);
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