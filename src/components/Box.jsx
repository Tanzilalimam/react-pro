let box = function({className, children, ...props}){
    console.log('the box');
    console.log(props);
    return(
        <div>
            <div className={className}>
                {children}
            </div>
        </div>
    )
}

export default box