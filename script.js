const form = document.getElementById('flashcard-form');
const questionInput = document.getElementById('question');
const answerInput = document.getElementById('answer');
const cardContainer = document.getElementById('card-container');
const form = document.getElementById('flashcard-form');
const questionInput = document.getElementById('question');
const answerInput = document.getElementById('answer');
const cardContainer = document.getElementById('card-container');

const builderView = document.getElementById('builder-view');
const quizView = document.getElementById('quiz-view');
const toggleQuizBtn = document.getElementById('toggle-quiz-btn');
const quizCardContainer = document.getElementById('quiz-card-container');
const quizProgress = document.getElementById('quiz-progress');

let deck = localStorage.getItem('studyDeck') ? JSON.parse(localStorage.getItem('studyDeck')) : [];
let isQuizMode = false;
let currentQuizIndex = 0;

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const newCard = {
        question: questionInput.value,
        answer: answerInput.value,
        showingAnswer: false 
    };

    deck.push(newCard);
    localStorage.setItem('studyDeck', JSON.stringify(deck));
    form.reset();
    renderDeck();
});

function renderDeck() {
    cardContainer.innerHTML = '';

    deck.forEach((card, index) => {
        const wrapper = document.createElement('div');
        wrapper.classList.add('flashcard-wrapper');

        const cardDiv = document.createElement('div');
        cardDiv.classList.add('flashcard');
        if (card.showingAnswer) cardDiv.classList.add('flipped');

        const frontFace = document.createElement('div');
        frontFace.classList.add('card-face', 'card-front');
        frontFace.innerHTML = `<p>${card.question}</p>`;

        const backFace = document.createElement('div');
        backFace.classList.add('card-face', 'card-back');
        backFace.innerHTML = `<p>${card.answer}</p>`;

        const deleteBtn = document.createElement('button');
        deleteBtn.innerHTML = '&times;';
        deleteBtn.classList.add('delete-btn');
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation(); 
            deleteCard(index);
        });

        cardDiv.appendChild(frontFace);
        cardDiv.appendChild(backFace);
        wrapper.appendChild(cardDiv);
        wrapper.appendChild(deleteBtn);

        wrapper.addEventListener('click', () => {
            card.showingAnswer = !card.showingAnswer;
            cardDiv.classList.toggle('flipped');
            localStorage.setItem('studyDeck', JSON.stringify(deck));
        });

        cardContainer.appendChild(wrapper);
    });
}

function deleteCard(index) {
    deck.splice(index, 1);
    localStorage.setItem('studyDeck', JSON.stringify(deck));
    renderDeck();
}

/* Quiz Mode Functions */
window.toggleQuizMode = function() {
    if (deck.length === 0) {
        alert("Add some cards to your deck first!");
        return;
    }

    isQuizMode = !isQuizMode;

    if (isQuizMode) {
        // Reset state
        currentQuizIndex = 0;
        deck.forEach(c => c.showingAnswer = false);
        
        builderView.classList.add('hidden');
        quizView.classList.remove('hidden');
        toggleQuizBtn.textContent = "Exit Quiz Mode";
        toggleQuizBtn.style.backgroundColor = "#f44336";
        renderQuizCard();
    } else {
        quizView.classList.add('hidden');
        builderView.classList.remove('hidden');
        toggleQuizBtn.textContent = "Start Quiz Mode";
        toggleQuizBtn.style.backgroundColor = "#ff9800";
        renderDeck();
    }
};

function renderQuizCard() {
    quizCardContainer.innerHTML = '';
    const card = deck[currentQuizIndex];

    quizProgress.textContent = `Card ${currentQuizIndex + 1} of ${deck.length}`;

    const wrapper = document.createElement('div');
    wrapper.classList.add('flashcard-wrapper');

    const cardDiv = document.createElement('div');
    cardDiv.classList.add('flashcard');
    if (card.showingAnswer) cardDiv.classList.add('flipped');

    const frontFace = document.createElement('div');
    frontFace.classList.add('card-face', 'card-front');
    frontFace.innerHTML = `<p>${card.question}</p>`;

    const backFace = document.createElement('div');
    backFace.classList.add('card-face', 'card-back');
    backFace.innerHTML = `<p>${card.answer}</p>`;

    cardDiv.appendChild(frontFace);
    cardDiv.appendChild(backFace);
    wrapper.appendChild(cardDiv);

    wrapper.addEventListener('click', () => {
        card.showingAnswer = !card.showingAnswer;
        cardDiv.classList.toggle('flipped');
    });

    quizCardContainer.appendChild(wrapper);
}

window.nextQuizCard = function() {
    if (currentQuizIndex < deck.length - 1) {
        currentQuizIndex++;
        deck[currentQuizIndex].showingAnswer = false;
        renderQuizCard();
    }
};

window.prevQuizCard = function() {
    if (currentQuizIndex > 0) {
        currentQuizIndex--;
        deck[currentQuizIndex].showingAnswer = false;
        renderQuizCard();
    }
};

renderDeck();
let deck = localStorage.getItem('studyDeck') ? JSON.parse(localStorage.getItem('studyDeck')) : [];

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const questionText = questionInput.value;
    const answerText = answerInput.value;

    const newCard = {
        question: questionText,
        answer: answerText,
        showingAnswer: false 
    };

    deck.push(newCard);

    localStorage.setItem('studyDeck', JSON.stringify(deck));

    form.reset();
    renderDeck();
});

function renderDeck() {
    cardContainer.innerHTML = '';

    deck.forEach((card, index) => {
        const cardDiv = document.createElement('div');
        cardDiv.classList.add('flashcard');
        
        const textPara = document.createElement('p');
        textPara.textContent = card.showingAnswer ? card.answer : card.question;
        cardDiv.appendChild(textPara);

        const deleteBtn = document.createElement('button');
        deleteBtn.innerHTML = '&times;'; 
        deleteBtn.classList.add('delete-btn');
        
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation(); 
            deleteCard(index);
        });
        cardDiv.appendChild(deleteBtn);

        cardDiv.addEventListener('click', () => {
            card.showingAnswer = !card.showingAnswer;
            textPara.textContent = card.showingAnswer ? card.answer : card.question;
        });

        cardContainer.appendChild(cardDiv);
    });
}

function deleteCard(index) {
    
    deck.splice(index, 1);
    
    localStorage.setItem('studyDeck', JSON.stringify(deck));
    
    renderDeck();
}

renderDeck();