function mySetInterval(callback, delay) {
  let timer;

  function run() {
    callback();
    timer = setTimeout(run, delay);
  }

  timer = setTimeout(run, delay);

  return timer;
}

function myClearInterval(id) {
  clearTimeout(id);
}

module.exports = { mySetInterval, myClearInterval };
