/* Menu rendering, category filters and search. */
'use strict';

(function () {
  const grid = document.getElementById('menu-grid');
  const live = document.getElementById('menu-live');
  const empty = document.getElementById('menu-empty');
  const tabs = Array.from(document.querySelectorAll('.filter-tab'));
  const search = document.getElementById('menu-search');
  if (!grid) return;

  let category = 'all';
  let query = '';

  function matchesCategory(dish) {
    return category === 'all' || dish.category === category;
  }

  function matchesQuery(dish) {
    if (!query) return true;
    const haystack = (dish.name + ' ' + dish.description + ' ' + dish.category).toLowerCase();
    return haystack.includes(query);
  }

  function dishCard(dish) {
    const item = document.createElement('li');
    item.className = 'dish-card';

    const media = document.createElement('div');
    media.className = 'dish-media';
    const img = document.createElement('img');
    img.src = dish.image;
    img.alt = dish.imageAlt;
    img.width = 400;
    img.height = 300;
    img.loading = 'lazy';
    img.decoding = 'async';
    media.appendChild(img);

    const body = document.createElement('div');
    body.className = 'dish-body';

    const top = document.createElement('div');
    top.className = 'dish-top';
    const name = document.createElement('h3');
    name.className = 'dish-name';
    name.textContent = dish.name;
    const price = document.createElement('p');
    price.className = 'dish-price';
    price.textContent = MPA.formatPrice(dish.price);
    top.append(name, price);

    const meta = document.createElement('div');
    meta.className = 'dish-meta';
    const diet = document.createElement('span');
    diet.className = 'tag ' + (dish.veg ? 'veg' : 'nonveg');
    diet.textContent = dish.veg ? 'Veg' : 'Non-veg';
    const cat = document.createElement('span');
    cat.textContent = MENU_CATEGORY_LABELS[dish.category];
    meta.append(diet, cat);

    const text = document.createElement('p');
    text.className = 'dish-text';
    text.textContent = dish.description;

    const add = document.createElement('button');
    add.type = 'button';
    add.className = 'add-btn';
    add.dataset.dishId = dish.id;
    add.textContent = 'Add';

    body.append(top, meta, text, add);
    item.append(media, body);
    return item;
  }

  function render() {
    const visible = MENU.filter(function (dish) {
      return matchesCategory(dish) && matchesQuery(dish);
    });

    grid.replaceChildren();
    visible.forEach(function (dish) { grid.appendChild(dishCard(dish)); });

    empty.hidden = visible.length > 0;
    const label = MENU_CATEGORY_LABELS[category];
    const noun = visible.length === 1 ? 'dish' : 'dishes';
    live.textContent = query
      ? visible.length + ' ' + noun + ' matching “' + query + '” in ' + label
      : visible.length + ' ' + noun + ' in ' + label;
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      category = tab.dataset.category;
      tabs.forEach(function (other) {
        const isActive = other === tab;
        other.classList.toggle('is-active', isActive);
        other.setAttribute('aria-pressed', String(isActive));
      });
      render();
    });
  });

  search.addEventListener('input', function () {
    query = search.value.trim().toLowerCase();
    render();
  });

  grid.addEventListener('click', function (event) {
    const button = event.target.closest('.add-btn');
    if (!button) return;
    MPA.cart.add(button.dataset.dishId);
  });

  render();
})();
