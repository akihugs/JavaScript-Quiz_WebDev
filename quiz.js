
// ==========================================
// JAVASCRIPT QUIZ GAME
// ==========================================

// 1. Array containing quiz questions and answers

const quizQuestions = [
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which language is used to style web pages?",
        answer: "css"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answer: "let"
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        answer: "//"
    },
    {
        question: "Which method converts a string to lowercase?",
        answer: "tolowercase()"
    },
    {
        question: "Which loop is used to iterate through an array using an index?",
        answer: "for"
    },
    {
        question: "Which function displays a popup message in JavaScript?",
        answer: "alert()"
    },
    {
        question: "Which method removes whitespace from both ends of a string?",
        answer: "trim()"
    }
];


// 2. Function to run the quiz

function runQuiz() {

    // 3. Initialize score
    let score = 0;

    alert("Welcome to the JavaScript Quiz Game!\n\nAnswer all 8 questions and test your knowledge.");

    // 4. Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // 5. Get user input
        let userAnswer = prompt(
            "Question " + (i + 1) + ":\n\n" +
            quizQuestions[i].question
        );

        // 6. Normalize user input
        userAnswer = (userAnswer || "").toLowerCase().trim();

        // 7. Check the answer
        if (userAnswer === quizQuestions[i].answer) {

            score++;

            // 8. Correct answer feedback
            alert("Correct! Well done!");

        } else {

            // Incorrect answer feedback
            alert(
                "Incorrect!\n\n" +
                "Your answer: " + (userAnswer || "No answer") +
                "\nCorrect answer: " + quizQuestions[i].answer
            );
        }
    }

    // 9. Display final score
    alert(
        "QUIZ COMPLETED!\n\n" +
        "Your final score: " + score + " / " + quizQuestions.length +
        "\n\nThank you for playing!"
    );
}


// 10. Start the quiz
runQuiz();
