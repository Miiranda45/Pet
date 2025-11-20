document.addEventListener('DOMContentLoaded', () => {
    const dicasDoDia = [
        "Faça 3 minutos de carinho consciente no seu pet hoje.",
        "Experimente um novo petisco saudável com seu amigo.",
        "Reserve 10 minutos para uma brincadeira interativa.",
        "Explore um novo caminho durante o passeio diário.",
        "Ensine um novo truque ao seu pet com reforço positivo."
    ];

    const dicasDeHumor = {
        feliz: "Seu pet está feliz! Que tal um passeio extra para celebrar?",
        ansioso: "Seu pet parece ansioso. Tente criar um ambiente calmo e oferecer um brinquedo que ele goste.",
        agitado: "Seu pet está agitado. Uma boa corrida ou uma brincadeira de buscar pode ajudar a gastar essa energia.",
        preguicoso: "Um dia de preguiça! Respeite o ritmo do seu pet, mas que tal um carinho na barriga?"
    };

    // Ritual do Dia
    const dicaDoDiaElement = document.getElementById('dica-do-dia');
    const randomIndex = Math.floor(Math.random() * dicasDoDia.length);
    dicaDoDiaElement.textContent = dicasDoDia[randomIndex];

    // Mapa de Humor
    const moodButtons = document.querySelectorAll('.mood-btn');
    const dicaDeHumorElement = document.getElementById('dica-de-humor');
    moodButtons.forEach(button => {
        button.addEventListener('click', () => {
            const mood = button.dataset.mood;
            dicaDeHumorElement.textContent = dicasDeHumor[mood];
        });
    });

    // Perfil Pet Zen
    const modal = document.getElementById('modal-pet');
    const addPetBtn = document.getElementById('add-pet-btn');
    const closeBtn = document.querySelector('.close-btn');
    const petForm = document.getElementById('pet-form');
    const perfisContainer = document.getElementById('perfis-container');

    let pets = JSON.parse(localStorage.getItem('pets')) || [];

    const renderizarPerfis = () => {
        perfisContainer.innerHTML = '';
        pets.forEach(pet => {
            const perfilCard = document.createElement('div');
            perfilCard.classList.add('perfil-card');
            perfilCard.innerHTML = `
                <h3>${pet.name}</h3>
                <p><strong>Rotina:</strong> ${pet.routine}</p>
                <p><strong>Vacinas:</strong> ${pet.vaccines}</p>
                <p><strong>Gostos:</strong> ${pet.likes}</p>
                <p><strong>Conquistas:</strong> ${pet.achievements}</p>
            `;
            perfisContainer.appendChild(perfilCard);
        });
    };

    addPetBtn.onclick = () => {
        modal.style.display = 'block';
    };

    closeBtn.onclick = () => {
        modal.style.display = 'none';
    };

    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    };

    petForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newPet = {
            name: document.getElementById('pet-name').value,
            routine: document.getElementById('pet-routine').value,
            vaccines: document.getElementById('pet-vaccines').value,
            likes: document.getElementById('pet-likes').value,
            achievements: document.getElementById('pet-achievements').value,
        };
        pets.push(newPet);
        localStorage.setItem('pets', JSON.stringify(pets));
        renderizarPerfis();
        modal.style.display = 'none';
        petForm.reset();
    });

    renderizarPerfis();
});