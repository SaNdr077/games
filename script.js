const first = document.getElementById('first')
const second = document.getElementById('second')
const theThird = document.getElementById('the_third')
const count = document.getElementById('count')
const win = document.getElementById('win')
const all = document.getElementById('all')
let num = 0
let fullClick = 0

imgArr = [
    "image/melia.jpg",
    "image/mgeli.jpg",
    "image/lomi.webp",
]

function spiner(){
    let left = Math.floor(Math.random() * 3)
    let right = Math.floor(Math.random() * 3)

    first.src = imgArr[left]
    theThird.src = imgArr[right]
    if(imgArr[left] == imgArr[right] || imgArr[left] != imgArr[right]){
        fullClick++
        all.innerHTML = fullClick
    }
    
    if (imgArr[left] == imgArr[right]){
        count.innerHTML = num++
    }
    if(num == 8 && fullClick <=20){
    win.innerHTML = "You Winner"
    win.style.backgroundColor = 'green'
    win.style.textAlign = 'center'
    win.style.fontSize = '5rem'
    win.style.padding = '300px'
}

if(fullClick > 20){
    win.innerHTML = "You Lusser"
    win.style.backgroundColor = 'red'
    win.style.textAlign = 'center'
    win.style.fontSize = '5rem'
    win.style.padding = '300px'
}

}

