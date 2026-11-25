container = document.querySelector("#container")
output = document.querySelector("#output")


for(let i = 0; i < 4; i++) {
    let rows = document.createElement("div")
    rows.classList.add(`rows`)
    rows.id = (`row_${i+1}`)

    container.appendChild(rows)

    for(let j = 0; j < 4; j++) {
        let col = document.createElement("div")
        col.classList.add("sqr")
        col.id = (`sqr_${i+1}_${j+1}`)

        rows.appendChild(col)
    }
}
