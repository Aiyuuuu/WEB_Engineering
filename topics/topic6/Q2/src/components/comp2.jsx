import '../App.css'


const Comp2 = (props) => {
    return (
        <>
            <div className='comp2'>
                <h3>Sibling 2</h3>
                <br />
                <br />
                <b>Your name is : {props.name}</b>
            </div>
        </>
    )

}

export default Comp2