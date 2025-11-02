function getBlogs() {
  return JSON.parse(localStorage.getItem("blogs") || "[]");
}

function saveBlogs(blogs) {
  localStorage.setItem("blogs", JSON.stringify(blogs));
}