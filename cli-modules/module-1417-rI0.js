var rI0 = E((eP2) => {
    Object.defineProperty(eP2, "__esModule", {
        value: !0
    });
    eP2.ProxyLoggerProvider = void 0;
    var ye4 = FT1(),
        ke4 = sI0();
    class tP2 {
        getLogger(A, B, Q) {
            var Z;
            return (Z = this.getDelegateLogger(A, B, Q)) !== null && Z !== void 0 ? Z : new ke4.ProxyLogger(this, A, B, Q)
        }
        getDelegate() {
            var A;
            return (A = this._delegate) !== null && A !== void 0 ? A : ye4.NOOP_LOGGER_PROVIDER
        }
        setDelegate(A) {
            this._delegate = A
        }
        getDelegateLogger(A, B, Q) {
            var Z;
            return (Z = this._delegate) === null || Z === void 0 ? void 0 : Z.getLogger(A, B, Q)
        }
    }
    eP2.ProxyLoggerProvider = tP2
});