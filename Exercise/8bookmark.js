doc = document.getElementById("bookmarkEntryForm");
datadis = document.getElementById("datadis");
var bookmarksFromBrowser = localStorage.getItem("bookmarks") || [],
  bookmarks = JSON.parse(bookmarksFromBrowser);
doc.addEventListener("submit", (e) => {
  e.preventDefault();
  bookmarkName = document.getElementById("name").value;
  bookmarkURL = document.getElementById("url").value;
  console.log(bookmarkName, bookmarkURL, bookmarks);
  bookmarks.push({
    bookmarkName,
    bookmarkURL,
  });
  document.getElementById("name").value = "";
  document.getElementById("url").value = "";
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  console.log(localStorage.getItem("bookmarks"));
});

ul = document.createElement("ul");

bookmarks.forEach((bookmark) => {
  console.log(bookmark);
  li = document.createElement("li");
  a = document.createElement("a");
  a.textContent = bookmark.bookmarkName;
  a.href = bookmark.bookmarkURL;
  a.target = "_blank";
  li.appendChild(a);
  ul.appendChild(li);
});
datadis.appendChild(ul);
