

function say(){
    console.log('Jay sri Ram');

}


function add(num1, num2 ,callback){

    console.log(num1+ num2);
    callback()
}

let a=10 , b=30;

add(10,30,say)


add(30,5, function(){

    console.log("Byee..")
})