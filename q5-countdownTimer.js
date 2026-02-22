function createCountdown(seconds, onTick, onComplete) {
  let remaining = seconds;
  let timer = null;
  let paused = false;

  function start() {
    timer = setInterval(() => {
      if (!paused) {
        remaining--;
        onTick(remaining);

        if (remaining <= 0) {
          clearInterval(timer);
          onComplete();
        }
      }
    }, 1000);
  }

  function pause() {
    paused = true;
  }

  function resume() {
    paused = false;
  }

  start();

  return {
    pause,
    resume,
  };
}

module.exports = createCountdown;
