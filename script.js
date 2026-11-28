container = document.querySelector("#container")
output = document.querySelector("#output")

let operations = ["+","-","x","/"]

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

let counter = 0;
for(let i = 0; i< 3; i++) {
    for(let j = 0; j<3; j++)
    {
        counter++
        let box = document.getElementById(`sqr_${i+1}_${j+1}`)
        box.textContent = counter
    }
}

let box_0 = document.getElementById(`sqr_${4}_${1}`)
box_0.textContent = "="

let box_1 = document.getElementById(`sqr_${4}_${3}`)
box_1.textContent = "AC"

let box_2 = document.getElementById(`sqr_${4}_${2}`)
box_2.textContent = 0

for(let i = 0; i< 4; i++) {
    let box = document.getElementById(`sqr_${i+1}_${4}`)
    box.textContent = operations[i]
}

const boxes = document.querySelectorAll(".sqr")

let clicked =""

boxes.forEach(box => {

    box.addEventListener("click", function() {
        if(box.textContent === "AC") {
            clearOutput()
        }
        else if(box.textContent === "=") {
            if(checkValid(clicked) === true)
                clicked = performOperations(clicked)
            else {
                output.textContent = "Invalid"
                clicked = ""
            }
        }
        else {
            clicked = clicked + box.textContent
            output.textContent = clicked
        }
    })

})

function clearOutput() {
    output.textContent = ""
    clicked = ""
}

function checkValid(clicked) {
    let elements = clicked.match(/\d+|[+\-x/*]/g)
    if(elements === null) {
        return false
    }
    let fl = elements[0]
    let ll = elements[elements.length-1]
    if(fl != "+" && ll != "+" && fl != "-" && ll != "-" && fl != "x" && ll != "x" && fl != "/" && ll != "/" ) {
        for(let i = 1; i < elements.length-2; i++) {
            if(elements[i] === elements[i+1]) {
                return false
            }
        }
        return true
    }
    else {
        return false
    }
}

function performOperations(clicked) {
    let elements = clicked.match(/\d+|[+\-x/*]/g)
    console.log(elements)

    for (let i = 0; i < elements.length; i++) {
        if (elements[i] === "/") {
            let ans = Number(elements[i-1]) / Number(elements[i+1]);
            elements.splice(i-1, 3, ans);
            i = -1;
        }
    }
    for (let i = 0; i < elements.length; i++) {
        if (elements[i] === "x") {
            let ans = Number(elements[i-1]) * Number(elements[i+1]);
            elements.splice(i-1, 3, ans);
            i = -1;
        }
    }

    for (let i = 0; i < elements.length; i++) {
        if (elements[i] === "-") {
            let ans = Number(elements[i-1]) - Number(elements[i+1]);
            elements.splice(i-1, 3, ans);
            i = -1;
        }
    }

    for (let i = 0; i < elements.length; i++) {
        if (elements[i] === "+") {
            let ans = Number(elements[i-1]) + Number(elements[i+1]);
            elements.splice(i-1, 3, ans);
            i = -1;
        }
    }

    console.log(elements)
    output.textContent = elements
    clicked = ""
    return clicked
}
