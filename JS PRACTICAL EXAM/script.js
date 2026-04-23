let products = [

    {
        id: 1,
        title: "iPhone 15 Pro",
        price: 129999,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
        category: "electronics"
    },

    {
        id: 2,
        title: "Samsung Smart TV",
        price: 55999,
        image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=500",
        category: "electronics"
    },

    {
        id: 3,
        title: "Bluetooth Speaker",
        price: 4999,
        image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500",
        category: "electronics"
    },

    {
        id: 4,
        title: "Gaming Laptop",
        price: 79999,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
        category: "electronics"
    },

    {
        id: 5,
        title: "Women Jacket",
        price: 2499,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
        category: "fashion"
    },

    {
        id: 6,
        title: "Men T-Shirt",
        price: 999,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        category: "fashion"
    },

    {
        id: 7,
        title: "Running Shoes",
        price: 3499,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
        category: "shoes"
    },

    {
        id: 8,
        title: "Casual Sneakers",
        price: 2899,
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500",
        category: "shoes"
    },

    {
        id: 9,
        title: "Wooden Chair",
        price: 4999,
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500",
        category: "home"
    },

    {
        id: 10,
        title: "Table Lamp",
        price: 1999,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
        category: "home"
    },

    {
        id: 11,
        title: "Sofa Set",
        price: 25999,
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500",
        category: "home"
    },

    {
        id: 12,
        title: "Study Desk",
        price: 7999,
        image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=500",
        category: "home"
    }

];

function displayProducts() {

    let list = document.getElementById("productList");
    list.innerHTML = "";

    products.forEach(item => {

        list.innerHTML += `
<div class="card">
<img src="${item.image}" alt="${item.title}">
<h3>${item.title}</h3>
<p><b>₹${item.price}</b></p>
<p>${item.category}</p>
</div>
`;

    });

}

displayProducts();