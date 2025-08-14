var IPA = E((q45, FPA) => {
    var EjQ = W1("node:assert"),
        {
            finished: UjQ,
            PassThrough: wjQ
        } = W1("node:stream"),
        {
            InvalidArgumentError: vn,
            InvalidReturnValueError: $jQ
        } = E5(),
        Ow = e4(),
        {
            getResolveErrorBodyCallback: qjQ
        } = FA0(),
        {
            AsyncResource: NjQ
        } = W1("node:async_hooks"),
        {
            addSignal: LjQ,
            removeSignal: ZPA
        } = Y41();
    class DPA extends NjQ {
        constructor(A, B, Q) {
            if (!A || typeof A !== "object") throw new vn("invalid opts");
            let {
                signal: Z,
                method: D,
                opaque: G,
                body: F,
                onInfo: I,
                responseHeaders: Y,
                throwOnError: W
            } = A;
            try {
                if (typeof Q !== "function") throw new vn("invalid callback");
                if (typeof B !== "function") throw new vn("invalid factory");
                if (Z && typeof Z.on !== "function" && typeof Z.addEventListener !== "function") throw new vn("signal must be an EventEmitter or EventTarget");
                if (D === "CONNECT") throw new vn("invalid method");
                if (I && typeof I !== "function") throw new vn("invalid onInfo callback");
                super("UNDICI_STREAM")
            } catch (J) {
                if (Ow.isStream(F)) Ow.destroy(F.on("error", Ow.nop), J);
                throw J
            }
            if (this.responseHeaders = Y || null, this.opaque = G || null, this.factory = B, this.callback = Q, this.res = null, this.abort = null, this.context = null, this.trailers = null, this.body = F, this.onInfo = I || null, this.throwOnError = W || !1, Ow.isStream(F)) F.on("error", (J) => {
                this.onError(J)
            });
            LjQ(this, Z)
        }
        onConnect(A, B) {
            if (this.reason) {
                A(this.reason);
                return
            }
            EjQ(this.callback), this.abort = A, this.context = B
        }
        onHeaders(A, B, Q, Z) {
            let {
                factory: D,
                opaque: G,
                context: F,
                callback: I,
                responseHeaders: Y
            } = this, W = Y === "raw" ? Ow.parseRawHeaders(B) : Ow.parseHeaders(B);
            if (A < 200) {
                if (this.onInfo) this.onInfo({
                    statusCode: A,
                    headers: W
                });
                return
            }
            this.factory = null;
            let J;
            if (this.throwOnError && A >= 400) {
                let K = (Y === "raw" ? Ow.parseHeaders(B) : W)["content-type"];
                J = new wjQ, this.callback = null, this.runInAsyncScope(qjQ, null, {
                    callback: I,
                    body: J,
                    contentType: K,
                    statusCode: A,
                    statusMessage: Z,
                    headers: W
                })
            } else {
                if (D === null) return;
                if (J = this.runInAsyncScope(D, null, {
                        statusCode: A,
                        headers: W,
                        opaque: G,
                        context: F
                    }), !J || typeof J.write !== "function" || typeof J.end !== "function" || typeof J.on !== "function") throw new $jQ("expected Writable");
                UjQ(J, {
                    readable: !1
                }, (V) => {
                    let {
                        callback: K,
                        res: C,
                        opaque: H,
                        trailers: z,
                        abort: $
                    } = this;
                    if (this.res = null, V || !C.readable) Ow.destroy(C, V);
                    if (this.callback = null, this.runInAsyncScope(K, null, V || null, {
                            opaque: H,
                            trailers: z
                        }), V) $()
                })
            }
            return J.on("drain", Q), this.res = J, (J.writableNeedDrain !== void 0 ? J.writableNeedDrain : J._writableState?.needDrain) !== !0
        }
        onData(A) {
            let {
                res: B
            } = this;
            return B ? B.write(A) : !0
        }
        onComplete(A) {
            let {
                res: B
            } = this;
            if (ZPA(this), !B) return;
            this.trailers = Ow.parseHeaders(A), B.end()
        }
        onError(A) {
            let {
                res: B,
                callback: Q,
                opaque: Z,
                body: D
            } = this;
            if (ZPA(this), this.factory = null, B) this.res = null, Ow.destroy(B, A);
            else if (Q) this.callback = null, queueMicrotask(() => {
                this.runInAsyncScope(Q, null, A, {
                    opaque: Z
                })
            });
            if (D) this.body = null, Ow.destroy(D, A)
        }
    }

    function GPA(A, B, Q) {
        if (Q === void 0) return new Promise((Z, D) => {
            GPA.call(this, A, B, (G, F) => {
                return G ? D(G) : Z(F)
            })
        });
        try {
            this.dispatch(A, new DPA(A, B, Q))
        } catch (Z) {
            if (typeof Q !== "function") throw Z;
            let D = A?.opaque;
            queueMicrotask(() => Q(Z, {
                opaque: D
            }))
        }
    }
    FPA.exports = GPA
});