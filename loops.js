


// for(i=1;i<=5;i++){
//     for(k=4;k>=i;k--){
//         document.writeln("&nbsp;&nbsp;")
//     }

//     for(j=1;j<=i;j++){
//         document.writeln("*")
//     }
//     document.writeln("<br/>")
// }



// i = 1
// do {
//     if (i <= 4) {
//         j = 4
//         do {
//             document.writeln("&nbsp;&nbsp;")
//             j--
//         } while (j >= i)
//     }

//     k = 1
//     do {
//         document.writeln("*")
//         k++
//     } while (k <= i)

//     document.writeln("<br/>")
//     i++
// } while (i <= 5)





// array : array is used to store the multiple values into a single variable . 

// how to create an array: to create an array , we decalre the arrays name and then store the value inside the []. and the arrays data seprated by the (,) . 

// tech=[3,4,5,39,2,398,54,5]


// how to access on an array : to access of an array , use the arrays name inside the print function . 

// document.writeln(tech)




// how to access the arrays element : to access the arrays element , we use the index number of array. and the arrays index start with 0 . 

// document.writeln(tech[3])

// let a=[1,2,3,4,5,6,7,8,9,10,4223,68,85]

// document.writeln(a[5])

// looping of an array :  

// for(i=0;i<=7;i++){
//     document.writeln(tech[i],"<br/>")
// }

// let a=[1,2,3,4,5,6,7,8,9,12]

// for(i=0;i<=9;i++){

//     document.writeln(a[i],"<br/>")
// }


// arrays method : 
// 1. length : the length method is used to get the number of elements of an arrays . 
// tech=[3,4,5,39,2,398,54,5,4,5,2,45,3,45]
// document.writeln(tech.length)


// tech=[1,2,3,4,5,6,7,8,9,12,13,14,11]

// document.writeln(tech.length)



// 2. join : the join method is used to join the any symbol of an arrays element . 
// tech=[3,4,5,39,2,398,54,5]
// b=tech.join("-")
// document.writeln(b)

// tech=[1,2,3,4,5,6,7,8,9,12,13,14,11]

// b=tech.join("-")

// document.writeln(b)








// 3. pop : the pop method is used to remove the last element of an array .
// tech=[3,4,5,39,2,398,54,5]
// b=tech.pop()
// document.writeln(b)



// tech=[1,2,3,4,5,6,7,8,9,12,13,14,11]

// b=tech.pop()

// document.writeln(tech)



// 4. push : the push method is used to add the element of an array at last . 
// tech=[3,4,5,39,2,398,54,5]
// b=tech.push("87")
// document.writeln(tech)


// tech=[1,2,3,4,5,6,7,8,9,12,13,14,11]

// b=tech.push("77")

// document.writeln(tech)








// 5. shift : the shift method is used to remove the first element of ana array . 
// tech=[3,4,5,39,2,398,54,5]
// b=tech.shift()
// document.writeln(tech)


// tech=[1,2,3,4,5,6,7,8,9,12,13,14,11]

// b=tech.shift()

// document.writeln(tech)





// 6. unshift : the unshift method is used to add the element of an array at first . 
// tech=[3,4,5,39,2,398,54,5]
// b=tech.unshift("6")
// document.writeln(tech)


// tech=[1,2,3,4,5,6,7,8,9,12,13,14,11]

// b=tech.unshift("77")

// document.writeln(tech)


// 7. concat : the concat method is used marge the two arrays and create a new array . 
// let a=[1,2,3,4]
// let b=[6,7,8,9,0]
// let c=a.concat(b)
// document.writeln(c)


// a=[7,9,9,7]
// b=[3,4,5,6]
// c=a.concat(b)

// document.writeln(c)

// 8. delete : the delete method is used to delete the arrays element by index number . 
// let a=[2,3,4,5,6]
// let b=delete a[2]
// document.writeln(b)


// let a=[1,2,3,4,5,6,7,8,9]
// let b=delete a[6]

// document.writeln(a)



// 9. slice : the slice method is used to select the element of an array . 
// let a=[2,3,4,5,6,7,8,9]
// let b=a.slice(2,7)
// document.writeln(b)


// let a=[1,2,3,4,5,6,7]
// let b=a.slice(3,6)

// document.writeln(b)








// 10. splice : the splice method is used to add and remove the data of an array . 

// splice(start,deletecount,newdata1,newdata2...)

// let a=[2,3,4,5,6]
// let b=a.splice(2,0,45,76)
// document.writeln(a)


// let a=[1,2,3,4,5,6,7]
// let b=a.splice(3,0,77,88,99)

// document.writeln(a)


// 11. at : the at method is used to get the data of an array by index number . 
// let a=[3,4,5,6,7,8]
// let b=a.at(2)
// document.writeln(b)



// a=[1,2,3,4,5,6]
// b=a.at(5)
// document.writeln(b)



// 12. copywithin : the copywithin method is used to copy the data of an array . 
// copyWithin(Target,start)

// let a=[2,3,4,5,6,7,8,9]
// let b=a.copyWithin(3,0)
// document.writeln(b)



// 13. indexof : the indexof method is used to find the index of an element . 

// let a=[2,3,4,5,6,7,8,9]
// let b=a.indexOf(7)
// document.writeln(b)


// 14. includes : the includes method is used to find the element present in an array . 

// let a=[2,3,4,5,6,7,8]
// let b=a.includes(2)
// document.writeln(b)
