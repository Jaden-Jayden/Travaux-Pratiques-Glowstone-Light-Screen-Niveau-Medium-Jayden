const form = document.getElementById('add-form');

form.addEventListener('submit', create);

function create(event){
    event.preventDefault(); // stop reload

    const input = document.getElementById('light-name');
    const value = input.value;

    // simple validation
    if (value.length < 3) {
        document.getElementById('name-error').textContent = "Name too short";
        return;
    }

    document.getElementById('name-error').textContent = "";

    // create card
    const card = document.createElement('div');
    card.className = 'light-card light-off';

    const img = document.createElement('img');
    img.src = "assets/glowstone-off.webp";
    card.appendChild(img);
    // title
    const title = document.createElement('h3');
    title.textContent = value;

    // status
    const status = document.createElement('span');
    status.className = 'status-badge';
    status.textContent = "OFF";

    // button
    const toggleBtn = document.createElement('button');
    toggleBtn.textContent = "Toggle";

    toggleBtn.addEventListener('click', () => {
    if (card.classList.contains('light-off')) {
        card.classList.replace('light-off', 'light-on');
        status.textContent = "ON";
        img.src = "assets/glowstone-on.webp"; // 👈 add this
    } else {
        card.classList.replace('light-on', 'light-off');
        status.textContent = "OFF";
        img.src = "assets/glowstone-off.webp"; // 👈 add this
    }
});

    // assemble
    card.appendChild(title);
    card.appendChild(status);
    card.appendChild(toggleBtn);

    // add to grid
    document.getElementById('lights-grid').appendChild(card);

    // clear input
    input.value = "";
}