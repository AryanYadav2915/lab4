/*
    Web Development Lab 4
    Prompt Quizzer - A Quiz Game

    Name: Your Name
    Roll Number: Your Roll Number
*/

// 1. Quiz questions array
const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "new delhi"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who is the President of Russia?",
        answer: "vladimir putin"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    }
];

// 2. Function to run the quiz
function runQuiz() {

    // 3. Initialize score
    let score = 0;

    // 4. Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Display question and take user input
        let userAnswer = prompt(
            "Question " + (i + 1) + ":\n\n" +
            quizQuestions[i].question
        );

        // 5. Convert answer to lowercase
        // 6. Remove extra spaces
        let correctUserAnswer = (userAnswer || "")
            .toLowerCase()
            .trim();

        // Normalize the correct answer too
        let correctAnswer = quizQuestions[i].answer
            .toLowerCase()
            .trim();

        // 7. Check the answer
        if (correctUserAnswer === correctAnswer) {

            // Increase score
            score++;

            // 8. Give correct answer feedback
            alert("Correct Answer!\n\nYour score: " + score);

        } else {

            // Give wrong answer feedback
            alert(
                "Wrong Answer!\n\n" +
                "Correct answer: " +
                quizQuestions[i].answer
            );
        }
    }

    // 9. Display final score
    alert(
        "Quiz Completed!\n\n" +
        "Your final score is: " +
        score + " out of " +
        quizQuestions.length
    );
}

// 10. Start the quiz
runQuiz();