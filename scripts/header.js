function check_auth() {
    return false
}
document.addEventListener('DOMContentLoaded', () => {
    const accountimg = document.getElementById("account-svg")
    accountimg.addEventListener("click", () => {
        // auth user
        const is_auth = check_auth();

        if (is_auth) {

        } else {
            console.log("changing svg colourt")
            accountimg.style.colour = '#00ff00'
            //window.location.replace("/login.html");
        }
    })
})