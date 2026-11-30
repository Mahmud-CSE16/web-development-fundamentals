const text = '{"titel": "Dune", "price": "12.99"}';

const data: unknown = JSON.parse(text);
const total: number = data.price + 1;
console.log(data.title, total);
