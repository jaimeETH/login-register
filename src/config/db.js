const serverlessMysql = require("serverless-mysql");

const db = serverlessMysql({
  config: {
    host: "localhost",
    database: "jaime_db",
    user: "root",
    password: "",
    port: 3306,
  },
});

module.exports = db;
