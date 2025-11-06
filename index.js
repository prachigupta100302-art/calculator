const inputData = document.querySelector(".inputData")
const clearbtn = document.querySelector(".clearbtn")
const brackitbtn = document.querySelector(".bracit")
const percentagebtn = document.querySelector(".percentage")
const devidebtn = document.querySelector(".devide")
const sevenbtn = document.querySelector(".seven")
const eightbtn = document.querySelector(".eight")
const ninebtn = document.querySelector(".nine")
const multiplybtn = document.querySelector(".multiply")
const fourbtn = document.querySelector(".four")
const fivebtn = document.querySelector(".five")
const sixbtn = document.querySelector(".six")
const subtractbtn = document.querySelector(".subtract")
const onebtn = document.querySelector(".one")
const twobtn = document.querySelector(".two")
const threebtn = document.querySelector(".three")
const plusbtn = document.querySelector(".plus")
const zerobtn = document.querySelector(".zero")
const dotbtn = document.querySelector(".dot")
const deletebtn = document.querySelector(".delete")
const equlebtn = document.querySelector(".equle")



onebtn.onclick = () => {
    calhandler("1")
}
twobtn.onclick = () => {
    calhandler("2")
}
threebtn.onclick = () => {
    calhandler("3")
}
fourbtn.onclick = () => {
    calhandler("4")
}
fivebtn.onclick = () => {
    calhandler("5")
}
sixbtn.onclick = () => {
    calhandler("6")
}
sevenbtn.onclick = () => {
    calhandler("7")
}
eightbtn.onclick = () => {
    calhandler("8")
}
ninebtn.onclick = () => {
    calhandler("9")
}
zerobtn.onclick = () => {
    calhandler("0")
}
plusbtn.onclick = () => {
    calhandler("+")
}
subtractbtn.onclick = () => {
    calhandler("-")
}
multiplybtn.onclick = () => {
    calhandler("*")
}
devidebtn.onclick = () => {
    calhandler("/")
}

function calhandler(val) {
    if(inputData.value=="Error"|| inputData.value=="0"|| inputData.value=="Infinity"){
        inputData.value= val
    }else{
    inputData.value = `${inputData.value}${val}`}
}


equlebtn.addEventListener('click', resulthandler)

function resulthandler() {
    try {
        inputData.value = eval(inputData.value)
    } catch (error) {
        inputData.value = "Error"
    }
}



clearbtn.addEventListener("click",clearHandler)
function clearHandler() {
    inputData.value="0"
}



deletebtn.addEventListener("click", deletehandler)
function deletehandler() {
   const srtingData= inputData.value.split('')
   srtingData.pop()
  const singleDataDelete= srtingData.join('')
   inputData.value=singleDataDelete
}

// percentagebtn.addEventListener("click",percentagehandler)

