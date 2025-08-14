var VT = E((jbA) => {
    Object.defineProperty(jbA, "__esModule", {
        value: !0
    });
    jbA.executeSchedule = void 0;

    function PdQ(A, B, Q, Z, D) {
        if (Z === void 0) Z = 0;
        if (D === void 0) D = !1;
        var G = B.schedule(function() {
            if (Q(), D) A.add(this.schedule(null, Z));
            else this.unsubscribe()
        }, Z);
        if (A.add(G), !D) return G
    }
    jbA.executeSchedule = PdQ
});