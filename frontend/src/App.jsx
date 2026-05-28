import { useState } from "react";
import "./App.css";

function App() {
  const [step, setStep] = useState(1);

  const [resume, setResume] = useState({
    age: "",
    education: "",
    major: "",
    skills: "",
    experienceYears: "",
    certificates: "",
    languages: "",
    experienceDescription: "",
    selfIntroduction: "",
  });

  const [job, setJob] = useState({
    title: "",
    category: "",
    description: "",
    experienceRequirement: "",
    educationRequirement: "",
    majorRequirement: "",
    skillRequirement: "",
    certificateRequirement: "",
    languageRequirement: "",
    travelRequirement: "",
  });

  const [result, setResult] = useState(null);

  const handleResumeChange = (e) => {
    setResume({ ...resume, [e.target.name]: e.target.value });
  };

  const handleJobChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const handleAnalyze = async () => {
    try {
      const response = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ resume, job }),
      });

      const data = await response.json();

      console.log("後端回傳資料：", data);

      setResult(data);
      setStep(3);
    } catch (error) {
      console.error(error);
      alert("連線後端失敗，請確認 backend 有沒有 npm run dev");
    }
  };

  return (
    <div className="container">
      <h1>Offer-Navigator</h1>
      <p>智慧履歷與職缺匹配分析系統</p>

      <div className="steps">
        <div className={step === 1 ? "step active" : "step"}>1 履歷資料</div>
        <div className={step === 2 ? "step active" : "step"}>2 職缺資料</div>
        <div className={step === 3 ? "step active" : "step"}>3 分析結果</div>
      </div>

      {step === 1 && (
        <div className="form-card single">
          <h2>使用者履歷表單</h2>

          <label>年齡</label>
          <input name="age" value={resume.age} onChange={handleResumeChange} />

          <label>學歷</label>
          <input name="education" value={resume.education} onChange={handleResumeChange} />

          <label>科系</label>
          <input name="major" value={resume.major} onChange={handleResumeChange} />

          <label>技能列表</label>
          <textarea name="skills" value={resume.skills} onChange={handleResumeChange} />

          <label>工作經驗年數</label>
          <input
            name="experienceYears"
            value={resume.experienceYears}
            onChange={handleResumeChange}
          />

          <label>證照</label>
          <textarea
            name="certificates"
            value={resume.certificates}
            onChange={handleResumeChange}
          />

          <label>語文能力</label>
          <textarea name="languages" value={resume.languages} onChange={handleResumeChange} />

          <label>專案 / 工作經驗描述</label>
          <textarea
            name="experienceDescription"
            value={resume.experienceDescription}
            onChange={handleResumeChange}
          />

          <label>自我介紹</label>
          <textarea
            name="selfIntroduction"
            value={resume.selfIntroduction}
            onChange={handleResumeChange}
          />

          <button onClick={() => setStep(2)}>下一步：填寫職缺</button>
        </div>
      )}

      {step === 2 && (
        <div className="form-card single">
          <h2>職缺表單</h2>

          <label>職位名稱</label>
          <input name="title" value={job.title} onChange={handleJobChange} />

          <label>職務類別</label>
          <input name="category" value={job.category} onChange={handleJobChange} />

          <label>工作內容</label>
          <textarea name="description" value={job.description} onChange={handleJobChange} />

          <label>經驗要求</label>
          <input
            name="experienceRequirement"
            value={job.experienceRequirement}
            onChange={handleJobChange}
          />

          <label>學歷要求</label>
          <input
            name="educationRequirement"
            value={job.educationRequirement}
            onChange={handleJobChange}
          />

          <label>科系要求</label>
          <input
            name="majorRequirement"
            value={job.majorRequirement}
            onChange={handleJobChange}
          />

          <label>技能要求</label>
          <textarea
            name="skillRequirement"
            value={job.skillRequirement}
            onChange={handleJobChange}
          />

          <label>證照要求</label>
          <textarea
            name="certificateRequirement"
            value={job.certificateRequirement}
            onChange={handleJobChange}
          />

          <label>語文要求</label>
          <textarea
            name="languageRequirement"
            value={job.languageRequirement}
            onChange={handleJobChange}
          />

          <label>是否需出差</label>
          <input
            name="travelRequirement"
            value={job.travelRequirement}
            onChange={handleJobChange}
            placeholder="例如：Yes / No / Occasionally"
          />

          <div className="button-row">
            <button className="secondary" onClick={() => setStep(1)}>
              上一步
            </button>
            <button onClick={handleAnalyze}>開始分析</button>
          </div>
        </div>
      )}

      {step === 3 && result && (
        <div className="result-section">
          <h2>分析結果</h2>

          <h3>Match Score</h3>
          <p>{result.matchScore}</p>

          <h3>缺失條件</h3>
          <ul>
            {result.missingRequirements?.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3>影響因子</h3>
          <ul>
            {result.impactFactors?.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3>履歷優化建議</h3>
          <p>{result.suggestions}</p>

          <div className="button-row">
            <button className="secondary" onClick={() => setStep(2)}>
              回到職缺
            </button>
            <button onClick={() => setStep(1)}>重新填寫履歷</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;