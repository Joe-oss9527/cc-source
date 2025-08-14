var Cn = E((gQ5, $MA) => {
    var EMQ = yQ1(),
        {
            ClientDestroyedError: n10,
            ClientClosedError: UMQ,
            InvalidArgumentError: Xn
        } = E5(),
        {
            kDestroy: wMQ,
            kClose: $MQ,
            kClosed: kQ1,
            kDestroyed: Vn,
            kDispatch: a10,
            kInterceptors: uh
        } = XZ(),
        aO = Symbol("onDestroyed"),
        Kn = Symbol("onClosed"),
        hE1 = Symbol("Intercepted Dispatch");
    class wMA extends EMQ {
        constructor() {
            super();
            this[Vn] = !1, this[aO] = null, this[kQ1] = !1, this[Kn] = []
        }
        get destroyed() {
            return this[Vn]
        }
        get closed() {
            return this[kQ1]
        }
        get interceptors() {
            return this[uh]
        }
        set interceptors(A) {
            if (A) {
                for (let B = A.length - 1; B >= 0; B--)
                    if (typeof this[uh][B] !== "function") throw new Xn("interceptor must be an function")
            }
            this[uh] = A
        }
        close(A) {
            if (A === void 0) return new Promise((Q, Z) => {
                this.close((D, G) => {
                    return D ? Z(D) : Q(G)
                })
            });
            if (typeof A !== "function") throw new Xn("invalid callback");
            if (this[Vn]) {
                queueMicrotask(() => A(new n10, null));
                return
            }
            if (this[kQ1]) {
                if (this[Kn]) this[Kn].push(A);
                else queueMicrotask(() => A(null, null));
                return
            }
            this[kQ1] = !0, this[Kn].push(A);
            let B = () => {
                let Q = this[Kn];
                this[Kn] = null;
                for (let Z = 0; Z < Q.length; Z++) Q[Z](null, null)
            };
            this[$MQ]().then(() => this.destroy()).then(() => {
                queueMicrotask(B)
            })
        }
        destroy(A, B) {
            if (typeof A === "function") B = A, A = null;
            if (B === void 0) return new Promise((Z, D) => {
                this.destroy(A, (G, F) => {
                    return G ? D(G) : Z(F)
                })
            });
            if (typeof B !== "function") throw new Xn("invalid callback");
            if (this[Vn]) {
                if (this[aO]) this[aO].push(B);
                else queueMicrotask(() => B(null, null));
                return
            }
            if (!A) A = new n10;
            this[Vn] = !0, this[aO] = this[aO] || [], this[aO].push(B);
            let Q = () => {
                let Z = this[aO];
                this[aO] = null;
                for (let D = 0; D < Z.length; D++) Z[D](null, null)
            };
            this[wMQ](A).then(() => {
                queueMicrotask(Q)
            })
        } [hE1](A, B) {
            if (!this[uh] || this[uh].length === 0) return this[hE1] = this[a10], this[a10](A, B);
            let Q = this[a10].bind(this);
            for (let Z = this[uh].length - 1; Z >= 0; Z--) Q = this[uh][Z](Q);
            return this[hE1] = Q, Q(A, B)
        }
        dispatch(A, B) {
            if (!B || typeof B !== "object") throw new Xn("handler must be an object");
            try {
                if (!A || typeof A !== "object") throw new Xn("opts must be an object.");
                if (this[Vn] || this[aO]) throw new n10;
                if (this[kQ1]) throw new UMQ;
                return this[hE1](A, B)
            } catch (Q) {
                if (typeof B.onError !== "function") throw new Xn("invalid onError method");
                return B.onError(Q), !1
            }
        }
    }
    $MA.exports = wMA
});