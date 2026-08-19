// function one({txt, title=''}){
//     console.log(title);
//     return(
//         <>
//             <h1>{txt}</h1>
//         </>
//     )
// }

// export default one

// props- but we'll follow destructuring pattern
// function one(props){
//     console.log(props.txt);
//     console.log(props.title);
//     console.log(props.turtle);
//     console.log(props.animal);
//     console.log(props.fish);
//     console.log(props.bird);
//     return(
//         <>
//             <h1>{props.bird}</h1>
//         </>
//     )
// }

// export default one

function one({title, txt, style, ...props}){
    console.log(props);
    return(
        <>
            <h1 title= {title} className= {style}> {txt}</h1>
        </>
    )
}

export default one