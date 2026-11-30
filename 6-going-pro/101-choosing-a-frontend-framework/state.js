function createState(value, onChange) {
  return {
    get() {
      return value;
    },
    set(next) {
      value = next;
      onChange(value);
    },
  };
}

const count = createState(0, (value) => {
  console.log(`render: Books in your basket: ${value}`);
});

count.set(count.get() + 1);
count.set(count.get() + 1);
count.set(count.get() - 1);
