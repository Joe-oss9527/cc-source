var yn = E((V45, zTA) => {
    var {
        InvalidArgumentError: HU1
    } = E5(), {
        kClients: Qk,
        kRunning: WTA,
        kClose: USQ,
        kDestroy: wSQ,
        kDispatch: $SQ,
        kInterceptors: qSQ
    } = XZ(), NSQ = Cn(), LSQ = jn(), MSQ = tQ1(), RSQ = e4(), OSQ = JU1(), JTA = Symbol("onConnect"), XTA = Symbol("onDisconnect"), VTA = Symbol("onConnectionError"), TSQ = Symbol("maxRedirections"), KTA = Symbol("onDrain"), CTA = Symbol("factory"), o00 = Symbol("options");

    function PSQ(A, B) {
        return B && B.connections === 1 ? new MSQ(A, B) : new LSQ(A, B)
    }
    class HTA extends NSQ {
        constructor({
            factory: A = PSQ,
            maxRedirections: B = 0,
            connect: Q,
            ...Z
        } = {}) {
            super();
            if (typeof A !== "function") throw new HU1("factory must be a function.");
            if (Q != null && typeof Q !== "function" && typeof Q !== "object") throw new HU1("connect must be a function or an object");
            if (!Number.isInteger(B) || B < 0) throw new HU1("maxRedirections must be a positive number");
            if (Q && typeof Q !== "function") Q = {
                ...Q
            };
            this[qSQ] = Z.interceptors?.Agent && Array.isArray(Z.interceptors.Agent) ? Z.interceptors.Agent : [OSQ({
                maxRedirections: B
            })], this[o00] = {
                ...RSQ.deepClone(Z),
                connect: Q
            }, this[o00].interceptors = Z.interceptors ? {
                ...Z.interceptors
            } : void 0, this[TSQ] = B, this[CTA] = A, this[Qk] = new Map, this[KTA] = (D, G) => {
                this.emit("drain", D, [this, ...G])
            }, this[JTA] = (D, G) => {
                this.emit("connect", D, [this, ...G])
            }, this[XTA] = (D, G, F) => {
                this.emit("disconnect", D, [this, ...G], F)
            }, this[VTA] = (D, G, F) => {
                this.emit("connectionError", D, [this, ...G], F)
            }
        }
        get[WTA]() {
            let A = 0;
            for (let B of this[Qk].values()) A += B[WTA];
            return A
        } [$SQ](A, B) {
            let Q;
            if (A.origin && (typeof A.origin === "string" || A.origin instanceof URL)) Q = String(A.origin);
            else throw new HU1("opts.origin must be a non-empty string or URL.");
            let Z = this[Qk].get(Q);
            if (!Z) Z = this[CTA](A.origin, this[o00]).on("drain", this[KTA]).on("connect", this[JTA]).on("disconnect", this[XTA]).on("connectionError", this[VTA]), this[Qk].set(Q, Z);
            return Z.dispatch(A, B)
        }
        async [USQ]() {
            let A = [];
            for (let B of this[Qk].values()) A.push(B.close());
            this[Qk].clear(), await Promise.all(A)
        }
        async [wSQ](A) {
            let B = [];
            for (let Q of this[Qk].values()) B.push(Q.destroy(A));
            this[Qk].clear(), await Promise.all(B)
        }
    }
    zTA.exports = HTA
});