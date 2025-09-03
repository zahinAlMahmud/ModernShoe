     let text = "hello"
        let text1  = new String('hello')
        console.log(text.toUpperCase())
        console.log(text.length)
        console.log(text.charAt())
        console.log(text.charCodeAt())

        console.log(typeof(text))
        console.log(typeof(text1))

const  posts = [
    {title:'Post one',body:'This is post one'},
    {title:'Post Two',body:'This is post two'},
    {title:'Post Two',body:'This is post two'}

]

function getPost(){
    setTimeout(()=>{
        let output = '';
        posts.forEach((posts,index)=>{
            output += `<li>${posts.title}</li>
            <p>${posts.body}</p>
            `;

        });
        document.body.innerHTML= output;
    },1000)
}
getPost();