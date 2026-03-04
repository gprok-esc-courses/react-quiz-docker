
const ResponseForm = ({ callbackFunction }) => {

    function trueClicked() {
        callbackFunction(true)
    }

    function falseClicked() {
        callbackFunction(false)
    }

    
    return (
        <>
            <input type="radio" id="true" name="true_or_false" value="True" onClick={trueClicked} /> 
            <label htmlFor="true">TRUE</label>
            <br />
            <input type="radio" id="false" name="true_or_false" value="False" onClick={falseClicked} />
            <label htmlFor="false">FALSE</label>
        </>
    )
    
}

export default ResponseForm;