// Array of subjects
const subjects = [
    "Math",
    "Science",
    "History",
    "Literature"
]

//Array of actions
const actions = [
    "solving equations",
    "conducting experiments",
    "analyzing historical events",
    "interpreting literature"
]

// Array of outcomes
const outcomes = [
    "improved problem-solving skills",
    "enhanced scientific understanding",
    "deeper historical insight",
    "greater appreciation for literature"
]


//Function to generate a random message
function generateRandomMessage() {
    const subject = subjects[Math.floor(Math.random() * subjects.length)];
    const action = actions[Math.floor(Math.random() * actions.length)];
    const outcome = outcomes[Math.floor(Math.random() * outcomes.length)];

    return `By studying ${subject}, you will be ${action}, leading to ${outcome}.`;
}


console.log(generateRandomMessage());
