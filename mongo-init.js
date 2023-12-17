// Connect to the admin database
var admin = db.getSiblingDB('admin');

// Authenticate as the root user
admin.auth('root', '123');

// Create the 'users' database
var usersDb = db.getSiblingDB('users');

// Create a user for the 'users' database
usersDb.createUser({
  user: 'admin',
  pwd: 'admin',
  roles: [{ role: 'readWrite', db: 'users' }]
});

// Authenticate as the new user
usersDb.auth('admin', 'admin');

// Create the 'myUsers' collection
var myUsers = usersDb.getCollection('myUsers');

// Add documents to the 'myUsers' collection
myUsers.insertMany([
  { name: 'admin', pass: 'admin', email: 'admin@example.com' },
  { name: 'sepehr', pass: '123', email: 'sepehr@example.com' }
]);