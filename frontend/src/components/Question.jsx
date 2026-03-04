import he from 'he'

function Question({ questions, idx }) {
    if(questions.length == 0) {
        return (
            <>
            </>
        )
    }
    else {
        return (
            <>
                <h2>{ he.decode(questions[idx]['question']) }</h2>
            </>
        )
    }
}

export default Question;