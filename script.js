document.addEventListener("DOMContentLoaded", function () {
  // 1. تشغيل الاختبار التفاعلي في الصفحة الرئيسية
  const quizForm = document.getElementById("quizForm");
  const quizResult = document.getElementById("quizResult");
  const resetQuizBtn = document.getElementById("resetQuizBtn");

  if (quizForm && quizResult) {
    const correctAnswers = {
      q1: "a",
      q2: "a",
      q3: "a"
    };

    quizForm.addEventListener("submit", function (event) {
      event.preventDefault();

      let score = 0;
      const total = Object.keys(correctAnswers).length;

      for (const questionName in correctAnswers) {
        const selected = quizForm.querySelector(`input[name="${questionName}"]:checked`);
        if (selected && selected.value === correctAnswers[questionName]) {
          score++;
        }
      }

      quizResult.classList.add("show");
      quizResult.textContent = `نتيجتك: ${score} من ${total} — ${
        score === total
          ? "ممتاز! إجاباتك جميعها صحيحة."
          : "محاولة جيدة، يمكنك مراجعة الأقسام وإعادة المحاولة."
      }`;
    });

    if (resetQuizBtn) {
      resetQuizBtn.addEventListener("click", function () {
        quizResult.textContent = "";
        quizResult.classList.remove("show");
      });
    }
  }

  // 2. تشغيل نموذج التواصل في صفحة contact.html
  const contactForm = document.getElementById("contactForm");
  const contactFeedback = document.getElementById("contactFeedback");
  const clearContactBtn = document.getElementById("clearContactBtn");

  if (contactForm && contactFeedback) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      contactFeedback.className = "contact-feedback";

      if (!fullName || !email || !message) {
        contactFeedback.textContent = "يرجى تعبئة جميع الحقول المطلوبة قبل الإرسال.";
        contactFeedback.classList.add("error");
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        contactFeedback.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
        contactFeedback.classList.add("error");
        return;
      }

      contactFeedback.textContent = `شكرًا لك يا ${fullName}، تم استلام رسالتك بنجاح.`;
      contactFeedback.classList.add("success");
    });

    if (clearContactBtn) {
      clearContactBtn.addEventListener("click", function () {
        contactFeedback.textContent = "";
        contactFeedback.className = "contact-feedback";
      });
    }
  }
});
(() => {
  const MIRRORS_DATA = [
    {
      id: "poet",
      role: "الشاعر",
      question: "أي خيط يربط القصيدة بالذاكرة حين يشتد الحنين؟",
      options: ["صدق الصورة وبساطتها", "بلاغة اللفظ وحدها"]
    },
    {
      id: "diplomat",
      role: "الدبلوماسي",
      question: "ما الذي يحفظ حضور الوطن في اللحظات الدقيقة؟",
      options: ["الهدوء والوضوح في الموقف", "حدة الخطاب"]
    },
    {
      id: "writer",
      role: "الكاتب",
      question: "كيف تبقى المقالة حية بعد زوال مناسبتها؟",
      options: ["بمساءلة الإنسان وتجربته", "بتكرار العناوين الرائجة"]
    },
    {
      id: "minister",
      role: "الوزير",
      question: "ما معيار القرار العام حين تتزاحم الأولويات؟",
      options: ["الأثر المستدام والإنصاف", "الاستجابة السريعة المؤقتة"]
    }
  ];

  const gridEl = document.getElementById("mirrors-grid");
  const countEl = document.getElementById("discovered-count");
  const finaleEl = document.getElementById("mirrors-finale");
  const resetBtn = document.getElementById("reset-mirrors-btn");

  if (!gridEl || !countEl || !finaleEl || !resetBtn) return;

  const discovered = new Set();

  function updateCounter() {
    countEl.textContent = String(discovered.size);
    finaleEl.hidden = discovered.size < MIRRORS_DATA.length;
  }

  function renderMirrors() {
    discovered.clear();
    gridEl.innerHTML = "";
    updateCounter();

    MIRRORS_DATA.forEach((item) => {
      const card = document.createElement("article");
      card.className = "mirror-card";
      card.dataset.mirrorId = item.id;

      const roleEl = document.createElement("span");
      roleEl.className = "mirror-role";
      roleEl.textContent = item.role;

      const questionEl = document.createElement("p");
      questionEl.className = "mirror-question";
      questionEl.textContent = item.question;

      const optionsEl = document.createElement("div");
      optionsEl.className = "mirror-options";

      item.options.forEach((optionText) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mirror-option-btn";
        btn.textContent = optionText;
        btn.addEventListener("click", () => {
          if (discovered.has(item.id)) return;
          discovered.add(item.id);
          updateCounter();

          card.classList.add("is-fading");
          window.setTimeout(() => {
            card.hidden = true;
          }, 450);
        });
        optionsEl.appendChild(btn);
      });

      card.append(roleEl, questionEl, optionsEl);
      gridEl.appendChild(card);
    });
  }

  resetBtn.addEventListener("click", renderMirrors);
  renderMirrors();
})();
(() => {
  const LESSONS_DATA = [
    {
      id: "duty",
      badge: "العمل العام",
      title: "الانضباط في خدمة الناس",
      quote: "المناصب تزول، ولا يبقى في ذاكرة الناس إلا أثر ما أنجزته بإخلاص.",
      takeaway: "قيمة المسؤولية تُقاس بالأثر العملي اليومي لا بالواجهة أو اللقب."
    },
    {
      id: "dialogue",
      badge: "الدبلوماسية",
      title: "الهدوء عند اختلاف الرأي",
      quote: "الوضوح الهادئ يفتح أبواباً لا تكسرها حدة الصوت.",
      takeaway: "الحوار الفعال يبدأ بفهم الطرف الآخر قبل الدفاع عن الموقف."
    },
    {
      id: "writing",
      badge: "الأدب والقلم",
      title: "الصدق مع التجربة الذاتية",
      quote: "الكلمة التي لا تشبه صاحبها تسقط سريعاً مهما تزيّنت.",
      takeaway: "الكتابة المؤثرة تنبع من وضوح التجربة والجرأة في مراجعة الذات."
    },
    {
      id: "perseverance",
      badge: "الإرادة",
      title: "العمل رغم تعب البدايات",
      quote: "لا تنتظر اكتمال الظروف لتبدأ؛ فالسير يوضح الطريق.",
      takeaway: "الاستمرارية المنظمة تتفوق على الحماس اللحظي المتقطع."
    }
  ];

  const buttonsContainer = document.getElementById("lesson-buttons");
  const badgeEl = document.getElementById("lesson-badge");
  const titleEl = document.getElementById("lesson-title");
  const quoteEl = document.getElementById("lesson-quote");
  const takeawayEl = document.getElementById("lesson-takeaway-text");

  if (!buttonsContainer || !badgeEl || !titleEl || !quoteEl || !takeawayEl) return;

  function selectLesson(index) {
    const lesson = LESSONS_DATA[index];
    if (!lesson) return;

    badgeEl.textContent = lesson.badge;
    titleEl.textContent = lesson.title;
    quoteEl.textContent = lesson.quote;
    takeawayEl.textContent = lesson.takeaway;

    const allButtons = buttonsContainer.querySelectorAll(".lesson-btn");
    allButtons.forEach((btn, idx) => {
      const isSelected = idx === index;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
    });
  }

  LESSONS_DATA.forEach((lesson, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lesson-btn";
    btn.role = "tab";
    btn.textContent = lesson.title;
    btn.setAttribute("aria-selected", "false");
    btn.addEventListener("click", () => selectLesson(index));
    buttonsContainer.appendChild(btn);
  });

  selectLesson(0);
})();
(() => {
  const POETRY_PROFILES = [
    {
      tag: "الحنين والذاكرة",
      title: "حنين إلى البدايات",
      keywords: ["حنين", "شوق", "ذكريات", "ماضي", "وطن", "غربة", "أمس"],
      verses: "يا قلبُ لا تأسفْ على ما فاتَ\nفالعمرُ يمضي والهوى مرآةُ",
      note: "يناسب من يحمل في داخله ذاكرة حية ووفاءً للتفاصيل الأولى."
    },
    {
      tag: "الطموح والإرادة",
      title: "عزم الطريق",
      keywords: ["طموح", "إرادة", "حلم", "نجاح", "قوة", "تحدي", "إصرار", "قمة"],
      verses: "إذا لم يكنْ في العمرِ إلا بقيةٌ\nفاجعلْ لها في المجدِ ألفَ مقامِ",
      note: "يناسب من يرى العقبات محطة اختبار لا نهاية للمسير."
    },
    {
      tag: "الهدوء والتأمل",
      title: "سكينة الداخل",
      keywords: ["هدوء", "سكينة", "تأمل", "صمت", "عزلة", "راحة", "صفاء"],
      verses: "وكم في الصمتِ من معنىً عميقٍ\nإذا ضاقتْ بحرفِكَ كلُّ دارِ",
      note: "يناسب من يوازن بين صخب الحياة وصفاء حكمته الخاصة."
    },
    {
      tag: "المسؤولية والعمل",
      title: "أمانة الأثر",
      keywords: ["عمل", "مسؤولية", "واجب", "إنجاز", "خدمة", "قرار", "تعب"],
      verses: "ما قيمةُ الإنسانِ إن لم يتركِ\nفي الأرضِ غرساً طيباً ووفاءً",
      note: "يناسب من يربط قيمة الإنسان بما يقدمه للناس من أثر باقٍ."
    },
    {
      tag: "الأمل والتجدد",
      title: "فجرٌ لا يغيب",
      keywords: ["أمل", "فرح", "تفاؤل", "غد", "نور", "بداية", "حب"],
      verses: "سيأتي الصباحُ وإن طالَ ليلُ\nويورقُ في اليأسِ غصنٌ جميلُ",
      note: "يناسب من يبحث عن فسحة ضوء تعيد ترتيب خطواته."
    }
  ];

  const formEl = document.getElementById("poetry-match-form");
  const inputEl = document.getElementById("poetry-mood-input");
  const tagEl = document.getElementById("poetry-match-tag");
  const titleEl = document.getElementById("poetry-match-title");
  const versesEl = document.getElementById("poetry-match-verses");
  const noteEl = document.getElementById("poetry-match-note");

  if (!formEl || !inputEl || !tagEl || !titleEl || !versesEl || !noteEl) return;

  function pickProfile(queryText) {
    const normalized = queryText.trim().toLowerCase();
    if (!normalized) return POETRY_PROFILES[0];

    let bestMatch = null;
    let bestScore = 0;

    POETRY_PROFILES.forEach((profile) => {
      const score = profile.keywords.reduce(
        (acc, word) => acc + (normalized.includes(word) ? 1 : 0),
        0
      );
      if (score > bestScore) {
        bestScore = score;
        bestMatch = profile;
      }
    });

    if (bestMatch) return bestMatch;

    let hash = 0;
    for (let i = 0; i < normalized.length; i += 1) {
      hash = (hash * 31 + normalized.charCodeAt(i)) % POETRY_PROFILES.length;
    }
    return POETRY_PROFILES[hash];
  }

  function renderProfile(profile) {
    tagEl.textContent = profile.tag;
    titleEl.textContent = profile.title;
    versesEl.textContent = profile.verses;
    noteEl.textContent = profile.note;
  }

  formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const chosen = pickProfile(inputEl.value);
    renderProfile(chosen);
  });

  renderProfile(POETRY_PROFILES[0]);
})();
(() => {
  const IMPACT_BRANCHES = {
    message: {
      badge: "الفرع الأول",
      title: "رسالة لك أنت",
      body: "الكلمة الصادقة لا تحتاج إلى ضجيج لتثبت حضورها؛ يكفي أن تشبه وعيك وتدفعك خطوة أنقى نحو ما تؤمن به.",
      points: [
        "لا تقس أثر يومك بكثرة الكلام، بل بوضوح الموقف.",
        "احتفظ بمسافة هادئة تحمي بها شغفك من الاستنزاف."
      ]
    },
    reading: {
      badge: "الفرع الثاني",
      title: "كيف تقرأ البيت الشعري؟",
      body: "اقرأ البيت مرتين: الأولى لتسمع إيقاعه وموسيقاه، والثانية لتسأل عن الفكرة الخفية التي يتركها بعد انتهاء القراءة.",
      points: [
        "توقف عند الكلمة المفصلية التي تغيّر معنى الشطر.",
        "اربط الصورة الشعرية بتجربة إنسانية عشتها أو لاحظتها."
      ]
    },
    action: {
      badge: "الفرع الثالث",
      title: "أثرك الصغير اليوم",
      body: "اختر فعلاً واحداً قابلاً للتنفيذ خلال اليوم يحوّل قراءتك إلى سلوك ملموس يشعر به من حولك.",
      points: [
        "أرسل عبارة تقدير مختصرة لشخص ساندك بصمت.",
        "دوّن سطراً واحداً يلخص الدرس الأهم الذي خرجت به اليوم."
      ]
    }
  };

  const launchBtn = document.getElementById("word-impact-launch");
  const workspaceEl = document.getElementById("word-impact-workspace");
  const panelEl = document.getElementById("word-impact-panel");
  const badgeEl = document.getElementById("word-impact-badge");
  const titleEl = document.getElementById("word-impact-title");
  const bodyEl = document.getElementById("word-impact-body");
  const pointsEl = document.getElementById("word-impact-points");

  if (!launchBtn || !workspaceEl || !panelEl || !badgeEl || !titleEl || !bodyEl || !pointsEl) {
    return;
  }

  const tabs = Array.from(workspaceEl.querySelectorAll(".word-impact-tab"));

  function renderBranch(key) {
    const branch = IMPACT_BRANCHES[key] || IMPACT_BRANCHES.message;
    badgeEl.textContent = branch.badge;
    titleEl.textContent = branch.title;
    bodyEl.textContent = branch.body;

    pointsEl.innerHTML = "";
    branch.points.forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      pointsEl.appendChild(li);
    });

    tabs.forEach((tab) => {
      const active = tab.dataset.target === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  launchBtn.addEventListener("click", () => {
    const isOpen = !workspaceEl.hidden;
    workspaceEl.hidden = isOpen;
    launchBtn.setAttribute("aria-expanded", String(!isOpen));
    if (isOpen) {
      launchBtn.textContent = "انطلق إلى أثر الكلمة";
    } else {
      launchBtn.textContent = "إغلاق مساحة أثر الكلمة";
      renderBranch("message");
    }
  });

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.target || "message";
      renderBranch(target);
    });
  });

  renderBranch("message");
})();