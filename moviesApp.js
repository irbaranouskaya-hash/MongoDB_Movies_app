// --------- CRUD operaions ------------------

// 1. Create database

use moviedb

// 2. insert documents

db.movies.insertMany([{title: "Fight Club", writer: "Chuck Palahniuk", year: 1999, actors: ["Brad Pitt", "Edward Norton"]}, {title: "Pulp Fiction", writer: "Quentin Tarantino", year: 1994, actors: ["John Travolta", "Uma Thurman"]}, {title: "The Hobbit: An Unexpected Journey", writer: "J.R.R. Tolkein", year: 2012, franchise: "The Hobbit"}, {title: "The Hobbit: The Battle of the Five Armies", writer: "J.R.R. Tolkein", year: 2012, franchise: "The Hobbit", synopsis: "Bilbo and Company are forced to engage in a war against an array of combatants and keep the Lonely Mountain from falling into the hands of a rising darkness."}])

// 3. Get all documents from movie collection

db.movies.find({})

// 4. Get all documents with writer set to "Quentin Tarantino".

db.movies.find({writer: "Quentin Tarantino"})

// 5. Get all documents where actors include "Brad Pitt".

db.movies.find({actors: "Brad Pitt"})

// 6. Add a synopsis to "The Hobbit: An Unexpected Journey"

db.movies.updateOne({title: "The Hobbit: An Unexpected Journey"}, {$set: {synopsis: "A reluctant hobbit, Bilbo Baggins, sets out to the Lonely Mountain with a spirited group of dwarves to reclaim their mountain home - and the gold within it - from the dragon Smaug."}})

// 7. Add an actor named "Samuel L. Jackson" to the movie "Pulp Fiction".

db.movies.updateOne({title: "Pulp Fiction"}, {$push: {actors: "Samuel L.Jackson"}})

// 8. Find all movies that have a synopsis that contains the word "dwarves" or "engage"

db.movies.find({synopsis: { $regex: 'angage | dwarves' }})

// 9. Delete the movie "Fight Club"

db.movies.deleteOne({title: 'Fight Club'})


// -------------- Data Modeling ------------------

// 1. Create 'users collection and add some data (e.g. name).

db.users.insertMany([{name: "Samuel L. Jackson"}, {name: "John Travolta"}, {name: "Uma Thurman"}, {name: "Brad Pitt"}, {name: "Edward Norton"}, {name: "J.R.R. Tolkein"}])

// 2. Model One-to-One Relationships with Embedded Documents

db.users.updateMany({}, { $set: { address: { city: "New York City", street: "Main Street"}}})

// 3. Model One-to-Many Relationships with Embedded Documents

db.users.updateMany({}, [{ $set: { addresses: [ "$address", { city: "London", street: "City Road" } ] }}, {$unset: "address"} ])

// 4. Model One-to-Many Relationships with Document References

const address1 = db.addresses.insertOne({ city: "London", street: "City Road" })

const address2 = db.addresses.insertOne({ city: "New York City", street: "Main Street" })

db.users.updateMany({}, { $set: { addresses: [address1.insertedId, address2.insertedId] } } )


// --------------- Indexes ------------------

// 1. Create index for year field.

db.movies.createIndex({year: 1})

// 2. Chech your index.

db.movies.getIndexes()

// 3. Remove index for year field.

db.movies.dropIndex("year_1")


// --------------- Replication ------------------

// 1. Start a mongod instance.

mongod.exe --dbpath "D:\nodeJS training\mongoDB\data" --port 27017 --replSet rs0
mongosh --port 27017

// 2. Start another mongod instance

mongod.exe --dbpath "D:\nodeJS training\mongoDB\data-rs0-2" --port 27018 --replSet rs0
mongosh --port 27018

// 3. Start Replication.
// 4. Add a MongoDB instance to the Replica Set.

rs.initiate({ _id: "rs0", members: [ { _id: 0, host: "localhost:27017" }] })
rs.add("localhost:27018")

// 5. Check replica set status.

rs.status()

// 6. Check replication by inserting document to your primary instance.

// mongosh 27017:
use moviedb
db.movies.insertOne({title: "Fight Club", writer: "Chuck Palahniuk", year: 1999, actors: ["Brad Pitt", "Edward Norton"]})

// mongosh 27018:
use moviedb
db.movies.find({title: "Fight Club"})


// --------------- Backup and Restore ------------------

// 1. Backup your database using mongodump

mongodump --host localhost --port 27017 --db moviedb --out "D:\nodeJS training\mongoDB\mongodb-backups"

// 2. Restore database from your backup using mongorestore

mongorestore --host localhost --port 27017 --nsInclude="moviedb.*" --drop "D:\nodeJS training\mongoDB\mongodb-backups"


// --------------- GridFS ------------------

// 1. Upload example.txt from the local file system to GridFS.

mongofiles --port=27017 -d=moviedb put "D:\nodeJS training\nodejs tasks\example.txt"

// 2. Find your file in GridFS.

mongofiles --port=27017 -d=moviedb list

// 3. Download example.txt from GridFS to local file system

mongofiles --port=27017 -d=moviedb get "D:\nodeJS training\nodejs tasks\example.txt" --local "D:\nodeJS training\nodejs tasks\MongoDB Movies app\example.txt"

// Delete example.txt from GridFS

mongofiles --port=27017 -d=moviedb delete "D:\nodeJS training\nodejs tasks\example.txt"
