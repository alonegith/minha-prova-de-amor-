/* ============================================
   PARA SOFIA - JAVASCRIPT INTERATIVO
   ============================================ */

// ============================================
// CONFIGURAÇÕES PERSONALIZÁVEIS
// ============================================

// 📅 DATA DE INÍCIO DO RELACIONAMENTO (ANO, MÊS-1, DIA, HORA, MINUTO)
// Exemplo: 15 de Janeiro de 2023 às 14:30
const START_DATE = new Date(2025, 8, 6, 12, 0, 0);

// 🎵 ID DO VÍDEO DO YOUTUBE (substitua pelo ID da sua música)
const YOUTUBE_VIDEO_ID = 'LjhCEhWiKXk'; // Exemplo: 'dQw4w9WgXcQ'

// 📸 FOTOS DA GALERIA (adicione suas fotos aqui)
const GALLERY_PHOTOS = [
    {
        src: 'WhatsApp Image 2026-02-11 at 06.52.47.jpeg',
        caption: 'Nosso primeiro encontro 💕'
    },
    {
        src: 'WhatsApp Image 2026-02-11 at 06.52.48 (1).jpeg',
        caption: 'Momento inesquecível juntos'
    },
    {
        src: 'WhatsApp Image 2026-02-11 at 06.52.48.jpeg',
        caption: 'Você ilumina meus dias'
    },
    {
        src: 'WhatsApp Image 2026-02-11 at 06.52.49 (1).jpeg',
        caption: 'Amor infinito ❤️'
    },
    {
        src: 'WhatsApp Image 2026-02-11 at 06.52.49 (2).jpeg',
        caption: 'Meu lugar favorito é ao seu lado'
    },
    {
        src: 'WhatsApp Image 2026-02-11 at 06.52.49.jpeg',
        caption: 'Para sempre nós'
    }
];

// 💌 DECLARAÇÃO ROMÂNTICA (efeito máquina de escrever)
const DECLARATION_TEXT = `Sofia,

Desde o momento em que você entrou na minha vida, 
tudo ganhou mais cor, mais sentido, mais amor.

Você é a razão do meu sorriso mais genuíno,
a calma nos meus dias agitados,
e a certeza de que o amor verdadeiro existe.

Cada segundo ao seu lado é um presente,
cada olhar seu é um tesouro,
e cada "eu te amo" é a expressão mais pura 
do que sinto por você.

Obrigado por ser minha inspiração,
minha melhor amiga,
e o amor da minha vida.`;

// 🎯 MILESTONES DO JOGO (frases por quantidade de cliques)
const MILESTONES = {
    0: 'Clique no coração para começar...',
    10: 'Isso amor continua 💕',
    25: 'Meu coração já é quase todo seu. ❤️',
    50: 'Amor infinito desbloqueado! 💖',
    100: 'Você venceu: amor eterno! 🏆💕 kkkk'
};

// ============================================
// VARIÁVEIS GLOBAIS
// ============================================

let clickCount = 0;
let isTyping = false;

// ============================================
// INICIALIZAÇÃO
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initFloatingHearts();
    initMouseHearts();
    initTypewriter();
    initLoveButton();
    initHeartGame();
    initGallery();
    initMusicPlayer();
    initTimer();
    initScrollAnimations();
    initSmoothScroll();
});

// ============================================
// PARTÍCULAS DE FUNDO
// ============================================

function initParticles() {
    const container = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = `particle ${Math.random() > 0.5 ? 'red' : ''}`;
        
        // Posição aleatória
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        // Animação aleatória
        particle.style.animationDelay = `${Math.random() * 3}s`;
        particle.style.animationDuration = `${2 + Math.random() * 2}s`;
        
        container.appendChild(particle);
    }
}

// ============================================
// CORAÇÕES FLUTUANTES
// ============================================

function initFloatingHearts() {
    const container = document.getElementById('floating-hearts');
    const heartCount = 15;
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝'];
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        
        // Posição e animação aleatórias
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.animationDuration = `${10 + Math.random() * 10}s`;
        heart.style.animationDelay = `${Math.random() * 5}s`;
        heart.style.fontSize = `${15 + Math.random() * 20}px`;
        
        container.appendChild(heart);
    }
}

// ============================================
// EFEITO DE CORAÇÕES NO MOUSE
// ============================================

