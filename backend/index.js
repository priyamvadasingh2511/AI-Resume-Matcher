//imports and basic app setup

const express = require("express");
const cors = require("cors");
require("dotenv").config(); // loads variables from .env into process.env
const { OpenAI } = require("openai");
const multer = require("multer")
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");
const WordExtractor = require("word-extractor");

//app instance and middleware

const app = express();
app.use(cors());
app.use(express.json()); // allow parsing JSON bodies from frontend

const apikey = process.env.OPENAI_API_KEY || null;
let openai = null;

if(apikey)
    openai = new OpenAI({ apiKey: apikey });

// Configure multer for file uploads
const upload = multer({ storage: multer.memoryStorage() });


// health check
app.get("/", (req, res) => res.send("Resume Matcher backend is running"));
// utility function to extract text from uploaded file
async function extractTextFromFile(file) {
  const { originalname, mimetype, buffer } = file;

  if (mimetype === "application/pdf") {
    const data = await pdfParse(buffer);
    return data.text;
  } else if (mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
    // DOCX
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  } else if (mimetype === "application/msword") {
    // DOC
    const extractor = new WordExtractor();
    const doc = await extractor.extract(buffer);
    return doc.getBody();
  } else if (mimetype.startsWith("text/")) {
    return buffer.toString("utf-8");
  } else {
    throw new Error("Unsupported file type. Upload PDF, DOCX, DOC, or TXT only.");
  }
}  
// compare route (skeleton)
app.post("/compare", upload.single("resume") , async (req, res) => {
  const {  jdText = "" , resumeText: resumeTextFromBody = ""} = req.body;
  const resumeFile = req.file;


  if ((!resumeFile && !resumeTextFromBody)|| !jdText) {
    return res.status(400).json({ error: "Please send both resume (file or text) and jdText." });
  }
  //Convert resumeFile to string
  let resumeText = resumeTextFromBody;
  if(resumeFile) {
   resumeText =  await extractTextFromFile(resumeFile);
  }
  //To see the content in the backend console
console.log("Resume text extracted from file:\n", resumeText);

  // For local testing, if no API key is set, return a mock response
  if (!openai) {
    const mock = `Match percentage: 62%
Missing skills: Docker, React, Unit Testing
Suggestions:
1) Add a short project bullet describing a React + Docker project.
2) List specific frameworks/tools (e.g., Redux, Jest).
3) Add metrics (e.g., "reduced load time by 30%").

(Note: OPENAI_API_KEY not set locally; this is a mock response.)`;
    return res.json({ result: mock });
  }

// Build the prompt we will send to the model
const prompt = `
You are a helpful assistant that compares a candidate resume with a job description.
Return a short, structured analysis that includes:
- Match percentage (0-100)
- Missing skills (comma separated)
- 3 short suggestions to improve the resume

Respond only in plain text.

Resume:
${resumeText}

Job Description:
${jdText}
`;


try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 500, //maximum 350 words will be retured as output
      temperature: 0.0, //response needs to be deterministic and not creative
    });

    const content = response.choices?.[0]?.message?.content || "No response from model.";
    return res.json({ result: content });
  } catch (err) {
    console.error("OpenAI error:", err);

    if (err.code === 401) {
      // API key missing or invalid
      return res.status(500).json({
        error: "OpenAI API key is missing or invalid",
        hint: "Make sure to set your OPENAI_API_KEY in the environment variables."
      });
    }
    // API key exists but failed → return proper error
    return res.status(500).json({
      error: "OpenAI request failed",
      details: err.message,
      hint: "Check if your OPENAI_API_KEY is valid and billing is active."
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));





