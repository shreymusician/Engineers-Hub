document.addEventListener('DOMContentLoaded', () => {
    const wordDisplay = document.getElementById('word-display');
    const scrambledWordDisplay = document.getElementById('scrambled-word');
    const guessInput = document.getElementById('guess-input');
    const submitBtn = document.getElementById('submit-btn');
    const hintBtn = document.getElementById('hint-btn');
    const newGameBtn = document.getElementById('new-game-btn');
    const messageDisplay = document.getElementById('message');
    const scoreDisplay = document.getElementById('score');
    const timerDisplay = document.getElementById('timer');
    
    let currentWord = '';
    let scrambledWord = '';
    let score = 0;
    let timer = 60;
    let timerInterval;
    let revealedLetters = [];
    
    // Word list
    const words = [
        'javascript', 'programming', 'algorithm', 'variable', 
        'function', 'database', 'network', 'internet', 
        'website', 'application', 'developer', 'computer'
    ];
    
    // Initialize game
    function initGame() {
        clearInterval(timerInterval);
        score = 0;
        timer = 60;
        scoreDisplay.textContent = score;
        timerDisplay.textContent = timer;
        messageDisplay.textContent = '';
        guessInput.value = '';
        revealedLetters = [];
        
        // Start timer
        timerInterval = setInterval(updateTimer, 1000);
        
        // Start with a new word
        newWord();
    }
    
    // Update timer
    function updateTimer() {
        timer--;
        timerDisplay.textContent = timer;
        
        if (timer <= 0) {
            clearInterval(timerInterval);
            alert(`Time's up! Your final score is ${score}`);
            initGame();
        }
    }
    
    // Get a new word
    function newWord() {
        // Select random word
        const randomIndex = Math.floor(Math.random() * words.length);
        currentWord = words[randomIndex];
        
        // Scramble the word
        scrambledWord = scrambleWord(currentWord);
        scrambledWordDisplay.textContent = scrambledWord;
        
        // Reset word display
        wordDisplay.textContent = '_ '.repeat(currentWord.length);
        revealedLetters = Array(currentWord.length).fill(false);
        
        // Clear message and input
        messageDisplay.textContent = '';
        guessInput.value = '';
        guessInput.focus();
    }
    
    // Scramble a word
    function scrambleWord(word) {
        let characters = word.split('');
        for (let i = characters.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [characters[i], characters[j]] = [characters[j], characters[i]];
        }
        return characters.join('');
    }
    
    // Check guess
    function checkGuess() {
        const guess = guessInput.value.trim().toLowerCase();
        
        if (guess === currentWord) {
            // Correct guess
            score += 10;
            scoreDisplay.textContent = score;
            messageDisplay.textContent = 'Correct!';
            wordDisplay.textContent = currentWord;
            
            setTimeout(() => {
                newWord();
            }, 1500);
        } else {
            // Incorrect guess
            messageDisplay.textContent = 'Try again!';
            guessInput.value = '';
            guessInput.focus();
        }
    }
    
    // Provide hint
    function provideHint() {
        // Find indices of letters that haven't been revealed yet
        const hiddenIndices = [];
        for (let i = 0; i < revealedLetters.length; i++) {
            if (!revealedLetters[i]) {
                hiddenIndices.push(i);
            }
        }
        
        if (hiddenIndices.length > 0) {
            // Reveal one letter
            const randomIndex = hiddenIndices[Math.floor(Math.random() * hiddenIndices.length)];
            revealedLetters[randomIndex] = true;
            
            // Update word display
            let displayText = '';
            for (let i = 0; i < currentWord.length; i++) {
                if (revealedLetters[i]) {
                    displayText += currentWord[i] + ' ';
                } else {
                    displayText += '_ ';
                }
            }
            wordDisplay.textContent = displayText;
            
            // Deduct points for hint
            score = Math.max(0, score - 2);
            scoreDisplay.textContent = score;
        }
    }
    
    // Event listeners
    submitBtn.addEventListener('click', checkGuess);
    hintBtn.addEventListener('click', provideHint);
    newGameBtn.addEventListener('click', newWord);
    guessInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkGuess();
        }
    });
    
    // Start the game
    initGame();
});