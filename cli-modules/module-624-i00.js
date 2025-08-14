var i00 = E((W45, rOA) => {
    var pPQ = Cn(),
        iPQ = m00(),
        {
            kConnected: d00,
            kSize: uOA,
            kRunning: mOA,
            kPending: dOA,
            kQueued: eQ1,
            kBusy: nPQ,
            kFree: aPQ,
            kUrl: sPQ,
            kClose: rPQ,
            kDestroy: oPQ,
            kDispatch: tPQ
        } = XZ(),
        ePQ = gOA(),
        LV = Symbol("clients"),
        lJ = Symbol("needDrain"),
        A41 = Symbol("queue"),
        c00 = Symbol("closed resolve"),
        l00 = Symbol("onDrain"),
        cOA = Symbol("onConnect"),
        lOA = Symbol("onDisconnect"),
        pOA = Symbol("onConnectionError"),
        p00 = Symbol("get dispatcher"),
        nOA = Symbol("add client"),
        aOA = Symbol("remove client"),
        iOA = Symbol("stats");
    class sOA extends pPQ {
        constructor() {
            super();
            this[A41] = new iPQ, this[LV] = [], this[eQ1] = 0;
            let A = this;
            this[l00] = function B(Q, Z) {
                let D = A[A41],
                    G = !1;
                while (!G) {
                    let F = D.shift();
                    if (!F) break;
                    A[eQ1]--, G = !this.dispatch(F.opts, F.handler)
                }
                if (this[lJ] = G, !this[lJ] && A[lJ]) A[lJ] = !1, A.emit("drain", Q, [A, ...Z]);
                if (A[c00] && D.isEmpty()) Promise.all(A[LV].map((F) => F.close())).then(A[c00])
            }, this[cOA] = (B, Q) => {
                A.emit("connect", B, [A, ...Q])
            }, this[lOA] = (B, Q, Z) => {
                A.emit("disconnect", B, [A, ...Q], Z)
            }, this[pOA] = (B, Q, Z) => {
                A.emit("connectionError", B, [A, ...Q], Z)
            }, this[iOA] = new ePQ(this)
        }
        get[nPQ]() {
            return this[lJ]
        }
        get[d00]() {
            return this[LV].filter((A) => A[d00]).length
        }
        get[aPQ]() {
            return this[LV].filter((A) => A[d00] && !A[lJ]).length
        }
        get[dOA]() {
            let A = this[eQ1];
            for (let {
                    [dOA]: B
                }
                of this[LV]) A += B;
            return A
        }
        get[mOA]() {
            let A = 0;
            for (let {
                    [mOA]: B
                }
                of this[LV]) A += B;
            return A
        }
        get[uOA]() {
            let A = this[eQ1];
            for (let {
                    [uOA]: B
                }
                of this[LV]) A += B;
            return A
        }
        get stats() {
            return this[iOA]
        }
        async [rPQ]() {
            if (this[A41].isEmpty()) await Promise.all(this[LV].map((A) => A.close()));
            else await new Promise((A) => {
                this[c00] = A
            })
        }
        async [oPQ](A) {
            while (!0) {
                let B = this[A41].shift();
                if (!B) break;
                B.handler.onError(A)
            }
            await Promise.all(this[LV].map((B) => B.destroy(A)))
        } [tPQ](A, B) {
            let Q = this[p00]();
            if (!Q) this[lJ] = !0, this[A41].push({
                opts: A,
                handler: B
            }), this[eQ1]++;
            else if (!Q.dispatch(A, B)) Q[lJ] = !0, this[lJ] = !this[p00]();
            return !this[lJ]
        } [nOA](A) {
            if (A.on("drain", this[l00]).on("connect", this[cOA]).on("disconnect", this[lOA]).on("connectionError", this[pOA]), this[LV].push(A), this[lJ]) queueMicrotask(() => {
                if (this[lJ]) this[l00](A[sPQ], [this, A])
            });
            return this
        } [aOA](A) {
            A.close(() => {
                let B = this[LV].indexOf(A);
                if (B !== -1) this[LV].splice(B, 1)
            }), this[lJ] = this[LV].some((B) => !B[lJ] && B.closed !== !0 && B.destroyed !== !0)
        }
    }
    rOA.exports = {
        PoolBase: sOA,
        kClients: LV,
        kNeedDrain: lJ,
        kAddClient: nOA,
        kRemoveClient: aOA,
        kGetDispatcher: p00
    }
});