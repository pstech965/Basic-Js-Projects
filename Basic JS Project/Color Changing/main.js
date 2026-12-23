
let colors = [
    "#FF3B30", "#FF2D55", "#FF9500", "#FFCC00", "#34C759", "#30D158", "#00C7BE", "#32ADE6", "#007AFF", "#5856D6",
    "#AF52DE", "#FF375F", "#FF6B6B", "#FF8E3C", "#FFD60A", "#64D2FF", "#5AC8FA", "#0A84FF", "#5E5CE6", "#BF5AF2",
    "#FF453A", "#FF9F0A", "#FFD60A", "#32D74B", "#66D4CF", "#64D2FF", "#0A84FF", "#7D7AFF", "#DA8FFF", "#FF6482",
    "#FF7A00", "#FFC300", "#00D084", "#00A8E8", "#1E90FF", "#6A5ACD", "#8A2BE2", "#C71585", "#FF1493", "#FF4500",
    "#FF6347", "#FFB347", "#FFD700", "#ADFF2F", "#7FFF00", "#00FA9A", "#00CED1", "#1E90FF", "#4169E1", "#6A5ACD",
    "#8A2BE2", "#BA55D3", "#DA70D6", "#FF69B4", "#FF1493", "#FF6F61", "#FF8C42", "#FFA500", "#FFD700", "#A3E635",
    "#22C55E", "#14B8A6", "#06B6D4", "#3B82F6", "#6366F1", "#8B5CF6", "#D946EF", "#EC4899", "#F43F5E", "#F97316",
    "#FB923C", "#FACC15", "#84CC16", "#4ADE80", "#2DD4BF", "#22D3EE", "#38BDF8", "#60A5FA", "#818CF8", "#A78BFA",
    "#C084FC", "#E879F9", "#F472B6", "#FB7185", "#EF4444", "#F59E0B", "#EAB308", "#65A30D", "#16A34A", "#0D9488",
    "#0891B2", "#2563EB", "#4F46E5", "#7C3AED", "#9333EA", "#C026D3", "#DB2777", "#E11D48", "#DC2626", "#EA580C"
]


let boxOne = document.getElementById('box-one')
let boxTwo = document.getElementById('box-two')
let boxThree = document.getElementById('box-three')
let boxFour = document.getElementById('box-four')
let boxFive = document.getElementById('box-five')
let boxSix = document.getElementById('box-six')
let button = document.querySelector('button')


const changeColor = () => {

    let boxOneColor = Math.floor(Math.random() * 99)
    let boxTwoColor = Math.floor(Math.random() * 99)
    let boxThreeColor = Math.floor(Math.random() * 99)
    let boxFourColor = Math.floor(Math.random() * 99)
    let boxFiveColor = Math.floor(Math.random() * 99)
    let boxSixColor = Math.floor(Math.random() * 99)

    boxOne.style.backgroundColor = colors[boxOneColor]
    boxOne.children[0].innerText = colors[boxOneColor]
    boxTwo.style.backgroundColor = colors[boxTwoColor]
    boxTwo.children[0].innerText = colors[boxTwoColor]
    boxThree.style.backgroundColor = colors[boxThreeColor]
    boxThree.children[0].innerText = colors[boxThreeColor]
    boxFour.style.backgroundColor = colors[boxFourColor]
    boxFour.children[0].innerText = colors[boxFourColor]
    boxFive.style.backgroundColor = colors[boxFiveColor]
    boxFive.children[0].innerText = colors[boxFiveColor]
    boxSix.style.backgroundColor = colors[boxSixColor]
    boxSix.children[0].innerText = colors[boxSixColor]
    // if (count >= 99) {
    //     count = 0
    // } else {
    //     count++
    // }

}

changeColor()

button.addEventListener("click", changeColor)