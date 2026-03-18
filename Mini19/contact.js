let form = document.getElementById("contact-form");
let nameInput = document.getElementById("contact-name");
let phoneInput = document.getElementById("contact-phone");
let emailInput = document.getElementById("contact-email");
let tbody = document.getElementById("contact-tbody");
let submitBtn = document.querySelector(".btn-add");

let contacts = [];
let editIndex = -1;

function renderContacts() {
  tbody.innerHTML = "";

  if (contacts.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5">Danh sách trống</td></tr>`;
    return;
  }

  contacts.forEach((contact, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${contact.name}</td>
        <td>${contact.phone}</td>
        <td>${contact.email}</td>
        <td>
          <div class="action-buttons">
            <button class="btn-edit" onclick="editContact(${index})">Sửa</button>
            <button class="btn-delete" onclick="deleteContact(${index})">Xóa</button>
          </div>
        </td>
      </tr>
    `;
  });
}

function validate(name, phone, email) {
  if (!name.trim()) {
    alert("Tên không được để trống!");
    return false;
  }
  if (name.length < 3) {
    alert("Tên phải có ít nhất 3 ký tự!");
    return false;
  }

  if (!phone.trim()) {
    alert("Số điện thoại không được để trống!");
    return false;
  }

  if (!email.trim()) {
    alert("Email không được để trống!");
    return false;
  }

  return true;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let name = nameInput.value;
  let phone = phoneInput.value;
  let email = emailInput.value;

  if (!validate(name, phone, email)) return;

  if (editIndex !== -1) {
    contacts[editIndex] = { name, phone, email };
    alert("Cập nhật thành công!");
    editIndex = -1;
    submitBtn.textContent = "Thêm";
  } else {
    contacts.push({ name, phone, email });
    alert("Thêm thành công!");
  }

  form.reset();
  renderContacts();
});

function editContact(index) {
  const contact = contacts[index];

  nameInput.value = contact.name;
  phoneInput.value = contact.phone;
  emailInput.value = contact.email;

  editIndex = index;
  submitBtn.textContent = "Cập nhật";
}

function deleteContact(index) {
  const confirmDelete = confirm("Bạn có chắc muốn xóa không?");
  if (!confirmDelete) return;

  contacts.splice(index, 1);
  alert("Xóa thành công!");
  renderContacts();
}
renderContacts();