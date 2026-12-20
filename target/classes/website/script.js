
let username = "";
let age = 0;
let ageGroup = "";
let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";
let questions = [];
let userAnswers = [];
let answeredCurrentQuestion = false;

// AGE 5–8: EASY LEVEL
const easyQuestions = [
    { question: "Which animal is called the King of the Jungle?", options: ["Tiger", "Lion", "Elephant", "Bear"], answer: "Lion" },
    { question: "Which fruit is known for keeping the doctor away?", options: ["Apple", "Mango", "Banana", "Orange"], answer: "Apple" },
    { question: "How many colours are there in a rainbow?", options: ["Five", "Six", "Seven", "Eight"], answer: "Seven" },
    { question: "Which animal gives us milk?", options: ["Cow", "Lion", "Fox", "Tiger"], answer: "Cow" },
    { question: "How many legs does a spider have?", options: ["Six", "Eight", "Four", "Ten"], answer: "Eight" },
    { question: "Which is the largest land animal?", options: ["Horse", "Giraffe", "Elephant", "Lion"], answer: "Elephant" },
    { question: "Which colour is the sky on a clear day?", options: ["Green", "Blue", "Red", "Black"], answer: "Blue" },
    { question: "Which bird can imitate human speech?", options: ["Crow", "Eagle", "Parrot", "Sparrow"], answer: "Parrot" },
    { question: "How many days are there in a week?", options: ["Five", "Six", "Seven", "Eight"], answer: "Seven" },
    { question: "Which star gives us light during the day?", options: ["Moon", "Sun", "Venus", "Mars"], answer: "Sun" }
];

// AGE 9–12: BEGINNER LEVEL
const beginnerQuestions = [
    { question: "What is the capital of India?", options: ["Mumbai", "New Delhi", "Chennai", "Kolkata"], answer: "New Delhi" },
    { question: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], answer: "Mars" },
    { question: "Who is known as the Father of the Nation in India?", options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Subhash Chandra Bose", "Bhagat Singh"], answer: "Mahatma Gandhi" },
    { question: "How many players are there in a cricket team?", options: ["Nine", "Ten", "Eleven", "Twelve"], answer: "Eleven" },
    { question: "Which is the national animal of India?", options: ["Lion", "Tiger", "Elephant", "Peacock"], answer: "Tiger" },
    { question: "Which is the largest planet in our solar system?", options: ["Earth", "Mars", "Jupiter", "Saturn"], answer: "Jupiter" },
    { question: "Which festival is known as the Festival of Lights?", options: ["Holi", "Diwali", "Eid", "Christmas"], answer: "Diwali" },
    { question: "How many states are there in India?", options: ["26", "27", "28", "29"], answer: "28" },
    { question: "Which organ pumps blood in the human body?", options: ["Lungs", "Brain", "Heart", "Kidney"], answer: "Heart" },
    { question: "Which is the national bird of India?", options: ["Parrot", "Peacock", "Sparrow", "Eagle"], answer: "Peacock" }
];

