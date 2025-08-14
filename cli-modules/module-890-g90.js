var g90 = E((kdA) => {
    Object.defineProperty(kdA, "__esModule", {
        value: !0
    });
    kdA.startWith = void 0;
    var ydA = D61(),
        wtQ = SV(),
        $tQ = FB();

    function qtQ() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        var Q = wtQ.popScheduler(A);
        return $tQ.operate(function(Z, D) {
            (Q ? ydA.concat(A, Z, Q) : ydA.concat(A, Z)).subscribe(D)
        })
    }
    kdA.startWith = qtQ
});