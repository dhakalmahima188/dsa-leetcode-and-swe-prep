let mydoc = document.getElementById("data");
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
