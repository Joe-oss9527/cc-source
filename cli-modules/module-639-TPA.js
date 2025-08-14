var TPA = E((M45, OPA) => {
    var xjQ = W1("node:assert"),
        {
            AsyncResource: vjQ
        } = W1("node:async_hooks"),
        {
            InvalidArgumentError: XA0,
            SocketError: bjQ
        } = E5(),
        NPA = e4(),
        {
            addSignal: fjQ,
            removeSignal: LPA
        } = Y41();
    class MPA extends vjQ {
        constructor(A, B) {
            if (!A || typeof A !== "object") throw new XA0("invalid opts");
            if (typeof B !== "function") throw new XA0("invalid callback");
            let {
                signal: Q,
                opaque: Z,
                responseHeaders: D
            } = A;
            if (Q && typeof Q.on !== "function" && typeof Q.addEventListener !== "function") throw new XA0("signal must be an EventEmitter or EventTarget");
            super("UNDICI_CONNECT");
            this.opaque = Z || null, this.responseHeaders = D || null, this.callback = B, this.abort = null, fjQ(this, Q)
        }
        onConnect(A, B) {
            if (this.reason) {
                A(this.reason);
                return
            }
            xjQ(this.callback), this.abort = A, this.context = B
        }
        onHeaders() {
            throw new bjQ("bad connect", null)
        }
        onUpgrade(A, B, Q) {
            let {
                callback: Z,
                opaque: D,
                context: G
            } = this;
            LPA(this), this.callback = null;
            let F = B;
            if (F != null) F = this.responseHeaders === "raw" ? NPA.parseRawHeaders(B) : NPA.parseHeaders(B);
            this.runInAsyncScope(Z, null, null, {
                statusCode: A,
                headers: F,
                socket: Q,
                opaque: D,
                context: G
            })
        }
        onError(A) {
            let {
                callback: B,
                opaque: Q
            } = this;
            if (LPA(this), B) this.callback = null, queueMicrotask(() => {
                this.runInAsyncScope(B, null, A, {
                    opaque: Q
                })
            })
        }
    }

    function RPA(A, B) {
        if (B === void 0) return new Promise((Q, Z) => {
            RPA.call(this, A, (D, G) => {
                return D ? Z(D) : Q(G)
            })
        });
        try {
            let Q = new MPA(A, B);
            this.dispatch({
                ...A,
                method: "CONNECT"
            }, Q)
        } catch (Q) {
            if (typeof B !== "function") throw Q;
            let Z = A?.opaque;
            queueMicrotask(() => B(Q, {
                opaque: Z
            }))
        }
    }
    OPA.exports = RPA
});