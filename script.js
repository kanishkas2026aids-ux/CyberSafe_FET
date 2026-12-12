// Learn More button
function explore() {
    document.getElementById("awareness").scrollIntoView({
        behavior: "smooth"
    });
}

const questions = [
    {
        q: "Should you share your OTP with anyone?",
        options: ["Yes", "No", "Sometimes"],
        answer: 1
    },
    {
        q: "What is phishing?",
        options: [
            "Online fraud",
            "Computer game",
            "Safe browsing"
        ],
        answer: 0
    },
    {
        q: "Which is a safer password?",
        options: [
            "123456",
            "password",
            "R8@kL#92pQ!"
        ],
        answer: 2
    },
    {
        q: "What should you do with suspicious links?",
        options: [
            "Click immediately",
            "Avoid and report them",
            "Share with friends"
        ],
        answer: 1
    },
    {
        q: "What does 2FA provide?",
        options: [
            "Extra account security",
            "Faster internet",
            "Free downloads"
        ],
        answer: 0
    }
];

let current = 0;
let score = 0;
let answered = false;

function showQuestion() {
    const question = document.getElementById("question");
    const options = document.getElementById("options");
    const result = document.getElementById("result");
    const scoreText = document.getElementById("score");

    answered = false;
    result.textContent = "";

    if (current >= questions.length) {
        question.textContent = "Quiz Completed!";
        options.innerHTML = "";
        scoreText.textContent =
            "Your Score: " + score + "/" + questions.length;

        const restart = document.createElement("button");
        restart.textContent = "Restart Quiz";

        restart.onclick = function() {
            current = 0;
            score = 0;
            scoreText.textContent = "";
            showQuestion();
        };

        options.appendChild(restart);
        return;
    }

    question.textContent =
        (current + 1) + ". " + questions[current].q;

    options.innerHTML = "";

    questions[current].options.forEach((option, index) => {
        const btn = document.createElement("button");
        btn.textContent = option;

        btn.onclick = function() {
            if (answered) return;
            answered = true;

            if (index === questions[current].answer) {
                score++;
                result.textContent = "Correct Answer!";
            } else {
                result.textContent = "Wrong Answer. Try next!";
            }

            setTimeout(() => {
                current++;
                showQuestion();
            }, 1200);
        };

        options.appendChild(btn);
    });
}

showQuestion();