// Cau 1
console.log("Cau 1");
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

// Cau 2
console.log("Cau 2");
const products = [
  new Product(1, "iPhone 15 Pro", 35000000, 10, "Electronics", true),
  new Product(2, "Samsung S24", 28000000, 5, "Electronics", true),
  new Product(3, "MacBook Air M2", 25000000, 0, "Electronics", false),
  new Product(4, "Chuột Logitech", 500000, 50, "Accessories", true),
  new Product(5, "Bàn phím cơ", 1500000, 20, "Accessories", true),
  new Product(6, "Tai nghe Sony", 3500000, 0, "Accessories", true),
];

console.log(products);

// Cau 3
console.log("Cau 3");
const nameAndPrice = products.map((item) => {
  return { name: item.name, price: item.price };
});

console.log(nameAndPrice);

// Cau 4
console.log("Cau 4");
const inStockProducts = products.filter((item) => {
  return item.quantity > 0;
});

console.log(inStockProducts);

// Cau 5
console.log("Cau 5");
const hasExpensiveProduct = products.some(
  (product) => product.price > 30000000,
);

console.log(hasExpensiveProduct);

// Cau 6
console.log("Cau 6");
const accessories = products.filter((item) => {
  return item.category === "Accessories";
});

const allAccessoriesAvailable = accessories.every((item) => {
  return item.isAvailable == true;
});

console.log(allAccessoriesAvailable);

// Cau 7
console.log("Cau 7");
const totalInventoryValue = products.reduce((total, product) => {
  return total + product.price * product.quantity;
}, 0);

console.log(totalInventoryValue);

// Cau 8
console.log("Cau 8");
for (const product of products) {
  console.log(`${product.name} - ${product.category} - ${product.isAvailable}`);
}

// Cau 9
console.log("Cau 9");
const firstProduct = products[0];
for (const key in firstProduct) {
  console.log(`${key} - ${firstProduct[key]}`);
}

// Cau 10
console.log("Cau 10");
const activeProducts = products.filter((item) => {
  return item.quantity > 0 && item.isAvailable;
});
console.log(activeProducts);
