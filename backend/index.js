const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

/* Test API */
app.get("/", (req, res) => {
res.send("Backend running successfully");
});

/* ================= MIDDLEWARE ================= */

function checkAdmin(req,res,next){
 if(req.body.role !== "admin"){
  return res.status(403).send("Access denied");
 }
 next();
}

app.get("/admin-data", checkAdmin, async(req,res)=>{
 try {
  const docs = await pool.query(
   "SELECT * FROM document_requests"
  );
  res.json(docs.rows);
 } catch (err) {
  res.status(500).send("Error");
 }
});

/* ================= USERS ================= */

app.get("/users", async (req,res)=>{
try{
const result = await pool.query("SELECT * FROM users");
res.json(result.rows);
}catch(err){
console.error(err);
res.status(500).json({error:"Error fetching users"});
}
});

app.post("/users", async (req,res)=>{
 try {
  const { name, email, password } = req.body;
  const role = "user"; // default role 
  const result = await pool.query(
   "INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *",
   [name, email, password, role]
  );
  res.json(result.rows[0]);
 } catch (err) {
  console.error(err);
  res.status(500).json({error: "Server Error"});
 }
});

app.post("/login", async (req, res) => {
 try {
  const { email, password } = req.body;
  const result = await pool.query("SELECT * FROM users WHERE email=$1 AND password=$2", [email, password]);

  if(result.rows.length === 0){
   return res.status(401).json({error: "Invalid Credentials"});
  }

  res.json(result.rows[0]);
 } catch (err) {
  console.error(err);
  res.status(500).json({error: "Server Error"});
 }
});

/* ================= DOCUMENT REQUEST ================= */

app.post("/documents", async (req,res)=>{

try{

const {document_type,name,email} = req.body;

const newDoc = await pool.query(
  "INSERT INTO document_requests (document_type,name,email) VALUES ($1,$2,$3) RETURNING *",
  [document_type,name,email]
);

res.json(newDoc.rows[0]);

}catch(err){
console.error(err);
res.status(500).json({error:"Error submitting document request"});
}

});

app.get("/documents", async (req,res)=>{

try{

const result = await pool.query(
  "SELECT * FROM document_requests ORDER BY created_at DESC"
);

res.json(result.rows);

}catch(err){
console.error(err);
res.status(500).json({error:"Error fetching documents"});
}

});

app.put("/documents/:id", async (req, res) => {
 try {
  const { id } = req.params;
  const { status } = req.body;

  const result = await pool.query(
   "UPDATE document_requests SET status=$1 WHERE id=$2 RETURNING *",
   [status,id]
  );

  res.json(result.rows[0]);
 } catch (err) {
  console.error(err.message);
  res.status(500).send("Server Error");
 }
});

/* ================= EVENTS ================= */

app.get("/events", async (req,res)=>{

try{

const result = await pool.query("SELECT * FROM events");

res.json(result.rows);

}catch(err){
console.error(err);
res.status(500).json({error:"Error fetching events"});
}

});

app.post("/events", async (req,res)=>{

try{

const {title,event_date,description} = req.body;

const result = await pool.query(
  "INSERT INTO events(title,event_date,description) VALUES($1,$2,$3) RETURNING *",
  [title,event_date,description]
);

res.json(result.rows[0]);

}catch(err){
console.error(err);
res.status(500).json({error:"Error creating event"});
}

});

app.delete("/events/:id", async (req,res)=>{
 try {
  const { id } = req.params;
  await pool.query("DELETE FROM events WHERE id=$1", [id]);
  res.json("Event deleted");
 } catch(err) {
  console.error(err);
  res.status(500).json({error:"Error deleting event"});
 }
});

/* ================= NOTICES ================= */

app.get("/notices", async (req,res)=>{

try{

const result = await pool.query("SELECT * FROM notices");

res.json(result.rows);

}catch(err){
console.error(err);
res.status(500).json({error:"Error fetching notices"});
}

});

app.post("/notices", async (req,res)=>{

try{

const {title,description} = req.body;

const result = await pool.query(
  "INSERT INTO notices(title,description) VALUES($1,$2) RETURNING *",
  [title,description]
);

res.json(result.rows[0]);

}catch(err){
console.error(err);
res.status(500).json({error:"Error creating notice"});
}

});

app.delete("/notices/:id", async (req,res)=>{
 try {
  const { id } = req.params;
  await pool.query("DELETE FROM notices WHERE id=$1", [id]);
  res.json("Notice deleted");
 } catch(err) {
  console.error(err);
  res.status(500).json({error:"Error deleting notice"});
 }
});

/* ================= CONTACT ================= */

app.post("/contact", async (req,res)=>{

try{

const {name,email,message} = req.body;

const result = await pool.query(
  "INSERT INTO contact_messages(name,email,message) VALUES($1,$2,$3) RETURNING *",
  [name,email,message]
);

res.json(result.rows[0]);

}catch(err){
console.error(err);
res.status(500).json({error:"Error sending message"});
}

});

app.get("/contact", async (req,res)=>{

try{

const result = await pool.query("SELECT * FROM contact_messages");

res.json(result.rows);

}catch(err){
console.error(err);
res.status(500).json({error:"Error fetching messages"});
}

});

/* ================= COMPLAINTS ================= */

app.post("/complaints", async (req, res) => {
 try {
  const { user_id, name, subject, complaint } = req.body;

  const newComplaint = await pool.query(
   `INSERT INTO complaints 
   (user_id,name,subject,complaint)
   VALUES ($1,$2,$3,$4)
   RETURNING *`,
   [user_id,name,subject,complaint]
  );

  res.json(newComplaint.rows[0]);
 } catch(err){
  console.error(err.message);
  res.status(500).send("Server Error");
 }
});

app.get("/complaints", async (req,res)=>{
 try{
  const complaints = await pool.query(
   "SELECT * FROM complaints ORDER BY created_at DESC"
  );
  res.json(complaints.rows);
 }catch(err){
  console.error(err.message);
  res.status(500).send("Server Error");
 }
});

app.put("/complaints/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status, resolution } = req.body;

    const allowedStatus = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED", "Pending", "Approved", "Rejected"];
    if (status && !allowedStatus.includes(status)) {
      return res.status(400).json({ error: "Invalid status value" });
    }

    const fields = [];
    const values = [];
    let idx = 1;

    if (status) {
      fields.push(`status=$${idx++}`);
      values.push(status);
    }

    if (resolution !== undefined) {
      fields.push(`resolution=$${idx++}`);
      values.push(resolution);
    }

    if (fields.length === 0) {
      return res.status(400).json({ error: "No fields provided" });
    }

    values.push(id);

    const result = await pool.query(
      `UPDATE complaints SET ${fields.join(", ")} WHERE id=$${idx} RETURNING *`,
      values
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Complaint not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

/* ================= STATS ================= */

app.get("/stats", async (req,res)=>{
 try{
  const users = await pool.query("SELECT COUNT(*) FROM users");
  const documents = await pool.query("SELECT COUNT(*) FROM document_requests");
  const complaints = await pool.query("SELECT COUNT(*) FROM complaints");
  const notices = await pool.query("SELECT COUNT(*) FROM notices");
  const events = await pool.query("SELECT COUNT(*) FROM events");

  res.json({
   users: users.rows[0].count,
   documents: documents.rows[0].count,
   complaints: complaints.rows[0].count,
   notices: notices.rows[0].count,
   events: events.rows[0].count
  });
 }catch(err){
  console.error(err);
  res.status(500).json({error:"Error fetching stats"});
 }
});

/* ================= SERVER ================= */

app.listen(5000, ()=>{
console.log("Server running on port 5000");
});
