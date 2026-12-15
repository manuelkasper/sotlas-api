const MongoClient = require('mongodb').MongoClient;
const config = require('./config');

let db = null
let client = new MongoClient(config.mongodb.url)
const connectPromise = client.connect().then(() => {
  db = client.db(config.mongodb.dbName)
})

connectPromise.catch(err => {
  console.error(err)
  process.exit(1)
})

exports.getDb = function() {
	return db
}

exports.waitDb = function(callback) {
  connectPromise.then(callback)
}

exports.closeDb = function() {
  if (client) {
    client.close()
  }
}
