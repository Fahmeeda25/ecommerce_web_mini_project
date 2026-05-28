var products = [
  { id: "fresh-honey", name: "Fresh Honey", price: 850, oldPrice: 1000, category: "okazu", type: "single", rating: 5, reviews: 32, image: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&w=500&q=80", description: "Fresh Honey is sweet, natural and perfect for toast, tea, pancakes and desserts." },
  { id: "chinese-sauce-combo", name: "Chinese Sauce Combo (230ml)", price: 999, oldPrice: 0, category: "okazu", type: "multi", rating: 4, reviews: 18, image: "https://feelgoodfoodie.net/wp-content/uploads/2022/07/How-to-Make-Jam-08.jpg", description: "A tasty sauce combo for noodles, rice, snacks and quick home cooking." },
  { id: "instant-soup-noodles", name: "Instant Soup Noodles", price: 20, oldPrice: 35, category: "miso", type: "single", rating: 5, reviews: 12, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=500&q=80", description: "Quick soup noodles for a warm and easy meal any time." },
  { id: "herbal-tea", name: "Herbal Tea", price: 34, oldPrice: 0, category: "matcha", type: "single", rating: 5, reviews: 24, image: "https://images.unsplash.com/photo-1582793988951-9aed5509eb97?auto=format&fit=crop&w=500&q=80", description: "A simple herbal tea with a calm flavor for daily sipping." },
  { id: "green-tea-pack", name: "Green Tea Pack", price: 120, oldPrice: 150, category: "matcha", type: "multi", rating: 4, reviews: 16, image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=500&q=80", description: "A refreshing green tea pack for morning or evening tea breaks." },
  { id: "coffee-beans", name: "Coffee Beans", price: 450, oldPrice: 500, category: "coffee", type: "single", rating: 5, reviews: 41, image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=500&q=80", description: "Roasted coffee beans with a rich aroma and smooth taste." },
  { id: "coffee-gift-set", name: "Coffee Gift Set", price: 899, oldPrice: 1050, category: "coffee", type: "multi", rating: 4, reviews: 29, image: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&w=500&q=80", description: "A coffee gift set made for people who enjoy fresh brews." },
  { id: "spicy-noodle-bowl", name: "Spicy Noodle Bowl", price: 75, oldPrice: 95, category: "miso", type: "single", rating: 4, reviews: 20, image: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=500&q=80", description: "A spicy noodle bowl for quick lunches and late-night cravings." },
  { id: "sauce-family-pack", name: "Sauce Family Pack", price: 1299, oldPrice: 1500, category: "okazu", type: "multi", rating: 5, reviews: 37, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=500&q=80", description: "A multi sauce pack for family meals, snacks and cooking." },
  { id: "matcha-starter-kit", name: "Matcha Starter Kit", price: 650, oldPrice: 799, category: "matcha", type: "multi", rating: 5, reviews: 22, image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=500&q=80", description: "A starter kit for making simple matcha drinks at home." }
];

function updateCart() {
  var bag = document.querySelectorAll(".header-right a")[2];
  if (!bag) return;

  var count = localStorage.getItem("cartCount") || 0;
  var badge = document.querySelector(".cart-counter");

  if (!badge) {
    badge = document.createElement("span");
    badge.className = "cart-counter";
    badge.style.cssText = "position:absolute;top:-8px;right:-8px;min-width:18px;height:18px;padding:0 5px;border-radius:50%;background:#111;color:#fff;font-size:12px;line-height:18px;text-align:center;font-weight:700;";
    bag.style.position = "relative";
    bag.appendChild(badge);
  }

  badge.innerHTML = count;
}

function addToCart() {
  var count = Number(localStorage.getItem("cartCount") || 0) + 1;
  localStorage.setItem("cartCount", count);
  updateCart();
}

function stars(num) {
  var text = "";
  for (var i = 1; i <= 5; i++) {
    text += i <= num ? '<i class="fa-solid fa-star"></i>' : '<i class="fa-regular fa-star"></i>';
  }
  return text;
}

function checkedValues(selector) {
  var inputs = document.querySelectorAll(selector);
  var values = [];

  for (var i = 0; i < inputs.length; i++) {
    if (inputs[i].checked) values.push(inputs[i].value);
  }

  return values;
}

function showProducts() {
  var grid = document.querySelector(".product-grid");
  if (!grid) return;

  var categories = checkedValues('.filter-group input[value="okazu"], .filter-group input[value="miso"], .filter-group input[value="matcha"], .filter-group input[value="coffee"]');
  var types = checkedValues('.filter-group input[value="single"], .filter-group input[value="multi"]');
  var ratings = checkedValues('.filter-group input[value="4"], .filter-group input[value="5"]');
  var sort = document.querySelector(".sort-control select").value;
  var list = [];

  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    var categoryOk = categories.length == 0 || categories.indexOf(p.category) != -1;
    var typeOk = types.length == 0 || types.indexOf(p.type) != -1;
    var ratingOk = ratings.length == 0;

    for (var r = 0; r < ratings.length; r++) {
      if (p.rating >= Number(ratings[r])) ratingOk = true;
    }

    if (categoryOk && typeOk && ratingOk) list.push(p);
  }

  if (sort == "Alphabetically, Z-A") list.sort(function (a, b) { return b.name.localeCompare(a.name); });
  if (sort == "Price, low to high") list.sort(function (a, b) { return a.price - b.price; });
  if (sort == "Price, high to low") list.sort(function (a, b) { return b.price - a.price; });
  if (sort == "Alphabetically, A-Z") list.sort(function (a, b) { return a.name.localeCompare(b.name); });

  document.querySelector(".product-count").innerHTML = "(" + list.length + ")";
  grid.innerHTML = "";

  if (list.length == 0) {
    grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;padding:30px;">No products found.</p>';
    return;
  }

  for (var j = 0; j < list.length; j++) {
    var product = list[j];
    var oldPrice = product.oldPrice ? " <del>&#8377;" + product.oldPrice + "</del>" : "";
    var badge = product.type == "multi" ? '<span class="sale-badge">Multi<br>Pack</span>' : "";

    grid.innerHTML +=
      '<article class="product-card" data-id="' + product.id + '">' +
        '<div class="product-image">' + badge +
          '<a href="product-details.html?id=' + product.id + '"><img src="' + product.image + '" alt="' + product.name + '"></a>' +
          '<div class="quick-actions">' +
            '<button type="button" data-action="cart">&#128717;</button>' +
            '<button type="button">&#9825;</button>' +
            '<button type="button" data-action="view">&#128065;</button>' +
          '</div>' +
        '</div>' +
        '<div class="product-info">' +
          '<h3><a href="product-details.html?id=' + product.id + '" style="color:inherit;text-decoration:none;">' + product.name + '</a></h3>' +
          '<p><strong>&#8377;' + product.price + '</strong>' + oldPrice + '</p>' +
          '<div class="rating"><span>' + stars(product.rating) + '</span><small>' + product.reviews + ' Reviews</small></div>' +
        '</div>' +
      '</article>';
  }
}

function productPage() {
  var grid = document.querySelector(".product-grid");
  if (!grid) return;

  document.querySelector(".filter-toggle").onclick = function () {
    var panel = document.querySelector(".filter-panel");
    panel.hidden = !panel.hidden;
    this.setAttribute("aria-expanded", !panel.hidden);
    document.querySelector(".collection").classList.toggle("filter-open");
  };

  document.querySelector(".sort-control select").onchange = showProducts;

  var filters = document.querySelectorAll(".filter-group input");
  for (var i = 0; i < filters.length; i++) filters[i].onchange = showProducts;

  grid.onclick = function (event) {
    if (event.target.dataset.action == "cart") addToCart();
    if (event.target.dataset.action == "view") {
      var card = event.target.closest(".product-card");
      location.href = "product-details.html?id=" + card.dataset.id;
    }
  };

  showProducts();
}

function detailPage() {
  var title = document.querySelector(".detail-info h1");
  if (!title) return;

  var id = new URLSearchParams(location.search).get("id");
  var product = products[0];

  for (var i = 0; i < products.length; i++) {
    if (products[i].id == id) product = products[i];
  }

  title.innerHTML = product.name;
  document.title = product.name + " - Abokichi";
  document.querySelector(".breadcrumb").innerHTML = "Shop > " + product.name;
  document.querySelector(".detail-price").innerHTML = "<strong>&#8377;" + product.price + ".00</strong>" + (product.oldPrice ? " <del>&#8377;" + product.oldPrice + ".00</del>" : "");
  document.querySelector(".detail-rating").innerHTML = "<span>" + stars(product.rating) + "</span><small>" + product.reviews + " Reviews</small>";
  document.querySelector(".short-copy").innerHTML = product.description;
  document.querySelector(".description-text").innerHTML = "<p>" + product.description + "</p><p>This is a " + product.type + " product from our " + product.category + " collection.</p><p><strong>STORAGE:</strong> STORE IN A COOL AND DRY PLACE.</p>";
  document.querySelector(".detail-main-image").style.backgroundImage = 'url("' + product.image + '")';

  var thumbs = document.querySelectorAll(".thumb");
  for (var j = 0; j < thumbs.length; j++) thumbs[j].style.backgroundImage = 'url("' + product.image + '")';

  document.querySelector(".add-cart").onclick = addToCart;
  document.querySelector(".buy-now").onclick = function () {
    location.href = "order-details.html?product=" + product.name;
  };
}

updateCart();
productPage();
detailPage();
