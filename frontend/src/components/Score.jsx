
function Score({ score }) {
    if(score < 0) {
        return (
            <>
            </>
        )
    }
    else {
        return (
            <>
                <h2>SCORE: {score}</h2>
            </>
        )
    }
}

export default Score;