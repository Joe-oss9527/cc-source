var N90 = E((mmA) => {
    Object.defineProperty(mmA, "__esModule", {
        value: !0
    });
    mmA.publishBehavior = void 0;
    var trQ = o20(),
        erQ = A61();

    function AoQ(A) {
        return function(B) {
            var Q = new trQ.BehaviorSubject(A);
            return new erQ.ConnectableObservable(B, function() {
                return Q
            })
        }
    }
    mmA.publishBehavior = AoQ
});