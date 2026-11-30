function repeat(times, action) {
  for (let i = 1; i <= times; i++) {
    action(i);
  }
}

repeat(2, (n) => console.log(`Copy ${n} packed`));
repeat(2, (n) => console.log(`Label ${n} printed`));
