// 1  page sections
const landingPage = document.getElementById('firstpage');
const signupSection = document.getElementById('signup-section');
const playPage = document.getElementById('play-page'); // Changed from 'thirdpage'

// 2Buttons
const playBtn = document.getElementById('playNowBtn');
const BackBtn = document.getElementById('BackBtn');
const finalStartBtn = document.getElementById('finalStartBtn');
const playpageback = document.getElementById('playpageback')

// 3Input and Display elements
const userNameInput = document.getElementById('userName');
const userMoneyInput = document.getElementById('userMoney');
const displayName = document.getElementById('display-name');
const displayMoney = document.getElementById('display-money');

// "Play Now" logic
playBtn.addEventListener('click', () => {
    landingPage.style.display = 'none';
    signupSection.style.display = 'block';
});

// "Back" logic
BackBtn.addEventListener('click', () => {
    landingPage.style.display = 'block';
    signupSection.style.display = 'none';
});

// "Start Playing" logic (This handles the data transfer)
finalStartBtn.addEventListener('click', () => {
    const nameValue = userNameInput.value;
    const moneyValue = userMoneyInput.value;

    if (nameValue === "" || moneyValue === "") {
        alert("Please enter both a name and a deposit amount.");
        return;
    }

    // Update the text on the play page
    displayName.textContent = nameValue;
    displayMoney.textContent = moneyValue;

    // Switch screens correctly
    signupSection.style.display = 'none';
    playPage.style.display = 'block'; // Use 'block', not 'clock'
});
playpageback.addEventListener('click', () => {
    signupSection.style.display = 'block';
    playPage.style.display = 'none';
})