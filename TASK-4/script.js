const button = document.getElementById("colorBtn");

const colors =[
        "#f0f0f0",
        "#e49292ff",
        "#a5f7beff",
        "#d9df90ff",
        "#f1ad80ff",
];

let currentindex = 0;
button.addEventListener("click", function () {
    currentindex = (currentindex +1)% colors.length;
    document.body.style.backgroundColor = colors[currentindex];
           
});
