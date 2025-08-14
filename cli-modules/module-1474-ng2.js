var ng2 = E((pg2) => {
    Object.defineProperty(pg2, "__esModule", {
        value: !0
    });
    pg2.BindOnceFuture = void 0;
    var PZ6 = cg2();
    class lg2 {
        _callback;
        _that;
        _isCalled = !1;
        _deferred = new PZ6.Deferred;
        constructor(A, B) {
            this._callback = A, this._that = B
        }
        get isCalled() {
            return this._isCalled
        }
        get promise() {
            return this._deferred.promise
        }
        call(...A) {
            if (!this._isCalled) {
                this._isCalled = !0;
                try {
                    Promise.resolve(this._callback.call(this._that, ...A)).then((B) => this._deferred.resolve(B), (B) => this._deferred.reject(B))
                } catch (B) {
                    this._deferred.reject(B)
                }
            }
            return this._deferred.promise
        }
    }
    pg2.BindOnceFuture = lg2
});