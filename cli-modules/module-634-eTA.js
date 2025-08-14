var eTA = E((w45, YA0) => {
    var JjQ = W1("node:assert"),
        {
            Readable: XjQ
        } = GA0(),
        {
            InvalidArgumentError: _n,
            RequestAbortedError: oTA
        } = E5(),
        AC = e4(),
        {
            getResolveErrorBodyCallback: VjQ
        } = FA0(),
        {
            AsyncResource: KjQ
        } = W1("node:async_hooks");
    class IA0 extends KjQ {
        constructor(A, B) {
            if (!A || typeof A !== "object") throw new _n("invalid opts");
            let {
                signal: Q,
                method: Z,
                opaque: D,
                body: G,
                onInfo: F,
                responseHeaders: I,
                throwOnError: Y,
                highWaterMark: W
            } = A;
            try {
                if (typeof B !== "function") throw new _n("invalid callback");
                if (W && (typeof W !== "number" || W < 0)) throw new _n("invalid highWaterMark");
                if (Q && typeof Q.on !== "function" && typeof Q.addEventListener !== "function") throw new _n("signal must be an EventEmitter or EventTarget");
                if (Z === "CONNECT") throw new _n("invalid method");
                if (F && typeof F !== "function") throw new _n("invalid onInfo callback");
                super("UNDICI_REQUEST")
            } catch (J) {
                if (AC.isStream(G)) AC.destroy(G.on("error", AC.nop), J);
                throw J
            }
            if (this.method = Z, this.responseHeaders = I || null, this.opaque = D || null, this.callback = B, this.res = null, this.abort = null, this.body = G, this.trailers = {}, this.context = null, this.onInfo = F || null, this.throwOnError = Y, this.highWaterMark = W, this.signal = Q, this.reason = null, this.removeAbortListener = null, AC.isStream(G)) G.on("error", (J) => {
                this.onError(J)
            });
            if (this.signal)
                if (this.signal.aborted) this.reason = this.signal.reason ?? new oTA;
                else this.removeAbortListener = AC.addAbortListener(this.signal, () => {
                    if (this.reason = this.signal.reason ?? new oTA, this.res) AC.destroy(this.res.on("error", AC.nop), this.reason);
                    else if (this.abort) this.abort(this.reason);
                    if (this.removeAbortListener) this.res?.off("close", this.removeAbortListener), this.removeAbortListener(), this.removeAbortListener = null
                })
        }
        onConnect(A, B) {
            if (this.reason) {
                A(this.reason);
                return
            }
            JjQ(this.callback), this.abort = A, this.context = B
        }
        onHeaders(A, B, Q, Z) {
            let {
                callback: D,
                opaque: G,
                abort: F,
                context: I,
                responseHeaders: Y,
                highWaterMark: W
            } = this, J = Y === "raw" ? AC.parseRawHeaders(B) : AC.parseHeaders(B);
            if (A < 200) {
                if (this.onInfo) this.onInfo({
                    statusCode: A,
                    headers: J
                });
                return
            }
            let X = Y === "raw" ? AC.parseHeaders(B) : J,
                V = X["content-type"],
                K = X["content-length"],
                C = new XjQ({
                    resume: Q,
                    abort: F,
                    contentType: V,
                    contentLength: this.method !== "HEAD" && K ? Number(K) : null,
                    highWaterMark: W
                });
            if (this.removeAbortListener) C.on("close", this.removeAbortListener);
            if (this.callback = null, this.res = C, D !== null)
                if (this.throwOnError && A >= 400) this.runInAsyncScope(VjQ, null, {
                    callback: D,
                    body: C,
                    contentType: V,
                    statusCode: A,
                    statusMessage: Z,
                    headers: J
                });
                else this.runInAsyncScope(D, null, null, {
                    statusCode: A,
                    headers: J,
                    trailers: this.trailers,
                    opaque: G,
                    body: C,
                    context: I
                })
        }
        onData(A) {
            return this.res.push(A)
        }
        onComplete(A) {
            AC.parseHeaders(A, this.trailers), this.res.push(null)
        }
        onError(A) {
            let {
                res: B,
                callback: Q,
                body: Z,
                opaque: D
            } = this;
            if (Q) this.callback = null, queueMicrotask(() => {
                this.runInAsyncScope(Q, null, A, {
                    opaque: D
                })
            });
            if (B) this.res = null, queueMicrotask(() => {
                AC.destroy(B, A)
            });
            if (Z) this.body = null, AC.destroy(Z, A);
            if (this.removeAbortListener) B?.off("close", this.removeAbortListener), this.removeAbortListener(), this.removeAbortListener = null
        }
    }

    function tTA(A, B) {
        if (B === void 0) return new Promise((Q, Z) => {
            tTA.call(this, A, (D, G) => {
                return D ? Z(D) : Q(G)
            })
        });
        try {
            this.dispatch(A, new IA0(A, B))
        } catch (Q) {
            if (typeof B !== "function") throw Q;
            let Z = A?.opaque;
            queueMicrotask(() => B(Q, {
                opaque: Z
            }))
        }
    }
    YA0.exports = tTA;
    YA0.exports.RequestHandler = IA0
});