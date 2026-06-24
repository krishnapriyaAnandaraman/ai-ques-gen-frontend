import React, { useState } from "react";
import { fetchAnalyzeDescQueAIFn } from "../../services/question.service";
import styles from "./question.module.scss";

const JobDescriptionInput = () => {
  const [jobDescription, setJobDescription] = useState("");
  const [response, setResponse] = useState("");

  const handleSubmit = async () => {
    const data = await fetchAnalyzeDescQueAIFn({
      hrsJobDesc: jobDescription,
    });

    setResponse(JSON.stringify(data, null, 2));
  };

  return (
    <div className={styles.container}>
      <h1>AI Interview Questions Generator</h1>

      <textarea
        rows={10}
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
        placeholder="Enter Job Description"
      />

      <br />

      <button onClick={handleSubmit}>
        Generate Questions
      </button>

      <pre>{response}</pre>
    </div>
  );
};

export default JobDescriptionInput;