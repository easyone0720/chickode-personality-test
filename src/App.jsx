import { useState, useEffect } from "react";
import { questions } from "./questions";
import { results } from "./results";
import * as Icons from "lucide-react";

// Dynamic icon resolver helper
const getIconComponent = (iconName) => {
  const IconComponent = Icons[iconName];
  if (!IconComponent) return <Icons.Code size={20} />;
  return <IconComponent size={20} />;
};

// Image fallback mapping for missing quota assets
const getImageWithFallback = (imagePath) => {
  // Available images in public/assets:
  // chick_main, chick_q6, chick_q7, chick_q8, chick_q10, chick_question_default
  // lpsd, lpsm, lpnd, lpnm, lhsd, lhsm, lhnd, lhnm, rpsd, rpsm, rpnd
  const filename = imagePath.split("/").pop(); // e.g. chick_result_rhnm.png
  const key = filename.replace("chick_result_", "").replace(".png", "");

  const availableKeys = [
    "lpsd", "lpsm", "lpnd", "lpnm", 
    "lhsd", "lhsm", "lhnd", "lhnm", 
    "rpsd", "rpsm", "rpnd"
  ];

  if (availableKeys.includes(key)) {
    return imagePath; // Return original if generated
  }

  // Fallback map to closest available generated equivalents
  const fallbackMap = {
    rpnm: "/assets/chick_result_lpnm.png",
    rhsd: "/assets/chick_result_lhsd.png",
    rhsm: "/assets/chick_result_lhsm.png",
    rhnd: "/assets/chick_result_lhnd.png",
    rhnm: "/assets/chick_main.png" // Fallback to gorgeous main cover chick
  };

  return fallbackMap[key] || "/assets/chick_main.png";
};

