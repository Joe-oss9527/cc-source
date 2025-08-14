var dd1 = E((bx0) => {
    Object.defineProperty(bx0, "__esModule", {
        value: !0
    });
    var PB9 = lH(),
        WO;
    (function(A) {
        A[A.PENDING = 0] = "PENDING";
        let Q = 1;
        A[A.RESOLVED = Q] = "RESOLVED";
        let Z = 2;
        A[A.REJECTED = Z] = "REJECTED"
    })(WO || (WO = {}));

    function SB9(A) {
        return new oq((B) => {
            B(A)
        })
    }

    function jB9(A) {
        return new oq((B, Q) => {
            Q(A)
        })
    }
    class oq {
        constructor(A) {
            oq.prototype.__init.call(this), oq.prototype.__init2.call(this), oq.prototype.__init3.call(this), oq.prototype.__init4.call(this), this._state = WO.PENDING, this._handlers = [];
            try {
                A(this._resolve, this._reject)
            } catch (B) {
                this._reject(B)
            }
        }
        then(A, B) {
            return new oq((Q, Z) => {
                this._handlers.push([!1, (D) => {
                    if (!A) Q(D);
                    else try {
                        Q(A(D))
                    } catch (G) {
                        Z(G)
                    }
                }, (D) => {
                    if (!B) Z(D);
                    else try {
                        Q(B(D))
                    } catch (G) {
                        Z(G)
                    }
                }]), this._executeHandlers()
            })
        } catch (A) {
            return this.then((B) => B, A)
        } finally(A) {
            return new oq((B, Q) => {
                let Z, D;
                return this.then((G) => {
                    if (D = !1, Z = G, A) A()
                }, (G) => {
                    if (D = !0, Z = G, A) A()
                }).then(() => {
                    if (D) {
                        Q(Z);
                        return
                    }
                    B(Z)
                })
            })
        }
        __init() {
            this._resolve = (A) => {
                this._setResult(WO.RESOLVED, A)
            }
        }
        __init2() {
            this._reject = (A) => {
                this._setResult(WO.REJECTED, A)
            }
        }
        __init3() {
            this._setResult = (A, B) => {
                if (this._state !== WO.PENDING) return;
                if (PB9.isThenable(B)) {
                    B.then(this._resolve, this._reject);
                    return
                }
                this._state = A, this._value = B, this._executeHandlers()
            }
        }
        __init4() {
            this._executeHandlers = () => {
                if (this._state === WO.PENDING) return;
                let A = this._handlers.slice();
                this._handlers = [], A.forEach((B) => {
                    if (B[0]) return;
                    if (this._state === WO.RESOLVED) B[1](this._value);
                    if (this._state === WO.REJECTED) B[2](this._value);
                    B[0] = !0
                })
            }
        }
    }
    bx0.SyncPromise = oq;
    bx0.rejectedSyncPromise = jB9;
    bx0.resolvedSyncPromise = SB9
});