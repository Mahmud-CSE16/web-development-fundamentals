interface Book {
  title: string;
  price: number;
}

const text = '{"titel": "Dune", "price": "12.99"}';

const loose: any = JSON.parse(text);
const total: number = loose.price + 1;
console.log(loose.title, total);

const trusted = JSON.parse(text) as Book;
console.log(trusted.title, trusted.price + 1);
