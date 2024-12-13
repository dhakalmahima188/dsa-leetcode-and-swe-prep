let mydoc = document.getElementById("data");
let postdoc = document.getElementById("formdata");

const newPromise = fetch("https://jsonplaceholder.typicode.com/todos/1").then(
  (response) => {
    //console.log(response);
    return response.json().then((response) => {
      mydoc.innerHTML = `
                <ul>
                    <li>${response.userId}</li>
                    <li>${response.title}</li>
                </ul>
            `;
      const list = document.createElement("ul");

      const userIdItem = document.createElement("li");
      const titleItem = document.createElement("li");

      userIdItem.textContent = `User Id : ${response.userId}`;
      titleItem.textContent = `Title : ${response.title}`;

      list.appendChild(userIdItem);
      list.appendChild(titleItem);

      mydoc.appendChild(list);
    });
  }
);

let form = document.getElementById("dataform");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = document.getElementById("id").value;
  const userId = document.getElementById("userId").value;
  const title = document.getElementById("title").value;
  const postobj = { id, userId, title, completed: false };
  console.log(postobj);
  fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    body: JSON.stringify(postobj),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  }).then((response) =>
    response
      .json()
      .then((json) => localStorage.setItem(json.userId, JSON.stringify(json)))
  );
});

console.log(
  localStorage.length,
  typeof localStorage,
  Object.keys(localStorage)
);

for (let key in localStorage) {
  if (Object.keys(localStorage).includes(key)) {
    const data = JSON.parse(localStorage[key]);
    console.log(key, data, data.userId, data.title);

    const list = document.createElement("ul");

    const userIdItem = document.createElement("li");
    const titleItem = document.createElement("li");

    userIdItem.textContent = `User Id : ${data.userId}`;
    titleItem.textContent = `Title : ${data.title}`;

    list.appendChild(userIdItem);
    list.appendChild(titleItem);

    postdoc.appendChild(list);
  }
}
