// game.js - Lógica básica do jogo e áudio

document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const startButton = document.getElementById('startButton');
    const overlayMenu = document.getElementById('overlayMenu');
    const audio = document.getElementById('starWarsTheme');

    let gameRunning = false;

    // Função para iniciar o jogo
    function startGame() {
        overlayMenu.style.display = 'none';
        gameRunning = true;
        // Tocar áudio
        audio.play().catch(err => console.error('Erro ao tocar áudio:', err));
        // Aqui você pode adicionar a lógica do jogo
    }

    // Event listener para o botão iniciar
    startButton.addEventListener('click', startGame);

    // Exemplo básico de loop do jogo (placeholder)
    function gameLoop() {
        if (gameRunning) {
            // Limpar canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            // Desenhar algo básico, por exemplo
            ctx.fillStyle = 'black';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = 'white';
            ctx.font = '20px Arial';
            ctx.fillText('Jogo Star Wars - Em desenvolvimento', 200, 300);
        }
        requestAnimationFrame(gameLoop);
    }

    gameLoop();
});