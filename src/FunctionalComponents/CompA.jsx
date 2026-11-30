const CompA = (props) => 
{
    console.log("Props from child: ", props)
    
    return (
        <div 
            style={
                {
                    backgroundColor: props.backgroundColor
                    }
                }>
            <h1 
                style={
                    {
                        color: props.color
                    }} 
                    onClick={
                        ()=>props.onClick()
                    }>
                This is a sample of Functional Component!
            </h1>
            <br/>
            <input id="sendDataInput" placeholder="Send Data to Parent..."/>
            <br/>
            <button onClick={()=>props.sendData(document.getElementById("sendDataInput").value)}>Send</button>
        </div>
    )
}
export default CompA
