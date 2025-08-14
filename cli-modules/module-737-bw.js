var bw = E((QbA) => {
    Object.defineProperty(QbA, "__esModule", {
        value: !0
    });
    QbA.empty = QbA.EMPTY = void 0;
    var BbA = I3();
    QbA.EMPTY = new BbA.Observable(function(A) {
        return A.complete()
    });

    function umQ(A) {
        return A ? mmQ(A) : QbA.EMPTY
    }
    QbA.empty = umQ;

    function mmQ(A) {
        return new BbA.Observable(function(B) {
            return A.schedule(function() {
                return B.complete()
            })
        })
    }
});