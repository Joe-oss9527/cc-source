var m0B = E((g0B) => {
    Object.defineProperty(g0B, "__esModule", {
        value: !0
    });
    g0B.Logger = void 0;
    var QN6 = JQ(),
        ZN6 = PV0();
    class h0B {
        instrumentationScope;
        _sharedState;
        constructor(A, B) {
            this.instrumentationScope = A, this._sharedState = B
        }
        emit(A) {
            let B = A.context || QN6.context.active(),
                Q = new ZN6.LogRecord(this._sharedState, this.instrumentationScope, {
                    context: B,
                    ...A
                });
            this._sharedState.activeProcessor.onEmit(Q, B), Q._makeReadonly()
        }
    }
    g0B.Logger = h0B
});