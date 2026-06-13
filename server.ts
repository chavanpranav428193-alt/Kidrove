import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middlewares to parse request bodies
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // File path for persistent enquiry storage
  const ENQUIRIES_FILE = path.join(process.cwd(), "enquiries.json");

  // Endpoint to handle enquiries
  app.post("/api/enquiry", async (req, res) => {
    try {
      const { name, email, phone } = req.body;

      // Basic backend validation
      const errors: string[] = [];
      if (!name || typeof name !== "string" || name.trim() === "") {
        errors.push("Full Name is required.");
      }
      if (!email || typeof email !== "string" || !email.includes("@")) {
        errors.push("A valid email address is required.");
      }
      if (!phone || typeof phone !== "string" || phone.trim() === "") {
        errors.push("Phone Number is required.");
      }

      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: "Please fill in all required fields properly.",
          errors,
        });
      }

      // Prepping user data
      const newEnquiry = {
        id: "enq_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        submittedAt: new Date().toISOString(),
      };

      // Reading existing enquiries from disk or creating empty array
      let enquiries = [];
      if (fs.existsSync(ENQUIRIES_FILE)) {
        try {
          const fileData = fs.readFileSync(ENQUIRIES_FILE, "utf-8");
          enquiries = JSON.parse(fileData);
        } catch (e) {
          console.error("Error reading enquiries file, resetting:", e);
        }
      }

      enquiries.push(newEnquiry);

      // Writing back to file
      fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(enquiries, null, 2), "utf-8");

      console.log("New enquiry saved:", newEnquiry);

      return res.status(200).json({
        success: true,
        message: "Enquiry submitted successfully! We will contact you soon.",
        data: {
          id: newEnquiry.id,
          name: newEnquiry.name,
        },
      });
    } catch (error) {
      console.error("Error handling enquiry submission:", error);
      return res.status(500).json({
        success: false,
        message: "Server received the request but failed to process it.",
      });
    }
  });

  // Optional endpoint to retrieve count of enquiries (to show enrollment social proof dynamically if needed)
  app.get("/api/stats", (req, res) => {
    let count = 42; // default dynamic starting point
    if (fs.existsSync(ENQUIRIES_FILE)) {
      try {
        const fileData = fs.readFileSync(ENQUIRIES_FILE, "utf-8");
        const enquiries = JSON.parse(fileData);
        count += enquiries.length;
      } catch (e) {
        // use default
      }
    }
    res.json({ count });
  });

  // Vite integration middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Server] Kidrove Backend listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
