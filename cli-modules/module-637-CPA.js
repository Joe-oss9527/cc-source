var CPA = E((N45, KPA) => {
    var {
        Readable: WPA,
        Duplex: MjQ,
        PassThrough: RjQ
    } = W1("node:stream"), {
        InvalidArgumentError: W41,
        InvalidReturnValueError: OjQ,
        RequestAbortedError: WA0
    } = E5(), Mz = e4(), {
        AsyncResource: TjQ
    } = W1("node:async_hooks"), {
        addSignal: PjQ,
        removeSignal: SjQ
    } = Y41(), YPA = W1("node:assert"), bn = Symbol("resume");
    class JPA extends WPA {
        constructor() {
            super({
                autoDestroy: !0
            });
            this[bn] = null
        }
        _read() {
            let {
                [bn]: A
            } = this;
            if (A) this[bn] = null, A()
        }
        _destroy(A, B) {
            this._read(), B(A)
        }
    }
    class XPA extends WPA {
        constructor(A) {
            super({
                autoDestroy: !0
            });
            this[bn] = A
        }
        _read() {
            this[bn]()
        }
        _destroy(A, B) {
            if (!A && !this._readableState.endEmitted) A = new WA0;
            B(A)
        }
    }
    class VPA extends TjQ {
        constructor(A, B) {
            if (!A || typeof A !== "object") throw new W41("invalid opts");
            if (typeof B !== "function") throw new W41("invalid handler");
            let {
                signal: Q,
                method: Z,
                opaque: D,
                onInfo: G,
                responseHeaders: F
            } = A;
            if (Q && typeof Q.on !== "function" && typeof Q.addEventListener !== "function") throw new W41("signal must be an EventEmitter or EventTarget");
            if (Z === "CONNECT") throw new W41("invalid method");
            if (G && typeof G !== "function") throw new W41("invalid onInfo callback");
            super("UNDICI_PIPELINE");
            this.opaque = D || null, this.responseHeaders = F || null, this.handler = B, this.abort = null, this.context = null, this.onInfo = G || null, this.req = new JPA().on("error", Mz.nop), this.ret = new MjQ({
                readableObjectMode: A.objectMode,
                autoDestroy: !0,
                read: () => {
                    let {
                        body: I
                    } = this;
                    if (I?.resume) I.resume()
                },
                write: (I, Y, W) => {
                    let {
                        req: J
                    } = this;
                    if (J.push(I, Y) || J._readableState.destroyed) W();
                    else J[bn] = W
                },
                destroy: (I, Y) => {
                    let {
                        body: W,
                        req: J,
                        res: X,
                        ret: V,
                        abort: K
                    } = this;
                    if (!I && !V._readableState.endEmitted) I = new WA0;
                    if (K && I) K();
                    Mz.destroy(W, I), Mz.destroy(J, I), Mz.destroy(X, I), SjQ(this), Y(I)
                }
            }).on("prefinish", () => {
                let {
                    req: I
                } = this;
                I.push(null)
            }), this.res = null, PjQ(this, Q)
        }
        onConnect(A, B) {
            let {
                ret: Q,
                res: Z
            } = this;
            if (this.reason) {
                A(this.reason);
                return
            }
            YPA(!Z, "pipeline cannot be retried"), YPA(!Q.destroyed), this.abort = A, this.context = B
        }
        onHeaders(A, B, Q) {
            let {
                opaque: Z,
                handler: D,
                context: G
            } = this;
            if (A < 200) {
                if (this.onInfo) {
                    let I = this.responseHeaders === "raw" ? Mz.parseRawHeaders(B) : Mz.parseHeaders(B);
                    this.onInfo({
                        statusCode: A,
                        headers: I
                    })
                }
                return
            }
            this.res = new XPA(Q);
            let F;
            try {
                this.handler = null;
                let I = this.responseHeaders === "raw" ? Mz.parseRawHeaders(B) : Mz.parseHeaders(B);
                F = this.runInAsyncScope(D, null, {
                    statusCode: A,
                    headers: I,
                    opaque: Z,
                    body: this.res,
                    context: G
                })
            } catch (I) {
                throw this.res.on("error", Mz.nop), I
            }
            if (!F || typeof F.on !== "function") throw new OjQ("expected Readable");
            F.on("data", (I) => {
                let {
                    ret: Y,
                    body: W
                } = this;
                if (!Y.push(I) && W.pause) W.pause()
            }).on("error", (I) => {
                let {
                    ret: Y
                } = this;
                Mz.destroy(Y, I)
            }).on("end", () => {
                let {
                    ret: I
                } = this;
                I.push(null)
            }).on("close", () => {
                let {
                    ret: I
                } = this;
                if (!I._readableState.ended) Mz.destroy(I, new WA0)
            }), this.body = F
        }
        onData(A) {
            let {
                res: B
            } = this;
            return B.push(A)
        }
        onComplete(A) {
            let {
                res: B
            } = this;
            B.push(null)
        }
        onError(A) {
            let {
                ret: B
            } = this;
            this.handler = null, Mz.destroy(B, A)
        }
    }

    function jjQ(A, B) {
        try {
            let Q = new VPA(A, B);
            return this.dispatch({
                ...A,
                body: Q.req
            }, Q), Q.ret
        } catch (Q) {
            return new RjQ().destroy(Q)
        }
    }
    KPA.exports = jjQ
});