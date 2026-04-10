document.addEventListener('DOMContentLoaded', function() {

  const audio = document.getElementById('star-music');
  let musicStarted = false;
  let redirectTimer = null;
  let fallbackTriggered = false;

  if (!audio) {
    console.error("❌ Elemento de áudio não encontrado!");
    return;
  }

  audio.volume = 0.5;

  // Quando a música terminar naturalmente → ir para main.html
  audio.addEventListener('ended', function() {
    if (fallbackTriggered) return;
    fallbackTriggered = true;
    if (redirectTimer) clearTimeout(redirectTimer);
    window.location.href = 'main.html';
  });

  audio.addEventListener('error', function(e) {
    console.error("❌ Erro no áudio:", e);
  });

  function startExperience() {
    if (musicStarted) return;

    audio.play()
      .then(() => {
        musicStarted = true;

        // Fallback: redireciona após 33s caso 'ended' não dispare
        redirectTimer = setTimeout(function() {
          if (!fallbackTriggered) {
            fallbackTriggered = true;
            window.location.href = 'main.html';
          }
        }, 33000);
      })
      .catch(function(err) {
        console.error("❌ Erro ao dar play:", err);
      });
  }

  // ESPAÇO: inicia ou pausa/despausa
  document.addEventListener('keydown', function(e) {
    if (e.code === "Space" || e.keyCode === 32) {
      e.preventDefault();
      if (!musicStarted) {
        startExperience();
      } else {
        if (audio.paused) {
          audio.play();
        } else {
          audio.pause();
        }
      }
    }
  });

});
