// check ()
// //Function Declaration
// function check () {
//     alert("Hello")
// }
            
// check ()


// Function Expression
// let sun = function (a,b) {
//     alert (a+b)
// }

// sun (5,8)
// let result = sun
// result (9,10)
  

//Arrow Function - стрелка (жебе)
// const setNumber = (x,y) => alert (x*y)
// setNumber (4,8)
 

// const item = n => alert(n*n)
// item (6)   

// function setName(a) {
//     let sun = a + 12;
//     return sun;

//     alert (sum+10) - return  функциядан кийин  иштебейт
// }

// let result = setName(17)
// console.log (result);

// function check (a) {
//     if (a<8) {
//         return ; 
//     }
//     alert (a+10)
// }

// check (7)
// check (16)
// check (4)
// check (22)


// let name = prompt ("атыныз ким?")
// let role = prompt ("сиз кимсиз студент же конок?")

// function Name (name) {
//      if (role == "студент") { 
//         alert ("сиз экзаменге кире аласыз" +name)
//     }
//      else   {
//         alert ("сиз экзаменге кире албайсыз")
//      }
// } 

// Name ()


 //-----ДОМАШКА 1-----//
// let numder = prompt ("САН ЖАЗЫНЫЗ")

 //function number ()
// if (numder <= 10) {
//    alert ("too small")
      // return ;
// } else if (numder <= 20) {
//    alert ("good number")
      //  return;
// } else if (numder <= 50) {
//    alert ("too big")
// }

// numder()

//-----ДОМАШКА 2-----//

let age = prompt ("жашыныз канчада?")

function oku () {
   if (age >= 18) {
      alert ("сизге кирууго болот")
   }   
 else if (age < 18) {
   let check = confirm ("ата-эненден уруксат алдынбы?")
   if (check) {
      alert ("сизге кирууго болот")
   } else {
      alert ("сиз кире албайсыз")
 }
}
}

oku ()