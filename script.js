const category = document.querySelector("#category");
const title = document.querySelector("#title");
const description = document.querySelector("#description");
const submitBtn = document.querySelector("#submit-btn");
const edit = document.querySelector("#edit-id"); 
const list = document.querySelector("#list");

let todos = [];
let nextId = 1;

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodos() {
  const todosString = localStorage.getItem("todos");
  if (!todosString) return;

  todos = JSON.parse(todosString);

  todos.forEach(function (todo) {
    if (todo.id >= nextId) {
      nextId = todo.id + 1;
    }
    displayTodo(todo);
  });
}

function displayTodo(todo) {
  const div = document.createElement("div");
  div.setAttribute("data-id", todo.id);
  div.setAttribute("class", "todo");
    div.innerHTML = ` <h3>${escapeHtml(todo.title)}</h3>
        <div class="meta">
          <span class="chip">${escapeHtml(todo.category)}</span>
          <span>${escapeHtml(todo.date)}</span>
        </div>
        <div class="button-row">
          <button class="btn-secondary" data-act="show">Afficher</button>
          <button class="btn-warning" data-act="edit">Modifier</button>
          <button class="btn-danger" data-act="del">Supprimer</button>
        </div>`;
  list.appendChild(div);   
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}




function addTodo() {
  const titleValue = title.value.trim();
  const categoryValue = category.value.trim();
  const descValue = description.value.trim();
  console.log("add todo");

  if (titleValue === "" || descValue === "") {
    alert("Veuillez remplir tous les champs !");
    return;
  }

  const todoObject = {
    id: nextId,
    title: titleValue,
    category: categoryValue,
    description: descValue
  };

  todos.push(todoObject);
  nextId++;

  saveTodos();
  displayTodo(todoObject);


  title.value = "";
  description.value = "";
}

submitBtn.addEventListener("click", addTodo);

description.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTodo();
  }
});

loadTodos();
