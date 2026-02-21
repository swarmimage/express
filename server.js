const express = require("express");
const app = express();

let users = ["Ali", "Vali", "Abbos"];

app.use(express.urlencoded({ extended: true }));

app.get("/users", (req, res) => {
  const ok = req.query.ok === "1";

  const list = users.map((u) => `<li>${u}</li>`).join("");

  res.send(`
    <h1>Users</h1>

    <button onclick="location.reload()">Reload</button>

    <ul>${list}</ul>

    ${ok ? "<p>✅ Qo'shildi</p>" : ""}

    <form method="POST" action="/users">
      <input name="name" placeholder="name" />
      <button type="submit">Add</button>
    </form>
  `);
});

app.post("/users", (req, res) => {
  const name = (req.body.name || "").trim();

  if (!name) return res.status(400).send("Name required");
  if (name.length < 3) return res.status(400).send("Min 3 chars");
  if (users.includes(name)) return res.status(400).send("Already exists");

  users.push(name);
  return res.redirect("/users?ok=1");
});

app.listen(3000, () => console.log("http://localhost:3000/users"));