// const inputBox = document.getElementById("input-box");
// const ListContainer = document.getElementById("List-Container");
// const createTask = document.getElementById("createTask");

// function addTask() {
//   if (inputBox.value === "") {
//     alert("Task nomini kiriting :)");
//   } else {
//     let li = document.createElement("li");
//     li.innerHTML = inputBox.value;
//     ListContainer.appendChild(li);
//     let span = document.createElement("span");
//     span.innerHTML = "\u00d7";
//   }
//   inputBox.value = "";
// }
// ListContainer.addEventListener(
//   "click",
//   function (e) {
//     if (e.target.tagName === "li") {
//       e.target.classList.toggle("checked");
//     } else if (e.target.tagName === "span") {
//       e.target.parentElement.remove();
//     }
//   },
//   false
// );


// const inputbox = document.getElementById("input-box");
// const listcontainer = document.getElementById("list-container");
// function addTask() {
//   if (inputbox.value === "") {
//     alert("Task nomini kiriting :)");
//   } else {
//     let li = document.createElement("li");
//     li.innerHTML = inputbox.value;
//     listcontainer.appendChild(li);
//     let span = document.createElement("span");
//     span.innerHTML = "\u00d7";
//     li.appendChild(span);
//   }
//   inputbox.value = "";
//   saveData();
// }
// listcontainer.addEventListener(
//   "click",
//   function (e) {
//     if (e.target.tagName === "LI") {
//       e.target.classList.toggle("checked");
//       saveData();
//     } else if (e.target.tagName === "SPAN") {
//       e.target.parentElement.remove();
//       saveData();
//     }
//   },
//   false
// );
// function saveData() {
//   localStorage.setItem("data", listcontainer.innerHTML);
// }

// function showTask() {
//   listcontainer.innerHTML = localStorage.getItem("data");
// }
// showTask();

const inputBox = document.getElementById("input-box");
const ListContainer = document.getElementById("List-Container");
const createTask = document.getElementById("createTask");

function addTask() {
  if (inputBox.value === "") {
    alert("Task nomini kiriting :)");
  } else {
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    ListContainer.appendChild(li);

    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);
  }
  inputBox.value = "";
}

ListContainer.addEventListener(
  "click",
  function (e) {
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("checked");
    } else if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
    }
  },
  false
);
