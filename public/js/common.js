export const copy = {
  es: { allExams:"Todos los exámenes", practice:"Preguntas de práctica", mock:"Iniciar simulacro", question:"Pregunta", completed:"Completadas", choose:"Elige una respuesta", check:"Comprobar respuesta", retry:"Reintentar", confirmRetry:"¿Reiniciar la práctica? Se borrarán las respuestas.", previous:"Anterior", next:"Siguiente", correct:"¡Correcto!", incorrect:"Incorrecto", correctAnswer:"Respuesta correcta", loading:"Cargando…", submit:"Enviar examen", passed:"¡Aprobado!", notPassed:"Aún no aprobado", score:"Tu resultado", noQuestions:"No hay preguntas disponibles en este idioma." },
  fr: {
    allExams: "Tous les examens", practice: "Questions d’entraînement", mock: "Commencer l’examen blanc",
    question: "Question", completed: "Terminé", choose: "Choisissez une réponse", check: "Vérifier la réponse", retry: "Recommencer", confirmRetry: "Recommencer cette séance? Toutes les réponses seront effacées.",
    previous: "Précédent", next: "Suivant", correct: "Bonne réponse!", incorrect: "Pas tout à fait.",
    correctAnswer: "Bonne réponse", loading: "Chargement…", submit: "Soumettre l’examen",
    passed: "Réussi!", notPassed: "Pas encore réussi", score: "Votre résultat",
    noQuestions: "Aucune question n’est encore disponible dans cette langue.",
  },
  en: {
    allExams: "All exams", practice: "Practice questions", mock: "Start mock test",
    question: "Question", completed: "Completed", choose: "Choose one answer", check: "Check answer", retry: "Retry", confirmRetry: "Restart this practice session? All answers will be cleared.",
    previous: "Previous", next: "Next", correct: "Correct!", incorrect: "Not quite.",
    correctAnswer: "Correct answer", loading: "Loading…", submit: "Submit test",
    passed: "You passed!", notPassed: "Not passed yet", score: "Your score",
    noQuestions: "No questions are available in this language yet.",
  },
  "zh-CN": {
    allExams: "所有考试", practice: "开始逐题练习", mock: "开始模拟考试",
    question: "题目", completed: "已完成", choose: "请选择一个答案", check: "检查答案", retry: "重新答题", confirmRetry: "确定要重新开始练习吗？所有答题记录都将清除。",
    previous: "上一题", next: "下一题", correct: "回答正确！", incorrect: "还不正确。",
    correctAnswer: "正确答案", loading: "正在加载…", submit: "提交考试",
    passed: "恭喜，通过！", notPassed: "尚未通过", score: "你的成绩",
    noQuestions: "目前没有此语言的题目。",
  },
  "zh-TW": {
    allExams: "所有考試", practice: "開始逐題練習", mock: "開始模擬考試",
    question: "題目", completed: "已完成", choose: "請選擇一個答案", check: "檢查答案", retry: "重新作答", confirmRetry: "確定要重新開始練習嗎？所有答題記錄都將清除。",
    previous: "上一題", next: "下一題", correct: "回答正確！", incorrect: "還不正確。",
    correctAnswer: "正確答案", loading: "正在載入…", submit: "提交考試",
    passed: "恭喜，通過！", notPassed: "尚未通過", score: "你的成績",
    noQuestions: "目前沒有此語言的題目。",
  }
};
export function getLanguage() {
  const pathname = location.pathname.toLowerCase();

  if (pathname === "/es" || pathname.startsWith("/es/")) return "es";
  if (pathname === "/fr" || pathname.startsWith("/fr/")) return "fr";

  // Language prefixes in clean URLs take priority.
  if (pathname === "/zh" || pathname.startsWith("/zh/")) {
    return "zh-CN";
  }

  if (pathname === "/zh-tw" || pathname.startsWith("/zh-tw/")) {
    return "zh-TW";
  }

  // Keep compatibility with existing URLs using ?lang=.
  const params = new URLSearchParams(location.search);
  const queryLang = params.get("lang");

  if (["en", "fr", "es", "zh-CN", "zh-TW"].includes(queryLang)) {
    return queryLang;
  }

  // The root homepage defaults to English.
  if (pathname === "/") {
    return "en";
  }

  // Clean exam URLs without a language prefix are English.
  const cleanPath = pathname.replace(/^\/|\/$/g, "");

  if (/^[a-z0-9-]+$/.test(cleanPath)) {
    return "en";
  }

  // Retain the saved preference for other existing pages.
  const saved = localStorage.getItem("exam-language");

  return ["en", "fr", "es", "zh-CN", "zh-TW"].includes(saved) ? saved : "en";
}
// The homepage preference is independent of the language used by an exam.
export function getHomePath() {
  const preferred = localStorage.getItem("exam-language");
  if (preferred === "es") return "/es/";
  if (preferred === "fr") return "/fr/";
  if (preferred === "zh-CN") return "/zh/";
  if (preferred === "zh-TW") return "/zh-tw/";
  return "/";
}

