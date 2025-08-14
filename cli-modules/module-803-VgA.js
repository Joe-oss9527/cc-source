var VgA = E((JgA) => {
    Object.defineProperty(JgA, "__esModule", {
        value: !0
    });
    JgA.range = void 0;
    var CiQ = I3(),
        HiQ = bw();

    function ziQ(A, B, Q) {
        if (B == null) B = A, A = 0;
        if (B <= 0) return HiQ.EMPTY;
        var Z = B + A;
        return new CiQ.Observable(Q ? function(D) {
            var G = A;
            return Q.schedule(function() {
                if (G < Z) D.next(G++), this.schedule();
                else D.complete()
            })
        } : function(D) {
            var G = A;
            while (G < Z && !D.closed) D.next(G++);
            D.complete()
        })
    }
    JgA.range = ziQ
});