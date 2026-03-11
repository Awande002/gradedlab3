document.getElementById("Execute").addEventListener("click",function(){
    let sentence = document.getElementById("sentence").value;
    let number_words= sentence.split(" ");
    let words =0
    number_words.forEach(element => {
        if(element==";"||element=="!"||element=="*"||element==":"||element==","){
           words=words
        }
        else{
            words++
        }
    });
    document.getElementById("sent-count").value=words;
    let output="";
    for(let i=0;i<number_words.length;i++){
        output+="<u>"+ number_words[i]+"</u> "
    }
    document.getElementById("words").innerHTML=output;
   // document.getElementById("count").innerHTML=number_words.length;
   document.getElementById("count").innerHTML=words;

})
