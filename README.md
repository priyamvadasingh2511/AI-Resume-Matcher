# AI Resume Matcher

AI Resume Matcher is a full-stack application that helps job seekers match their resumes against job descriptions using OpenAI’s LLMs. The app supports both **resume uploads (PDF, DOCX, TXT)** and **manual text input**, giving users flexibility in how they provide their information.

The backend extracts text from uploaded files, processes it, and interacts with OpenAI. The frontend provides a clean, intuitive UI for uploading or entering resumes and job descriptions.

---

## 🚀 Features

* Upload resume in **PDF, DOCX, or TXT** format
* Or directly enter resume text into a text area
* Enter **Job Description (JD)**
* Smart input handling → if text is entered, file upload is disabled (and vice versa)
* Extracts raw text from files using `pdf-parse` and `mammoth`
* Sends resume and JD text to OpenAI for matching insights

---

## 🛠️ Tech Stack

**Frontend**

* React + Vite
* Styled Components / CSS

**Backend**

* Node.js + Express
* `pdf-parse` and `mammoth` for text extraction
* OpenAI API integration

**Other**

* Multer for file uploads
* REST API architecture

---

## 📂 Project Structure

```
AI-Resume-Matcher/
│── backend/         # Node.js + Express backend
│── frontend/        # React frontend (Vite)
```

---

## ⚙️ Setup & Installation

1. Clone the repository

   ```bash
   git clone https://github.com/priyamvadasingh2511/AI-Resume-Matcher.git
   cd AI-Resume-Matcher
   ```

2. Install backend dependencies

   ```bash
   cd backend
   npm install
   ```

3. Install frontend dependencies

   ```bash
   cd ../frontend
   npm install
   ```

4. Add your **OpenAI API key** in the backend `.env` file

   ```
   OPENAI_API_KEY=your_api_key_here
   ```

5. Start the backend

   ```bash
   npm start
   ```

6. Start the frontend

   ```bash
   npm run dev
   ```

---

## 💡 Usage

1. Upload or paste your **resume**
2. Upload or paste the **job description**
3. Click **Comapre**
4. The app sends data to OpenAI and provides a **relevance analysis**

---

## 📌 Notes

* File uploads and text inputs are **mutually exclusive** to prevent conflicts
* Supports only **PDF, DOCX, and TXT** files for resumes
* The backend currently integrates with GPT-3.5 Turbo. It can be upgraded to GPT-4 or newer models by changing the model name in the OpenAI API call
* Mock response: If no OpenAI API key is provided, the app returns a sample response for testing. To get real resume analysis, add your OpenAI API key in the backend .env file

---

## 🎯 Future Enhancements

* Add UI to show match percentage
* Support multiple resumes and job descriptions
* Improve file parsing for complex PDF layouts

---

## 🤝 Contributing

Pull requests are welcome! Please open an issue first to discuss major changes.

---

