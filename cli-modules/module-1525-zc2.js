var zc2 = E((Cc2) => {
    Object.defineProperty(Cc2, "__esModule", {
        value: !0
    });
    Cc2.ObservableRegistry = void 0;
    var GF6 = JQ(),
        Xc2 = kT1(),
        Vc2 = Jc2(),
        j31 = A$();
    class Kc2 {
        _callbacks = [];
        _batchCallbacks = [];
        addCallback(A, B) {
            if (this._findCallback(A, B) >= 0) return;
            this._callbacks.push({
                callback: A,
                instrument: B
            })
        }
        removeCallback(A, B) {
            let Q = this._findCallback(A, B);
            if (Q < 0) return;
            this._callbacks.splice(Q, 1)
        }
        addBatchCallback(A, B) {
            let Q = new Set(B.filter(Xc2.isObservableInstrument));
            if (Q.size === 0) {
                GF6.diag.error("BatchObservableCallback is not associated with valid instruments", B);
                return
            }
            if (this._findBatchCallback(A, Q) >= 0) return;
            this._batchCallbacks.push({
                callback: A,
                instruments: Q
            })
        }
        removeBatchCallback(A, B) {
            let Q = new Set(B.filter(Xc2.isObservableInstrument)),
                Z = this._findBatchCallback(A, Q);
            if (Z < 0) return;
            this._batchCallbacks.splice(Z, 1)
        }
        async observe(A, B) {
            let Q = this._observeCallbacks(A, B),
                Z = this._observeBatchCallbacks(A, B);
            return (await j31.PromiseAllSettled([...Q, ...Z])).filter(j31.isPromiseAllSettledRejectionResult).map((F) => F.reason)
        }
        _observeCallbacks(A, B) {
            return this._callbacks.map(async ({
                callback: Q,
                instrument: Z
            }) => {
                let D = new Vc2.ObservableResultImpl(Z._descriptor.name, Z._descriptor.valueType),
                    G = Promise.resolve(Q(D));
                if (B != null) G = j31.callWithTimeout(G, B);
                await G, Z._metricStorages.forEach((F) => {
                    F.record(D._buffer, A)
                })
            })
        }
        _observeBatchCallbacks(A, B) {
            return this._batchCallbacks.map(async ({
                callback: Q,
                instruments: Z
            }) => {
                let D = new Vc2.BatchObservableResultImpl,
                    G = Promise.resolve(Q(D));
                if (B != null) G = j31.callWithTimeout(G, B);
                await G, Z.forEach((F) => {
                    let I = D._buffer.get(F);
                    if (I == null) return;
                    F._metricStorages.forEach((Y) => {
                        Y.record(I, A)
                    })
                })
            })
        }
        _findCallback(A, B) {
            return this._callbacks.findIndex((Q) => {
                return Q.callback === A && Q.instrument === B
            })
        }
        _findBatchCallback(A, B) {
            return this._batchCallbacks.findIndex((Q) => {
                return Q.callback === A && j31.setEquals(Q.instruments, B)
            })
        }
    }
    Cc2.ObservableRegistry = Kc2
});