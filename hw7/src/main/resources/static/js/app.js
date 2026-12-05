window.notify = function (message) {
    $.notify(message, {
        position: "right bottom",
        className: "success"
    });
}

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("user-status-form");
    if (!form) {
        return;
    }

    form.addEventListener("submit", function (event) {
        const button = event.submitter;

        form.elements.namedItem("userId").value = button.dataset.userId;
        form.elements.namedItem("disabled").value = button.dataset.disabled;
    });
});
