var DW0 = E((Ll2) => {
    Object.defineProperty(Ll2, "__esModule", {
        value: !0
    });
    Ll2.createBoundedQueueExportPromiseHandler = void 0;
    class Nl2 {
        _concurrencyLimit;
        _sendingPromises = [];
        constructor(A) {
            this._concurrencyLimit = A
        }
        pushPromise(A) {
            if (this.hasReachedLimit()) throw new Error("Concurrency Limit reached");
            this._sendingPromises.push(A);
            let B = () => {
                let Q = this._sendingPromises.indexOf(A);
                this._sendingPromises.splice(Q, 1)
            };
            A.then(B, B)
        }
        hasReachedLimit() {
            return this._sendingPromises.length >= this._concurrencyLimit
        }
        async awaitAll() {
            await Promise.all(this._sendingPromises)
        }
    }

    function GI6(A) {
        return new Nl2(A.concurrencyLimit)
    }
    Ll2.createBoundedQueueExportPromiseHandler = GI6
});