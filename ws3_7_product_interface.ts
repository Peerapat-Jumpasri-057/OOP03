interface Product {
    id: number;
    name: string;
    price: number;
}

type Status = "Available" | "Out of Stock";

function showProductSummary(product: Product, status: Status): void {
    console.log(`===================
Product ID: ${product.id}
Product Name: ${product.name}
Price: ${product.price} Baht
Status: ${status}
===================`);
}

const product1: Product = {
    id: 684245057001,
    name: "Laptop",
    price: 25000
};
const product2: Product = {
    id: 684245057002,
    name: "nintendo switch 2",
    price: 19800
};

showProductSummary(product1, "Available");
showProductSummary(product2, "Out of Stock");