function initMouseHearts() {
    const container = document.getElementById('cursor-hearts');
    let lastHeartTime = 0;
    const heartDelay = 50; // ms entre corações
    
    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastHeartTime < heartDelay) return;
        lastHeartTime = now;
        
        createCursorHeart(e.clientX, e.clientY);
    });
    
    // Efeito de explosão ao clicar
    document.addEventListener('click', (e) => {
        createHeartExplosion(e.clientX, e.clientY);
    });
}

function createCursorHeart(x, y) {
    const container = document.getElementById('cursor-hearts');
    const heart = document.createElement('div');
    heart.className = 'cursor-heart';
    heart.textContent = '❤️';
    
    // Posição inicial
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    
    // Direção aleatória
    const tx = (Math.random() - 0.5) * 100;
    heart.style.setProperty('--tx', `${tx}px`);
    
    container.appendChild(heart);
    
    // Remover após animação
    setTimeout(() => heart.remove(), 1500);
}

function createHeartExplosion(x, y) {
    const container = document.getElementById('cursor-hearts');
    const miniHearts = ['❤️', '💕', '💖', '💗'];
    const count = 8;
    
    for (let i = 0; i < count; i++) {
        const heart = document.createElement('div');
        heart.className = 'cursor-heart';
        heart.textContent = miniHearts[Math.floor(Math.random() * miniHearts.length)];
        heart.style.left = `${x}px`;
        heart.style.top = `${y}px`;
        heart.style.fontSize = '12px';
        
        // Explosão em todas as direções
        const angle = (i / count) * Math.PI * 2;
        const distance = 50 + Math.random() * 50;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance - 100;
        
        heart.style.setProperty('--tx', `${tx}px`);
        heart.style.animation = `cursor-heart-float 1s ease-out forwards`;
        heart.style.transform = `translate(${tx}px, ${ty}px)`;
        
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);
    }
}

// ============================================
// EFEITO MÁQUINA DE ESCREVER
// ============================================

function initTypewriter() {
    const element = document.getElementById('typewriter-text');
    let index = 0;
    
    // Criar cursor
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    
    function type() {
        if (index < DECLARATION_TEXT.length) {
            element.textContent = DECLARATION_TEXT.substring(0, index + 1);
            element.appendChild(cursor);
            index++;
            
            // Velocidade variável para parecer mais natural
            const delay = Math.random() * 50 + 30;
            setTimeout(type, delay);
        } else {
            // Piscar cursor no final
            cursor.style.animation = 'blink 1s infinite';
        }
    }
    
    // Iniciar após delay
    setTimeout(type, 1000);
}

// ============================================
// BOTÃO DE AMOR FIXO
// ============================================

function initLoveButton() {
    const button = document.getElementById('love-button');
    const message = document.getElementById('love-message');
    
    button.addEventListener('click', () => {
        // Vibração da tela
        document.body.classList.add('shake');
        setTimeout(() => document.body.classList.remove('shake'), 500);
        
        // Explosão de corações
        const rect = button.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                createHeartExplosion(
                    centerX + (Math.random() - 0.5) * 100,
                    centerY + (Math.random() - 0.5) * 100
                );
            }, i * 50);
        }
        
        // Mostrar mensagem
        message.classList.remove('hidden');
        
        // Esconder após 3 segundos
        setTimeout(() => {
            message.classList.add('hidden');
        }, 3000);
    });
}

// ============================================
// JOGO - CLIQUE NO CORAÇÃO
// ============================================

function initHeartGame() {
    const bigHeart = document.getElementById('big-heart');
    const counter = document.getElementById('click-counter');
    const loveBar = document.getElementById('love-bar');
    const milestoneText = document.getElementById('milestone-text');
    
    bigHeart.addEventListener('click', () => {
        clickCount++;
        
        // Atualizar contador com animação
        counter.textContent = clickCount;
        counter.style.animation = 'none';
        setTimeout(() => {
            counter.style.animation = 'heart-pulse 0.3s ease';
        }, 10);
        
        // Pulsar coração
        bigHeart.classList.add('pulse');
        setTimeout(() => bigHeart.classList.remove('pulse'), 300);
        
        // Atualizar barra de amor (máx 100 cliques = 100%)
        const percentage = Math.min((clickCount / 100) * 100, 100);
        loveBar.style.width = `${percentage}%`;
        
        // Verificar milestones
        updateMilestone(clickCount, milestoneText);
        
        // Efeito visual no clique
        createHeartExplosion(
            bigHeart.getBoundingClientRect().left + 100,
            bigHeart.getBoundingClientRect().top + 100
        );
    });
}

