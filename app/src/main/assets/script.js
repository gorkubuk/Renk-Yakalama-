class ColorCatchGame {
    constructor() {
        this.score = 0;
        this.timeLeft = 60;
        this.gameActive = false;
        this.timerInterval = null;
        this.bubbleInterval = null;
        this.bubbles = [];
        this.targetColor = null;
        this.colors = [
            '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', 
            '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2',
            '#F8B739', '#E74C3C', '#3498DB', '#2ECC71',
            '#9B59B6', '#E67E22', '#1ABC9C', '#F39C12'
        ];
        
        this.init();
    }
    
    init() {
        this.gameArea = document.getElementById('game-area');
        this.startScreen = document.getElementById('start-screen');
        this.gameOverScreen = document.getElementById('game-over-screen');
        this.scoreElement = document.getElementById('score');
        this.timerElement = document.getElementById('timer');
        this.targetColorElement = document.getElementById('target-color');
        this.startBtn = document.getElementById('start-btn');
        this.restartBtn = document.getElementById('restart-btn');
        this.finalScoreElement = document.getElementById('final-score');
        
        // Tıklama ve dokunma olayları
        this.startBtn.addEventListener('click', () => this.startGame());
        this.startBtn.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.startGame();
        });
        
        this.restartBtn.addEventListener('click', () => this.restartGame());
        this.restartBtn.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.restartGame();
        });
        
        // Mobil için scroll ve zoom engelleme
        this.preventDefaultBehavior();
        
        // Ekran yönü değişikliği
        window.addEventListener('orientationchange', () => {
            setTimeout(() => {
                this.handleResize();
            }, 100);
        });
        
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }
    
    preventDefaultBehavior() {
        // Çift dokunma zoom'u engelle
        let lastTouchEnd = 0;
        document.addEventListener('touchend', (e) => {
            const now = Date.now();
            if (now - lastTouchEnd <= 300) {
                e.preventDefault();
            }
            lastTouchEnd = now;
        }, false);
        
        // Scroll engelleme
        document.addEventListener('touchmove', (e) => {
            if (e.target.closest('.game-area')) {
                e.preventDefault();
            }
        }, { passive: false });
    }
    
    handleResize() {
        // Ekran boyutu değiştiğinde baloncukları yeniden konumlandır
        this.bubbles.forEach(bubble => {
            if (bubble.parentNode) {
                const size = parseInt(bubble.style.width);
                const maxX = this.gameArea.offsetWidth - size;
                const maxY = this.gameArea.offsetHeight - size;
                
                let x = parseFloat(bubble.style.left);
                let y = parseFloat(bubble.style.top);
                
                if (x > maxX) x = maxX;
                if (y > maxY) y = maxY;
                if (x < 0) x = 0;
                if (y < 0) y = 0;
                
                bubble.style.left = x + 'px';
                bubble.style.top = y + 'px';
            }
        });
    }
    
    startGame() {
        this.startScreen.style.display = 'none';
        this.gameOverScreen.style.display = 'none';
        this.gameActive = true;
        this.score = 0;
        this.timeLeft = 60;
        this.updateScore();
        this.updateTimer();
        this.setTargetColor();
        this.startTimer();
        this.startBubbleGeneration();
    }
    
    restartGame() {
        this.clearBubbles();
        this.startGame();
    }
    
    setTargetColor() {
        this.targetColor = this.colors[Math.floor(Math.random() * this.colors.length)];
        this.targetColorElement.style.backgroundColor = this.targetColor;
    }
    
    startTimer() {
        this.timerInterval = setInterval(() => {
            this.timeLeft--;
            this.updateTimer();
            
            if (this.timeLeft <= 0) {
                this.endGame();
            }
        }, 1000);
    }
    
    startBubbleGeneration() {
        this.bubbleInterval = setInterval(() => {
            if (this.gameActive) {
                this.createBubble();
            }
        }, 1000);
    }
    
    createBubble() {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        
        // Rastgele renk seç (hedef renk olma ihtimali %30)
        const isTargetColor = Math.random() < 0.3;
        const color = isTargetColor ? this.targetColor : this.colors[Math.floor(Math.random() * this.colors.length)];
        
        // Mobil için daha büyük baloncuklar (60-100px mobil, 40-80px masaüstü)
        const isMobile = window.innerWidth <= 768;
        const minSize = isMobile ? 60 : 40;
        const maxSize = isMobile ? 100 : 80;
        const size = Math.random() * (maxSize - minSize) + minSize;
        bubble.style.width = size + 'px';
        bubble.style.height = size + 'px';
        bubble.style.backgroundColor = color;
        
        // Rastgele pozisyon
        const maxX = this.gameArea.offsetWidth - size;
        const maxY = this.gameArea.offsetHeight - size;
        bubble.style.left = Math.random() * maxX + 'px';
        bubble.style.top = Math.random() * maxY + 'px';
        
        // Tıklama ve dokunma olayları
        const handleInteraction = (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.handleBubbleClick(bubble, color);
        };
        
        bubble.addEventListener('click', handleInteraction);
        bubble.addEventListener('touchend', handleInteraction);
        
        // Otomatik kaldırma (5 saniye sonra)
        setTimeout(() => {
            if (bubble.parentNode) {
                bubble.remove();
                this.bubbles = this.bubbles.filter(b => b !== bubble);
            }
        }, 5000);
        
        this.gameArea.appendChild(bubble);
        this.bubbles.push(bubble);
        
        // Animasyon için
        bubble.style.animationDelay = Math.random() * 0.5 + 's';
    }
    
    handleBubbleClick(bubble, color) {
        if (!this.gameActive) return;
        
        if (color === this.targetColor) {
            // Doğru renk!
            this.score += 10;
            this.updateScore();
            bubble.classList.add('correct');
            this.createParticles(bubble, color);
            
            setTimeout(() => {
                bubble.remove();
                this.bubbles = this.bubbles.filter(b => b !== bubble);
            }, 300);
            
            // Yeni hedef renk seç (bazen)
            if (Math.random() < 0.3) {
                this.setTargetColor();
            }
        } else {
            // Yanlış renk!
            bubble.classList.add('wrong');
            this.score = Math.max(0, this.score - 5);
            this.updateScore();
        }
    }
    
    createParticles(bubble, color) {
        const rect = bubble.getBoundingClientRect();
        const gameAreaRect = this.gameArea.getBoundingClientRect();
        const centerX = rect.left - gameAreaRect.left + rect.width / 2;
        const centerY = rect.top - gameAreaRect.top + rect.height / 2;
        
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.backgroundColor = color;
            particle.style.left = centerX + 'px';
            particle.style.top = centerY + 'px';
            
            const angle = (Math.PI * 2 * i) / 8;
            const distance = 30;
            particle.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
            particle.style.setProperty('--dy', Math.sin(angle) * distance + 'px');
            
            this.gameArea.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 600);
        }
    }
    
    updateScore() {
        this.scoreElement.textContent = this.score;
    }
    
    updateTimer() {
        this.timerElement.textContent = this.timeLeft;
        if (this.timeLeft <= 10) {
            this.timerElement.style.color = '#E74C3C';
            this.timerElement.style.animation = 'pulse 0.5s ease-in-out infinite';
        } else {
            this.timerElement.style.color = '#667eea';
            this.timerElement.style.animation = 'none';
        }
    }
    
    clearBubbles() {
        this.bubbles.forEach(bubble => bubble.remove());
        this.bubbles = [];
    }
    
    endGame() {
        this.gameActive = false;
        clearInterval(this.timerInterval);
        clearInterval(this.bubbleInterval);
        this.clearBubbles();
        
        this.finalScoreElement.textContent = this.score;
        this.gameOverScreen.style.display = 'block';
    }
}

// Oyunu başlat
window.addEventListener('DOMContentLoaded', () => {
    new ColorCatchGame();
});
