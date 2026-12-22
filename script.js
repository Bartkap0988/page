const questions = [
    {
        question: "Z jakiego dawnego rzemiosła słynął Biłgoraj?",
        image: "img/sitarstwo.jpg",
        answers: ["Sitarstwa", "Szklarstwa", "Górnictwa solnego", "Zegarmistrzostwa"],
        correctIndex: 0
    },
    {
        question: "Jaki tradycyjny wypiek jest jednym z najbardziej znanych symboli kuchni biłgorajskiej?",
        image: "img/pierog.jpg",
        answers: ["Piróg biłgorajski", "Rogal świętomarciński", "Sękacz podlaski", "Kremówka wadowicka"],
        correctIndex: 0
    },
    {
        question: "Jaki rozległy kompleks leśny rozciąga się w okolicach Biłgoraja?",
        image: "img/puszcza.jpg",
        answers: ["Bory Dolnośląskie", "Puszcza Notecka", "Puszcza Solska", "Puszcza Kozienicka"],
        correctIndex: 2
    },
    {
        question: "Kiedy zostało założone miasto Biłgoraj?",
        image: "img/peron.jpg",
        answers: ["1250", "1350", "1450", "1578"],
        correctIndex: 3
    },
    {
        question: "Kto był założycielem Biłgoraja w XVI wieku?",
        image: "img/herb.jpg",
        answers: ["Stefan Batory", "Adam Gorajski", "Stanisław August Poniatowski", "Jan III Sobieski"],
        correctIndex: 1
    },
    {
        question: "Kto pełni funkcję burmistrza miasta Biłgoraja (od wyborów w 2024 roku)?",
        image: "img/siedziba.jpg",
        answers: ["Janusz Rosłan", "Wojciech Gleń", "Ireneusz Bulicz", "Marcin Mura"],
        correctIndex: 1
    },
    {
        question: "Jaka placówka szkolna z początku XIX wieku jest wskazywana w miejskich materiałach jako najwcześniej wzmiankowana szkoła w Biłgoraju?",
        image: "img/1897.jpg",
        answers: ["Szkoła parafialna (w budynku organistówki)", "Politechnika Biłgorajska", "Akademia Zamojska w Biłgoraju", "Szkoła morska nad Białą Ładą"],
        correctIndex: 0
    },
    {
        question: "Z twórczością którego znanego pisarza laureata Nagrody Nobla mocno związany jest region biłgorajski?",
        image: "img/issac.jpg",
        answers: ["Czesława Miłosza", "Izaaka Baszewisa Singera", "Henryka Sienkiewicza", "Władysława Reymonta"],
        correctIndex: 1
    },
    {
        question: "Czym zajmowano się w Zagrodzie Sitarskiej?",
        image: "img/zagroda.jpg",
        answers: ["Miejscem spotkań lokalnej społeczności", "Była kiedyś Restauracją", "Muzeum", "Produkcją sit i przetaków z naturalnego końskiego włosia, łyka oraz drewna"],
        correctIndex: 3
    },
    {
        question: "Co kiedyś było zamiast Parku Solidarności w Biłgoraju?",
        image: "img/park.jpg",
        answers: ["Miejska elektrownia", "Stadion", "Miejski targ", "Stary cmentarz"],
        correctIndex: 0
    },
    {
        question: "Który kościół jest najstarszy w Biłgoraju?",
        image: "img/kosciol.jpg",
        answers: ["Kościół pw. Marii Bożej Boskiej", "Kościół św. Marii Magdaleny", "Kościół pw. Marii Bożej Nieustającej Pomocy", "Kościół pw. św. Jana Chrzciciela"],
        correctIndex: 1
    },
    {
        question: "Jak nazywają się dwie rzeki przepływające przez Biłgoraj?",
        image: "img/rzeka.jpg",
        answers: ["Czarna Łada, Biała Łada", "Wieprz, Krzna", "Bóbr, Brzna", "Rydzyna, San"],
        correctIndex: 0
    },
    {
        question: "W których latach żyła Wanda Wasilewska?",
        image: "img/wanda.jpg",
        answers: ["1924-1945", "1925–1970", "1923–1944", "1926–1984"],
        correctIndex: 2
    }
];

