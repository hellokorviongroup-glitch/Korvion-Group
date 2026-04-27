import express from "express";
import { createServer as createViteServer } from "vite";
import { google } from "googleapis";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to parse JSON bodies
  app.use(express.json());

  // API Route to submit applications to Google Sheets
  app.post("/api/applications", async (req, res) => {
    try {
      const { 
        type, fullName, email, niche, link, followers, country, 
        budgetOrCollab, message 
      } = req.body;

      const clientEmail = process.env.GOOGLE_SHEETS_CLIENT_EMAIL;
      const privateKey = process.env.GOOGLE_SHEETS_PRIVATE_KEY?.replace(/\\n/g, '\n');
      const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;

      if (!clientEmail || !privateKey || !spreadsheetId) {
        return res.status(500).json({ 
          error: "Google Sheets integration is not configured. Missing environment variables." 
        });
      }

      const auth = new google.auth.GoogleAuth({
        credentials: {
          client_email: clientEmail,
          private_key: privateKey,
        },
        scopes: ["https://www.googleapis.com/auth/spreadsheets"],
      });

      const sheets = google.sheets({ version: "v4", auth });
      const timestamp = new Date().toISOString();

      // Check for duplicates
      try {
        const response = await sheets.spreadsheets.values.get({
          spreadsheetId,
          range: "Sheet1!A:K",
        });

        const rows = response.data.values;
        if (rows && rows.length > 0) {
          const isDuplicate = rows.some(row => {
            // Email is in the 4th column (index 3), Link is in the 6th col (index 5)
            const rowEmail = row[3] || '';
            const rowLink = row[5] || '';
            
            return (
              (email && rowEmail.toLowerCase() === email.toLowerCase()) || 
              (link && rowLink.toLowerCase() === link.toLowerCase())
            );
          });

          if (isDuplicate) {
            return res.status(400).json({ error: "An application with this email or link already exists." });
          }
        }
      } catch (err: any) {
        // If the sheet is completely empty or it doesn't exist, it might throw an error. 
        // We can safely ignore it and proceed.
        console.log("Checking duplicates failed (could be empty sheet):", err.message);
      }

      // Ensure the sheet exists or maybe we just append.
      // Append to the first sheet by default (usually "Sheet1").
      // If the user wants a specific range, we can use "Sheet1!A:K".
      await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: "Sheet1!A:K",
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [
            [
              timestamp,     // Date & Time
              type,          // Type (Brand/Creator)
              fullName,      // Name
              email,         // Email
              niche,         // Niche/Category
              link,          // Link (Website or Social Handle)
              followers,     // Followers Count
              country,       // Country
              budgetOrCollab,// Budget / Collab type
              message        // Message/Notes
            ],
          ],
        },
      });

      res.status(200).json({ success: true, message: "Application submitted successfully." });
    } catch (error) {
      console.error("Google Sheets API Error:", error);
      res.status(500).json({ error: "Failed to submit application. Please try again." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
