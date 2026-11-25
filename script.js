container = document.querySelector("#container")
output = document.querySelector("#output")


for(let i = 0; i < 4; i++) {
    let col = document.createElement("div")
    col.classList.add("columns")

    container.appendChild(col)

    for(let j = 0; j < 4; j++) {
        let row = document.createElement("div")
        row.classList.add("sqr")

        col.appendChild(row)
    }
}
