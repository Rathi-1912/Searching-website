const searchBox = document.getElementById("searchBox");
const itemList = document.getElementById("itemList");
const items = itemList.getElementsByTagName("li");

searchBox.addEventListener("keyup", function() {
    const filter = searchBox.value.toLowerCase();
    for (let i = 0; i < items.length; i++) {
        const text = items[i].textContent.toLowerCase();
        if (text.includes(filter)) {
            items[i].style.display = "";
        } else {
            items[i].style.display = "none";
        }
    }
});