export default function App() {
  const [step, setStep] = useState("intro"); // intro, quiz, result
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [resultKey, setResultKey] = useState("LPSD");
  const [toast, setToast] = useState(null);

  // Trigger toast duration cleanup
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 2500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const handleStart = () => {
    setStep("quiz");
    setCurrentIdx(0);
    setAnswers([]);
  };

  const handleChoice = (val) => {
    const updatedAnswers = [...answers, val];
    setAnswers(updatedAnswers);

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      // Calculate and finalize results
      calculateResult(updatedAnswers);
    }
  };

  const calculateResult = (finalAnswers) => {
    // Evaluation mapping:
    // Q1, Q6 -> L vs R
    // Q2, Q5, Q10 -> P vs H
    // Q3, Q7 -> S vs N
    // Q4, Q8, Q9 -> D vs M
    
    // finalAnswers maps 1-to-1 to each question index:
    // idx 0 (Q1), idx 1 (Q2), idx 2 (Q3), idx 3 (Q4), idx 4 (Q5), 
    // idx 5 (Q6), idx 6 (Q7), idx 7 (Q8), idx 8 (Q9), idx 9 (Q10)

    let L_count = 0;
    let R_count = 0;
    let P_count = 0;
    let H_count = 0;
    let S_count = 0;
    let N_count = 0;
    let D_count = 0;
    let M_count = 0;

    // Q1 (idx 0), Q6 (idx 5)
    [0, 5].forEach((idx) => {
      if (finalAnswers[idx] === "L") L_count++;
      if (finalAnswers[idx] === "R") R_count++;
    });

    // Q2 (idx 1), Q5 (idx 4), Q10 (idx 9)
    [1, 4, 9].forEach((idx) => {
      if (finalAnswers[idx] === "P") P_count++;
      if (finalAnswers[idx] === "H") H_count++;
    });

    // Q3 (idx 2), Q7 (idx 6)
    [2, 6].forEach((idx) => {
      if (finalAnswers[idx] === "S") S_count++;
      if (finalAnswers[idx] === "N") N_count++;
    });

    // Q4 (idx 3), Q8 (idx 7), Q9 (idx 8)
    [3, 7, 8].forEach((idx) => {
      if (finalAnswers[idx] === "D") D_count++;
      if (finalAnswers[idx] === "M") M_count++;
    });

    const dim1 = L_count >= R_count ? "L" : "R";
    const dim2 = P_count >= H_count ? "P" : "H";
    const dim3 = S_count >= N_count ? "S" : "N";
    const dim4 = D_count >= M_count ? "D" : "M";

    const key = `${dim1}${dim2}${dim3}${dim4}`;
    setResultKey(key);
    setStep("result");
  };

  const handleShare = () => {
    const shareUrl = window.location.href;
    navigator.clipboard.writeText(shareUrl)
      .then(() => {
        setToast("📋 링크가 클립보드에 복사되었습니다!");
      })
      .catch(() => {
        setToast("❌ 링크 복사에 실패했습니다.");
      });
  };

  const handleReset = () => {
    setStep("intro");
    setCurrentIdx(0);
    setAnswers([]);
  };

  const currentQuestion = questions[currentIdx];
  const activeResult = results[resultKey] || results.LPSD;

  return (
    <div className="app-container">
      {/* Header (visible on quiz and results screens) */}
      <header className="app-header">
        <h1 className="header-title">CHICKODE</h1>
      </header>

      {/* Progress Bar (visible on quiz screen) */}
      {step === "quiz" && (
        <div className="progress-container">
          <div className="progress-bar-bg">
            <div 
              className="progress-bar-fill"
              style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
          <span className="progress-text">
            {currentIdx + 1}
            <span className="progress-text-total">/{questions.length}</span>
          </span>
        </div>
      )}

      {/* Main View Manager */}
      <main className="screen-wrapper">
        {step === "intro" && (
          <div className="intro-container">
            <div className="intro-top">
              <p className="intro-subtitle">나의 개발자 MBTI 분석</p>
              <h2 className="intro-title">CHICKODE 성향 테스트</h2>
            </div>
            
            <div className="intro-image-container">
              <img 
                src="/assets/chick_main.png" 
                alt="CHICKODE Coder Chick" 
                className="intro-image"
              />
            </div>

            <p className="intro-desc">
              귀여운 아기 병아리 캐릭터들과 함께 질문에 답하며,<br />
              내 코딩 스타일의 본질과 어울리는 개발 유형을 찾아보세요!
            </p>

            <button className="btn-primary" onClick={handleStart}>
              테스트 시작하기 <Icons.ArrowRight size={20} />
            </button>
          </div>
        )}

        {step === "quiz" && currentQuestion && (
          <div className="quiz-container">
            <h2 className="question-text">{currentQuestion.text}</h2>
            
            <div className="question-image-container">
              <img 
                src={currentQuestion.image} 
                alt="Question Illustration" 
                className="question-image"
              />
            </div>

            <div className="choices-container">
              {currentQuestion.choices.map((choice, i) => (
                <button 
                  key={choice.type}
                  className={`choice-btn ${i === 0 ? 'choice-btn-a' : 'choice-btn-b'}`}
                  onClick={() => handleChoice(choice.value)}
                >
                  <div className="choice-content">
                    <span className="choice-letter">({choice.type})</span>
                    <div className="choice-text-wrap">
                      <span className="choice-main-text">{choice.text}</span>
                      <span className="choice-subtext">({choice.subtext})</span>
                    </div>
                  </div>
                  <div className="choice-icon-bubble">
                    {getIconComponent(choice.icon)}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === "result" && activeResult && (
          <div className="result-container">
            <p className="result-header-label">결과 분석</p>
            
            <div className="result-ribbon">
              당신은 [{activeResult.title}] 병아리!
            </div>

            <h2 className="result-title">{activeResult.name}</h2>

            <div className="result-image-container">
              <img 
                src={getImageWithFallback(activeResult.image)} 
                alt={activeResult.name} 
                className="result-image"
              />
            </div>

            <div className="result-tags">
              {activeResult.tags.map((tag) => (
                <span key={tag} className="result-tag">{tag}</span>
              ))}
            </div>

            <div className="result-desc-card">
              {activeResult.description}
            </div>

            <div className="result-actions">
              <button className="btn-share" onClick={handleShare}>
                결과 공유하고 친구랑 비교하기 <Icons.Share2 size={18} />
              </button>
              <button className="btn-action" onClick={handleReset}>
                맞춤형 학습 다시하기 <Icons.RotateCcw size={18} />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Copy notification toast */}
      {toast && (
        <div className="toast-msg">
          {toast}
        </div>
      )}
    </div>
  );
}