export function setHomeLinks() {
  const homePath = getHomePath();
  for (const link of document.querySelectorAll("#back-link, .site-header .brand, .topbar .brand, .footer-logo")) {
    link.href = homePath;
  }
}

export function clientId() {
  let id = localStorage.getItem("exam-client-id");
  if (!id) {
    id = crypto.randomUUID().replaceAll("-", "");
    localStorage.setItem("exam-client-id", id);
  }
  return id;
}
export async function api(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: {
      "content-type": "application/json",
      "x-client-id": clientId(),
      ...(options.headers || {})
    }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`);
  return data;
}
export function setLanguageSelect(lang, { examLanguages, mock = false } = {}) {
  const tagline = document.querySelector(".brand-tagline");
  if (tagline) tagline.textContent = ({ en: "Global Exam Practice", es: "Preparación para exámenes", fr: "Préparation aux examens", "zh-CN": "全球考试练习平台", "zh-TW": "全球考試練習平台" })[lang] || "Global Exam Practice";
  const select = document.querySelector("#language");
  if (!select) return;

  if (examLanguages) {
    for (const option of select.options) {
      option.disabled = option.hidden = !examLanguages.includes(option.value);
    }
  }
  select.value = lang;

  // Browsers can restore a cached page while retaining the select's newer
  // form value. On history navigation, the URL is the source of truth.
  window.addEventListener("pageshow", () => {
    select.value = examLanguages ? lang : getLanguage();
    setHomeLinks();
  });

  select.addEventListener("change", () => {
    const newLang = select.value;
    if (mock) {
      const url = new URL(location.href);
      url.searchParams.set("lang", newLang);
      location.href = url.href;
      return;
    }

    // Only homepage language changes update the persistent site preference.
    const homePathname = location.pathname.toLowerCase().replace(/\/$/, "") || "/";
    if (["/", "/es", "/fr", "/zh", "/zh-tw"].includes(homePathname)) {
      localStorage.setItem("exam-language", newLang);
    }

    const pathname = location.pathname.toLowerCase();
    const params = new URLSearchParams(location.search);

    // Identify the current exam slug.
    let exam = params.get("exam");

    if (pathname.startsWith("/es/")) {
      exam = pathname.slice(4);
    } else if (pathname.startsWith("/fr/")) {
      exam = pathname.slice("/fr/".length);
    } else if (pathname.startsWith("/zh-tw/")) {
      exam = pathname.slice("/zh-tw/".length);
    } else if (pathname.startsWith("/zh/")) {
      exam = pathname.slice("/zh/".length);
        } else if (
      pathname !== "/es" && pathname !== "/fr" &&
      pathname !== "/zh" &&
      pathname !== "/zh-tw" &&
      pathname !== "/practice" &&
      pathname !== "/practice.html"
    ) {
      const pathExam = pathname.replace(/^\/|\/$/g, "");

      if (pathExam && !pathExam.includes(".")) {
        exam = pathExam;
      }
    }

    // Build the new language URL.
    let newPath = "/";

    if (exam) {
      if (newLang === "es") { newPath = `/es/${exam}`; } else if (newLang === "fr") {
        newPath = `/fr/${exam}`;
      } else if (newLang === "zh-CN") {
        newPath = `/zh/${exam}`;
      } else if (newLang === "zh-TW") {
        newPath = `/zh-tw/${exam}`;
      } else {
        newPath = `/${exam}`;
      }
    } else {
      if (newLang === "es") { newPath = "/es/"; } else if (newLang === "fr") {
        newPath = "/fr/";
      } else if (newLang === "zh-CN") {
        newPath = "/zh/";
      } else if (newLang === "zh-TW") {
        newPath = "/zh-tw/";
      }
    }

    // Preserve other useful parameters, such as topic.
    params.delete("lang");
    params.delete("exam");

    const query = params.toString();
    location.href = query ? `${newPath}?${query}` : newPath;
  });
}


export function getCountryFlag(countryCode) {
  let code = String(countryCode || "").trim().toUpperCase();

  if (code === "UK") code = "GB";

  if (!/^[A-Z]{2}$/.test(code)) return "🌎";

  return String.fromCodePoint(
    ...Array.from(code, char => 127397 + char.charCodeAt(0))
  );
}
