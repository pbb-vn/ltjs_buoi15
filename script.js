let products = JSON.parse(localStorage.getItem("myProducts")) || [];

function saveToStorage() {
  localStorage.setItem("myProducts", JSON.stringify(products));
}

function renderTable() {
  tableBody.innerHTML = "";
  products.forEach((product) => {
    let newRow = document.createElement("tr");
    newRow.setAttribute("data-id", product.id);
    newRow.className = "hover:bg-gray-50";
    newRow.innerHTML = `
      <td class="border border-gray-300 p-2">${product.id}</td>
      <td class="border border-gray-300 p-2 product-name">${product.name}</td>
      <td class="border border-gray-300 p-2 product-price">${Number(product.price).toLocaleString()}</td>
      <td class="border border-gray-300 p-2 text-center">
        <button class="edit-btn bg-yellow-400 text-white px-3 py-1 rounded mr-2 hover:bg-yellow-500">Sửa</button>
        <button class="delete-btn bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Xóa</button>
      </td>
    `;
    tableBody.appendChild(newRow);
  });
}

function addProduct() {
  let name = nameInput.value;
  let price = priceInput.value;
  let id = products.length > 0 ? products[products.length - 1].id + 1 : 1;
  products.push({ id, name, price });
  saveToStorage();
  renderTable();
  clearInputs();
}

function updateProduct() {
  let id = parseInt(currentEditRow.getAttribute("data-id"));
  let index = products.findIndex((p) => p.id === id);
  products[index].name = nameInput.value;
  products[index].price = priceInput.value;
  saveToStorage();
  renderTable();
}

function deleteProduct(row) {
  let id = parseInt(row.getAttribute("data-id"));
  products = products.filter((p) => p.id !== id);
  saveToStorage();
  renderTable();
}

renderTable();