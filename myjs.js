const input = document.querySelector("input");
const btn = document.querySelector(".btn");
const ul = document.querySelector("ul");
let array;
if (!localStorage.getItem("todo")) {
  localStorage.removeItem("todo");
}
window.addEventListener("load", showTask);
if (!localStorage.getItem("todo")) {
  array = [];
} else {
  array = beforeTask();
}
btn.addEventListener("click", () => {
  let text = input.value;
  if (!text) return;
  let task = creatNode(text);
  ul.appendChild(task);
  savedItem(text);
  input.value = "";
});
ul.addEventListener("click", (event) => {
  if (event.target.tagName === "I") {
    let target = event.target.parentElement.parentElement;
    target.style.display = "none";
    array.splice(array.indexOf(target.innerText), 1);
    localStorage.setItem("todo", array);
  }
  if (event.target.tagName === "LI") {
    event.target.classList.toggle("done");
  }
});
function creatNode(text) {
  let li = document.createElement("li");
  li.innerHTML =
    text + `<span class='trashbtn'><i class="fa-solid fa-trash"></i></span>`;
  return li;
}
function savedItem(text) {
  array.push(text);
  localStorage.setItem("todo", array);
}
function beforeTask() {
  return localStorage.getItem("todo").split(",");
}
function showTask() {
  for (let taskText of beforeTask()) {
    let task = creatNode(taskText);
    ul.appendChild(task);
  }
}
