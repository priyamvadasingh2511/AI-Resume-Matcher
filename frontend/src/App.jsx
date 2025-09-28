import { useState } from 'react';
import './App.css';

function App() {
  const [resumeText, setResumeText] = useState("");
  const [jdText, setJdText] = useState("");
  const [result, setResult] = useState("");
  const [step, setStep] = useState(1);
  const [resumeFile, setResumeFile] = useState(null);

  const handleCompare = async () => {
    try {

      if((!resumeFile && !resumeText) || !jdText)
        {
          alert("Please provide both resume (file ot text) and job description.");
          return;
        }
      const formData = new FormData();
      if(resumeFile) formData.append("resume", resumeFile);
      if (resumeText) formData.append("resumeText", resumeText);
      formData.append("jdText", jdText);

      const response = await fetch("http://localhost:5000/compare", {
        method: "POST",
        body: formData 
      });

      const data = await response.json();
      if (data.result) {
        setResult(data.result);
      } else if (data.error) {
        setResult(`⚠️ Error: ${data.error}\nHint: ${data.hint || ""}`);
      } else {
        setResult("Unexpected response from server.");
      }
    } catch (error) {
      console.error("Error:", error);
      setResult("Something went wrong. Please try again.");
    }
  };
  // Navigation between steps
  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  return (
    <div>
      <h1>AI Resume Matcher</h1>
      <p className="description">
        Enter/upload your resume and job description below to compare them and get tailored feedback.
      </p>

      {/* Step 1: Enter Resume */}
      {step === 1 && (
        <div className="step-container">
         
          <textarea
            rows="6"
            value={resumeText}
            onChange={(e) => {
              setResumeText(e.target.value);
              if(e.target.value.trim()){
              setResumeFile(null);
              } //Clear file if text is entered
            }}
            placeholder="Enter your resume details here..."
            disabled = {!!resumeFile} // disable if file is uploaded
          />
              <p style={{ margin: "10px 0", fontWeight: "bold" }}>OR</p>

          <input
            id="resume-Upload"
            type="file"
            accept='.pdf,.txt,.doc,.docx'
            style={{display: "none"}}
            onChange={(e) => {
              setResumeFile(e.target.files[0]);
              setResumeText(""); //Clear text if file is uploaded
            }}
            disabled = {!!resumeText}// disable if text is entered 
          />
          <button 
            onClick={() => document.getElementById('resume-Upload').click()}
            disabled = {!!resumeText}
            >
            Upload Resume
          </button>
          {/*Show selected file name*/}
          {resumeFile && <p>📄 {resumeFile.name}</p>}
          
          <div className="button-container">
            <button onClick={nextStep} disabled = {!resumeFile && !resumeText}>
              Next</button>
          </div>
        </div>
      )}

      {/* Step 2: Enter Job Description */}
      {step === 2 && (
        <div className="step-container">
          <textarea
            rows="6"
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            placeholder="Enter the job description here..."
          />
          <div className="button-container">
            <button onClick={prevStep}>Back</button>
            <button onClick={() => { handleCompare(); 
            nextStep();
            }}>
            Compare
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Show Results */}
      {step === 3 && (
        <div className="step-container">
          <p>{result || "Comparing your resume with the job description..."}</p>
          <div className="button-container">
            <button onClick={prevStep}>Back</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
