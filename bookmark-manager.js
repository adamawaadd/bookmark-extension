const addBookmarkButton = document.getElementById("toggle-bookmark-button");
const bookmarkForm = document.querySelector(".bookmark-input");

addBookmarkButton.addEventListener("click", () => {
    bookmarkForm.classList.toggle("hidden");
    if (bookmarkForm.classList.contains("hidden")) {
        addBookmarkButton.textContent = "Show Bookmark Editor";
    } else {
        addBookmarkButton.textContent = "Hide Bookmark Editor";
    }
});
