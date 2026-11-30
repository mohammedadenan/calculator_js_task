const setInput=(e)=>{
    // console.log(e.target.innertext)
    document.getElementById("display").value+=e.target.innerText
}


const getResult=()=>{
    // const result=eval(document.getElementById("display").value)
    const result=eval(display.value)
    // document.getElementById("display").value=result
    display.value=result
}


const removeId=()=>{
    document.getElementById("display").value=""
}

const backSpace=()=>{
    // a=document.getElementById("display")
    // a.value=a.value.slice(0,-1)


    display.value=display.value.slice(0,-1)
}
