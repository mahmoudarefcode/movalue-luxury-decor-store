
  
let menuToggle = document.getElementById("menu-toggle");
let bars = document.querySelector(".fa-bars");
let xMark = document.querySelector(".fa-xmark");
let navBar = document.querySelector(".nav-bar")
let searchToggle = document.querySelector(".search-toggle")
let searchPanel = document.getElementById("search-panel")
let searchInput = document.getElementById("search-input")
let cartCount = document.getElementById("count");

let cartToggle = document.querySelector(".cart-item button");
let cartOverlay = document.getElementById("cart-overlay");
let cartClose = document.getElementById("cart-close");
let cartContainer = document.getElementById("cart-container");
let cartTotalElement = document.getElementById("cart-total");
let checkoutButton = document.getElementById("checkout-button");
let checkoutOverlay = document.getElementById("checkout-overlay");
let checkoutClose = document.getElementById("checkout-close");
let checkoutContent = document.getElementById("checkout-content");




menuToggle.addEventListener("click",()=>{
  bars.classList.toggle("active");
  xMark.classList.toggle("active");
  navBar.classList.toggle("active");
})

searchToggle.addEventListener("click", () => {
  
  searchPanel.hidden = !searchPanel.hidden;
  
  if (!searchPanel.hidden) {
    searchInput.focus();
  }
});




searchPanel.addEventListener("submit", function(e) {
    e.preventDefault();

    updateProducts();

    searchPanel.hidden = true;
});





const products = [
    {
        id: 1,
        name: "مرآة مضيئة بتصميم كلاسيكي",
        category: "mirror",
        categoryName: "المرايا المضيئة",
        price: 6500,
        oldPrice: 7900,
        badge: "اختيار مميز",
        description: "تصميم أنيق يضيف عمقًا وإضاءة دافئة للمكان.",
        image: "images/product1.jpg"
    },
    {
        id: 2,
        name: "استاند بدلة خشبي فاخر",
        category: "valet",
        categoryName: "استاندات البدلات",
        price: 5500,
        oldPrice: 6700,
        badge: "الأكثر طلباً",
        description: "لمسة كلاسيكية أنيقة للمكاتب والغرف.",
        image: "images/product2.jpg"
    },
    {
        id: 3,
        name: "ساعة حائط ديكورية كلاسيكية",
        category: "decor",
        categoryName: "الإكسسوارات الفاخرة",
        price: 4200,
        oldPrice: 4900,
        badge: "وصل حديثًا",
        description: "قطعة ديكورية لإكمال تفاصيل المساحات الراقية.",
        image: "images/product3.jpg"
    },
    {
        id: 4,
        name: "لمبة جاز كلاسيكية فاخرة",
        category: "lamp",
        categoryName: "الإضاءة الكلاسيكية",
        price: 1700,
        oldPrice: 2200,
        badge: "الأكثر طلباً",
        description: "إضاءة دافئة مستوحاة من سحر المصابيح القديمة.",
        image: "images/product4.jpg"
    },
    {
        id: 5,
        name: "مرآة أنيقة بإطار فاخر",
        category: "mirror",
        categoryName: "المرايا المضيئة",
        price: 6799,
        oldPrice: 7300,
        badge: "تصميم راقٍ",
        description: "خطوط متوازنة تناسب الديكورات الكلاسيكية.",
        image: "images/product5.png"
    },
    {
        id: 6,
        name: "مصباح طاولة كلاسيكي",
        category: "lamp",
        categoryName: "الإضاءة الكلاسيكية",
        price: 1600,
        oldPrice: 2200,
        badge: "تصميم عملي",
        description: "إضاءة جانبية لأجواء هادئة ودافئة.",
        image: "images/product6.jpeg"
    },
    {
        id: 7,
        name: "قطعة ديكور بطابع فاخر",
        category: "decor",
        categoryName: "الإكسسوارات الفاخرة",
        price: 3000,
        oldPrice: 3450,
        badge: "قطعة أنيقة",
        description: "تفاصيل بسيطة تمنح الأثاث حضورًا مختلفًا.",
        image: "images/product7.jpg"
    },
    {
        id: 8,
        name: "ديكورات كلاسيكية",
        category: "decor",
        categoryName: "الإكسسوارات الفاخرة",
        price: 5500,
        oldPrice: 6400,
        badge: "تصميم عملي",
        description: "تفاصيل بسيطة تمنح الأثاث حضوراً مختلفًا",
        image: "images/product8.jpeg"
    }
];

 
 
 let favorites = JSON.parse(localStorage.getItem("movalue-favorites")) || [];
 
 let cart = JSON.parse(localStorage.getItem("movalue-cart")) || [];
 
 
 
 
 cartToggle.addEventListener("click", () => {
  cartOverlay.classList.add("active");
});

