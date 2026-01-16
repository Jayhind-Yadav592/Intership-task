const button = document.getElementById("loadBtn");
const userList = document.getElementById("userList");

button.addEventListener("click", function () {
    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then(data => {
            userList.innerHTML = "";
            data.forEach(user => {
                const li = document.createElement("li");
                li.textContent = user.name + " (" + user.email + ")";
                userList.appendChild(li);
            });
        })
        .catch(error => {
            userList.innerHTML = "<li>Error loading data</li>";
        });
});
