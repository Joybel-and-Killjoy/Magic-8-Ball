const questionBox = document.getElementById('question');
const submitButton = document.getElementById('submit');
const answerOutput = document.getElementById('answer');
const clearButton = document.getElementById('clear');

const positiveAnswers = ["Yes!", "Absolutely!", "Without a doubt!", "It is certain", "It is decidedly so.", "Yes definitely.", "You may rely on it!", "As I see it, yes.", "Most likely.", "Outlook good.", "Stars point to yes."];
const neutralAnswers = ["Maybe.", "Ask again later.", "Not sure...", "Unclear."];
const negativeAnswers = ["Nope.", "Nah.", "Don't count on it.", "My reply is no.", "My sources say no.", "Very doubtful."];


submitButton.addEventListener('click', function() {
    const random = Math.random();
    let category;

    if (questionBox.value.trim() === '') {
        alert("Ask me something first!");
        return;
    }

    if(random < 1/3) {
        category = positiveAnswers;
    } else if(random < 2/3) {
        category = neutralAnswers;
    } else {
        category = negativeAnswers;
    }

    const answer = category[Math.floor(Math.random() * category.length)];
    answerOutput.textContent = `Magic response: ${answer}`;
})

clearButton.addEventListener('click', function() {
    questionBox.value = '';
})

