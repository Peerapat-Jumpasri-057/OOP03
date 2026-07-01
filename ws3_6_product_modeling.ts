type Category = "Electronics" | "Clothing" | "Food";

interface Product {
    readonly id: number;
    name: string;
    category: Category;
    price: number;
}

const products: Product[] = [
    { id: 1, name: "Laptop", category: "Electronics", price: 25000 },
    { id: 2, name: "T-Shirt", category: "Clothing", price: 500 },
    { id: 3, name: "Milk", category: "Food", price: 60 },
    { id: 4, name: "Phone", category: "Electronics", price: 18000 },
    { id: 5, name: "Bread", category: "Food", price: 45 }
];

function filterProducts(
    products: Product[],
    category: Category
): Product[] {
    return products.filter(product => product.category === category);
}

console.log(filterProducts(products, "Electronics"));