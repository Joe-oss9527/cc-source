var J31 = E((TO2) => {
    Object.defineProperty(TO2, "__esModule", {
        value: !0
    });
    TO2.ROOT_CONTEXT = TO2.createContextKey = void 0;

    function fo4(A) {
        return Symbol.for(A)
    }
    TO2.createContextKey = fo4;
    class AT1 {
        constructor(A) {
            let B = this;
            B._currentContext = A ? new Map(A) : new Map, B.getValue = (Q) => B._currentContext.get(Q), B.setValue = (Q, Z) => {
                let D = new AT1(B._currentContext);
                return D._currentContext.set(Q, Z), D
            }, B.deleteValue = (Q) => {
                let Z = new AT1(B._currentContext);
                return Z._currentContext.delete(Q), Z
            }
        }
    }
    TO2.ROOT_CONTEXT = new AT1
});