cartClose.addEventListener("click", () => {
  cartOverlay.classList.remove("active");
});

 cartOverlay.addEventListener("click", (event) => {
  if (event.target === cartOverlay) {
    cartOverlay.classList.remove("active");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    cartOverlay.classList.remove("active");
  }
});

 
 
let wishlistToggle = document.querySelector(".wishlist-toggle");
let wishlistOverlay = document.getElementById("wishlist-overlay");
let wishlistClose = document.getElementById("wishlist-close");

wishlistToggle.addEventListener("click", () => {
  wishlistOverlay.classList.add("active");
});

wishlistClose.addEventListener("click", () => {
  wishlistOverlay.classList.remove("active");
});

wishlistOverlay.addEventListener("click", (e) => {
  if (e.target === wishlistOverlay) {
    wishlistOverlay.classList.remove("active");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    wishlistOverlay.classList.remove("active");
  }
});


let productsContainer = document.getElementById("products-container");

let favoritesContainer = document.getElementById("favorites-container");

let favoritesCount = document.getElementById("favorites-count");



function updateFavoritesCount() {

  favoritesCount.textContent = favorites.length;
}
updateFavoritesCount();
updateCartCount();


// تحديث عداد سلة التسوق
function updateCartCount() {
  cartCount.textContent = cart.reduce((total, product) => {
    return total + product.quantity;
  }, 0);
}




favoritesContainer.addEventListener("click", (event) => {

  let wishlistButton = event.target.closest(".wishlist-button");

  if (!wishlistButton) {
    return;
  }

  let productId = Number(wishlistButton.dataset.id);

  favorites = favorites.filter((id) => {
    return id !== productId;
  });

  localStorage.setItem(
    "movalue-favorites",
    JSON.stringify(favorites)
  );
  
  updateFavoritesCount();
  displayFavorites();
  displayProducts();
});




function displayFavorites() {

  let favoriteProducts = products.filter((product) => {
    return favorites.includes(product.id);
  });
  
  if (favoriteProducts.length === 0) {

  favoritesContainer.innerHTML = `
    <p class="no-products">
      لم تضف أي منتجات إلى المفضلة بعد.
    </p>
  `;
  return;
}
  
  let favoriteHTML = favoriteProducts.map((product) => {

    return `
      <div class="product-card">

        <div class="product-image-wrap">

  <img
    src="${product.image}"
    alt="${product.name}"
    class="product-image"
  >

  <button
    class="wishlist-button active"
    type="button"
    data-id="${product.id}"
  >
    <i class="fa-solid fa-heart"></i>
  </button>

</div>

        <div class="product-info">

          <span class="product-category">
            ${product.categoryName}
          </span>

          <h3 class="product-name">
            ${product.name}
          </h3>

          <p class="product-description">
            ${product.description}
          </p>

          <div class="product-price-row">
            <span class="product-price">
              ${product.price.toLocaleString("ar-EG")} ج.م
            </span>
          </div>

        </div>

      </div>
    `;

  }).join("");

  favoritesContainer.innerHTML = favoriteHTML;

}

displayFavorites();





