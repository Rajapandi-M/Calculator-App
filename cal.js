 const display = document.getElementById('display');

  function Number(input) {
    display.value += input;
  }

  function clean() {
    display.value = "";
  }

  function cal() {
    display.value = eval(display.value);
  }

  function del() {
    display.value = display.value.slice(0, -1);
  }
