document.getElementById('goodsForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('goodName').value.trim();
  const quantity = document.getElementById('goodQuantity').value;
  const category = document.getElementById('goodCategory').value.trim();

  if (!name || !quantity || !category) return;

  const tbody = document.getElementById('goodsList');

  const row = document.createElement('tr');

  row.innerHTML = `
    <td>${name}</td>
    <td class="qty">${quantity}</td>
    <td>${category}</td>
    <td class="actions">
      <button class="increase">+1</button>
      <button class="decrease">-1</button>
      <button class="delete">Delete</button>
    </td>
  `;

  tbody.appendChild(row);

  // Reset form
  document.getElementById('goodsForm').reset();
});

// Handle actions
document.getElementById('goodsList').addEventListener('click', function(e) {
  const row = e.target.closest('tr');
  const qtyCell = row.querySelector('.qty');
  let quantity = parseInt(qtyCell.textContent);

  if (e.target.classList.contains('increase')) {
    quantity++;
    qtyCell.textContent = quantity;
  }

  if (e.target.classList.contains('decrease')) {
    if (quantity > 0) {
      quantity--;
      qtyCell.textContent = quantity;
    }
  }

  if (e.target.classList.contains('delete')) {
    row.remove();
  }
});
