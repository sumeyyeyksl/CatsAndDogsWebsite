const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql");

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(express.static("public")); // public klasöründeki HTML dosyasını sunacak

// Veritabanı bağlantısı
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "ms0y12y0&+A3M", // şifren varsa yaz
  database: "mesaj_veritabani"
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL bağlantısı başarılı!");
});

// Mesaj gönderme
app.post("/gonder", (req, res) => {
  const { isim, mesaj } = req.body;
  const sql = "INSERT INTO mesajlar (isim, mesaj) VALUES (?, ?)";
  db.query(sql, [isim, mesaj], (err, result) => {
    if (err) throw err;
    res.send("Mesaj başarıyla kaydedildi.");
  });
});

app.listen(port, () => {
  console.log(`Sunucu http://localhost:${port} adresinde çalışıyor`);
});
