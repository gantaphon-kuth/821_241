/*
&&
*/

let name_list = ['aaa','bbb','ccc']
name_list.push.('ddd')
console.log(name_list)
for(let index =0; index < name_list.length; index++){
    console.log('name list',name_list[index])
}

let grade =''

function calculate_grade (score){
    if (score >= 80){
        grade = 'A'
    }else if (score >= 70){
        grade = 'B'
    }else if (score >= 60){
        grade = 'C'
    }else if (score >= 50){
        grade = 'D'
    }else {
        grade = 'F'
    } 
    return grade      
}

let grade1 = calculateGrade(60)
console.log(grade1)

let score = [10, 20, 30,]
for (let index = 0; index < score.length; index++) {
    console.log(score[index])
}


score = score.map((s) => {
    return s * 2
})

score.forEach((s) => {
    console.log('score', s)
})




