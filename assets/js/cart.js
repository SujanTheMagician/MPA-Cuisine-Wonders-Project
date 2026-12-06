/* Takeaway cart: localStorage-backed, drawer UI, quantity handling. */
'use strict';

MPA.cart = (function () {
  const KEY = 'cart';
  const drawer = document.getElementById('cart-drawer');
  const scrim = document.getElementById('scrim');
  const openBtn = document.getElementById('cart-btn');
  const closeBtn = document.getElementById('cart-close');
  const itemsList = document.getElementById('cart-items');
  const emptyMsg = document.getElementById('cart-empty');
  const totalEl = document.getElementById('cart-total');
  const countEl = document.getElementById('cart-count');
  const checkoutBtn = document.getElementById('cart-checkout');
  const clearBtn = document.getElementById('cart-clear');

  let items = MPA.storage.read(KEY, {});
  let lastFocused = null;

  function dishById(id) {
    return MENU.find(function (dish) { return dish.id === id; });
  }

  function entries() {
    return Object.keys(items)
      .map(function (id) { return { dish: dishById(id), qty: items[id] }; })
      .filter(function (entry) { return entry.dish && entry.qty > 0; });
  }

  function totals() {
    return entries().reduce(function (acc, entry) {
      acc.count += entry.qty;
      acc.sum += entry.qty * entry.dish.price;
      return acc;
    }, { count: 0, sum: 0 });
  }

  function persist() {
    MPA.storage.write(KEY, items);
  }

  function render() {
    const list = entries();
    const total = totals();

    itemsList.replaceChildren();
    list.forEach(function (entry) {
      const item = document.createElement('li');
      item.className = 'cart-item';

      const name = document.createElement('p');
      name.className = 'cart-item-name';
      name.textContent = entry.dish.name;

      const price = document.createElement('p');
      price.className = 'cart-item-price';
      price.textContent = MPA.formatPrice(entry.dish.price) + ' × ' + entry.qty +
        ' = ' + MPA.formatPrice(entry.dish.price * entry.qty);

      const qty = document.createElement('div');
      qty.className = 'qty';

      const minus = document.createElement('button');
      minus.type = 'button';
      minus.dataset.action = 'dec';
      minus.dataset.dishId = entry.dish.id;
      minus.setAttribute('aria-label', 'Remove one ' + entry.dish.name);
      minus.textContent = '−';

      const count = document.createElement('span');
      count.textContent = entry.qty;
      count.setAttribute('aria-hidden', 'true');

      const plus = document.createElement('button');
      plus.type = 'button';
      plus.dataset.action = 'inc';
      plus.dataset.dishId = entry.dish.id;
      plus.setAttribute('aria-label', 'Add one more ' + entry.dish.name);
      plus.textContent = '+';

      qty.append(minus, count, plus);
      item.append(name, price, qty);
      itemsList.appendChild(item);
    });

    emptyMsg.hidden = list.length > 0;
    totalEl.textContent = MPA.formatPrice(total.sum);
    countEl.textContent = String(total.count);
    countEl.hidden = total.count === 0;
    checkoutBtn.disabled = total.count === 0;
    clearBtn.hidden = total.count === 0;
  }

  function bumpBadge() {
    countEl.classList.add('is-bumped');
    window.setTimeout(function () { countEl.classList.remove('is-bumped'); }, 200);
  }

  function add(id) {
    const dish = dishById(id);
    if (!dish) return;
    items[id] = (items[id] || 0) + 1;
    persist();
    render();
    bumpBadge();
    MPA.toast(dish.name + ' added to your order');
  }

  function change(id, delta) {
    if (!items[id]) return;
    items[id] += delta;
    if (items[id] <= 0) delete items[id];
    persist();
    render();
  }

  function clear() {
    items = {};
    persist();
    render();
    MPA.toast('Order cleared');
  }

  function open() {
    lastFocused = document.activeElement;
    scrim.hidden = false;
    drawer.hidden = false;
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function close() {
    drawer.hidden = true;
    scrim.hidden = true;
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  scrim.addEventListener('click', close);

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !drawer.hidden) close();
  });

  itemsList.addEventListener('click', function (event) {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    change(button.dataset.dishId, button.dataset.action === 'inc' ? 1 : -1);
  });

  clearBtn.addEventListener('click', clear);

  checkoutBtn.addEventListener('click', function () {
    const list = entries();
    if (!list.length) return;

    const order = {
      reference: MPA.makeReference('T'),
      placedAt: new Date().toISOString(),
      items: list.map(function (entry) {
        return { name: entry.dish.name, qty: entry.qty, price: entry.dish.price };
      }),
      total: totals().sum
    };

    const orders = MPA.storage.read('orders', []);
    orders.unshift(order);
    MPA.storage.write('orders', orders.slice(0, 20));

    items = {};
    persist();
    render();
    close();
    MPA.toast('Order ' + order.reference + ' saved — pay at the counter');
  });

  render();
  return { add: add, render: render };
})();
