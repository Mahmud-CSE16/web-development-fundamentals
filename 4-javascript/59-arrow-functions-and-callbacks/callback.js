function repeat(times, action) {
  for (let i = 1; i <= times; i++) {
    action(i);
  }
}

const announce = (round) => console.log(`Round ${round}`);

repeat(3, announce);