// AGE 13–16: INTERMEDIATE LEVEL
const intermediateQuestions = [
    { question: "Who was the first Prime Minister of India?", options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Patel", "Dr. Rajendra Prasad"], answer: "Jawaharlal Nehru" },
    { question: "Which gas do plants absorb from the atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], answer: "Carbon Dioxide" },
    { question: "Which is the largest ocean in the world?", options: ["Indian Ocean", "Atlantic Ocean", "Pacific Ocean", "Arctic Ocean"], answer: "Pacific Ocean" },
    { question: "Who wrote the Indian national anthem?", options: ["Bankim Chandra Chatterjee", "Rabindranath Tagore", "Sarojini Naidu", "Premchand"], answer: "Rabindranath Tagore" },
    { question: "What is the chemical formula of water?", options: ["CO2", "O2", "H2O", "NaCl"], answer: "H2O" },
    { question: "Which is the smallest prime number?", options: ["0", "1", "2", "3"], answer: "2" },
    { question: "Which country is famous for the Eiffel Tower?", options: ["Italy", "France", "Germany", "Spain"], answer: "France" },
    { question: "Which part of the cell contains genetic material?", options: ["Nucleus", "Cytoplasm", "Cell wall", "Membrane"], answer: "Nucleus" },
    { question: "Who was the first woman Prime Minister of India?", options: ["Sarojini Naidu", "Indira Gandhi", "Pratibha Patil", "Sushma Swaraj"], answer: "Indira Gandhi" },
    { question: "Which instrument is used to measure temperature?", options: ["Barometer", "Thermometer", "Speedometer", "Hygrometer"], answer: "Thermometer" }
];

// AGE 17+: ADVANCED LEVEL
const advancedQuestions = [
    { question: "Which scientist proposed the theory of relativity?", options: ["Isaac Newton", "Albert Einstein", "Galileo Galilei", "Nikola Tesla"], answer: "Albert Einstein" },
    { question: "What is the chemical symbol of Gold?", options: ["Ag", "Au", "Fe", "Cu"], answer: "Au" },
    { question: "Which is the smallest continent?", options: ["Europe", "Asia", "Australia", "Africa"], answer: "Australia" },
    { question: "Who developed the theory of evolution by natural selection?", options: ["Charles Darwin", "Gregor Mendel", "Louis Pasteur", "Marie Curie"], answer: "Charles Darwin" },
    { question: "What is the SI unit of force?", options: ["Joule", "Watt", "Newton", "Pascal"], answer: "Newton" },
    { question: "Which is the deepest ocean in the world?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: "Pacific" },
    { question: "Who was the first Indian citizen to travel into space?", options: ["Kalpana Chawla", "Rakesh Sharma", "Sunita Williams", "Vikram Sarabhai"], answer: "Rakesh Sharma" },
    { question: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi body"], answer: "Mitochondria" },
    { question: "Which gas is most abundant in Earth's atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], answer: "Nitrogen" },
    { question: "Who founded the Maurya Empire?", options: ["Ashoka", "Chandragupta Maurya", "Harsha", "Samudragupta"], answer: "Chandragupta Maurya" }
];

// FUN EMOJI ILLUSTRATIONS
const illustrations = [
    "🦁", "🍎", "🌈", "🐄", "🕷️",
    "🐘", "🌤️", "🦜", "📅", "☀️"
];

// START QUIZ
function startQuiz() {

    username = document.getElementById("username").value.trim();
    age = Number(document.getElementById("age").value);

    document.getElementById("error").innerText = "";

    if (username === "") {
        document.getElementById("error").innerText =
            "Please enter your name!";
        return;
    }

    if (!Number.isInteger(age) || age < 5 || age > 100) {
        document.getElementById("error").innerText =
            "Please enter a valid age between 5 and 100!";
        return;
    }

    if (age <= 8) {
        questions = easyQuestions;
        ageGroup = "🟢 Easy Level (5–8 Years)";
    } else if (age <= 12) {
        questions = beginnerQuestions;
        ageGroup = "🔵 Beginner Level (9–12 Years)";
    } else if (age <= 16) {
        questions = intermediateQuestions;
        ageGroup = "🟠 Intermediate Level (13–16 Years)";
    } else {
        questions = advancedQuestions;
        ageGroup = "🟣 Advanced Level (17+ Years)";
    }

    currentQuestion = 0;
    score = 0;
    userAnswers = [];

    document.getElementById("registration").style.display = "none";
    document.getElementById("quiz").style.display = "block";
    document.getElementById("result").style.display = "none";

    document.getElementById("welcome").innerText =
        "Welcome, " + username + "! 🎉";

    document.getElementById("ageGroup").innerText = ageGroup;

    showQuestion();
}

// DISPLAY QUESTION
function showQuestion() {

    selectedAnswer = "";
    answeredCurrentQuestion = false;

    document.getElementById("quizError").innerText = "";
    document.getElementById("feedback").style.display = "none";

    document.getElementById("questionNumber").innerText =
        "Question " + (currentQuestion + 1) + " of " + questions.length;

    let q = questions[currentQuestion];

    document.getElementById("question").innerText = q.question;

    document.getElementById("questionArt").innerText =
        illustrations[currentQuestion % illustrations.length];

    let optionsHTML = "";

    q.options.forEach(function(option, index) {

        optionsHTML += `
            <label class="option">
                <input type="radio"
                       name="answer"
                       value="${option}"
                       onchange="selectAnswer(this.value)">
                ${String.fromCharCode(65 + index)}. ${option}
            </label>
        `;
    });

    document.getElementById("options").innerHTML = optionsHTML;

    document.getElementById("checkButton").style.display = "block";
    document.getElementById("nextButton").style.display = "none";
}

// SELECT ANSWER
function selectAnswer(answer) {

    if (!answeredCurrentQuestion) {
        selectedAnswer = answer;
    }
}

// CHECK ANSWER IMMEDIATELY
function checkAnswer() {

    if (selectedAnswer === "") {
        document.getElementById("quizError").innerText =
            "⚠️ Please select an answer first!";
        return;
    }

    answeredCurrentQuestion = true;

    let correctAnswer = questions[currentQuestion].answer;
    let isCorrect = selectedAnswer === correctAnswer;

    userAnswers[currentQuestion] = selectedAnswer;

    if (isCorrect) {

        score++;

        document.getElementById("feedback").innerHTML =
            "🎉 Excellent! Your answer is correct!<br>" +
            "✅ Correct Answer: " + correctAnswer;

        document.getElementById("feedback").className =
            "feedback correct-feedback";

    } else {

        document.getElementById("feedback").innerHTML =
            "😊 Good try! Keep learning!<br>" +
            "❌ Your Answer: " + selectedAnswer +
            "<br>✅ Correct Answer: " + correctAnswer;

        document.getElementById("feedback").className =
            "feedback wrong-feedback";
    }

    document.getElementById("feedback").style.display = "block";
    document.getElementById("quizError").innerText = "";

    // Disable options after checking
    document.querySelectorAll('input[name="answer"]').forEach(function(input) {
        input.disabled = true;
    });

    // Highlight correct and wrong answers
    document.querySelectorAll(".option").forEach(function(label) {

        let input = label.querySelector("input");

        if (input.value === correctAnswer) {
            label.classList.add("correct-option");
        }

        if (input.value === selectedAnswer && !isCorrect) {
            label.classList.add("wrong-option");
        }
    });

    document.getElementById("checkButton").style.display = "none";

    let nextButton = document.getElementById("nextButton");

    nextButton.style.display = "block";

    nextButton.innerText =
        currentQuestion === questions.length - 1
            ? "🏆 View Final Result"
            : "➡️ Next Question";
}

// GO TO NEXT QUESTION
function goNextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

// DISPLAY FINAL RESULT
function showResult() {

    document.getElementById("quiz").style.display = "none";
    document.getElementById("result").style.display = "block";

    let percentage = (score / questions.length) * 100;

    document.getElementById("studentName").innerText =
        "👤 Student: " + username;

    document.getElementById("finalScore").innerText =
        "🏆 Your Score: " + score + " / " + questions.length;

    document.getElementById("percentage").innerText =
        "📊 Percentage: " + percentage.toFixed(2) + "%";

    let performance;

    if (percentage >= 80) {
        performance = "🌟 Excellent Performance!";
    } else if (percentage >= 50) {
        performance = "👏 Good Job! Keep Practising!";
    } else {
        performance = "💪 Keep Learning. You Can Do It!";
    }

    document.getElementById("performance").innerText = performance;

    // FINAL ANSWER REVIEW
    let reviewHTML = "<h3>📝 Your Answer Review</h3>";

    questions.forEach(function(q, index) {

        let correct = userAnswers[index] === q.answer;

        reviewHTML += `
            <div class="answer-review ${correct ? "correct" : "wrong"}">

                <strong>Q${index + 1}. ${q.question}</strong>

                <p>Your Answer: ${userAnswers[index] || "Not answered"}</p>

                <p>Correct Answer: ${q.answer}</p>

                <b>${correct ? "✅ Correct" : "❌ Incorrect"}</b>

            </div>
        `;
    });

    document.getElementById("answerReview").innerHTML = reviewHTML;
}

// RESTART QUIZ
function restartQuiz() {

    document.getElementById("result").style.display = "none";
    document.getElementById("registration").style.display = "block";

    document.getElementById("username").value = "";
    document.getElementById("age").value = "";

    document.getElementById("error").innerText = "";

    userAnswers = [];
    score = 0;
    currentQuestion = 0;
    selectedAnswer = "";
}
