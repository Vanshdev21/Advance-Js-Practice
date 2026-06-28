function count() {
  let count = 0;
  function counting() {
    console.log(count);
    count++;
  }
  return counting;
}

const x = count();
x();
x();
x();
x();
