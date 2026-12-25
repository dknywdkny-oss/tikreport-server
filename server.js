const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const jobs = [];

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "TikReport server is running" });
});

app.post("/api/report", (req, res) => {
  const { type, link, count, notes } = req.body || {};

  if (!link) {
    return res.status(400).json({ error: "الرابط مطلوب" });
  }

  const job = {
    id: "job_" + Date.now(),
    type: type || "",
    link: link,
    count: Number(count) || 1,
    notes: notes || "",
    status: "received",
    createdAt: new Date().toISOString()
  };

  jobs.push(job);
  console.log("استلمت بلاغ:", job);

  res.json({ jobId: job.id, status: "received" });
});

app.get("/api/jobs", (req, res) => {
  res.json({ total: jobs.length, jobs: jobs });
});

app.get("/api/status/:id", (req, res) => {
  const job = jobs.find(j => j.id === req.params.id);
  if (!job) return res.status(404).json({ error: "not found" });
  res.json(job);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