function displayCart() {

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <p class="no-products">
        سلة التسوق فارغة حاليًا.
      </p>
    `;
    
    cartTotalElement.textContent = "0 جنيه";
    
    return;
  }
  
  let cartProducts = cart.map((item) => {

  let product = products.find((product) => {
    return product.id === item.id;
  });

  return {
    ...product,
    quantity: item.quantity
  };

});
  
  let cartHTML = cartProducts.map((product) => {

  return `
    <div class="product-card">

      <div class="product-image-wrap">
        <img
          src="${product.image}"
          alt="${product.name}"
          class="product-image"
        >
      </div>

      <div class="product-info">

        <span class="product-category">
          ${product.categoryName}
        </span>

        <h3 class="product-name">
          ${product.name}
        </h3>

        <p class="product-description">
          ${product.description}
        </p>

        <span class="product-price">
          ${product.price.toLocaleString("ar-EG")} جنيه
        </span>
        
        <p class="cart-item-total">
  الإجمالي:
  ${(product.price * product.quantity).toLocaleString("ar-EG")} جنيه
</p>
        
        <div class="cart-quantity-controls">

  <button
    class="quantity-decrease"
    data-id="${product.id}"
    type="button"
  >-</button>

  <span class="cart-quantity">
    ${product.quantity}
  </span>

  <button
    class="quantity-increase"
    data-id="${product.id}"
    type="button"
  >+</button>

</div>
   
   <button
  class="remove-cart-button"
  data-id="${product.id}"
  type="button"
>
  <i class="fa-solid fa-trash"></i>
  حذف المنتج
</button>

      </div>

    </div>
  `;

}).join("");

cartContainer.innerHTML = cartHTML;

  let cartTotal = cart.reduce((total, item) => {

  let product = products.find((product) => {
    return product.id === item.id;
  });

  return total + (product.price * item.quantity);

}, 0);

cartTotalElement.textContent =
  cartTotal.toLocaleString("ar-EG") + " جنيه";
}

displayCart()





cartContainer.addEventListener("click", (event) => {

  let increaseButton = event.target.closest(".quantity-increase");
  let decreaseButton = event.target.closest(".quantity-decrease");
  let removeButton = event.target.closest(".remove-cart-button");
  
  if (increaseButton || decreaseButton || removeButton) {

    let clickedButton = increaseButton || decreaseButton || removeButton;

    let productId = Number(clickedButton.dataset.id);

    let selectedProduct = cart.find((item) => {
      return item.id === productId;
    });

    if (increaseButton) {
      selectedProduct.quantity++;
    }

    if (decreaseButton && selectedProduct.quantity > 1) {
      selectedProduct.quantity--;
    }
    
    if (removeButton) {
  cart = cart.filter((item) => {
    return item.id !== productId;
  });
}

    localStorage.setItem(
      "movalue-cart",
      JSON.stringify(cart)
    );

    updateCartCount();
    displayCart();

  }

});






productsContainer.addEventListener("click", (event) => {
  
  let cartButton = event.target.closest(".add-cart-button");

if (cartButton) {
  let productId = Number(cartButton.dataset.id);
  
  let selectedProduct = products.find((product) => {
  return product.id === productId;
});

let existingProduct = cart.find((item) => {
  return item.id === productId;
});

if (existingProduct) {
  existingProduct.quantity++;
} else {
  cart.push({
    id: selectedProduct.id,
    quantity: 1
  });
}

localStorage.setItem(
  "movalue-cart",
  JSON.stringify(cart) );
  updateCartCount();
  displayCart();
}
  
  
  let wishlistButton = event.target.closest(".wishlist-button");

  if (!wishlistButton) {
    return;
  }

  let productId = Number(wishlistButton.dataset.id);

  let heartIcon = wishlistButton.querySelector("i");

  if (favorites.includes(productId)) {

    favorites = favorites.filter((id) => {
      return id !== productId;
    });

    wishlistButton.classList.remove("active");

    heartIcon.classList.remove("fa-solid");
    heartIcon.classList.add("fa-regular");

  } else {

    favorites.push(productId);

    wishlistButton.classList.add("active");

    heartIcon.classList.remove("fa-regular");
    heartIcon.classList.add("fa-solid");

  }

  localStorage.setItem(
    "movalue-favorites",
    JSON.stringify(favorites)
  );
  
  updateFavoritesCount();
  displayFavorites();
});






function displayProducts(productsToDisplay = products) {
  
  if (productsToDisplay.length === 0) {

  productsContainer.innerHTML = `
    <p class="no-products">
      عذرًا، لا توجد منتجات تطابق بحثك.
    </p>
  `;
  return;
}

let productHTML = productsToDisplay.map((product) => {

return `

  <div class="product-card">  <div class="product-image-wrap">  

  <img  
    src="${product.image}"  
    alt="${product.name}"  
    class="product-image"  
  >  

  <span class="product-badge">  
    ${product.badge}  
  </span>  

  <button
  class="wishlist-button ${favorites.includes(product.id) ? "active" : ""}"
  type="button"
  data-id="${product.id}"
>
  <i class="${favorites.includes(product.id) ? "fa-solid" : "fa-regular"} fa-heart"></i>
  </button>  

</div>  

<div class="product-info">  

  <span class="product-category">  
    ${product.categoryName}  
  </span>  

  <h3 class="product-name">  
    ${product.name}  
  </h3>  

  <p class="product-description">  
    ${product.description}  
  </p>  

  <div class="product-price-row">  

    <span class="product-price">  
      ${product.price.toLocaleString("ar-EG")}  
    </span>  

    <span class="price-currency">  
      جنيه  
    </span>  

    <span class="old-price">  
      ${product.oldPrice.toLocaleString("ar-EG")}  
    </span>  

  </div>  

  <button class="add-cart-button" type="button"
    data-id="${product.id}">  
    <i class="fa-solid fa-cart-shopping"></i>  
    أضف إلى السلة  
  </button>  

</div>

  </div>  
`;  }).join("");

productsContainer.innerHTML = productHTML;

}

displayProducts();








/* make update category & search*/
let currentCategory = "all"

function updateProducts() {
  
  let searchValue = searchInput.value.trim().toLowerCase();
  
  let filteredProducts = products.filter((product) => {
    
    let matchesCategory =
      currentCategory === "all" || product.category === currentCategory;
    
    let matchesSearch = product.name.toLowerCase().includes(searchValue);
    
    return matchesCategory && matchesSearch;
  })
  displayProducts(filteredProducts)
  
}


/* filter buttons to category */
let filterButton = document.querySelectorAll(".filter-button")

filterButton.forEach((button) => {

  button.addEventListener("click", () => {
    filterButton.forEach((btn) => {
      btn.classList.remove("active");
    });
    button.classList.add("active");

    currentCategory = button.dataset.filter;

    updateProducts();

  });

});



/* search */
searchInput.addEventListener("input", () => {
  
  updateProducts();
  
});







// Open Checkout Modal
checkoutButton.addEventListener("click", () => {

  if (cart.length === 0) {

    checkoutContent.innerHTML = `
      <div class="checkout-empty">

        <i class="fa-solid fa-bag-shopping"></i>

        <h3>سلتك فارغة حاليًا</h3>

        <p>
          لم تقم بإضافة أي منتجات بعد.
          اكتشف مجموعتنا واختر القطع التي تناسب ذوقك.
        </p>

        <button
          class="continue-shopping"
          id="continue-shopping"
          type="button"
        >
          تصفح المنتجات
          <i class="fa-solid fa-arrow-left"></i>
        </button>

      </div>
    `;

  }
  
  else {

  let checkoutProducts = cart.map((item) => {

    let product = products.find((product) => {
      return product.id === item.id;
    });

    return {
      ...product,
      quantity: item.quantity
    };

  });

  let checkoutHTML = checkoutProducts.map((product) => {

    return `
      <div class="checkout-product">

        <div class="checkout-product-image">
          <img src="${product.image}" alt="${product.name}">
        </div>

        <div class="checkout-product-info">

          <h4>${product.name}</h4>

          <p>
            الكمية: ${product.quantity}
          </p>

          <strong>
            ${(product.price * product.quantity).toLocaleString("ar-EG")} جنيه
          </strong>

        </div>

      </div>
    `;

  }).join("");

  let checkoutTotal = checkoutProducts.reduce((total, product) => {
  return total + (product.price * product.quantity);
}, 0);

checkoutContent.innerHTML = `

  <div class="checkout-products">
    ${checkoutHTML}
  </div>

  <div class="checkout-total">

    <span>إجمالي الطلب:</span>

    <strong>
      ${checkoutTotal.toLocaleString("ar-EG")} جنيه
    </strong>

  </div>
  
  <div class="checkout-customer">

  <h3>بيانات العميل</h3>

  <div class="checkout-form-group">

    <label for="customer-name">الاسم بالكامل</label>

    <input
      type="text"
      id="customer-name"
      placeholder="اكتب اسمك بالكامل"
    >

  </div>

  <div class="checkout-form-group">

    <label for="customer-phone">رقم الهاتف</label>

    <input
      type="tel"
      id="customer-phone"
      placeholder="01xxxxxxxxx"
    >

  </div>

  <div class="checkout-form-group">

    <label for="customer-address">عنوان التوصيل</label>

    <textarea
      id="customer-address"
      rows="3"
      placeholder="اكتب المحافظة والمنطقة والعنوان بالتفصيل"
    ></textarea>

  </div>

</div>

`;

}
  
  checkoutOverlay.classList.add("active");

});





// Close Checkout Modal
checkoutClose.addEventListener("click", () => {

  checkoutOverlay.classList.remove("active");

});



checkoutContent.addEventListener("click", (event) => {

  let continueButton = event.target.closest("#continue-shopping");

  if (continueButton) {

    checkoutOverlay.classList.remove("active");

    cartOverlay.classList.remove("active");

    document.getElementById("products").scrollIntoView({
      behavior: "smooth"
    });

  }

});





// Close When Clicking Outside
checkoutOverlay.addEventListener("click", (event) => {

  if (event.target === checkoutOverlay) {
    checkoutOverlay.classList.remove("active");
  }

});

// Close With Escape Key
document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {
    checkoutOverlay.classList.remove("active");
  }

});

  
  
  