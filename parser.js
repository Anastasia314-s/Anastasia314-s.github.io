(function() {
    async function loadData() {
        const response = await fetch('data.json?t=' + Date.now());
        const data = await response.json();
        return data.happyUsers;
    }

    async function updateUsers() {
        const element = document.querySelector('.header_card_3');
        if (element) {
            const value = await loadData();
            element.textContent = value.toLocaleString('ru-RU') + ' +';
        }
    }

    updateUsers();
    setInterval(updateUsers, 5000);
})();
