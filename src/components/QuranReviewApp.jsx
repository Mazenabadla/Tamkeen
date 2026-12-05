import React, { useState, useMemo } from "react";
// استدعاء قاعدة البيانات الخارجية المخزنة في ملف الـ JSON
import QURAN_MUTASHABIHAT_DATABASE from "./mutashabihat.json";

const getMushafPageImageUrl = (pageNumber) => {
  return `https://githubusercontent.com{pageNumber}.png`;
};

export default function QuranReviewApp() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageInput, setPageInput] = useState("1");

  const [isQuizMode, setIsQuizMode] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const [activeTab, setActiveTab] = useState("mushaf");

  const filteredResults = useMemo(() => {
    const query = searchQuery.trim();
    if (!query) return [];

    return QURAN_MUTASHABIHAT_DATABASE.filter(item =>
      item.question.includes(query) ||
      item.note.includes(query) ||
      item.options.some(option => option.includes(query))
    );
  }, [searchQuery]);

  // دالة تشغيل الاختبار مع خوارزمية تمنع تكرار نفس السؤال مباشرة
  const handleStartQuiz = () => {
    if (QURAN_MUTASHABIHAT_DATABASE.length === 0) return;
    
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * QURAN_MUTASHABIHAT_DATABASE.length);
    } while (currentQuestion && QURAN_MUTASHABIHAT_DATABASE[nextIndex].id === currentQuestion.id && QURAN_MUTASHABIHAT_DATABASE.length > 1);

    setCurrentQuestion(QURAN_MUTASHABIHAT_DATABASE[nextIndex]);
    setSelectedAnswer(null);
    setIsQuizMode(true);
    setActiveTab("radar");
  };

  const handleAnswerSelection = (option) => {
    if (selectedAnswer !== null || !currentQuestion) return;

    setSelectedAnswer(option);
    setCurrentPage(currentQuestion.page);
    setPageInput(String(currentQuestion.page));
  };

  const handlePageSubmit = (event) => {
    event.preventDefault();
    const page = Number(pageInput);

    if (!Number.isInteger(page) || page < 1 || page > 604) {
      alert("أدخل رقم صفحة من 1 إلى 604");
      return;
    }
    setCurrentPage(page);
  };

  const handleMatchClick = (match) => {
    setCurrentPage(match.page);
    setPageInput(String(match.page));
    setIsQuizMode(false);
    setActiveTab("mushaf");
  };

  const isCorrect = currentQuestion ? selectedAnswer === currentQuestion.correctAnswer : false;

  const styles = {
    app: {
      minHeight: "100vh", display: "flex", flexDirection: "column",
      fontFamily: "Tahoma, Arial, sans-serif", background: "#F8F7F2",
      color: "#26352B", direction: "rtl",
    },
    header: {
      background: "#FFFFFF", padding: "16px 24px", borderBottom: "1px solid #E5E7EB",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      gap: "15px", flexWrap: "wrap",
    },
    logo: { fontSize: "22px", fontWeight: "bold", color: "#2E7D32" },
    main: { display: "flex", flex: 1, alignItems: "stretch", minHeight: "0" },
    mushafPanel: { flex: 1, minWidth: 0, padding: "20px", display: "flex", flexDirection: "column", alignItems: "center", gap: "15px" },
    mushafFrame: {
      width: "100%", maxWidth: "500px", background: "#FFFFFF", border: "1px solid #E0E0E0",
      borderRadius: "12px", padding: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.05)", boxSizing: "border-box",
    },
    mushafImage: { display: "block", width: "100%", height: "auto", maxHeight: "75vh", objectFit: "contain", background: "#FFFFFF" },
    controlPanel: { width: "380px", maxWidth: "100%", flexShrink: 0, background: "#FFFFFF", borderRight: "1px solid #E5E7EB", padding: "20px", boxSizing: "border-box", overflowY: "auto" },
    input: { width: "100%", padding: "12px", border: "1px solid #CBD5E1", borderRadius: "8px", fontSize: "16px", boxSizing: "border-box", marginBottom: "12px" },
    button: { border: "none", borderRadius: "8px", padding: "11px 16px", background: "#2E7D32", color: "#FFFFFF", fontSize: "15px", fontWeight: "bold", cursor: "pointer" },
    option: (isSelected, isOptCorrect, hasAnswered) => ({
      width: "100%", padding: "13px", margin: "6px 0", border: "1px solid #CBD5E1", borderRadius: "8px",
      textAlign: "right", fontSize: "15px", cursor: hasAnswered ? "not-allowed" : "pointer",
      background: isSelected ? (isOptCorrect ? "#C8E6C9" : "#FFCDD2") : "#FFFFFF",
      fontWeight: isSelected ? "bold" : "normal", transition: "all 0.2s"
    }),
    card: { padding: "14px", border: "1px solid #E5E7EB", borderRadius: "9px", marginBottom: "10px", background: "#FFFFFF", cursor: "pointer" },
    mobileTabs: { display: "flex", background: "#FFFFFF", borderBottom: "1px solid #E5E7EB" },
    tab: (active) => ({ flex: 1, padding: "12px 5px", border: "none", background: active ? "#E8F5E9" : "#FFFFFF", color: active ? "#2E7D32" : "#64748B", fontWeight: active ? "bold" : "normal", cursor: "pointer" }),
  };

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <div style={styles.logo}>تطبيق الحفّاظ الذكي 📖</div>
        <button style={styles.button} onClick={handleStartQuiz}>⚡ ابدأ اختبار المتشابهات</button>
      </header>

      <div style={styles.mobileTabs}>
        <button style={styles.tab(activeTab === "mushaf")} onClick={() => setActiveTab("mushaf")}>المصحف</button>
        <button style={styles.tab(activeTab === "radar")} onClick={() => setActiveTab("radar")}>البحث والاختبار</button>
      </div>

      <main style={styles.main}>
        {activeTab === "mushaf" && (
          <section style={styles.mushafPanel}>
            <div style={styles.mushafFrame}>
              <img
                src={getMushafPageImageUrl(currentPage)}
                alt={`صفحة المصحف ${currentPage}`}
                style={styles.mushafImage}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.alt = "تعذر تحميل صورة الصفحة";
                }}
              />
              <div style={{ textAlign: "center", marginTop: "12px", color: "#2E7D32", fontWeight: "bold" }}>
                مصحف المدينة - صفحة {currentPage}
              </div>
            </div>

            <form onSubmit={handlePageSubmit} style={{ display: "flex", gap: "8px", width: "100%", maxWidth: "500px" }}>
              <input
                type="number" min="1" max="604"
                value={pageInput}
                onChange={(event) => setPageInput(event.target.value)}
                placeholder="رقم الصفحة"
                style={{ ...styles.input, marginBottom: 0 }}
              />
              <button type="submit" style={styles.button}>انتقل</button>
            </form>
          </section>
        )}

        {activeTab === "radar" && (
          <section style={styles.controlPanel}>
            {isQuizMode && currentQuestion && (
              <div style={{ background: "#F8FAFC", padding: "15px", borderRadius: "10px", border: "1px solid #E2E8F0", marginBottom: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                  <span style={{ fontWeight: "bold", color: "#2E7D32" }}>🎯 تحدي الحفّاظ:</span>
                  <button style={{ background: "none", border: "none", color: "#64748B", cursor: "pointer" }} onClick={() => setIsQuizMode(false)}>إغلاق ✕</button>
                </div>
                <p style={{ fontWeight: "bold", fontSize: "16px", margin: "0 0 12px 0" }}>{currentQuestion.question}</p>
                
                <div>
                  {currentQuestion.options.map((option, idx) => {
                    const isOptSelected = selectedAnswer === option;
                    const isOptCorrect = option === currentQuestion.correctAnswer;
                    return (
                      <button
                        key={idx}
                        style={styles.option(isOptSelected, isOptCorrect, selectedAnswer !== null)}
                        onClick={() => handleAnswerSelection(option)}
                        disabled={selectedAnswer !== null}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                {selectedAnswer && (
                  <div style={{ marginTop: "12px", padding: "10px", borderRadius: "6px", backgroundColor: isCorrect ? "#E8F5E9" : "#FFEBEE", color: isCorrect ? "#2E7D32" : "#C62828" }}>
                    <div style={{ fontWeight: "bold" }}>{isCorrect ? "🎉 إجابة صحيحة!" : "❌ الموضع الصحيح:"}</div>
                    <p style={{ margin: "4px 0 8px 0", fontSize: "14px" }}>{currentQuestion.note}</p>
                    <button style={styles.button} onClick={handleStartQuiz}>التالي ➔</button>
                  </div>
                )}
              </div>
            )}

            <h3 style={{ marginTop: 0, color: "#26352B" }}>البحث في المتشابهات</h3>
            <input
              type="text" placeholder="ابحث عن آية أو موضع..."
              style={styles.input}
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />

            <div>
              {searchQuery.trim() !== "" && filteredResults.map((item) => (
                <div key={item.id} style={styles.card} onClick={() => handleMatchClick(item)}>
                  <p style={{ margin: "0 0 6px 0", fontWeight: "bold" }}>{item.question}</p>
                  <span style={{ fontSize: "13px", color: "#2E7D32", background: "#E8F5E9", padding: "2px 6px", borderRadius: "4px" }}>
                    {item.note} (صفحة {item.page})
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