const startButton = document.getElementById("startButton");
const Images = document.getElementById("Images");
const quizContainer = document.getElementById("quizContainer");
const questionEl = document.getElementById("question");
const questionImageEl = document.getElementById("questionImage");
const answerListEl = document.getElementById("answerList");
const nextButton = document.getElementById("nextButton");

let currentQuestionIndex = 0;
let score = 0;
let answered = false;
let userAnswers = [];

function showQuestion() {
    const current = questions[currentQuestionIndex];
    answered = false;
    answerListEl.style.display = "";
    nextButton.style.display = "none";
    questionEl.textContent = `Pytanie ${currentQuestionIndex + 1}/${questions.length}: ${current.question}`;

    if (questionImageEl) {
        if (current.image) {
            questionImageEl.src = current.image;
            questionImageEl.alt = current.question;
            questionImageEl.style.display = "block";
        } else {
            questionImageEl.removeAttribute("src");
            questionImageEl.style.display = "none";
        }
    }

    answerListEl.innerHTML = "";

    current.answers.forEach((answerText, index) => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = answerText;
        btn.addEventListener("click", () => handleAnswer(index, btn));
        li.appendChild(btn);
        answerListEl.appendChild(li);
    });
}

function handleAnswer(selectedIndex, clickedBtn) {
    if (answered) return;
    answered = true;

    const current = questions[currentQuestionIndex];
    const isCorrect = selectedIndex === current.correctIndex;

    userAnswers.push({
        question: current.question,
        selectedIndex,
        selectedText: current.answers[selectedIndex],
        correctIndex: current.correctIndex,
        correctText: current.answers[current.correctIndex],
        isCorrect
    });

    const buttons = answerListEl.querySelectorAll("button");
    buttons.forEach((btn) => {
        btn.disabled = true;
    });

    if (isCorrect) {
        score++;
        clickedBtn.classList.add("correct");
    } else {
        clickedBtn.classList.add("wrong");
        if (buttons[current.correctIndex]) {
            buttons[current.correctIndex].classList.add("correct");
        }
    }

    nextButton.textContent =
        currentQuestionIndex < questions.length - 1 ? "Następne pytanie" : "Zobacz wynik";
    nextButton.style.display = "inline-block";
}

function showResult() {
    const totalQuestions = questions.length;

    questionEl.textContent = `Koniec quizu! Twój wynik: ${score} / ${totalQuestions}`;
    if (questionImageEl) {
        questionImageEl.removeAttribute("src");
        questionImageEl.style.display = "none";
    }
    answerListEl.innerHTML = "";
    answerListEl.style.display = "none";
    nextButton.style.display = "none";
    startButton.textContent = "Zagraj jeszcze raz";
    startButton.style.display = "inline-block";
    if (quizContainer) quizContainer.style.display = "block";

    const existingResult = document.getElementById("resultSummary");
    if (existingResult) existingResult.remove();

    const resultBox = document.createElement("div");
    resultBox.id = "resultSummary";

    const scoreText = document.createElement("p");
    scoreText.textContent = `Ostatni wynik w quizie: ${score} na ${totalQuestions} pkt.`;
    resultBox.appendChild(scoreText);

    const summaryList = document.createElement("ul");
    summaryList.className = "summary-list";

    userAnswers.forEach((item, idx) => {
        const li = document.createElement("li");
        li.className = item.isCorrect ? "summary-correct" : "summary-wrong";

        const title = document.createElement("strong");
        title.textContent = `${idx + 1}. ${item.question}`;
        li.appendChild(title);

        const statusLine = document.createElement("div");
        if (item.isCorrect) {
            statusLine.textContent = `Twoja odpowiedź: ${item.selectedText} — Dobrze!`;
        } else {
            statusLine.textContent = `Twoja odpowiedź: ${item.selectedText} (Źle) — Poprawna odpowiedź: ${item.correctText}`;
        }
        li.appendChild(statusLine);

        summaryList.appendChild(li);
    });

    resultBox.appendChild(summaryList);
    startButton.insertAdjacentElement("afterend", resultBox);
}

startButton.addEventListener("click", () => {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    if (Images) Images.style.display = "none";

    const existingResult = document.getElementById("resultSummary");
    if (existingResult) existingResult.remove();

    startButton.style.display = "none";
    if (quizContainer) quizContainer.style.display = "block";
    showQuestion();
});

nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});
