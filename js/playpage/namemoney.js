// 1. Get the input elements
const userNameInput = document.getElementById('userName');
const userMoneyInput = document.getElementById('userMoney');

// 2. Get the display elements on the play page
const displayName = document.getElementById('display-name');
const displayMoney = document.getElementById('display-money');
const playPage = document.getElementById('play-page');

finalStartBtn.addEventListener('click', () => {
    // 3. Capture the values from the inputs
    const nameValue = userNameInput.value;
    const moneyValue = userMoneyInput.value;

    // 4. Validate (Optional but recommended)
    if (nameValue === "" || moneyValue === "") {
        alert("enter info before playing.");
        return;
    }

    // 5. Update the play page text
    displayName.textContent = nameValue;
    displayMoney.textContent = moneyValue;

    // 6. Switch screens
    landingPage.style.display = 'none';
    signupSection.style.display = 'none';
    playPage.style.display = 'block';
});
