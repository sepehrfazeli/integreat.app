// mongo-init.js 

// This script is executed when the MongoDB container is started

// Connect to the admin database
var admin = db.getSiblingDB('admin');

// Authenticate as the root user
admin.auth('root', '123');

// Create the 'app_db' database
var usersDb = db.getSiblingDB('app_db');

// Create a user for the 'app_db' database
usersDb.createUser({
  user: 'admin',
  pwd: 'admin',
  roles: [{ role: 'readWrite', db: 'app_db' }]
});

// Authenticate as the new user
usersDb.auth('admin', 'admin');

// Create the 'myUsers' collection
var myUsers = usersDb.getCollection('myUsers');

// Add documents to the 'myUsers' collection
myUsers.insertMany([
  { name: 'admin', pass: 'admin', email: 'admin@example.com' }
]);

/*
// Create the 'myUsers' collection
var myCards = usersDb.getCollection('myCards');

// Add documents to the 'myCards' collection
myCards.insertMany(cards);

const cards = [
  {
    name: 'Welcome',
    content: {
      paragraphs: ['Welcome paragraph 1', 'Welcome paragraph 2'],
      images: ['/Welcome.png'],
      links: ['https://welcome-link.com'],
    },
  },
  // Add more cards here
];*/