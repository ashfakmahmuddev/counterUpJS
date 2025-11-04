let counterUp = document.querySelectorAll(".counterUp");

const array = Array.from(counterUp);

array.map((item) => {
  let counter = 0;
  function count() {
    counter++;
    item.innerHTML = counter;
    if (counter == item.dataset.number) {
      clearInterval(stop);
    }
  }

  let stop = setInterval(function () {
    count();
  }, 1000 / item.dataset.number);
});
