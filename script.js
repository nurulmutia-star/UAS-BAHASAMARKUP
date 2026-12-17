document.addEventListener("DOMContentLoaded", function () {

    // PRELOADER
    const preloader = document.getElementById("preloader");

    window.addEventListener("load", function () {
        setTimeout(function () {
            if (preloader) {
                preloader.classList.add("hide");
            }
        }, 500);
    });

    // FALLBACK PRELOADER
    setTimeout(function () {
        if (preloader) {
            preloader.classList.add("hide");
        }
    }, 3000);

    // SCROLL PROGRESS
    const progress = document.getElementById("scrollProgress");

    function updateProgress() {
        if (!progress) return;

        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const percent = scrollable > 0
            ? (window.scrollY / scrollable) * 100
            : 0;

        progress.style.width = percent + "%";
    }

    // HEADER SCROLL EFFECT
    const header = document.getElementById("siteHeader");

    function updateHeader() {
        if (header) {
            header.classList.toggle("scrolled", window.scrollY > 40);
        }
    }

    // BACK TO TOP
    const backTop = document.getElementById("backToTop");

    function updateBackTop() {
        if (!backTop) return;
        backTop.style.display = window.scrollY > 450 ? "grid" : "none";
    }

    if (backTop) {
        backTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    window.addEventListener("scroll", function () {
        updateProgress();
        updateHeader();
        updateBackTop();
    });

    updateProgress();

    // CUSTOM CURSOR GLOW
    const cursor = document.getElementById("cursorGlow");

    if (cursor && window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener("mousemove", function (event) {
            cursor.style.left = event.clientX + "px";
            cursor.style.top = event.clientY + "px";
        });
    }

    // SCROLL REVEAL
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -30px 0px"
        });

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("show");
        });
    }

    // THEME SWITCH
    const themeToggle = document.getElementById("themeToggle");

    function setTheme(theme) {
        document.body.classList.toggle("light-mode", theme === "light");

        if (themeToggle) {
            themeToggle.innerHTML = theme === "light"
                ? '<i class="fa-solid fa-sun"></i>'
                : '<i class="fa-solid fa-moon"></i>';
        }
    }

    let savedTheme = "dark";

    try {
        savedTheme = localStorage.getItem("naraya-theme") || "dark";
    } catch (error) {
        savedTheme = "dark";
    }

    setTheme(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            const newTheme = document.body.classList.contains("light-mode")
                ? "dark"
                : "light";

            setTheme(newTheme);

            try {
                localStorage.setItem("naraya-theme", newTheme);
            } catch (error) {
                // Theme tetap bisa digunakan tanpa penyimpanan.
            }
        });
    }

    // MOBILE NAVIGATION
    const navLinks = document.querySelectorAll(".navbar-collapse .nav-link");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            const menu = document.querySelector(".navbar-collapse");

            if (menu && menu.classList.contains("show") && window.bootstrap) {
                bootstrap.Collapse.getOrCreateInstance(menu).hide();
            }
        });
    });

    // ACTIVE NAVIGATION
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-link").forEach(function (link) {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

    // INTERACTIVE 5W1H
    const fivewContent = {
        what: {
            label: "QUESTION 01 / WHAT",
            title: "What is NARAYA?",
            text: "NARAYA adalah platform edukasi digital yang memberikan informasi mengenai pencegahan penyalahgunaan narkoba, peningkatan kesadaran, dan tindakan nyata."
        },
        who: {
            label: "QUESTION 02 / WHO",
            title: "Who is it for?",
            text: "NARAYA ditujukan kepada masyarakat, khususnya remaja dan generasi muda, serta keluarga, pelajar, mahasiswa, dan komunitas."
        },
        why: {
            label: "QUESTION 03 / WHY",
            title: "Why does it matter?",
            text: "Karena penyalahgunaan narkoba dapat memberikan dampak serius terhadap kesehatan, kehidupan sosial, pendidikan, dan masa depan."
        },
        when: {
            label: "QUESTION 04 / WHEN",
            title: "When should we act?",
            text: "Edukasi dan pencegahan perlu dimulai sejak dini dan dilakukan secara berkelanjutan, bukan hanya ketika masalah sudah terjadi."
        },
        where: {
            label: "QUESTION 05 / WHERE",
            title: "Where does it happen?",
            text: "Pencegahan dapat dimulai dari lingkungan keluarga, sekolah, kampus, komunitas, masyarakat, dan ruang digital."
        },
        how: {
            label: "QUESTION 06 / HOW",
            title: "How can we make change?",
            text: "Melalui informasi terpercaya, edukasi kreatif, kolaborasi masyarakat, dukungan profesional, dan tindakan pencegahan."
        }
    };

    const tabs = document.querySelectorAll(".fivew-tab");
    const fivewLabel = document.getElementById("fivewLabel");
    const fivewTitle = document.getElementById("fivewTitle");
    const fivewText = document.getElementById("fivewText");

    tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
            const key = tab.dataset.question;
            const content = fivewContent[key];

            if (!content) return;

            tabs.forEach(function (item) {
                item.classList.remove("active");
            });

            tab.classList.add("active");

            if (fivewLabel) fivewLabel.textContent = content.label;
            if (fivewTitle) fivewTitle.textContent = content.title;
            if (fivewText) fivewText.textContent = content.text;
        });
    });

    // FAQ ACCORDION
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(function (item) {
        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");

        if (!question || !answer) return;

        question.addEventListener("click", function () {
            const wasOpen = item.classList.contains("open");

            faqItems.forEach(function (other) {
                other.classList.remove("open");

                const otherAnswer = other.querySelector(".faq-answer");
                if (otherAnswer) otherAnswer.style.maxHeight = null;
            });

            if (!wasOpen) {
                item.classList.add("open");
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    // TABLE SEARCH
    const tableSearch = document.getElementById("tableSearch");
    const tableRows = document.querySelectorAll("#awarenessTable tr");
    const noResults = document.getElementById("noResults");

    if (tableSearch) {
        tableSearch.addEventListener("input", function () {
            const keyword = this.value.toLowerCase().trim();
            let visibleCount = 0;

            tableRows.forEach(function (row) {
                const text = row.textContent.toLowerCase();
                const match = text.includes(keyword);

                row.style.display = match ? "" : "none";

                if (match) visibleCount++;
            });

            if (noResults) {
                noResults.style.display = visibleCount === 0 ? "block" : "none";
            }
        });
    }

    // QUIZ DATA
    const questions = [
        {
            question: "Apa tujuan utama edukasi pencegahan narkoba?",
            answers: [
                "Meningkatkan pemahaman mengenai risiko dan pencegahan",
                "Mendorong rasa penasaran untuk mencoba",
                "Mengabaikan informasi kesehatan",
                "Menganggap penyalahgunaan sebagai hal biasa"
            ],
            correct: 0,
            explanation: "Benar! Edukasi membantu masyarakat memahami risiko dan mengambil keputusan yang lebih aman."
        },
        {
            question: "Siapa yang berperan dalam pencegahan narkoba?",
            answers: [
                "Hanya pemerintah",
                "Hanya pihak sekolah",
                "Seluruh masyarakat melalui kolaborasi",
                "Tidak ada pihak yang bertanggung jawab"
            ],
            correct: 2,
            explanation: "Tepat! Pencegahan memerlukan peran individu, keluarga, sekolah, masyarakat, dan lembaga terkait."
        },
        {
            question: "Apa yang sebaiknya dilakukan ketika seseorang membutuhkan bantuan?",
            answers: [
                "Mengucilkannya",
                "Menghakimi kondisinya",
                "Menyebarkan informasi pribadinya",
                "Mendorongnya mencari bantuan profesional"
            ],
            correct: 3,
            explanation: "Benar! Dukungan tanpa stigma dan bantuan profesional sangat penting."
        },
        {
            question: "Mengapa informasi dari sumber terpercaya penting?",
            answers: [
                "Agar informasi lebih akurat dan dapat dipertanggungjawabkan",
                "Agar semua rumor dipercaya",
                "Agar tidak perlu belajar",
                "Agar informasi bisa diubah sesuka hati"
            ],
            correct: 0,
            explanation: "Tepat! Informasi terpercaya membantu mencegah kesalahpahaman dan misinformasi."
        },
        {
            question: "Apa salah satu cara pencegahan sejak dini?",
            answers: [
                "Menghindari semua bentuk edukasi",
                "Membangun pengetahuan dan lingkungan positif",
                "Mengabaikan risiko",
                "Mengikuti ajakan yang berbahaya"
            ],
            correct: 1,
            explanation: "Benar! Pengetahuan, lingkungan positif, dan dukungan sosial membantu memperkuat pencegahan."
        }
    ];

    // QUIZ ELEMENTS
    const quizStart = document.getElementById("quizStart");
    const quizPlay = document.getElementById("quizPlay");
    const quizResult = document.getElementById("quizResult");

    const startButton = document.getElementById("startQuiz");
    const nextButton = document.getElementById("nextQuestion");
    const restartButton = document.getElementById("restartQuiz");

    const questionNumber = document.getElementById("questionNumber");
    const questionScore = document.getElementById("questionScore");
    const questionText = document.getElementById("questionText");
    const answerOptions = document.getElementById("answerOptions");
    const answerFeedback = document.getElementById("answerFeedback");
    const quizProgressBar = document.getElementById("quizProgressBar");

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    function startQuiz() {
        currentQuestion = 0;
        score = 0;

        if (quizStart) quizStart.hidden = true;
        if (quizResult) quizResult.hidden = true;
        if (quizPlay) quizPlay.hidden = false;

        renderQuestion();
    }

    function renderQuestion() {
        const data = questions[currentQuestion];

        if (!data) return;

        answered = false;

        questionNumber.textContent =
            "QUESTION " + String(currentQuestion + 1).padStart(2, "0") +
            " / " + String(questions.length).padStart(2, "0");

        questionScore.textContent = "SCORE: " + score;
        questionText.textContent = data.question;
        answerFeedback.textContent = "";
        nextButton.hidden = true;

        quizProgressBar.style.width =
            ((currentQuestion / questions.length) * 100) + "%";

        answerOptions.innerHTML = "";

        data.answers.forEach(function (answer, index) {
            const button = document.createElement("button");
            button.className = "answer-option";

            const letter = document.createElement("span");
            letter.className = "option-letter";
            letter.textContent = String.fromCharCode(65 + index);

            const text = document.createElement("span");
            text.textContent = answer;

            button.appendChild(letter);
            button.appendChild(text);

            button.addEventListener("click", function () {
                selectAnswer(index);
            });

            answerOptions.appendChild(button);
        });
    }

    function selectAnswer(selected) {
        if (answered) return;

        answered = true;

        const data = questions[currentQuestion];
        const buttons = answerOptions.querySelectorAll(".answer-option");
        const isCorrect = selected === data.correct;

        if (isCorrect) score++;

        buttons.forEach(function (button, index) {
            button.disabled = true;

            if (index === data.correct) {
                button.classList.add("correct");
            }

            if (index === selected && !isCorrect) {
                button.classList.add("wrong");
            }
        });

        answerFeedback.textContent = data.explanation;
        answerFeedback.style.color = isCorrect ? "#79d89c" : "#ff9b9b";

        questionScore.textContent = "SCORE: " + score;
        quizProgressBar.style.width =
            (((currentQuestion + 1) / questions.length) * 100) + "%";

        nextButton.innerHTML = currentQuestion === questions.length - 1
            ? 'See Your Result <i class="fa-solid fa-trophy"></i>'
            : 'Next Question <i class="fa-solid fa-arrow-right"></i>';

        nextButton.hidden = false;
    }

    function showResult() {
        quizPlay.hidden = true;
        quizResult.hidden = false;

        const resultScore = document.getElementById("resultScore");
        const resultTitle = document.getElementById("resultTitle");
        const resultMessage = document.getElementById("resultMessage");

        resultScore.textContent = score + "/" + questions.length;

        if (score === 5) {
            resultTitle.textContent = "Excellent Work!";
            resultMessage.textContent = "Keren! Kamu berhasil menjawab semua pertanyaan dengan benar. Terus tingkatkan pengetahuanmu!";
        } else if (score >= 3) {
            resultTitle.textContent = "Good Job!";
            resultMessage.textContent = "Pengetahuanmu sudah cukup baik. Pelajari kembali informasi yang tersedia untuk memperdalam pemahaman.";
        } else {
            resultTitle.textContent = "Keep Learning!";
            resultMessage.textContent = "Tidak apa-apa! Pelajari kembali materi NARAYA dan coba tantang dirimu sekali lagi.";
        }
    }

    if (startButton) {
        startButton.addEventListener("click", startQuiz);
    }

    if (nextButton) {
        nextButton.addEventListener("click", function () {
            if (!answered) return;

            if (currentQuestion < questions.length - 1) {
                currentQuestion++;
                renderQuestion();
            } else {
                showResult();
            }
        });
    }

    if (restartButton) {
        restartButton.addEventListener("click", function () {
            startQuiz();

            const quizSection = document.getElementById("quiz");
            if (quizSection) {
                quizSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    }

});
