var cg2 = E((mg2) => {
    Object.defineProperty(mg2, "__esModule", {
        value: !0
    });
    mg2.Deferred = void 0;
    class ug2 {
        _promise;
        _resolve;
        _reject;
        constructor() {
            this._promise = new Promise((A, B) => {
                this._resolve = A, this._reject = B
            })
        }
        get promise() {
            return this._promise
        }
        resolve(A) {
            this._resolve(A)
        }
        reject(A) {
            this._reject(A)
        }
    }
    mg2.Deferred = ug2
});