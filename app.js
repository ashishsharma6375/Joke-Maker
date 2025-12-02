const btn = document.getElementById("btn");
const result = document.getElementById("result");
btn.addEventListener("click", async () => {
    try{
        const response = await fetch("https://official-joke-api.appspot.com/random_joke");
        const data = await response.json();

        result.innerHTML = `<b>${data.setup}</b><br>${data.punchline}`;
    } catch (error) {
        result.innerHTML = "Error Fetching data!"
    }
});