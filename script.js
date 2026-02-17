
let bodyButtons = document.querySelectorAll(".color-btn");
bodyButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        let color = btn.getAttribute("data-color");
        document.body.style.backgroundColor = color;
    });
});

let boxButtons = document.querySelectorAll(".rang-btn");
let boxes = document.querySelectorAll(".box");

boxButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        let color = btn.getAttribute("data-color");
        boxes.forEach(function (box) {
            box.style.backgroundColor = color;
        });
    });
});

