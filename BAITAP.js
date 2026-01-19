//bai1
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}
//bai2
const products = [
  new Product(1, "Laptop", 1000, 5, "Electronics", true),
  new Product(2, "Mouse", 25, 0, "Accessories", true),
  new Product(3, "Keyboard", 254, 0, "Accessories", true),
  new Product(4, "Monitor", 300, 3, "Electronics", false),
  new Product(5, "Headphones", 60, 8, "Accessories", true)
];
//bai3

NewArray = products.map(function(product) {
  return {
    name: product.name,
    price: product.price
  };
}); 
  
console.log('Câu 3 ' ,NewArray); 
//bai4
NewArray2 = products.filter(function(p) {
  return  p.quantity > 0;
}); 
console.log('Câu 4 ' ,NewArray2);
//bài 5
NewArray3 = products.some(function(p) {
  return p.price >30 ;
});
console.log('Câu 5 ' ,NewArray3);
//bai 6
NewArray4 = products
  .filter(p => p.category === "Accessories")
  .every(p => p.isAvailable === true);
console.log('Câu 6 ' ,NewArray4);
//bai7
NewArray5 = products.reduce(function(total, p) {
  return total + (p.price * p.quantity);
}, 0);
console.log('Câu 7 ' ,NewArray5);
//bai8
console.log('Câu 8 ' );
for (const p of products) {
  console.log(`${p.name} - ${p.category} - ${p.isAvailable ? "Đang bán" : "Ngừng bán"}`);
}
//bai 9
console.log('Câu 9 ' );
const productEx = products[1];

for (const key in productEx) {
  console.log(`${key}: ${productEx[key]}`);
}
//bai 10
console.log('Câu 10 ' ); 
const cau10 = products
  .filter(p => p.isAvailable==true && p.quantity > 0)
  .map(p => p.name);

console.log(cau10);
