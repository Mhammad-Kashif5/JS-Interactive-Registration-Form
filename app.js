/* Task 1: Prevent Form Submission */
const userName = document.querySelector("#username")
const form = document.querySelector("form")
const userEmail = document.querySelector("#email")
const submitBtn = document.querySelector("#btn")
const resetBtn = document.querySelector("#reset")
const userPassword = document.querySelector("#password")
const errorPara = document.querySelector("#error")

function formValidated() {
    const name = userName.value.trim()
    const email = userEmail.value.trim()
    const password = userPassword.value;

    if (name === "") {
        return "Input Name are required"

    }
    if (!email.includes("@")) {
        return "Invalid Email"

    }
    if (password.length < 6) {
        return "Password it least 6 character"

    }
    return ""
}

let isSubmit = false

form.addEventListener("submit", (event) => {
    event.preventDefault()
    isSubmit = true
    let errorMsg = formValidated()
    if (errorMsg !== "") {
        errorPara.textContent = errorMsg;
        return;
    }
    errorPara.textContent = "Form Submit Successfully"
})

form.addEventListener("input", () => {
    if (isSubmit) {
        errorPara.textContent = formValidated()
    }
})
resetBtn.addEventListener("click", () => {
    errorPara.textContent = ""
    isSubmit = false
})


