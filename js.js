document.addEventListener('DOMContentLoaded', () => {
    // --- PERSONALIZAR AQUI ---
    const startDate = new Date('2025-04-12T00:00:00');
    const myName = "Italo";
    const herName = "Seu Amor";

    // Lista de imagens para a galeria
    const galleryImages = [
        "img4.jpeg",
        "img7.jpeg"
    ];

    const allSurprises = [
        { title: "Uma Mensagem do Coração!", text: "Você é a melodia mais linda da minha vida. Eu te amo!" },
        { title: "Um Abraço Virtual!", text: "Estou te enviando o abraço mais apertado e carinhoso do mundo! Sinta-se abraçada(o)!" },
        { title: "Sua Beleza", text: "Seu sorriso ilumina qualquer ambiente. Você é a pessoa mais linda que conheço. Eu amo cada detalhe seu." },
        { title: "Pensando em Você", text: "Eu não consigo parar de pensar em você. Meu dia fica mais feliz só de lembrar do seu rosto." },
        { title: "Meu Amor", text: "Você é a razão do meu sorriso. Obrigado por ser a pessoa incrível que você é." },
        { title: "Um Desejo para Você!", text: "Desejo que seu dia seja tão lindo e brilhante quanto seu sorriso. Você merece toda a felicidade!" }
    ];

    const allComfortMessages = [
        "Meu amor, lembre-se que dias ruins também terminam. Estou aqui para o que precisar. Meu ombro é seu, sempre.",
        "Não se esqueça de que você é a pessoa mais forte e incrível que eu conheço. Essa dor vai passar. Estou aqui te abraçando, mesmo de longe.",
        "Às vezes, só precisamos de um abraço. Sinta o meu, bem apertado. Vai ficar tudo bem. Eu te amo.",
        "Sua felicidade é a minha. Quando você está triste, meu mundo para. Me diga o que posso fazer para te fazer sorrir, meu bem.",
        "Não importa o que aconteça, você nunca está sozinha(o). Estou com você em cada pensamento. Respire fundo e lembre-se que juntos somos mais fortes.",
        "A dor de hoje se transformará em força amanhã. Não desista. Você é meu maior orgulho. Eu te amo incondicionalmente.",
        "Sei que as coisas estão difíceis, mas lembre-se de que a luz no fim do túnel é o nosso amor. Você vai superar isso.",
        "Meu amor, seu coração é enorme e sei que a dor é grande agora. Mas saiba que ele é o meu lugar favorito no mundo. Estou aqui para te ajudar a curá-lo.",
        "Que o meu carinho seja um curativo para sua alma hoje. Te envio todo o meu amor e energia positiva para que você se sinta melhor. ♥",
        "Você é a pessoa mais importante da minha vida. Sua dor é minha dor. Não se sinta só, estou aqui para te segurar. Eu te amo mais que tudo.",
        "O mundo pode ser cruel, mas o nosso amor é um refúgio seguro. Entre e descanse. Estou aqui para cuidar de você.",
        "Lembre-se de todas as vezes que superamos obstáculos juntos. Este é apenas mais um, e vamos passar por ele, de mãos dadas. Eu te amo, minha força."
    ];
    
    // Função para obter o índice do dia
    function getDailyIndex(arrayLength) {
        const today = new Date();
        const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const dayDifference = Math.floor((startOfToday - startDate) / (1000 * 60 * 60 * 24));
        return dayDifference % arrayLength;
    }
    
    // Obter as mensagens do dia
    const surpriseIndex = getDailyIndex(allSurprises.length);
    const comfortIndex = getDailyIndex(allComfortMessages.length);
    const dailySurprise = allSurprises[surpriseIndex];
    const dailyComfortMessage = allComfortMessages[comfortIndex];


    // --- CONTEÚDO DINÂMICO ---
    const herNameElements = document.querySelectorAll('#her-name');
    const myNameElement = document.getElementById('my-name');
    const herNameMenuElement = document.getElementById('her-name-menu');

    herNameElements.forEach(el => el.textContent = herName);
    if (myNameElement) {
        myNameElement.textContent = myName;
    }
    if (herNameMenuElement) {
        herNameMenuElement.textContent = herName;
    }

    // --- CONTADOR DE SONHOS ---
    const countdownEl = document.getElementById('countdown');
    if (countdownEl) {
        function updateCountdown() {
            const now = new Date();
            const diff = now.getTime() - startDate.getTime();
            const seconds = Math.floor(diff / 1000);
            const minutes = Math.floor(seconds / 60);
            const hours = Math.floor(minutes / 60);
            const days = Math.floor(hours / 24);
            const years = Math.floor(days / 365.25);
            const remainingDays = Math.floor(days % 365.25);
            const remainingHours = hours % 24;
            const remainingMinutes = minutes % 60;
            const remainingSeconds = seconds % 60;
            countdownEl.innerHTML = `${years} anos, ${remainingDays} dias, ${remainingHours}h ${remainingMinutes}m ${remainingSeconds}s`;
        }
        setInterval(updateCountdown, 1000);
        updateCountdown();
    }

    // --- GALERIA DO CORAÇÃO ---
    const carouselTrack = document.getElementById('carousel-track');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let slideIndex = 0;

    if (carouselTrack) {
        const totalSlides = galleryImages.length;
        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', () => {
                slideIndex = (slideIndex > 0) ? slideIndex - 1 : totalSlides - 1;
                updateCarousel();
            });
            nextBtn.addEventListener('click', () => {
                slideIndex = (slideIndex < totalSlides - 1) ? slideIndex + 1 : 0;
                updateCarousel();
            });
        }
        function updateCarousel() {
            const offset = -slideIndex * 100;
            carouselTrack.style.transform = `translateX(${offset}%)`;
        }
        updateCarousel();
    }

    // --- CAIXA MÁGICA DE SURPRESAS ---
    const surpriseBtn = document.getElementById('surprise-btn');
    const surpriseModal = document.getElementById('surprise-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const surpriseTitle = document.getElementById('surprise-title');
    const surpriseText = document.getElementById('surprise-text');

    if (surpriseBtn) {
        surpriseBtn.addEventListener('click', () => {
            surpriseTitle.textContent = dailySurprise.title;
            surpriseText.textContent = dailySurprise.text;
            surpriseModal.style.display = 'flex';
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            surpriseModal.style.display = 'none';
        });
    }

    if (surpriseModal) {
        window.addEventListener('click', (event) => {
            if (event.target === surpriseModal) {
                surpriseModal.style.display = 'none';
            }
        });
    }

    // --- MENSAGEM DE CONFORTO ---
    const comfortBtn = document.getElementById('comfort-btn');
    const comfortModal = document.getElementById('comfort-modal');
    const closeComfortModalBtn = document.getElementById('close-comfort-modal');
    const comfortMessageEl = document.getElementById('comfort-message');

    if (comfortBtn) {
        comfortBtn.addEventListener('click', () => {
            comfortMessageEl.textContent = dailyComfortMessage;
            comfortModal.style.display = 'flex';
        });
    }

    if (closeComfortModalBtn) {
        closeComfortModalBtn.addEventListener('click', () => {
            comfortModal.style.display = 'none';
        });
    }

    if (comfortModal) {
        window.addEventListener('click', (event) => {
            if (event.target === comfortModal) {
                comfortModal.style.display = 'none';
            }
        });
    }
});