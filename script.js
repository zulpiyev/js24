const input = document.querySelector("#input"),
    senbtn = document.querySelector("#send"),
    message = document.querySelector("#message"),
    pxt = document.querySelector(".pxt"),
    nxt = document.querySelector(".nxt"),
    next = document.querySelector(".next"),
    next1 = document.querySelector(".next1");

function addMessage(text) {
    const msg = document.createElement("div")
    msg.classList = "msg"
    msg.textContent = text
    message.appendChild(msg)
}
function sendMessage() {
    const text = input.value.trim();
    if (!text) return;
    addMessage(text);
    input.value = ""
    input.focus();
}
senbtn.addEventListener("click", sendMessage);
input.addEventListener("keydown", (e) => {
    if (e.key == "Enter") {
        sendMessage();
    }
})
next.addEventListener("click", () => {
    nxt.classList.remove("active")
    pxt.classList.add("active")
    message.classList.add("active")
})
next1.addEventListener("click", () => {
    nxt.classList.add("active")
    pxt.classList.remove("active")
    message.classList.remove("active")
})



