var zM0 = E((zM3, L_B) => {
    var HM3 = L_B.exports = {
        nextSkippingChildren: LK8,
        nextAncestorSibling: HM0,
        next: MK8,
        previous: RK8,
        deepLastChild: N_B
    };

    function LK8(A, B) {
        if (A === B) return null;
        if (A.nextSibling !== null) return A.nextSibling;
        return HM0(A, B)
    }

    function HM0(A, B) {
        for (A = A.parentNode; A !== null; A = A.parentNode) {
            if (A === B) return null;
            if (A.nextSibling !== null) return A.nextSibling
        }
        return null
    }

    function MK8(A, B) {
        var Q = A.firstChild;
        if (Q !== null) return Q;
        if (A === B) return null;
        if (Q = A.nextSibling, Q !== null) return Q;
        return HM0(A, B)
    }

    function N_B(A) {
        while (A.lastChild) A = A.lastChild;
        return A
    }

    function RK8(A, B) {
        var Q = A.previousSibling;
        if (Q !== null) return N_B(Q);
        if (Q = A.parentNode, Q === B) return null;
        return Q
    }
});