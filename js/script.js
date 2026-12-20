/* MR Mart – main script */
  // Mobile menu toggle
  var toggle = document.getElementById('menuToggle'), menu = document.getElementById('mainMenu');
  toggle.addEventListener('click', function () {
    toggle.setAttribute('aria-expanded', menu.classList.toggle('show'));
  });

  // Products (rendered here to keep the markup short)
  var items = [
    ['🍎','Shimla Apples','149','179','/ kg','-17%'],['🍌','Robusta Bananas','49','','/ dozen',''],
    ['🥕','Fresh Carrots','39','45','/ 500 g','-13%'],['🍅','Ripe Tomatoes','32','','/ 500 g',''],
    ['🥛','Full Cream Milk','34','','/ 500 ml',''],['🍞','Whole Wheat Bread','45','55','/ loaf','-18%'],
    ['🥚','Farm Eggs','84','','/ 12 pcs',''],['🍊','Nagpur Oranges','89','99','/ kg','-10%']
  ];
  var grid = document.getElementById('grid');
  grid.innerHTML = items.map(function (p, i) {
    return '<div class="col-6 col-md-4 col-lg-3 reveal" style="--d:' + (i % 4) * 0.08 + 's"><div class="prod-card h-100">' +
      (p[5] ? '<span class="badge-off">' + p[5] + '</span>' : '') +
      '<button class="fav" aria-label="Save"><i class="bi bi-heart-fill"></i></button>' +
      '<div class="prod-img">' + p[0] + '</div><div class="p-3"><h3 class="h6 fw-bold mb-1">' + p[1] + '</h3>' +
      '<div class="price mb-3">₹' + p[2] + (p[3] ? '<del>₹' + p[3] + '</del>' : '') + ' <small>' + p[4] + '</small></div>' +
      '<button class="btn add-cart btn-sm py-2"><i class="bi bi-bag-plus me-1"></i>Add to Cart</button></div></div></div>';
  }).join('');

  // Cart counter + toast
  var count = 0, badge = document.getElementById('cartCount'), toast = document.getElementById('toast'), t;
  grid.addEventListener('click', function (e) {
    var fav = e.target.closest('.fav');
    if (fav) { fav.classList.toggle('on'); return; }
    var btn = e.target.closest('.add-cart');
    if (!btn) return;
    badge.textContent = ++count;
    badge.classList.remove('bump'); void badge.offsetWidth; badge.classList.add('bump');
    btn.classList.add('added'); btn.innerHTML = '<i class="bi bi-check2 me-1"></i>Added';
    setTimeout(function () { btn.classList.remove('added'); btn.innerHTML = '<i class="bi bi-bag-plus me-1"></i>Add to Cart'; }, 1400);
    toast.classList.add('show'); clearTimeout(t); t = setTimeout(function () { toast.classList.remove('show'); }, 1600);
  });

  // Navbar shadow + scroll reveal
  var nav = document.getElementById('nav');
  window.addEventListener('scroll', function () { nav.classList.toggle('scrolled', window.scrollY > 10); }, { passive: true });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
