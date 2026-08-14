let contactsList = JSON.parse(localStorage.getItem("contacts")) || [];

const formApp = document.querySelector("#formApp");
const nameInput = document.querySelector("#nameInput");
const telInput = document.querySelector("#telInput");
const emailInput = document.querySelector("#emailInput");
const passwordList = document.querySelector("#passwordList");
renderLogins();

function renderLogins() {
  passwordList.innerHTML = "";

  if (contactsList.length > 0) {
    (nameInput.value = contactsList[0].name),
      (telInput.value = contactsList[0].telephone),
      (emailInput.value = contactsList[0].email);

    contactsList.forEach((user, index) => {
      let li = document.createElement("li");
      li.innerHTML = `<p>${user.name} , ${user.telephone}, ${user.email}</p>`;
      passwordList.append(li);

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      li.append(deleteBtn);

      deleteBtn.addEventListener("click", () => {
        contactsList.splice(index, 1);
        localStorage.setItem("contacts", JSON.stringify(contactsList));
        renderLogins();
      });
    });
  }
}

saveBtn.addEventListener("click", (e) => {
  e.preventDefault();
  let nm = nameInput.value.trim();
  let tel = telInput.value.trim();
  let em = emailInput.value.trim();

  const info = { name: nm, telephone: tel, email: em };

  if (nm === "" || tel === "" || em === "") {
    alert("Ви не ввели ім'я, телефон або пошту!");
    return;
  }

  contactsList.push(info);
  localStorage.setItem("contacts", JSON.stringify(contactsList));

  (nameInput.value = ""), (telInput.value = ""), (emailInput.value = "");

  renderLogins();
});
