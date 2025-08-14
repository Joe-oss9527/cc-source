var rO2 = E((aO2) => {
    Object.defineProperty(aO2, "__esModule", {
        value: !0
    });
    aO2.NoopContextManager = void 0;
    var to4 = J31();
    class nO2 {
        active() {
            return to4.ROOT_CONTEXT
        }
        with(A, B, Q, ...Z) {
            return B.call(Q, ...Z)
        }
        bind(A, B) {
            return B
        }
        enable() {
            return this
        }
        disable() {
            return this
        }
    }
    aO2.NoopContextManager = nO2
});