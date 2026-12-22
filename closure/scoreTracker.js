function createScoreTracker(playerName) {
    let score = 0;
    let history = [];

    const addScore = function(points) {
        score = score + points;
        history.push("+" + points);
        console.log(playerName + " score " + score);
    };

    const deductScore = function(points) {
        score = score - points;
        history.push("-" + points);
        console.log(playerName + " score " + score);
    };

    const getScoreHistory = function(){
        return `${playerName} : ${history.join(", ")}`
    };

    return {
        addScore: addScore,
        deductScore: deductScore,
        getScoreHistory: getScoreHistory
    };
}



const player1 = createScoreTracker("Alice");
const player2 = createScoreTracker("Bob");

player1.addScore(10);
player2.addScore(5);
player1.deductScore(4);

player1.getScoreHistory();