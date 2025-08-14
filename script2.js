
const quizData = [
    { 
        question: "If 2 + 2 = 4, what does 2 + 2 * 2 equal? 🤯", 
        options: ["6", "8", "I didn't sign up for math"], 
        answer: "6" 
    },
    { 
        question: "Capital of France? (Hint: It’s not Croissant Town 🥐)", 
        options: ["London", "Berlin", "Paris"], 
        answer: "Paris" 
    },
    { 
        question: "HTML stands for? (Pick the one that sounds less ridiculous)", 
        options: [
            "Hyper Text Makeup Language 💄",
            "Hyper Text Markup Language 📜",
            "Home Tool Markup Language 🏠"
        ], 
        answer: "Hyper Text Markup Language 📜" 
    },
    { 
        question: "Why did the JavaScript developer go broke? 💸", 
        options: ["Because he lost his class", "Because he couldn't 'return' anything", "Because arrays cost too much"], 
        answer: "Because he lost his class" 
    }
];

let current = 0;
let score = 0;

const quizEl = document.getElementById("quiz");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");

function loadQuestion() {
    const q = quizData[current];
    quizEl.innerHTML = `<h3>${q.question}</h3>` +
        q.options.map(opt => `<button onclick="checkAnswer('${opt}')">${opt}</button>`).join("");
    updateProgress();
}

function checkAnswer(selected) {
    if (selected === quizData[current].answer) {
        score++;
        alert("Correct! 🎉 You smart cookie 🍪");
    } else {
        alert("Oops! ❌ Better luck next click 😜");
    }
}

nextBtn.addEventListener("click", () => {
    current++;
    if (current < quizData.length) {
        loadQuestion();
    } else {
        quizEl.innerHTML = "<h2>Quiz Finished! 🎯</h2>";
        scoreEl.textContent = `You scored ${score} / ${quizData.length} — ${
            score === quizData.length ? "Perfect! You’re the chosen one! 🏆" : "Almost there! Keep laughing and learning 😂"
        }`;
        progressBar.style.width = "100%";
        nextBtn.style.display = "none";
    }
});

function updateProgress() {
    const percent = (current / quizData.length) * 100;
    progressBar.style.width = percent + "%";
}

loadQuestion();



const jokeEl = document.getElementById("joke");
const jokeBtn = document.getElementById("newJoke");
const jokeTypeSelect = document.getElementById("jokeType");


const localJokes = {
    programming: [
        "Why do programmers prefer dark mode? Because light attracts bugs 🪲.",
        "My code doesn’t work. I have no idea why. My code works. I have no idea why. 🌀",
        "Why was the function sad? Because it didn’t get called 😢."
    ],
    general: [
        "I told my fridge a joke. Now it’s chilling 🧊.",
        "Why don’t eggs tell jokes? They’d crack each other up 🥚.",
        "I asked my bed for advice. It said ‘sleep on it’ 😴."
    ],
    any: [
        "I named my dog ‘5 Miles’ so I can say I walk 5 Miles every day 🐕.",
        "They said ‘don’t try this at home’… so I went to my friend’s house instead 😏.",
        "I tried to write a joke about pizza… but it was too cheesy 🍕."
    ]
};

async function getJoke() {
    jokeEl.textContent = "Loading giggles...";
    const type = jokeTypeSelect.value;

    
    if (Math.random() < 0.5) {
        let jokeArray = type === "programming" ? localJokes.programming
                     : type === "general" ? localJokes.general
                     : localJokes.any;
        jokeEl.textContent = jokeArray[Math.floor(Math.random() * jokeArray.length)];
        return;
    }

    let url;
    if (type === "programming") {
        url = "https://v2.jokeapi.dev/joke/Programming?type=single";
    } else if (type === "general") {
        url = "https://v2.jokeapi.dev/joke/Miscellaneous?type=single";
    } else {
        url = "https://v2.jokeapi.dev/joke/Any?type=single";
    }

    try {
        const res = await fetch(url);
        const data = await res.json();
        jokeEl.textContent = data.joke || `${data.setup} - ${data.delivery}`;
    } catch (error) {
        jokeEl.textContent = "Oops! Even the internet forgot the punchline 🤦‍♂️.";
    }
}

jokeBtn.addEventListener("click", getJoke);
jokeTypeSelect.addEventListener("change", getJoke);

getJoke();
