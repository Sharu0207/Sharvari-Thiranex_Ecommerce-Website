const API =
  "http://localhost:5000/api";

let cart = [];


// ================= REGISTER =================
async function register(){

  const username =
    document.getElementById(
      "username"
    ).value;

  const email =
    document.getElementById(
      "email"
    ).value;

  const password =
    document.getElementById(
      "password"
    ).value;

  await fetch(
    `${API}/auth/register`,
    {

      method:"POST",

      headers:{
        "Content-Type":
          "application/json"
      },

      body:JSON.stringify({
        username,
        email,
        password
      })
    }
  );

  alert(
    "Registered Successfully"
  );

  window.location.href =
    "index.html";
}


// ================= LOGIN =================
async function login(){

  const email =
    document.getElementById(
      "email"
    ).value;

  const password =
    document.getElementById(
      "password"
    ).value;

  const response =
    await fetch(
      `${API}/auth/login`,
      {

        method:"POST",

        headers:{
          "Content-Type":
            "application/json"
        },

        body:JSON.stringify({
          email,
          password
        })
      }
    );

  const data =
    await response.json();

  if(data.token){

    localStorage.setItem(
      "token",
      data.token
    );

    localStorage.setItem(
      "username",
      data.username
    );

    localStorage.setItem(
      "email",
      email
    );

    window.location.href =
      "dashboard.html";

  }else{

    alert(data.message);
  }
}


// ================= LOGOUT =================
function logout(){

  localStorage.clear();

  window.location.href =
    "index.html";
}


// ================= SHOW USER =================
function showUser(){

  const username =
    localStorage.getItem(
      "username"
    );

  const email =
    localStorage.getItem(
      "email"
    );

  const welcomeUser =
    document.getElementById(
      "welcomeUser"
    );

  const profileUsername =
    document.getElementById(
      "profileUsername"
    );

  const profileEmail =
    document.getElementById(
      "profileEmail"
    );

  if(welcomeUser){

    welcomeUser.innerHTML =
      `👤 ${username}`;
  }

  if(profileUsername){

    profileUsername.innerHTML =
      username;
  }

  if(profileEmail){

    profileEmail.innerHTML =
      email;
  }
}


// ================= TOGGLE PROFILE =================
function toggleProfile(){

  const profileBox =
    document.getElementById(
      "profileBox"
    );

  if(
    profileBox.style.display
    === "block"
  ){

    profileBox.style.display =
      "none";

  }else{

    profileBox.style.display =
      "block";
  }
}


// ================= LOAD PRODUCTS =================
async function loadProducts(){

  const productList =
    document.getElementById(
      "productList"
    );

  if(!productList) return;

  const response =
    await fetch(
      `${API}/products`
    );

  const products =
    await response.json();

  productList.innerHTML = "";

  products.forEach(product => {

    productList.innerHTML += `

      <div class="product-card">

        <img
          src="${product.image}"
        >

        <div class="product-details">

          <h2>
            ${product.name}
          </h2>

          <p>
            ${product.description}
          </p>

          <h3>
            ₹${product.price}
          </h3>

          <button onclick='addToCart(
            ${JSON.stringify(product)}
          )'>

            Add To Cart

          </button>

        </div>

      </div>
    `;
  });
}


// ================= ADD TO CART =================
function addToCart(product){

  cart =
    JSON.parse(
      localStorage.getItem(
        "cart"
      )
    ) || [];

  cart.push(product);

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  alert(
    "Product Added To Cart"
  );
}


// ================= LOAD CART =================
function loadCart(){

  const cartItems =
    document.getElementById(
      "cartItems"
    );

  const totalPrice =
    document.getElementById(
      "totalPrice"
    );

  if(!cartItems) return;

  cart =
    JSON.parse(
      localStorage.getItem(
        "cart"
      )
    ) || [];

  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach(item => {

    total += item.price;

    cartItems.innerHTML += `

      <div class="product-card">

        <img
          src="${item.image}"
        >

        <div class="product-details">

          <h2>
            ${item.name}
          </h2>

          <h3>
            ₹${item.price}
          </h3>

        </div>

      </div>
    `;
  });

  if(totalPrice){

    totalPrice.innerHTML =
      `Total Bill: ₹${total}`;
  }
}


// ================= CHECKOUT =================
async function checkout(){

  cart =
    JSON.parse(
      localStorage.getItem(
        "cart"
      )
    ) || [];

  let total = 0;

  cart.forEach(item => {

    total += item.price;
  });

  await fetch(
    `${API}/orders`,
    {

      method:"POST",

      headers:{
        "Content-Type":
          "application/json"
      },

      body:JSON.stringify({
        products:cart,
        total
      })
    }
  );

  alert(
    "Order Placed Successfully"
  );

  localStorage.removeItem(
    "cart"
  );

  window.location.href =
    "dashboard.html";
}


// ================= AUTO LOAD =================
showUser();

loadProducts();

loadCart();