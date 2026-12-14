    
    let productInfo = [];
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");

    function updateCartCount() {
      document.getElementById("cart-count").textContent = cart.length;
    }

    updateCartCount();

    async function getProducts() {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();

        // console.log(data);
        console.log(data.products);
        productInfo = data.products;
        getInfo(data.products)

      } catch (error) {
        console.error("Error:", error);
      }
    }
    let y = getProducts();


   let getInfo = (products) => {
    outerBox.innerHTML = products.map((ele)=>{
     return`
        <div id="product-card">
        <div class="product-image-wrap">
          <span class="product-badge">-${Math.round(ele.discountPercentage)}%</span>
          <img src="${ele.thumbnail}" alt="${ele.title}">
        </div>
        <div class="product-card-content">
          <div class="product-rating"><span>★</span> ${ele.rating.toFixed(1)} <small>(${ele.stock} in stock)</small></div>
          <h4>${ele.title}</h4>
          <p class="product-price">₹${Math.round(ele.price * 92).toLocaleString("en-IN")}</p>
          <p class="product-category">${ele.category}</p>
          <p class="product-description">${ele.description}</p>
          <button class="add-to-cart" type="button" onclick="addToCart(${ele.id})">
            <span>${cart.some((item) => item.id === ele.id) ? "✓" : "+"}</span>
            ${cart.some((item) => item.id === ele.id) ? "Added to cart" : "Add to cart"}
          </button>
        </div>
        </div>
        `;
    })
};

function addToCart(productId) {
    const product = productInfo.find((item) => item.id === productId);

    if (!product || cart.some((item) => item.id === productId)) {
        return;
    }

    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    getInfo(productInfo);
}

function filterItems(){
    let search = document.getElementById("search").value;

    if(search == "high-price")
    {
        highPrice();
    }else if(search == "low-price"){
        lowPrice();
    }
}


function highPrice() {

    let highProduct = productInfo
    highProduct.sort((a, b)=>{
        return b.price - a.price ;
    })

    getInfo(highProduct)
}

function lowPrice() {

    let lowProduct = productInfo
    lowProduct.sort((a, b)=>{
        return a.price - b.price ;
    })

    getInfo(lowProduct)
}
