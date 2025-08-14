var DuA = E((QuA) => {
    Object.defineProperty(QuA, "__esModule", {
        value: !0
    });
    QuA.fromSubscribable = void 0;
    var BaQ = I3();

    function QaQ(A) {
        return new BaQ.Observable(function(B) {
            return A.subscribe(B)
        })
    }
    QuA.fromSubscribable = QaQ
});