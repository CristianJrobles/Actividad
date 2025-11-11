const animals = [
    { name: "Perro", emoji: "🐕", category: "mamífero" },
    { name: "Vaca", emoji: "🐄", category: "mamífero" },
    { name: "Mono", emoji: "🐒", category: "mamífero" },
    { name: "Elefante", emoji: "🐘", category: "mamífero" },
    { name: "Águila", emoji: "🦅", category: "ave" },
    { name: "Loro", emoji: "🦜", category: "ave" },
    { name: "Pingüino", emoji: "🐧", category: "ave" },
    { name: "Pato", emoji: "🦆", category: "ave" },
    { name: "Serpiente", emoji: "🐍", category: "reptil" },
    { name: "Cocodrilo", emoji: "🐊", category: "reptil" },
    { name: "Tortuga", emoji: "🐢", category: "reptil" },
    { name: "Lagartija", emoji: "🦎", category: "reptil" },
    { name: "Pez", emoji: "🐠", category: "pez" },
    { name: "Tiburón", emoji: "🦈", category: "pez" },
    { name: "Ballena", emoji: "🐋", category: "mamífero" },
    { name: "Delfín", emoji: "🐬", category: "mamífero" }
];

let currentAnimalIndex = 0;
let score = { correct: 0, incorrect: 0, points: 0 };
let shuffledAnimals = [];

function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

function startGame() {
    shuffledAnimals = shuffleArray(animals);
    currentAnimalIndex = 0;
    score = { correct: 0, incorrect: 0, points: 0 };
    updateScore();
    showNextAnimal();
}

function showNextAnimal() {
    if (currentAnimalIndex >= shuffledAnimals.length) {
        endGame();
        return;
    }

    const animal = shuffledAnimals[currentAnimalIndex];
    document.getElementById('animal-emoji').textContent = animal.emoji;
    document.getElementById('animal-name').textContent = animal.name;
}

function checkAnswer(selectedCategory) {
    const currentAnimal = shuffledAnimals[currentAnimalIndex];
    const feedback = document.getElementById('feedback');
    
    if (selectedCategory === currentAnimal.category) {
        score.correct++;
        score.points += 10;
        showFeedback('¡Correcto! 🎉', 'correct');
    } else {
        score.incorrect++;
        showFeedback('Incorrecto 😔', 'incorrect');
    }
    
    updateScore();
    
    setTimeout(() => {
        currentAnimalIndex++;
        showNextAnimal();
    }, 1500);
}

function showFeedback(message, type) {
    const feedback = document.getElementById('feedback');
    feedback.textContent = message;
    feedback.className = `feedback ${type} show`;
    
    setTimeout(() => {
        feedback.classList.remove('show');
    }, 1200);
}

function updateScore() {
    document.getElementById('correct').textContent = score.correct;
    document.getElementById('incorrect').textContent = score.incorrect;
    document.getElementById('points').textContent = score.points;
}

function endGame() {
    document.getElementById('game-area').style.display = 'none';
    document.getElementById('game-over').style.display = 'block';
}

function restartGame() {
    document.getElementById('game-area').style.display = 'block';
    document.getElementById('game-over').style.display = 'none';
    startGame();
}

startGame();