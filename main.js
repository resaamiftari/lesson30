// var input=document.getElementById("input_id");
// var button=document.getElementById("btn_id");
// var text=document.getElementById("text_id");

// // var text="Digital School is the best school in the world";
// // // var result=text.search("Digital School");
// // var result=text.replace(/Digital School/,"Another School");
// // document.getElementById("result1").innerHTML=result;

// var text="abcdef";
// var regex=new RegExp('abc');
// document.getElementById("result1").innerHTML=regex.test(text);

// var text="My school is the best school in the world!";
// // var regex=/school/g;
// // var regex=/i/g;
// // var regex=/[abc]/g;
// var regex=/[0-9]/g;
// document.getElementById("result1").innerHTML=text.matches(regex);

// function validation(){
//     var name=document.getElementById("name").ariaValueMax;
//     var valid_name_regex=/^[A-Za-z]+$/;

//     if(name.match(valid_name_regex)){
//         return true;
//     }else{
//         document.getElementById("name_error").style.visibility="visible";
//         document.getElementById("name").style.borderColor="red";
//         return false;
//     }
// }

var colors=['red','green','blue','purple'];
function changeBgColor(){
    document.querySelector("body").style.background=colors[Math.floor(Math.random()*colors.length)];
}

var names=['John','Ana','Bob','Mark'];
function changeNames(){
    document.querySelector("p").innerHTML=names[Math.floor(Math.random()*names.length)];
}

setInterval(changeBgColor,1000);
setInterval(changeNames,1000);