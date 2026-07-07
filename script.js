// ============================================================
// GROCERY APP - All logic written manually
// Product data stored as JavaScript array
// ============================================================

(function() {

  // ----------------------------------------------------------
  // 1. PRODUCT DATA - 21 products with CORRECT images
  //    Each product has a REAL image from Unsplash
  // ----------------------------------------------------------
  var products = [
    // ---- Fruits & Vegetables ----
    {
      id: 1,
      name: "Apple - Fuji",
      weight: "500g",
      price: 120,
      category: "Fruits & Vegetables",
      img: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&h=300&fit=crop&crop=center"
    },
    {
      id: 2,
      name: "Banana",
      weight: "6 pieces",
      price: 45,
      category: "Fruits & Vegetables",
      img: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&h=300&fit=crop&crop=center"
    },
    {
      id: 3,
      name: "Carrot",
      weight: "500g",
      price: 38,
      category: "Fruits & Vegetables",
      img: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300&h=300&fit=crop&crop=center"
    },
    {
      id: 4,
      name: "Spinach",
      weight: "200g",
      price: 28,
      category: "Fruits & Vegetables",
      img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&h=300&fit=crop&crop=center"
    },
    {
      id: 5,
      name: "Tomato",
      weight: "500g",
      price: 35,
      category: "Fruits & Vegetables",
      img: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=300&h=300&fit=crop&crop=center"
    },

    // ---- Dairy & Eggs ----
    {
      id: 6,
      name: "Milk - Full Cream",
      weight: "1 litre",
      price: 56,
      category: "Dairy & Eggs",
      img: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300&h=300&fit=crop&crop=center"
    },
    {
      id: 7,
      name: "Eggs (Organic)",
      weight: "6 pieces",
      price: 72,
      category: "Dairy & Eggs",
      img: "https://karthickorganics.com/wp-content/uploads/2023/11/egg2.webp"
    },
    {
      id: 8,
      name: "Cheese Slices",
      weight: "200g",
      price: 95,
      category: "Dairy & Eggs",
      img: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=300&h=300&fit=crop&crop=center"
    },
    {
      id: 9,
      name: "Butter",
      weight: "100g",
      price: 45,
      category: "Dairy & Eggs",
      img: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300&h=300&fit=crop&crop=center"
    },

    // ---- Snacks ----
    {
      id: 10,
      name: "Potato Chips",
      weight: "150g",
      price: 40,
      category: "Snacks",
      img: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300&h=300&fit=crop&crop=center"
    },
    {
      id: 11,
      name: "Mixed Nuts",
      weight: "200g",
      price: 135,
      category: "Snacks",
      img: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=300&h=300&fit=crop&crop=center"
    },
    {
      id: 12,
      name: "Popcorn",
      weight: "100g",
      price: 55,
      category: "Snacks",
      img: "https://cdn.shopify.com/s/files/1/0923/2946/articles/FWLqAFpN_520x500.jpg?v=1664896071"
    },

    // ---- Beverages ----
    {
      id: 13,
      name: "Orange Juice",
      weight: "1 litre",
      price: 89,
      category: "Beverages",
      img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300&h=300&fit=crop&crop=center"
    },
    {
      id: 14,
      name: "Cold Coffee",
      weight: "250ml",
      price: 55,
      category: "Beverages",
      img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300&h=300&fit=crop&crop=center"
    },
    {
      id: 15,
      name: "Green Tea",
      weight: "20 bags",
      price: 120,
      category: "Beverages",
      img: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=300&h=300&fit=crop&crop=center"
    },

    // ---- Bakery ----
    {
      id: 16,
      name: "Whole Wheat Bread",
      weight: "400g",
      price: 45,
      category: "Bakery",
      img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=300&fit=crop&crop=center"
    },
    {
      id: 17,
      name: "Croissant",
      weight: "2 pieces",
      price: 70,
      category: "Bakery",
      img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300&h=300&fit=crop&crop=center"
    },
    {
      id: 18,
      name: "Muffin",
      weight: "1 piece",
      price: 35,
      category: "Bakery",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV3R0L5qndefbVCgdOKp3y2RI3dZQrUZBVtsaPe9wvkw&s=10"
    },

    // ---- Personal Care ----
    {
      id: 19,
      name: "Shampoo",
      weight: "200ml",
      price: 149,
      category: "Personal Care",
      img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=300&h=300&fit=crop&crop=center"
    },
    {
      id: 20,
      name: "Hand Sanitizer",
      weight: "50ml",
      price: 65,
      category: "Personal Care",
      img: "https://2.wlimg.com/product_images/bc-500/2025/2/9347056/aloe-vera-hand-sanitizer-1739265424-7858575.jpeg"
    },
    {
      id: 21,
      name: "Body Lotion",
      weight: "250ml",
      price: 99,
      category: "Personal Care",
      img: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAJQAlAMBEQACEQEDEQH/xAAbAAEAAgMBAQAAAAAAAAAAAAAABAUBAgMGB//EAD8QAAEDAgMDBgsHAwUAAAAAAAEAAgMEEQUSIQYxURMUIkGRoSQyM2Fxc4GisbLBBxU0UlNi0SNCchZjgsLh/8QAGQEBAAMBAQAAAAAAAAAAAAAAAAECAwQF/8QALxEBAAIBAgQFAgUFAQAAAAAAAAECEQMxBBIhQRMyUXHRgfAFImGRsRUjQqHxFP/aAAwDAQACEQMRAD8A+4oCAgICAgICAgxdBlAQEBAQEBAQEBAQEBAQEBB4bafbPGMNxOooMMwCaqdFltKGSPD7tB0DW+e2/qXTpaNLV5rW/hlfUms4iHksT22+0CKMzfcc8MXUebZfmCv4ejHcibyg0W3f2h1EwZBhckzt+Xk2n4NUcmin8y8p9vdtaS33jsrLIOsinlb3hpCnwdKdrKTqXjs+kYBiEmK4RS181M6mfOzMYXG5Z3Bct68tsNonMZWCqkQEBAQEBAQEBAQEBAQEFBjdqhnIy9KMuII8ymBDpKKCinZLStyOOhN+pSPTU7i+O7jc3VR1QEBAQEBAQEBAQEBAQEGkkjY23cbImImdnB08jvEaG/5b+xVyvFIjdGkpGyG8nKONyd4AU5lOKtH08QsSHafuH8KOaUxSJ+5doqgxCwcCP3f+KOZPhJEVUyQ5T0XcD1qYtlnbTtCQrKCAgICAgICAgICAgIILieeyNd1RtLfNqbqs7tY8qFiu0OFYK5jMSqhFI9uZrAxziRx0CibRG7o0eE1+Iz4dc4UjvtCwmV2Sjpq+pO7+nCB8xFlWdSHZ/R9evXUmK+8/DhBttDWzOipsHxaUtNiY42OaD6Q6yrzNLfhttOvNbUrH1n4XlNM6ZuZ8EsJ/LJlv3EqYlx2jHTOU1obkc5wuGtJ7FLG0z2T6XNzePlNXZRf02WsOW2OacOqIEBAQEBAQEBAQEBBCqRauhP5o3t+BCrO7WnlmHi9tMDqca2jomU9K6VrKbpPc7LGzpnxjvPoCztXMw9j8P4uvD8NfNsTM/Xbt8yk0uBYBgkTW4vWQSyDXJIcsbfQy/wA1yr10vq5Nf8RvqW/L+X+f3+MLOPHcDktHSYnROG4MZM3T2K06V47OSNSJnrKS1zHnNGQ4X3g3WeOreJzDs8eDyDiA3tNlMKTPWFqFo5GUBAQEBAQEBAQEBAQRK0WmpnfvI7WlVlpp7S8l9p2L1uFbPwfd9TzWSqq2QOqALmNhvcj2Bb8PSLW6s9ScbPmUmxWMzVOeo8KmJOd7pBcG506R6wAf+QXpaero46zh5nEf+iZ/txl1/wBB1stPI4xNa8BuSMlpLswNuvTq38Ve2voxjEubRjipzNv+tMJh2h2Xr8PqAXxUU1RHEW8q17HtcdNATYEXsRw7efVjS1MxG709C+piObo+4EXaxv5pWDvv9F5UPStPf9FkFdzMoCAgICAgICAgICAgi1+6A8Jm/wAfVVts00+/s819oOzc+0+z/M6OWNlRHK2WMSeK4gEWPDQ71toakad8ypqV5nyapj2uwaZ0dbHiIIOrml0jXbtQRfTQdi9PT1NG3o83X4fUtOay4jGMensyBuIvdoAGRyH0dS1tbRx2ctOE14nzLjZ/ZfaXFK6kkxF01PQQSskLZ33JDSCAG+yy4tbiNOInl3etocNeIiH2RnlaccZb9jXLzYd1tp9vhZK7mEBAQEBAQEBAQEBAQRMR8nF65nxVbbNNPefZrNK2KPpFzb6BwF7ab1MJxM7K1ocW2disj26N8m3fffu3m1lP0OS0NaijqLMDMRnaGjUBrTmPYqzaPRpWs+rWlglikLpKmSXgC0AdyrMxLTlnvKwi/EU3rHfKVMdmd9p++6zV3MICAgICAgICAgICAgiYj5KL1zPiq22aaW8+0omJZ+RbycZkdn1aM26x4KYaUxzTmcIUDZInA8ycwlw6LWG1r7zrYWsOO9TLScT/AJElRV3bmh32JAY7zXF7796p0XrFcdJcGVVVo6SBw0J0jJ9lr71HRpNK9pW8Xlqb1h+UpHZy32n77rNaOYQEBAQEBAQEBAQEBBFxDxYRxmaots00959lfjGGvxOBkTKp9PldmLmX10ItoRxSLYdHD6saNptMZ+/qo3bKSi4OL1J1uNX6e8p53dHH1znw4/18OFRspK+MM+96phH9zHOBPvKI1P0a6fH1rOfDif2+GtBstLSV0FQcZrZRE8OMb3kh3mOqTqZjGF9b8Qrqac08OsZ7xD1kXlaf1v8A1cqQ8a+0+3ws1o5hAQEBAQEBAQEBAQEEWu8emH+7fsaVWzTT7+zhPUMp43ySua1jRdznGwAUNa1m04hDZXsmAdE7M0mwKmYazTk6WR62tMLmtbG2RzgSBygbu9KrEZaUpkp6ieWRvg2WM65zID8ExgtWIjdYRnyTuEre+4+qQ579/ZarRyiAgICAgICAgICAgIIlUfCKccMx7rfVVlpTaUGrZylRTtIDmglwaRoXDd9UhvWcUs3mitT3d0pXW3tAIPBTLCtpzCmrZI5Z3RclKTHpdhFimHo1jEZzDWJhu20tSLEXBePP/PcFGJLWjHZdNP8ASvwcw+8FWHJeFsFo5WUBAQEBAQEBAQEBAQQqjWsZ+2J3eR/CrLSnllBxOYwRte1odruKQ2pGZwqqnGJRTjkmhrnf3E3t6FbDqpoRNuqvp5nXubFx1JIUy3vTotIZL26LerqUOS9VnfweQ/sJ7FkzneFwFq42UBAQEBAQEBAQEBAQQZT4VJ5o2jvKrO7anlhAxaxjbmcQATqD5kq1puoKmESRse99i49QHX7VpDspeYmYw5wQPAv0dNPGCiWlr1lZRtLC29u1Q5LTlbRDMxzeLSO0LJS3TC0p3ZoI3cWg9y1cdt5dEQICAgICAgICAgICCA83qZ/S0d1/qqzu3r5Y+rlOyORuWRrXDgRdVaVQJKGkv+Hi03aJmW0Wt6tebU4GkEQ9DAmZWzPq1fCwMeYmjlA05bcUzKsptM7pNv5lClo6LOh/CRf4gLSNnHfzS7qVRAQEBAQEBAQEBAQVkrgyqmDjbMWuHZb6Klt3TSJmsOU+SWMscTY/lcQe0KMrxXO6JyLGvDmmS44yOP1SbZXikQ3Vcroow+kGa0I6W/pHjdW5leSE6EgOBOgChFo6YWtCCKSK/W0FaRs4r+aXdSqICAgICAgICAgICDjNTRTODpGAkaXUTEStW9q7OfMKf9PvKcsLeNf1OY0/6fvFOWDxr+pzCn/T94pyweNf1OYU/wCn7xUcsHi39WeY0/6fvFTyweLf1SALKWbKAgICAgICAgICAgICAgICAgICAgICAgICD//Z"
    }
  ];

  // ----------------------------------------------------------
  // 2. STATE
  // ----------------------------------------------------------
  var cart = {};
  var currentCategory = 'All';
  var searchTerm = '';

  // ----------------------------------------------------------
  // 3. DOM REFERENCES
  // ----------------------------------------------------------
  var grid = document.getElementById('productGrid');
  var noProductsMsg = document.getElementById('noProducts');
  var searchInput = document.getElementById('searchInput');
  var cartBadge = document.getElementById('cartCount');
  var categoryContainer = document.getElementById('categoryFilter');
  var cartSummary = document.getElementById('cartSummary');
  var totalItemsSpan = document.getElementById('totalItems');
  var totalPriceSpan = document.getElementById('totalPrice');
  var checkoutBtn = document.getElementById('checkoutBtn');

  // ----------------------------------------------------------
  // 4. HELPER FUNCTIONS
  // ----------------------------------------------------------
  function getTotalItems() {
    var total = 0;
    for (var key in cart) {
      if (cart.hasOwnProperty(key)) {
        total += cart[key];
      }
    }
    return total;
  }

  function getTotalPrice() {
    var total = 0;
    for (var key in cart) {
      if (cart.hasOwnProperty(key)) {
        var id = parseInt(key);
        var product = products.find(function(p) { return p.id === id; });
        if (product) {
          total += product.price * cart[key];
        }
      }
    }
    return total;
  }

  function updateCartUI() {
    var total = getTotalItems();
    cartBadge.textContent = total;

    if (total > 0) {
      cartSummary.style.display = 'block';
      totalItemsSpan.textContent = total;
      totalPriceSpan.textContent = getTotalPrice().toFixed(2);
    } else {
      cartSummary.style.display = 'none';
    }
  }

  // ----------------------------------------------------------
  // 5. RENDER PRODUCTS
  // ----------------------------------------------------------
  function renderProducts() {
    var filtered = [];
    for (var i = 0; i < products.length; i++) {
      var p = products[i];
      var matchCategory = (currentCategory === 'All' || p.category === currentCategory);
      var matchSearch = p.name.toLowerCase().indexOf(searchTerm.toLowerCase()) !== -1;
      if (matchCategory && matchSearch) {
        filtered.push(p);
      }
    }

    if (filtered.length === 0) {
      grid.innerHTML = '';
      noProductsMsg.style.display = 'block';
      return;
    }
    noProductsMsg.style.display = 'none';

    var html = '';
    for (var j = 0; j < filtered.length; j++) {
      var product = filtered[j];
      var qty = cart[product.id] || 0;
      var inCart = qty > 0;

      var actionHtml;
      if (!inCart) {
        actionHtml = '<button class="add-btn" data-id="' + product.id + '">Add</button>';
      } else {
        actionHtml = 
          '<div class="qty-controller">' +
            '<button class="qty-btn" data-id="' + product.id + '" data-delta="-1">−</button>' +
            '<span class="qty-value">' + qty + '</span>' +
            '<button class="qty-btn" data-id="' + product.id + '" data-delta="1">+</button>' +
          '</div>';
      }

      html += 
        '<div class="product-card" data-id="' + product.id + '">' +
          '<img class="product-img" src="' + product.img + '" alt="' + product.name + '" loading="lazy">' +
          '<div class="product-name">' + product.name + '</div>' +
          '<div class="product-weight">' + product.weight + '</div>' +
          '<div class="product-price">₹' + product.price + '</div>' +
          actionHtml +
        '</div>';
    }

    grid.innerHTML = html;

    // Attach "Add" button events
    var addButtons = grid.querySelectorAll('.add-btn');
    for (var k = 0; k < addButtons.length; k++) {
      addButtons[k].addEventListener('click', function(e) {
        var id = parseInt(this.getAttribute('data-id'));
        if (!cart[id]) cart[id] = 0;
        cart[id] += 1;
        updateCartUI();
        renderProducts();
      });
    }

    // Attach quantity button events
    var qtyButtons = grid.querySelectorAll('.qty-btn');
    for (var m = 0; m < qtyButtons.length; m++) {
      qtyButtons[m].addEventListener('click', function(e) {
        var id = parseInt(this.getAttribute('data-id'));
        var delta = parseInt(this.getAttribute('data-delta'));
        var newQty = (cart[id] || 0) + delta;
        if (newQty <= 0) {
          delete cart[id];
        } else {
          cart[id] = newQty;
        }
        updateCartUI();
        renderProducts();
      });
    }
  }

  // ----------------------------------------------------------
  // 6. CATEGORY BUTTONS
  // ----------------------------------------------------------
  function buildCategoryButtons() {
    var categories = ['All', 'Fruits & Vegetables', 'Dairy & Eggs', 'Snacks', 'Beverages', 'Bakery', 'Personal Care'];
    var html = '';
    for (var i = 0; i < categories.length; i++) {
      var cat = categories[i];
      var activeClass = (currentCategory === cat) ? ' active' : '';
      html += '<button class="cat-btn' + activeClass + '" data-category="' + cat + '">' + cat + '</button>';
    }
    categoryContainer.innerHTML = html;

    var buttons = categoryContainer.querySelectorAll('.cat-btn');
    for (var j = 0; j < buttons.length; j++) {
      buttons[j].addEventListener('click', function(e) {
        var allBtns = categoryContainer.querySelectorAll('.cat-btn');
        for (var k = 0; k < allBtns.length; k++) {
          allBtns[k].classList.remove('active');
        }
        this.classList.add('active');
        currentCategory = this.getAttribute('data-category');
        renderProducts();
      });
    }
  }

  // ----------------------------------------------------------
  // 7. SEARCH
  // ----------------------------------------------------------
  searchInput.addEventListener('input', function(e) {
    searchTerm = e.target.value.trim();
    renderProducts();
  });

  // ----------------------------------------------------------
  // 8. CHECKOUT
  // ----------------------------------------------------------
  checkoutBtn.addEventListener('click', function() {
    if (getTotalItems() === 0) return;
    alert('Order Placed Successfully!');
    cart = {};
    updateCartUI();
    renderProducts();
  });

  // ----------------------------------------------------------
  // 9. INIT
  // ----------------------------------------------------------
  function init() {
    buildCategoryButtons();
    renderProducts();
    updateCartUI();
  }

  init();

})();