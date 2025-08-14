var W$1 = E((ggA) => {
    Object.defineProperty(ggA, "__esModule", {
        value: !0
    });
    ggA.toArray = void 0;
    var znQ = wg(),
        EnQ = FB(),
        UnQ = function(A, B) {
            return A.push(B), A
        };

    function wnQ() {
        return EnQ.operate(function(A, B) {
            znQ.reduce(UnQ, [])(A).subscribe(B)
        })
    }
    ggA.toArray = wnQ
});