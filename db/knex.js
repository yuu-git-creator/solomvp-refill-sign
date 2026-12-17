const knex = require("knex");
const config = require("../knexfile");

//  今の環境（development か production）を決める
const environment = process.env.NODE_ENV || "development";

//  knexfile の中から、今の環境用の設定だけを取り出す
const dbConfig = config[environment];

//  その設定を使って、DBとの接続（db）を作る
const db = knex(dbConfig);

//  作った接続を他のファイル（server.jsなど）で使えるように渡す
module.exports = db;