function updateMilestone(count, element) {
    const milestones = Object.keys(MILESTONES).map(Number).sort((a, b) => b - a);
    
    for (const milestone of milestones) {
        if (count >= milestone) {
            if (element.textContent !== MILESTONES[milestone]) {
                element.style.opacity = '0';
                setTimeout(() => {
                    element.textContent = MILESTONES[milestone];
                    element.style.opacity = '1';
                }, 200);
            }
            break;
        }
    }
}

// ============================================
// GALERIA DE FOTOS
// ============================================

function initGallery() {
    const grid = document.getElementById('gallery-grid');
    const modal = document.getElementById('photo-modal');
    const modalImg = document.getElementById('modal-img');
    const modalCaption = document.getElementById('modal-caption');
    const closeModal = document.querySelector('.close-modal');
    
    // Criar itens da galeria
    GALLERY_PHOTOS.forEach((photo, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item fade-in';
        item.innerHTML = `
            <img src="${photo.src}" alt="${photo.caption}" loading="lazy">
            <div class="gallery-caption">${photo.caption}</div>
        `;
        
        item.addEventListener('click', () => {
            modalImg.src = photo.src;
            modalCaption.textContent = photo.caption;
            modal.classList.add('active');
        });
        
        grid.appendChild(item);
    });
    
    // Fechar modal
    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
    
    // Fechar com ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            modal.classList.remove('active');
        }
    });
}

// ============================================
// PLAYER DE MÚSICA
// ============================================

function initMusicPlayer() {
    const iframe = document.getElementById('youtube-player');
    const musicButton = document.querySelector('.music-button');
    
    // Substituir VIDEO_ID no iframe
    if (YOUTUBE_VIDEO_ID !== 'VIDEO_ID') {
        iframe.src = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=0&rel=0`;
        musicButton.href = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`;
    }
    
    // Efeito visual no botão
    musicButton.addEventListener('click', (e) => {
        // Criar corações ao redor do botão
        const rect = musicButton.getBoundingClientRect();
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                createCursorHeart(
                    rect.left + Math.random() * rect.width,
                    rect.top + Math.random() * rect.height
                );
            }, i * 100);
        }
    });
}

// ============================================
// CONTADOR DE TEMPO
// ============================================

function initTimer() {
    updateTimer();
    setInterval(updateTimer, 1000);
}

function updateTimer() {
    const now = new Date();
    const diff = now - START_DATE;
    
    // Cálculos
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    // Atualizar DOM
    document.getElementById('days').textContent = days.toString().padStart(3, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// ============================================
// ANIMAÇÕES DE SCROLL
// ============================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observar elementos com fade-in
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
    
    // Observar seções para animação
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// ============================================
// SCROLL SUAVE
// ============================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const offsetTop = target.offsetTop - 80; // Compensar nav fixa
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// UTILITÁRIOS
// ============================================

// Prevenir scroll durante animações intensas
function preventScroll(duration = 500) {
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
        document.body.style.overflow = '';
    }, duration);
}

// Criar efeito de brilho em elemento
function addGlowEffect(element, color = '#00aeff') {
    element.style.boxShadow = `0 0 30px ${color}, 0 0 60px ${color}40`;
    setTimeout(() => {
        element.style.boxShadow = '';
    }, 1000);
}

// ============================================
// EFEITOS EXTRAS
// ============================================

// Parallax suave no scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero-content');
    
    if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Efeito de brilho aleatório em palavras importantes
setInterval(() => {
    const titles = document.querySelectorAll('.section-title');
    const randomTitle = titles[Math.floor(Math.random() * titles.length)];
    
    if (randomTitle) {
        randomTitle.style.textShadow = '0 0 40px currentColor';
        setTimeout(() => {
            randomTitle.style.textShadow = '';
        }, 1000);
    }
}, 5000);

console.log('💕 Para Sofia: Site carregado com amor! 💕');
