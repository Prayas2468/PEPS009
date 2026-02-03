function once(fn) {
  let done = false;

  return function (...args) {
    if (done) return;
    done = true;
    return fn.apply(this, args);
  };
}

function greet() {
  console.log("Hello");
}

const greetOnce = once(greet);

greetOnce(); // Hello
greetOnce(); // no output
greetOnce(); // no output
