var vg2 = E((_g2) => {
    Object.defineProperty(_g2, "__esModule", {
        value: !0
    });
    _g2.callWithTimeout = _g2.TimeoutError = void 0;
    class $T1 extends Error {
        constructor(A) {
            super(A);
            Object.setPrototypeOf(this, $T1.prototype)
        }
    }
    _g2.TimeoutError = $T1;

    function MZ6(A, B) {
        let Q, Z = new Promise(function D(G, F) {
            Q = setTimeout(function I() {
                F(new $T1("Operation timed out."))
            }, B)
        });
        return Promise.race([A, Z]).then((D) => {
            return clearTimeout(Q), D
        }, (D) => {
            throw clearTimeout(Q), D
        })
    }
    _g2.callWithTimeout = MZ6
});