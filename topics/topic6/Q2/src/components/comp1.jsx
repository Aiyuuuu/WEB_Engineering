import '../App.css'

const Comp1 = (props) => {
    const handleChange = (e) => {
        props.setName(e.target.value)
    }
    return (
        <>
            <div className='comp1'>
                <h3>Sibling 1</h3>
                <br />
                <label htmlFor="name">Input your name</label>
                <br />
                <br />
                <input
                    value={props.name}
                    onChange={handleChange}
                    type="text"
                    id='name'
                />
            </div>
        </>
    )
}

export default Comp1