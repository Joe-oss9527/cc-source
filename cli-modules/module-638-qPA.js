var qPA = E((L45, $PA) => {
    var {
        InvalidArgumentError: JA0,
        SocketError: yjQ
    } = E5(), {
        AsyncResource: kjQ
    } = W1("node:async_hooks"), HPA = e4(), {
        addSignal: _jQ,
        removeSignal: zPA
    } = Y41(), EPA = W1("node:assert");
    class UPA extends kjQ {
        constructor(A, B) {
            if (!A || typeof A !== "object") throw new JA0("invalid opts");
            if (typeof B !== "function") throw new JA0("invalid callback");
            let {
                signal: Q,
                opaque: Z,
                responseHeaders: D
            } = A;
            if (Q && typeof Q.on !== "function" && typeof Q.addEventListener !== "function") throw new JA0("signal must be an EventEmitter or EventTarget");
            super("UNDICI_UPGRADE");
            this.responseHeaders = D || null, this.opaque = Z || null, this.callback = B, this.abort = null, this.context = null, _jQ(this, Q)
        }
        onConnect(A, B) {
            if (this.reason) {
                A(this.reason);
                return
            }
            EPA(this.callback), this.abort = A, this.context = null
        }
        onHeaders() {
            throw new yjQ("bad upgrade", null)
        }
        onUpgrade(A, B, Q) {
            EPA(A === 101);
            let {
                callback: Z,
                opaque: D,
                context: G
            } = this;
            zPA(this), this.callback = null;
            let F = this.responseHeaders === "raw" ? HPA.parseRawHeaders(B) : HPA.parseHeaders(B);
            this.runInAsyncScope(Z, null, null, {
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
            if (zPA(this), B) this.callback = null, queueMicrotask(() => {
                this.runInAsyncScope(B, null, A, {
                    opaque: Q
                })
            })
        }
    }

    function wPA(A, B) {
        if (B === void 0) return new Promise((Q, Z) => {
            wPA.call(this, A, (D, G) => {
                return D ? Z(D) : Q(G)
            })
        });
        try {
            let Q = new UPA(A, B);
            this.dispatch({
                ...A,
                method: A.method || "GET",
                upgrade: A.protocol || "Websocket"
            }, Q)
        } catch (Q) {
            if (typeof B !== "function") throw Q;
            let Z = A?.opaque;
            queueMicrotask(() => B(Q, {
                opaque: Z
            }))
        }
    }
    $PA.exports = wPA
});