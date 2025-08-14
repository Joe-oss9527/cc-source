var _c1 = E((Wf0) => {
    Object.defineProperty(Wf0, "__esModule", {
        value: !0
    });
    var tD9 = EA(),
        eD9 = nH();
    class Yf0 {
        constructor(A, B) {
            if (this._client = A, this.flushTimeout = 60, this._pendingAggregates = {}, this._isEnabled = !0, this._intervalId = setInterval(() => this.flush(), this.flushTimeout * 1000), this._intervalId.unref) this._intervalId.unref();
            this._sessionAttrs = B
        }
        flush() {
            let A = this.getSessionAggregates();
            if (A.aggregates.length === 0) return;
            this._pendingAggregates = {}, this._client.sendSession(A)
        }
        getSessionAggregates() {
            let A = Object.keys(this._pendingAggregates).map((Q) => {
                    return this._pendingAggregates[parseInt(Q)]
                }),
                B = {
                    attrs: this._sessionAttrs,
                    aggregates: A
                };
            return tD9.dropUndefinedKeys(B)
        }
        close() {
            clearInterval(this._intervalId), this._isEnabled = !1, this.flush()
        }
        incrementSessionStatusCount() {
            if (!this._isEnabled) return;
            let A = eD9.getCurrentScope(),
                B = A.getRequestSession();
            if (B && B.status) this._incrementSessionStatusCount(B.status, new Date), A.setRequestSession(void 0)
        }
        _incrementSessionStatusCount(A, B) {
            let Q = new Date(B).setSeconds(0, 0);
            this._pendingAggregates[Q] = this._pendingAggregates[Q] || {};
            let Z = this._pendingAggregates[Q];
            if (!Z.started) Z.started = new Date(Q).toISOString();
            switch (A) {
                case "errored":
                    return Z.errored = (Z.errored || 0) + 1, Z.errored;
                case "ok":
                    return Z.exited = (Z.exited || 0) + 1, Z.exited;
                default:
                    return Z.crashed = (Z.crashed || 0) + 1, Z.crashed
            }
        }
    }
    Wf0.SessionFlusher = Yf0
});