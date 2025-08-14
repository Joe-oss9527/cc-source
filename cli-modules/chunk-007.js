var vTA = E((z45, xTA) => {
    var tSQ = yQ1(),
        eSQ = wU1();
    class _TA extends tSQ {
        #A = null;
        #B = null;
        constructor(A, B = {}) {
            super(B);
            this.#A = A, this.#B = B
        }
        dispatch(A, B) {
            let Q = new eSQ({
                ...A,
                retryOptions: this.#B
            }, {
                dispatch: this.#A.dispatch.bind(this.#A),
                handler: B
            });
            return this.#A.dispatch(A, Q)
        }
        close() {
            return this.#A.close()
        }
        destroy() {
            return this.#A.destroy()
        }
    }
    xTA.exports = _TA
});
var GA0 = E((E45, pTA) => {
    var uTA = W1("node:assert"),
        {
            Readable: AjQ
        } = W1("node:stream"),
        {
            RequestAbortedError: mTA,
            NotSupportedError: BjQ,
            InvalidArgumentError: QjQ,
            AbortError: BA0
        } = E5(),
        dTA = e4(),
        {
            ReadableStreamFrom: ZjQ
        } = e4(),
        eK = Symbol("kConsume"),
        F41 = Symbol("kReading"),
        Dk = Symbol("kBody"),
        bTA = Symbol("kAbort"),
        cTA = Symbol("kContentType"),
        fTA = Symbol("kContentLength"),
        DjQ = () => {};
    class lTA extends AjQ {
        constructor({
            resume: A,
            abort: B,
            contentType: Q = "",
            contentLength: Z,
            highWaterMark: D = 65536
        }) {
            super({
                autoDestroy: !0,
                read: A,
                highWaterMark: D
            });
            this._readableState.dataEmitted = !1, this[bTA] = B, this[eK] = null, this[Dk] = null, this[cTA] = Q, this[fTA] = Z, this[F41] = !1
        }
        destroy(A) {
            if (!A && !this._readableState.endEmitted) A = new mTA;
            if (A) this[bTA]();
            return super.destroy(A)
        }
        _destroy(A, B) {
            if (!this[F41]) setImmediate(() => {
                B(A)
            });
            else B(A)
        }
        on(A, ...B) {
            if (A === "data" || A === "readable") this[F41] = !0;
            return super.on(A, ...B)
        }
        addListener(A, ...B) {
            return this.on(A, ...B)
        }
        off(A, ...B) {
            let Q = super.off(A, ...B);
            if (A === "data" || A === "readable") this[F41] = this.listenerCount("data") > 0 || this.listenerCount("readable") > 0;
            return Q
        }
        removeListener(A, ...B) {
            return this.off(A, ...B)
        }
        push(A) {
            if (this[eK] && A !== null) return ZA0(this[eK], A), this[F41] ? super.push(A) : !0;
            return super.push(A)
        }
        async text() {
            return I41(this, "text")
        }
        async json() {
            return I41(this, "json")
        }
        async blob() {
            return I41(this, "blob")
        }
        async bytes() {
            return I41(this, "bytes")
        }
        async arrayBuffer() {
            return I41(this, "arrayBuffer")
        }
        async formData() {
            throw new BjQ
        }
        get bodyUsed() {
            return dTA.isDisturbed(this)
        }
        get body() {
            if (!this[Dk]) {
                if (this[Dk] = ZjQ(this), this[eK]) this[Dk].getReader(), uTA(this[Dk].locked)
            }
            return this[Dk]
        }
        async dump(A) {
            let B = Number.isFinite(A?.limit) ? A.limit : 131072,
                Q = A?.signal;
            if (Q != null && (typeof Q !== "object" || !("aborted" in Q))) throw new QjQ("signal must be an AbortSignal");
            if (Q?.throwIfAborted(), this._readableState.closeEmitted) return null;
            return await new Promise((Z, D) => {
                if (this[fTA] > B) this.destroy(new BA0);
                let G = () => {
                    this.destroy(Q.reason ?? new BA0)
                };
                Q?.addEventListener("abort", G), this.on("close", function() {
                    if (Q?.removeEventListener("abort", G), Q?.aborted) D(Q.reason ?? new BA0);
                    else Z(null)
                }).on("error", DjQ).on("data", function(F) {
                    if (B -= F.length, B <= 0) this.destroy()
                }).resume()
            })
        }
    }

    function GjQ(A) {
        return A[Dk] && A[Dk].locked === !0 || A[eK]
    }

    function FjQ(A) {
        return dTA.isDisturbed(A) || GjQ(A)
    }
    async function I41(A, B) {
        return uTA(!A[eK]), new Promise((Q, Z) => {
            if (FjQ(A)) {
                let D = A._readableState;
                if (D.destroyed && D.closeEmitted === !1) A.on("error", (G) => {
                    Z(G)
                }).on("close", () => {
                    Z(new TypeError("unusable"))
                });
                else Z(D.errored ?? new TypeError("unusable"))
            } else queueMicrotask(() => {
                A[eK] = {
                    type: B,
                    stream: A,
                    resolve: Q,
                    reject: Z,
                    length: 0,
                    body: []
                }, A.on("error", function(D) {
                    DA0(this[eK], D)
                }).on("close", function() {
                    if (this[eK].body !== null) DA0(this[eK], new mTA)
                }), IjQ(A[eK])
            })
        })
    }

    function IjQ(A) {
        if (A.body === null) return;
        let {
            _readableState: B
        } = A.stream;
        if (B.bufferIndex) {
            let Q = B.bufferIndex,
                Z = B.buffer.length;
            for (let D = Q; D < Z; D++) ZA0(A, B.buffer[D])
        } else
            for (let Q of B.buffer) ZA0(A, Q);
        if (B.endEmitted) gTA(this[eK]);
        else A.stream.on("end", function() {
            gTA(this[eK])
        });
        A.stream.resume();
        while (A.stream.read() != null);
    }

    function QA0(A, B) {
        if (A.length === 0 || B === 0) return "";
        let Q = A.length === 1 ? A[0] : Buffer.concat(A, B),
            Z = Q.length,
            D = Z > 2 && Q[0] === 239 && Q[1] === 187 && Q[2] === 191 ? 3 : 0;
        return Q.utf8Slice(D, Z)
    }

    function hTA(A, B) {
        if (A.length === 0 || B === 0) return new Uint8Array(0);
        if (A.length === 1) return new Uint8Array(A[0]);
        let Q = new Uint8Array(Buffer.allocUnsafeSlow(B).buffer),
            Z = 0;
        for (let D = 0; D < A.length; ++D) {
            let G = A[D];
            Q.set(G, Z), Z += G.length
        }
        return Q
    }

    function gTA(A) {
        let {
            type: B,
            body: Q,
            resolve: Z,
            stream: D,
            length: G
        } = A;
        try {
            if (B === "text") Z(QA0(Q, G));
            else if (B === "json") Z(JSON.parse(QA0(Q, G)));
            else if (B === "arrayBuffer") Z(hTA(Q, G).buffer);
            else if (B === "blob") Z(new Blob(Q, {
                type: D[cTA]
            }));
            else if (B === "bytes") Z(hTA(Q, G));
            DA0(A)
        } catch (F) {
            D.destroy(F)
        }
    }

    function ZA0(A, B) {
        A.length += B.length, A.body.push(B)
    }

    function DA0(A, B) {
        if (A.body === null) return;
        if (B) A.reject(B);
        else A.resolve();
        A.type = null, A.stream = null, A.resolve = null, A.reject = null, A.length = 0, A.body = null
    }
    pTA.exports = {
        Readable: lTA,
        chunksDecode: QA0
    }
});
var FA0 = E((U45, rTA) => {
    var YjQ = W1("node:assert"),
        {
            ResponseStatusCodeError: iTA
        } = E5(),
        {
            chunksDecode: nTA
        } = GA0();
    async function WjQ({
        callback: A,
        body: B,
        contentType: Q,
        statusCode: Z,
        statusMessage: D,
        headers: G
    }) {
        YjQ(B);
        let F = [],
            I = 0;
        try {
            for await (let X of B) if (F.push(X), I += X.length, I > 131072) {
                F = [], I = 0;
                break
            }
        } catch {
            F = [], I = 0
        }
        let Y = `Response status code ${Z}${D?`: ${D}`:""}`;
        if (Z === 204 || !Q || !I) {
            queueMicrotask(() => A(new iTA(Y, Z, G)));
            return
        }
        let W = Error.stackTraceLimit;
        Error.stackTraceLimit = 0;
        let J;
        try {
            if (aTA(Q)) J = JSON.parse(nTA(F, I));
            else if (sTA(Q)) J = nTA(F, I)
        } catch {} finally {
            Error.stackTraceLimit = W
        }
        queueMicrotask(() => A(new iTA(Y, Z, G, J)))
    }
    var aTA = (A) => {
            return A.length > 15 && A[11] === "/" && A[0] === "a" && A[1] === "p" && A[2] === "p" && A[3] === "l" && A[4] === "i" && A[5] === "c" && A[6] === "a" && A[7] === "t" && A[8] === "i" && A[9] === "o" && A[10] === "n" && A[12] === "j" && A[13] === "s" && A[14] === "o" && A[15] === "n"
        },
        sTA = (A) => {
            return A.length > 4 && A[4] === "/" && A[0] === "t" && A[1] === "e" && A[2] === "x" && A[3] === "t"
        };
    rTA.exports = {
        getResolveErrorBodyCallback: WjQ,
        isContentTypeApplicationJson: aTA,
        isContentTypeText: sTA
    }
});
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
var Y41 = E(($45, QPA) => {
    var {
        addAbortListener: CjQ
    } = e4(), {
        RequestAbortedError: HjQ
    } = E5(), xn = Symbol("kListener"), rN = Symbol("kSignal");

    function APA(A) {
        if (A.abort) A.abort(A[rN]?.reason);
        else A.reason = A[rN]?.reason ?? new HjQ;
        BPA(A)
    }

    function zjQ(A, B) {
        if (A.reason = null, A[rN] = null, A[xn] = null, !B) return;
        if (B.aborted) {
            APA(A);
            return
        }
        A[rN] = B, A[xn] = () => {
            APA(A)
        }, CjQ(A[rN], A[xn])
    }

    function BPA(A) {
        if (!A[rN]) return;
        if ("removeEventListener" in A[rN]) A[rN].removeEventListener("abort", A[xn]);
        else A[rN].removeListener("abort", A[xn]);
        A[rN] = null, A[xn] = null
    }
    QPA.exports = {
        addSignal: zjQ,
        removeSignal: BPA
    }
});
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
var PPA = E((hjQ, fn) => {
    hjQ.request = eTA();
    hjQ.stream = IPA();
    hjQ.pipeline = CPA();
    hjQ.upgrade = qPA();
    hjQ.connect = TPA()
});
var KA0 = E((R45, SPA) => {
    var {
        UndiciError: ljQ
    } = E5();
    class VA0 extends ljQ {
        constructor(A) {
            super(A);
            Error.captureStackTrace(this, VA0), this.name = "MockNotMatchedError", this.message = A || "The request does not match any registered mock dispatches", this.code = "UND_MOCK_ERR_MOCK_NOT_MATCHED"
        }
    }
    SPA.exports = {
        MockNotMatchedError: VA0
    }
});
var hn = E((O45, jPA) => {
    jPA.exports = {
        kAgent: Symbol("agent"),
        kOptions: Symbol("options"),
        kFactory: Symbol("factory"),
        kDispatches: Symbol("dispatches"),
        kDispatchKey: Symbol("dispatch key"),
        kDefaultHeaders: Symbol("default headers"),
        kDefaultTrailers: Symbol("default trailers"),
        kContentLength: Symbol("content length"),
        kMockAgent: Symbol("mock agent"),
        kMockAgentSet: Symbol("mock agent set"),
        kMockAgentGet: Symbol("mock agent get"),
        kMockDispatch: Symbol("mock dispatch"),
        kClose: Symbol("close"),
        kOriginalClose: Symbol("original agent close"),
        kOrigin: Symbol("origin"),
        kIsMockActive: Symbol("is mock active"),
        kNetConnect: Symbol("net connect"),
        kGetNetConnect: Symbol("get net connect"),
        kConnected: Symbol("connected")
    }
});
var J41 = E((T45, mPA) => {
    var {
        MockNotMatchedError: rh
    } = KA0(), {
        kDispatches: $U1,
        kMockAgent: pjQ,
        kOriginalDispatch: ijQ,
        kOrigin: njQ,
        kGetNetConnect: ajQ
    } = hn(), {
        buildURL: sjQ
    } = e4(), {
        STATUS_CODES: rjQ
    } = W1("node:http"), {
        types: {
            isPromise: ojQ
        }
    } = W1("node:util");

    function BT(A, B) {
        if (typeof A === "string") return A === B;
        if (A instanceof RegExp) return A.test(B);
        if (typeof A === "function") return A(B) === !0;
        return !1
    }

    function kPA(A) {
        return Object.fromEntries(Object.entries(A).map(([B, Q]) => {
            return [B.toLocaleLowerCase(), Q]
        }))
    }

    function _PA(A, B) {
        if (Array.isArray(A)) {
            for (let Q = 0; Q < A.length; Q += 2)
                if (A[Q].toLocaleLowerCase() === B.toLocaleLowerCase()) return A[Q + 1];
            return
        } else if (typeof A.get === "function") return A.get(B);
        else return kPA(A)[B.toLocaleLowerCase()]
    }

    function zA0(A) {
        let B = A.slice(),
            Q = [];
        for (let Z = 0; Z < B.length; Z += 2) Q.push([B[Z], B[Z + 1]]);
        return Object.fromEntries(Q)
    }

    function xPA(A, B) {
        if (typeof A.headers === "function") {
            if (Array.isArray(B)) B = zA0(B);
            return A.headers(B ? kPA(B) : {})
        }
        if (typeof A.headers === "undefined") return !0;
        if (typeof B !== "object" || typeof A.headers !== "object") return !1;
        for (let [Q, Z] of Object.entries(A.headers)) {
            let D = _PA(B, Q);
            if (!BT(Z, D)) return !1
        }
        return !0
    }

    function yPA(A) {
        if (typeof A !== "string") return A;
        let B = A.split("?");
        if (B.length !== 2) return A;
        let Q = new URLSearchParams(B.pop());
        return Q.sort(), [...B, Q.toString()].join("?")
    }

    function tjQ(A, {
        path: B,
        method: Q,
        body: Z,
        headers: D
    }) {
        let G = BT(A.path, B),
            F = BT(A.method, Q),
            I = typeof A.body !== "undefined" ? BT(A.body, Z) : !0,
            Y = xPA(A, D);
        return G && F && I && Y
    }

    function vPA(A) {
        if (Buffer.isBuffer(A)) return A;
        else if (A instanceof Uint8Array) return A;
        else if (A instanceof ArrayBuffer) return A;
        else if (typeof A === "object") return JSON.stringify(A);
        else return A.toString()
    }

    function bPA(A, B) {
        let Q = B.query ? sjQ(B.path, B.query) : B.path,
            Z = typeof Q === "string" ? yPA(Q) : Q,
            D = A.filter(({
                consumed: G
            }) => !G).filter(({
                path: G
            }) => BT(yPA(G), Z));
        if (D.length === 0) throw new rh(`Mock dispatch not matched for path '${Z}'`);
        if (D = D.filter(({
                method: G
            }) => BT(G, B.method)), D.length === 0) throw new rh(`Mock dispatch not matched for method '${B.method}' on path '${Z}'`);
        if (D = D.filter(({
                body: G
            }) => typeof G !== "undefined" ? BT(G, B.body) : !0), D.length === 0) throw new rh(`Mock dispatch not matched for body '${B.body}' on path '${Z}'`);
        if (D = D.filter((G) => xPA(G, B.headers)), D.length === 0) {
            let G = typeof B.headers === "object" ? JSON.stringify(B.headers) : B.headers;
            throw new rh(`Mock dispatch not matched for headers '${G}' on path '${Z}'`)
        }
        return D[0]
    }

    function ejQ(A, B, Q) {
        let Z = {
                timesInvoked: 0,
                times: 1,
                persist: !1,
                consumed: !1
            },
            D = typeof Q === "function" ? {
                callback: Q
            } : {
                ...Q
            },
            G = {
                ...Z,
                ...B,
                pending: !0,
                data: {
                    error: null,
                    ...D
                }
            };
        return A.push(G), G
    }

    function CA0(A, B) {
        let Q = A.findIndex((Z) => {
            if (!Z.consumed) return !1;
            return tjQ(Z, B)
        });
        if (Q !== -1) A.splice(Q, 1)
    }

    function fPA(A) {
        let {
            path: B,
            method: Q,
            body: Z,
            headers: D,
            query: G
        } = A;
        return {
            path: B,
            method: Q,
            body: Z,
            headers: D,
            query: G
        }
    }

    function HA0(A) {
        let B = Object.keys(A),
            Q = [];
        for (let Z = 0; Z < B.length; ++Z) {
            let D = B[Z],
                G = A[D],
                F = Buffer.from(`${D}`);
            if (Array.isArray(G))
                for (let I = 0; I < G.length; ++I) Q.push(F, Buffer.from(`${G[I]}`));
            else Q.push(F, Buffer.from(`${G}`))
        }
        return Q
    }

    function hPA(A) {
        return rjQ[A] || "unknown"
    }
    async function AyQ(A) {
        let B = [];
        for await (let Q of A) B.push(Q);
        return Buffer.concat(B).toString("utf8")
    }

    function gPA(A, B) {
        let Q = fPA(A),
            Z = bPA(this[$U1], Q);
        if (Z.timesInvoked++, Z.data.callback) Z.data = {
            ...Z.data,
            ...Z.data.callback(A)
        };
        let {
            data: {
                statusCode: D,
                data: G,
                headers: F,
                trailers: I,
                error: Y
            },
            delay: W,
            persist: J
        } = Z, {
            timesInvoked: X,
            times: V
        } = Z;
        if (Z.consumed = !J && X >= V, Z.pending = X < V, Y !== null) return CA0(this[$U1], Q), B.onError(Y), !0;
        if (typeof W === "number" && W > 0) setTimeout(() => {
            K(this[$U1])
        }, W);
        else K(this[$U1]);

        function K(H, z = G) {
            let $ = Array.isArray(A.headers) ? zA0(A.headers) : A.headers,
                L = typeof z === "function" ? z({
                    ...A,
                    headers: $
                }) : z;
            if (ojQ(L)) {
                L.then((P) => K(H, P));
                return
            }
            let N = vPA(L),
                R = HA0(F),
                O = HA0(I);
            B.onConnect?.((P) => B.onError(P), null), B.onHeaders?.(D, R, C, hPA(D)), B.onData?.(Buffer.from(N)), B.onComplete?.(O), CA0(H, Q)
        }

        function C() {}
        return !0
    }

    function ByQ() {
        let A = this[pjQ],
            B = this[njQ],
            Q = this[ijQ];
        return function Z(D, G) {
            if (A.isMockActive) try {
                gPA.call(this, D, G)
            } catch (F) {
                if (F instanceof rh) {
                    let I = A[ajQ]();
                    if (I === !1) throw new rh(`${F.message}: subsequent request to origin ${B} was not allowed (net.connect disabled)`);
                    if (uPA(I, B)) Q.call(this, D, G);
                    else throw new rh(`${F.message}: subsequent request to origin ${B} was not allowed (net.connect is not enabled for this origin)`)
                } else throw F
            } else Q.call(this, D, G)
        }
    }

    function uPA(A, B) {
        let Q = new URL(B);
        if (A === !0) return !0;
        else if (Array.isArray(A) && A.some((Z) => BT(Z, Q.host))) return !0;
        return !1
    }

    function QyQ(A) {
        if (A) {
            let {
                agent: B,
                ...Q
            } = A;
            return Q
        }
    }
    mPA.exports = {
        getResponseData: vPA,
        getMockDispatch: bPA,
        addMockDispatch: ejQ,
        deleteMockDispatch: CA0,
        buildKey: fPA,
        generateKeyValues: HA0,
        matchValue: BT,
        getResponse: AyQ,
        getStatusText: hPA,
        mockDispatch: gPA,
        buildMockDispatch: ByQ,
        checkNetConnect: uPA,
        buildMockOptions: QyQ,
        getHeaderByName: _PA,
        buildHeadersFromArray: zA0
    }
});
var NA0 = E((FyQ, qA0) => {
    var {
        getResponseData: ZyQ,
        buildKey: DyQ,
        addMockDispatch: EA0
    } = J41(), {
        kDispatches: qU1,
        kDispatchKey: NU1,
        kDefaultHeaders: UA0,
        kDefaultTrailers: wA0,
        kContentLength: $A0,
        kMockDispatch: LU1
    } = hn(), {
        InvalidArgumentError: oN
    } = E5(), {
        buildURL: GyQ
    } = e4();
    class X41 {
        constructor(A) {
            this[LU1] = A
        }
        delay(A) {
            if (typeof A !== "number" || !Number.isInteger(A) || A <= 0) throw new oN("waitInMs must be a valid integer > 0");
            return this[LU1].delay = A, this
        }
        persist() {
            return this[LU1].persist = !0, this
        }
        times(A) {
            if (typeof A !== "number" || !Number.isInteger(A) || A <= 0) throw new oN("repeatTimes must be a valid integer > 0");
            return this[LU1].times = A, this
        }
    }
    class dPA {
        constructor(A, B) {
            if (typeof A !== "object") throw new oN("opts must be an object");
            if (typeof A.path === "undefined") throw new oN("opts.path must be defined");
            if (typeof A.method === "undefined") A.method = "GET";
            if (typeof A.path === "string")
                if (A.query) A.path = GyQ(A.path, A.query);
                else {
                    let Q = new URL(A.path, "data://");
                    A.path = Q.pathname + Q.search
                } if (typeof A.method === "string") A.method = A.method.toUpperCase();
            this[NU1] = DyQ(A), this[qU1] = B, this[UA0] = {}, this[wA0] = {}, this[$A0] = !1
        }
        createMockScopeDispatchData({
            statusCode: A,
            data: B,
            responseOptions: Q
        }) {
            let Z = ZyQ(B),
                D = this[$A0] ? {
                    "content-length": Z.length
                } : {},
                G = {
                    ...this[UA0],
                    ...D,
                    ...Q.headers
                },
                F = {
                    ...this[wA0],
                    ...Q.trailers
                };
            return {
                statusCode: A,
                data: B,
                headers: G,
                trailers: F
            }
        }
        validateReplyParameters(A) {
            if (typeof A.statusCode === "undefined") throw new oN("statusCode must be defined");
            if (typeof A.responseOptions !== "object" || A.responseOptions === null) throw new oN("responseOptions must be an object")
        }
        reply(A) {
            if (typeof A === "function") {
                let D = (F) => {
                        let I = A(F);
                        if (typeof I !== "object" || I === null) throw new oN("reply options callback must return an object");
                        let Y = {
                            data: "",
                            responseOptions: {},
                            ...I
                        };
                        return this.validateReplyParameters(Y), {
                            ...this.createMockScopeDispatchData(Y)
                        }
                    },
                    G = EA0(this[qU1], this[NU1], D);
                return new X41(G)
            }
            let B = {
                statusCode: A,
                data: arguments[1] === void 0 ? "" : arguments[1],
                responseOptions: arguments[2] === void 0 ? {} : arguments[2]
            };
            this.validateReplyParameters(B);
            let Q = this.createMockScopeDispatchData(B),
                Z = EA0(this[qU1], this[NU1], Q);
            return new X41(Z)
        }
        replyWithError(A) {
            if (typeof A === "undefined") throw new oN("error must be defined");
            let B = EA0(this[qU1], this[NU1], {
                error: A
            });
            return new X41(B)
        }
        defaultReplyHeaders(A) {
            if (typeof A === "undefined") throw new oN("headers must be defined");
            return this[UA0] = A, this
        }
        defaultReplyTrailers(A) {
            if (typeof A === "undefined") throw new oN("trailers must be defined");
            return this[wA0] = A, this
        }
        replyContentLength() {
            return this[$A0] = !0, this
        }
    }
    FyQ.MockInterceptor = dPA;
    FyQ.MockScope = X41
});
var MA0 = E((P45, rPA) => {
    var {
        promisify: WyQ
    } = W1("node:util"), JyQ = tQ1(), {
        buildMockDispatch: XyQ
    } = J41(), {
        kDispatches: cPA,
        kMockAgent: lPA,
        kClose: pPA,
        kOriginalClose: iPA,
        kOrigin: nPA,
        kOriginalDispatch: VyQ,
        kConnected: LA0
    } = hn(), {
        MockInterceptor: KyQ
    } = NA0(), aPA = XZ(), {
        InvalidArgumentError: CyQ
    } = E5();
    class sPA extends JyQ {
        constructor(A, B) {
            super(A, B);
            if (!B || !B.agent || typeof B.agent.dispatch !== "function") throw new CyQ("Argument opts.agent must implement Agent");
            this[lPA] = B.agent, this[nPA] = A, this[cPA] = [], this[LA0] = 1, this[VyQ] = this.dispatch, this[iPA] = this.close.bind(this), this.dispatch = XyQ.call(this), this.close = this[pPA]
        }
        get[aPA.kConnected]() {
            return this[LA0]
        }
        intercept(A) {
            return new KyQ(A, this[cPA])
        }
        async [pPA]() {
            await WyQ(this[iPA])(), this[LA0] = 0, this[lPA][aPA.kClients].delete(this[nPA])
        }
    }
    rPA.exports = sPA
});
var OA0 = E((S45, DSA) => {
    var {
        promisify: HyQ
    } = W1("node:util"), zyQ = jn(), {
        buildMockDispatch: EyQ
    } = J41(), {
        kDispatches: oPA,
        kMockAgent: tPA,
        kClose: ePA,
        kOriginalClose: ASA,
        kOrigin: BSA,
        kOriginalDispatch: UyQ,
        kConnected: RA0
    } = hn(), {
        MockInterceptor: wyQ
    } = NA0(), QSA = XZ(), {
        InvalidArgumentError: $yQ
    } = E5();
    class ZSA extends zyQ {
        constructor(A, B) {
            super(A, B);
            if (!B || !B.agent || typeof B.agent.dispatch !== "function") throw new $yQ("Argument opts.agent must implement Agent");
            this[tPA] = B.agent, this[BSA] = A, this[oPA] = [], this[RA0] = 1, this[UyQ] = this.dispatch, this[ASA] = this.close.bind(this), this.dispatch = EyQ.call(this), this.close = this[ePA]
        }
        get[QSA.kConnected]() {
            return this[RA0]
        }
        intercept(A) {
            return new wyQ(A, this[oPA])
        }
        async [ePA]() {
            await HyQ(this[ASA])(), this[RA0] = 0, this[tPA][QSA.kClients].delete(this[BSA])
        }
    }
    DSA.exports = ZSA
});
var FSA = E((j45, GSA) => {
    var qyQ = {
            pronoun: "it",
            is: "is",
            was: "was",
            this: "this"
        },
        NyQ = {
            pronoun: "they",
            is: "are",
            was: "were",
            this: "these"
        };
    GSA.exports = class A {
        constructor(B, Q) {
            this.singular = B, this.plural = Q
        }
        pluralize(B) {
            let Q = B === 1,
                Z = Q ? qyQ : NyQ,
                D = Q ? this.singular : this.plural;
            return {
                ...Z,
                count: B,
                noun: D
            }
        }
    }
});
var YSA = E((y45, ISA) => {
    var {
        Transform: LyQ
    } = W1("node:stream"), {
        Console: MyQ
    } = W1("node:console"), RyQ = process.versions.icu ? "✅" : "Y ", OyQ = process.versions.icu ? "❌" : "N ";
    ISA.exports = class A {
        constructor({
            disableColors: B
        } = {}) {
            this.transform = new LyQ({
                transform(Q, Z, D) {
                    D(null, Q)
                }
            }), this.logger = new MyQ({
                stdout: this.transform,
                inspectOptions: {
                    colors: !B && !0
                }
            })
        }
        format(B) {
            let Q = B.map(({
                method: Z,
                path: D,
                data: {
                    statusCode: G
                },
                persist: F,
                times: I,
                timesInvoked: Y,
                origin: W
            }) => ({
                Method: Z,
                Origin: W,
                Path: D,
                "Status code": G,
                Persistent: F ? RyQ : OyQ,
                Invocations: Y,
                Remaining: F ? 1 / 0 : I - Y
            }));
            return this.logger.table(Q), this.transform.read().toString()
        }
    }
});
var KSA = E((k45, VSA) => {
    var {
        kClients: oh
    } = XZ(), TyQ = yn(), {
        kAgent: TA0,
        kMockAgentSet: MU1,
        kMockAgentGet: WSA,
        kDispatches: PA0,
        kIsMockActive: RU1,
        kNetConnect: th,
        kGetNetConnect: PyQ,
        kOptions: OU1,
        kFactory: TU1
    } = hn(), SyQ = MA0(), jyQ = OA0(), {
        matchValue: yyQ,
        buildMockOptions: kyQ
    } = J41(), {
        InvalidArgumentError: JSA,
        UndiciError: _yQ
    } = E5(), xyQ = yQ1(), vyQ = FSA(), byQ = YSA();
    class XSA extends xyQ {
        constructor(A) {
            super(A);
            if (this[th] = !0, this[RU1] = !0, A?.agent && typeof A.agent.dispatch !== "function") throw new JSA("Argument opts.agent must implement Agent");
            let B = A?.agent ? A.agent : new TyQ(A);
            this[TA0] = B, this[oh] = B[oh], this[OU1] = kyQ(A)
        }
        get(A) {
            let B = this[WSA](A);
            if (!B) B = this[TU1](A), this[MU1](A, B);
            return B
        }
        dispatch(A, B) {
            return this.get(A.origin), this[TA0].dispatch(A, B)
        }
        async close() {
            await this[TA0].close(), this[oh].clear()
        }
        deactivate() {
            this[RU1] = !1
        }
        activate() {
            this[RU1] = !0
        }
        enableNetConnect(A) {
            if (typeof A === "string" || typeof A === "function" || A instanceof RegExp)
                if (Array.isArray(this[th])) this[th].push(A);
                else this[th] = [A];
            else if (typeof A === "undefined") this[th] = !0;
            else throw new JSA("Unsupported matcher. Must be one of String|Function|RegExp.")
        }
        disableNetConnect() {
            this[th] = !1
        }
        get isMockActive() {
            return this[RU1]
        } [MU1](A, B) {
            this[oh].set(A, B)
        } [TU1](A) {
            let B = Object.assign({
                agent: this
            }, this[OU1]);
            return this[OU1] && this[OU1].connections === 1 ? new SyQ(A, B) : new jyQ(A, B)
        } [WSA](A) {
            let B = this[oh].get(A);
            if (B) return B;
            if (typeof A !== "string") {
                let Q = this[TU1]("http://localhost:9999");
                return this[MU1](A, Q), Q
            }
            for (let [Q, Z] of Array.from(this[oh]))
                if (Z && typeof Q !== "string" && yyQ(Q, A)) {
                    let D = this[TU1](A);
                    return this[MU1](A, D), D[PA0] = Z[PA0], D
                }
        } [PyQ]() {
            return this[th]
        }
        pendingInterceptors() {
            let A = this[oh];
            return Array.from(A.entries()).flatMap(([B, Q]) => Q[PA0].map((Z) => ({
                ...Z,
                origin: B
            }))).filter(({
                pending: B
            }) => B)
        }
        assertNoPendingInterceptors({
            pendingInterceptorsFormatter: A = new byQ
        } = {}) {
            let B = this.pendingInterceptors();
            if (B.length === 0) return;
            let Q = new vyQ("interceptor", "interceptors").pluralize(B.length);
            throw new _yQ(`
${Q.count} ${Q.noun} ${Q.is} pending:

${A.format(B)}
`.trim())
        }
    }
    VSA.exports = XSA
});
var PU1 = E((_45, ESA) => {
    var CSA = Symbol.for("undici.globalDispatcher.1"),
        {
            InvalidArgumentError: fyQ
        } = E5(),
        hyQ = yn();
    if (zSA() === void 0) HSA(new hyQ);

    function HSA(A) {
        if (!A || typeof A.dispatch !== "function") throw new fyQ("Argument agent must implement Agent");
        Object.defineProperty(globalThis, CSA, {
            value: A,
            writable: !0,
            enumerable: !1,
            configurable: !1
        })
    }

    function zSA() {
        return globalThis[CSA]
    }
    ESA.exports = {
        setGlobalDispatcher: HSA,
        getGlobalDispatcher: zSA
    }
});
var SU1 = E((x45, USA) => {
    USA.exports = class A {
        #A;
        constructor(B) {
            if (typeof B !== "object" || B === null) throw new TypeError("handler must be an object");
            this.#A = B
        }
        onConnect(...B) {
            return this.#A.onConnect?.(...B)
        }
        onError(...B) {
            return this.#A.onError?.(...B)
        }
        onUpgrade(...B) {
            return this.#A.onUpgrade?.(...B)
        }
        onResponseStarted(...B) {
            return this.#A.onResponseStarted?.(...B)
        }
        onHeaders(...B) {
            return this.#A.onHeaders?.(...B)
        }
        onData(...B) {
            return this.#A.onData?.(...B)
        }
        onComplete(...B) {
            return this.#A.onComplete?.(...B)
        }
        onBodySent(...B) {
            return this.#A.onBodySent?.(...B)
        }
    }
});
var $SA = E((v45, wSA) => {
    var gyQ = WU1();
    wSA.exports = (A) => {
        let B = A?.maxRedirections;
        return (Q) => {
            return function Z(D, G) {
                let {
                    maxRedirections: F = B,
                    ...I
                } = D;
                if (!F) return Q(D, G);
                let Y = new gyQ(Q, F, D, G);
                return Q(I, Y)
            }
        }
    }
});
var NSA = E((b45, qSA) => {
    var uyQ = wU1();
    qSA.exports = (A) => {
        return (B) => {
            return function Q(Z, D) {
                return B(Z, new uyQ({
                    ...Z,
                    retryOptions: {
                        ...A,
                        ...Z.retryOptions
                    }
                }, {
                    handler: D,
                    dispatch: B
                }))
            }
        }
    }
});
var RSA = E((f45, MSA) => {
    var myQ = e4(),
        {
            InvalidArgumentError: dyQ,
            RequestAbortedError: cyQ
        } = E5(),
        lyQ = SU1();
    class LSA extends lyQ {
        #A = 1048576;
        #B = null;
        #Q = !1;
        #Z = !1;
        #D = 0;
        #Y = null;
        #G = null;
        constructor({
            maxSize: A
        }, B) {
            super(B);
            if (A != null && (!Number.isFinite(A) || A < 1)) throw new dyQ("maxSize must be a number greater than 0");
            this.#A = A ?? this.#A, this.#G = B
        }
        onConnect(A) {
            this.#B = A, this.#G.onConnect(this.#J.bind(this))
        }
        #J(A) {
            this.#Z = !0, this.#Y = A
        }
        onHeaders(A, B, Q, Z) {
            let G = myQ.parseHeaders(B)["content-length"];
            if (G != null && G > this.#A) throw new cyQ(`Response size (${G}) larger than maxSize (${this.#A})`);
            if (this.#Z) return !0;
            return this.#G.onHeaders(A, B, Q, Z)
        }
        onError(A) {
            if (this.#Q) return;
            A = this.#Y ?? A, this.#G.onError(A)
        }
        onData(A) {
            if (this.#D = this.#D + A.length, this.#D >= this.#A)
                if (this.#Q = !0, this.#Z) this.#G.onError(this.#Y);
                else this.#G.onComplete([]);
            return !0
        }
        onComplete(A) {
            if (this.#Q) return;
            if (this.#Z) {
                this.#G.onError(this.reason);
                return
            }
            this.#G.onComplete(A)
        }
    }

    function pyQ({
        maxSize: A
    } = {
        maxSize: 1048576
    }) {
        return (B) => {
            return function Q(Z, D) {
                let {
                    dumpMaxSize: G = A
                } = Z, F = new LSA({
                    maxSize: G
                }, D);
                return B(Z, F)
            }
        }
    }
    MSA.exports = pyQ
});
var jSA = E((h45, SSA) => {
    var {
        isIP: iyQ
    } = W1("node:net"), {
        lookup: nyQ
    } = W1("node:dns"), ayQ = SU1(), {
        InvalidArgumentError: gn,
        InformationalError: syQ
    } = E5(), OSA = Math.pow(2, 31) - 1;
    class TSA {
        #A = 0;
        #B = 0;
        #Q = new Map;
        dualStack = !0;
        affinity = null;
        lookup = null;
        pick = null;
        constructor(A) {
            this.#A = A.maxTTL, this.#B = A.maxItems, this.dualStack = A.dualStack, this.affinity = A.affinity, this.lookup = A.lookup ?? this.#Z, this.pick = A.pick ?? this.#D
        }
        get full() {
            return this.#Q.size === this.#B
        }
        runLookup(A, B, Q) {
            let Z = this.#Q.get(A.hostname);
            if (Z == null && this.full) {
                Q(null, A.origin);
                return
            }
            let D = {
                affinity: this.affinity,
                dualStack: this.dualStack,
                lookup: this.lookup,
                pick: this.pick,
                ...B.dns,
                maxTTL: this.#A,
                maxItems: this.#B
            };
            if (Z == null) this.lookup(A, D, (G, F) => {
                if (G || F == null || F.length === 0) {
                    Q(G ?? new syQ("No DNS entries found"));
                    return
                }
                this.setRecords(A, F);
                let I = this.#Q.get(A.hostname),
                    Y = this.pick(A, I, D.affinity),
                    W;
                if (typeof Y.port === "number") W = `:${Y.port}`;
                else if (A.port !== "") W = `:${A.port}`;
                else W = "";
                Q(null, `${A.protocol}//${Y.family===6?`[${Y.address}]`:Y.address}${W}`)
            });
            else {
                let G = this.pick(A, Z, D.affinity);
                if (G == null) {
                    this.#Q.delete(A.hostname), this.runLookup(A, B, Q);
                    return
                }
                let F;
                if (typeof G.port === "number") F = `:${G.port}`;
                else if (A.port !== "") F = `:${A.port}`;
                else F = "";
                Q(null, `${A.protocol}//${G.family===6?`[${G.address}]`:G.address}${F}`)
            }
        }
        #Z(A, B, Q) {
            nyQ(A.hostname, {
                all: !0,
                family: this.dualStack === !1 ? this.affinity : 0,
                order: "ipv4first"
            }, (Z, D) => {
                if (Z) return Q(Z);
                let G = new Map;
                for (let F of D) G.set(`${F.address}:${F.family}`, F);
                Q(null, G.values())
            })
        }
        #D(A, B, Q) {
            let Z = null,
                {
                    records: D,
                    offset: G
                } = B,
                F;
            if (this.dualStack) {
                if (Q == null)
                    if (G == null || G === OSA) B.offset = 0, Q = 4;
                    else B.offset++, Q = (B.offset & 1) === 1 ? 6 : 4;
                if (D[Q] != null && D[Q].ips.length > 0) F = D[Q];
                else F = D[Q === 4 ? 6 : 4]
            } else F = D[Q];
            if (F == null || F.ips.length === 0) return Z;
            if (F.offset == null || F.offset === OSA) F.offset = 0;
            else F.offset++;
            let I = F.offset % F.ips.length;
            if (Z = F.ips[I] ?? null, Z == null) return Z;
            if (Date.now() - Z.timestamp > Z.ttl) return F.ips.splice(I, 1), this.pick(A, B, Q);
            return Z
        }
        setRecords(A, B) {
            let Q = Date.now(),
                Z = {
                    records: {
                        4: null,
                        6: null
                    }
                };
            for (let D of B) {
                if (D.timestamp = Q, typeof D.ttl === "number") D.ttl = Math.min(D.ttl, this.#A);
                else D.ttl = this.#A;
                let G = Z.records[D.family] ?? {
                    ips: []
                };
                G.ips.push(D), Z.records[D.family] = G
            }
            this.#Q.set(A.hostname, Z)
        }
        getHandler(A, B) {
            return new PSA(this, A, B)
        }
    }
    class PSA extends ayQ {
        #A = null;
        #B = null;
        #Q = null;
        #Z = null;
        #D = null;
        constructor(A, {
            origin: B,
            handler: Q,
            dispatch: Z
        }, D) {
            super(Q);
            this.#D = B, this.#Z = Q, this.#B = {
                ...D
            }, this.#A = A, this.#Q = Z
        }
        onError(A) {
            switch (A.code) {
                case "ETIMEDOUT":
                case "ECONNREFUSED": {
                    if (this.#A.dualStack) {
                        this.#A.runLookup(this.#D, this.#B, (B, Q) => {
                            if (B) return this.#Z.onError(B);
                            let Z = {
                                ...this.#B,
                                origin: Q
                            };
                            this.#Q(Z, this)
                        });
                        return
                    }
                    this.#Z.onError(A);
                    return
                }
                case "ENOTFOUND":
                    this.#A.deleteRecord(this.#D);
                default:
                    this.#Z.onError(A);
                    break
            }
        }
    }
    SSA.exports = (A) => {
        if (A?.maxTTL != null && (typeof A?.maxTTL !== "number" || A?.maxTTL < 0)) throw new gn("Invalid maxTTL. Must be a positive number");
        if (A?.maxItems != null && (typeof A?.maxItems !== "number" || A?.maxItems < 1)) throw new gn("Invalid maxItems. Must be a positive number and greater than zero");
        if (A?.affinity != null && A?.affinity !== 4 && A?.affinity !== 6) throw new gn("Invalid affinity. Must be either 4 or 6");
        if (A?.dualStack != null && typeof A?.dualStack !== "boolean") throw new gn("Invalid dualStack. Must be a boolean");
        if (A?.lookup != null && typeof A?.lookup !== "function") throw new gn("Invalid lookup. Must be a function");
        if (A?.pick != null && typeof A?.pick !== "function") throw new gn("Invalid pick. Must be a function");
        let B = A?.dualStack ?? !0,
            Q;
        if (B) Q = A?.affinity ?? null;
        else Q = A?.affinity ?? 4;
        let Z = {
                maxTTL: A?.maxTTL ?? 1e4,
                lookup: A?.lookup ?? null,
                pick: A?.pick ?? null,
                dualStack: B,
                affinity: Q,
                maxItems: A?.maxItems ?? 1 / 0
            },
            D = new TSA(Z);
        return (G) => {
            return function F(I, Y) {
                let W = I.origin.constructor === URL ? I.origin : new URL(I.origin);
                if (iyQ(W.hostname) !== 0) return G(I, Y);
                return D.runLookup(W, I, (J, X) => {
                    if (J) return Y.onError(J);
                    let V = null;
                    V = {
                        ...I,
                        servername: W.hostname,
                        origin: X,
                        headers: {
                            host: W.hostname,
                            ...I.headers
                        }
                    }, G(V, D.getHandler({
                        origin: W,
                        dispatch: G,
                        handler: Y
                    }, I))
                }), !0
            }
        }
    }
});
var eh = E((g45, fSA) => {
    var {
        kConstruct: ryQ
    } = XZ(), {
        kEnumerableProperty: un
    } = e4(), {
        iteratorMixin: oyQ,
        isValidHeaderName: V41,
        isValidHeaderValue: kSA
    } = tK(), {
        webidl: Z8
    } = LY(), SA0 = W1("node:assert"), jU1 = W1("node:util"), iG = Symbol("headers map"), BC = Symbol("headers map sorted");

    function ySA(A) {
        return A === 10 || A === 13 || A === 9 || A === 32
    }

    function _SA(A) {
        let B = 0,
            Q = A.length;
        while (Q > B && ySA(A.charCodeAt(Q - 1))) --Q;
        while (Q > B && ySA(A.charCodeAt(B))) ++B;
        return B === 0 && Q === A.length ? A : A.substring(B, Q)
    }

    function xSA(A, B) {
        if (Array.isArray(B))
            for (let Q = 0; Q < B.length; ++Q) {
                let Z = B[Q];
                if (Z.length !== 2) throw Z8.errors.exception({
                    header: "Headers constructor",
                    message: `expected name/value pair to be length 2, found ${Z.length}.`
                });
                jA0(A, Z[0], Z[1])
            } else if (typeof B === "object" && B !== null) {
                let Q = Object.keys(B);
                for (let Z = 0; Z < Q.length; ++Z) jA0(A, Q[Z], B[Q[Z]])
            } else throw Z8.errors.conversionFailed({
                prefix: "Headers constructor",
                argument: "Argument 1",
                types: ["sequence<sequence<ByteString>>", "record<ByteString, ByteString>"]
            })
    }

    function jA0(A, B, Q) {
        if (Q = _SA(Q), !V41(B)) throw Z8.errors.invalidArgument({
            prefix: "Headers.append",
            value: B,
            type: "header name"
        });
        else if (!kSA(Q)) throw Z8.errors.invalidArgument({
            prefix: "Headers.append",
            value: Q,
            type: "header value"
        });
        if (bSA(A) === "immutable") throw new TypeError("immutable");
        return yA0(A).append(B, Q, !1)
    }

    function vSA(A, B) {
        return A[0] < B[0] ? -1 : 1
    }
    class yU1 {
        cookies = null;
        constructor(A) {
            if (A instanceof yU1) this[iG] = new Map(A[iG]), this[BC] = A[BC], this.cookies = A.cookies === null ? null : [...A.cookies];
            else this[iG] = new Map(A), this[BC] = null
        }
        contains(A, B) {
            return this[iG].has(B ? A : A.toLowerCase())
        }
        clear() {
            this[iG].clear(), this[BC] = null, this.cookies = null
        }
        append(A, B, Q) {
            this[BC] = null;
            let Z = Q ? A : A.toLowerCase(),
                D = this[iG].get(Z);
            if (D) {
                let G = Z === "cookie" ? "; " : ", ";
                this[iG].set(Z, {
                    name: D.name,
                    value: `${D.value}${G}${B}`
                })
            } else this[iG].set(Z, {
                name: A,
                value: B
            });
            if (Z === "set-cookie")(this.cookies ??= []).push(B)
        }
        set(A, B, Q) {
            this[BC] = null;
            let Z = Q ? A : A.toLowerCase();
            if (Z === "set-cookie") this.cookies = [B];
            this[iG].set(Z, {
                name: A,
                value: B
            })
        }
        delete(A, B) {
            if (this[BC] = null, !B) A = A.toLowerCase();
            if (A === "set-cookie") this.cookies = null;
            this[iG].delete(A)
        }
        get(A, B) {
            return this[iG].get(B ? A : A.toLowerCase())?.value ?? null
        }*[Symbol.iterator]() {
            for (let {
                    0: A,
                    1: {
                        value: B
                    }
                }
                of this[iG]) yield [A, B]
        }
        get entries() {
            let A = {};
            if (this[iG].size !== 0)
                for (let {
                        name: B,
                        value: Q
                    }
                    of this[iG].values()) A[B] = Q;
            return A
        }
        rawValues() {
            return this[iG].values()
        }
        get entriesList() {
            let A = [];
            if (this[iG].size !== 0)
                for (let {
                        0: B,
                        1: {
                            name: Q,
                            value: Z
                        }
                    }
                    of this[iG])
                    if (B === "set-cookie")
                        for (let D of this.cookies) A.push([Q, D]);
                    else A.push([Q, Z]);
            return A
        }
        toSortedArray() {
            let A = this[iG].size,
                B = new Array(A);
            if (A <= 32) {
                if (A === 0) return B;
                let Q = this[iG][Symbol.iterator](),
                    Z = Q.next().value;
                B[0] = [Z[0], Z[1].value], SA0(Z[1].value !== null);
                for (let D = 1, G = 0, F = 0, I = 0, Y = 0, W, J; D < A; ++D) {
                    J = Q.next().value, W = B[D] = [J[0], J[1].value], SA0(W[1] !== null), I = 0, F = D;
                    while (I < F)
                        if (Y = I + (F - I >> 1), B[Y][0] <= W[0]) I = Y + 1;
                        else F = Y;
                    if (D !== Y) {
                        G = D;
                        while (G > I) B[G] = B[--G];
                        B[I] = W
                    }
                }
                if (!Q.next().done) throw new TypeError("Unreachable");
                return B
            } else {
                let Q = 0;
                for (let {
                        0: Z,
                        1: {
                            value: D
                        }
                    }
                    of this[iG]) B[Q++] = [Z, D], SA0(D !== null);
                return B.sort(vSA)
            }
        }
    }
    class pW {
        #A;
        #B;
        constructor(A = void 0) {
            if (Z8.util.markAsUncloneable(this), A === ryQ) return;
            if (this.#B = new yU1, this.#A = "none", A !== void 0) A = Z8.converters.HeadersInit(A, "Headers contructor", "init"), xSA(this, A)
        }
        append(A, B) {
            Z8.brandCheck(this, pW), Z8.argumentLengthCheck(arguments, 2, "Headers.append");
            let Q = "Headers.append";
            return A = Z8.converters.ByteString(A, Q, "name"), B = Z8.converters.ByteString(B, Q, "value"), jA0(this, A, B)
        }
        delete(A) {
            Z8.brandCheck(this, pW), Z8.argumentLengthCheck(arguments, 1, "Headers.delete");
            let B = "Headers.delete";
            if (A = Z8.converters.ByteString(A, B, "name"), !V41(A)) throw Z8.errors.invalidArgument({
                prefix: "Headers.delete",
                value: A,
                type: "header name"
            });
            if (this.#A === "immutable") throw new TypeError("immutable");
            if (!this.#B.contains(A, !1)) return;
            this.#B.delete(A, !1)
        }
        get(A) {
            Z8.brandCheck(this, pW), Z8.argumentLengthCheck(arguments, 1, "Headers.get");
            let B = "Headers.get";
            if (A = Z8.converters.ByteString(A, B, "name"), !V41(A)) throw Z8.errors.invalidArgument({
                prefix: B,
                value: A,
                type: "header name"
            });
            return this.#B.get(A, !1)
        }
        has(A) {
            Z8.brandCheck(this, pW), Z8.argumentLengthCheck(arguments, 1, "Headers.has");
            let B = "Headers.has";
            if (A = Z8.converters.ByteString(A, B, "name"), !V41(A)) throw Z8.errors.invalidArgument({
                prefix: B,
                value: A,
                type: "header name"
            });
            return this.#B.contains(A, !1)
        }
        set(A, B) {
            Z8.brandCheck(this, pW), Z8.argumentLengthCheck(arguments, 2, "Headers.set");
            let Q = "Headers.set";
            if (A = Z8.converters.ByteString(A, Q, "name"), B = Z8.converters.ByteString(B, Q, "value"), B = _SA(B), !V41(A)) throw Z8.errors.invalidArgument({
                prefix: Q,
                value: A,
                type: "header name"
            });
            else if (!kSA(B)) throw Z8.errors.invalidArgument({
                prefix: Q,
                value: B,
                type: "header value"
            });
            if (this.#A === "immutable") throw new TypeError("immutable");
            this.#B.set(A, B, !1)
        }
        getSetCookie() {
            Z8.brandCheck(this, pW);
            let A = this.#B.cookies;
            if (A) return [...A];
            return []
        }
        get[BC]() {
            if (this.#B[BC]) return this.#B[BC];
            let A = [],
                B = this.#B.toSortedArray(),
                Q = this.#B.cookies;
            if (Q === null || Q.length === 1) return this.#B[BC] = B;
            for (let Z = 0; Z < B.length; ++Z) {
                let {
                    0: D,
                    1: G
                } = B[Z];
                if (D === "set-cookie")
                    for (let F = 0; F < Q.length; ++F) A.push([D, Q[F]]);
                else A.push([D, G])
            }
            return this.#B[BC] = A
        } [jU1.inspect.custom](A, B) {
            return B.depth ??= A, `Headers ${jU1.formatWithOptions(B,this.#B.entries)}`
        }
        static getHeadersGuard(A) {
            return A.#A
        }
        static setHeadersGuard(A, B) {
            A.#A = B
        }
        static getHeadersList(A) {
            return A.#B
        }
        static setHeadersList(A, B) {
            A.#B = B
        }
    }
    var {
        getHeadersGuard: bSA,
        setHeadersGuard: tyQ,
        getHeadersList: yA0,
        setHeadersList: eyQ
    } = pW;
    Reflect.deleteProperty(pW, "getHeadersGuard");
    Reflect.deleteProperty(pW, "setHeadersGuard");
    Reflect.deleteProperty(pW, "getHeadersList");
    Reflect.deleteProperty(pW, "setHeadersList");
    oyQ("Headers", pW, BC, 0, 1);
    Object.defineProperties(pW.prototype, {
        append: un,
        delete: un,
        get: un,
        has: un,
        set: un,
        getSetCookie: un,
        [Symbol.toStringTag]: {
            value: "Headers",
            configurable: !0
        },
        [jU1.inspect.custom]: {
            enumerable: !1
        }
    });
    Z8.converters.HeadersInit = function(A, B, Q) {
        if (Z8.util.Type(A) === "Object") {
            let Z = Reflect.get(A, Symbol.iterator);
            if (!jU1.types.isProxy(A) && Z === pW.prototype.entries) try {
                return yA0(A).entriesList
            } catch {}
            if (typeof Z === "function") return Z8.converters["sequence<sequence<ByteString>>"](A, B, Q, Z.bind(A));
            return Z8.converters["record<ByteString, ByteString>"](A, B, Q)
        }
        throw Z8.errors.conversionFailed({
            prefix: "Headers constructor",
            argument: "Argument 1",
            types: ["sequence<sequence<ByteString>>", "record<ByteString, ByteString>"]
        })
    };
    fSA.exports = {
        fill: xSA,
        compareHeaderName: vSA,
        Headers: pW,
        HeadersList: yU1,
        getHeadersGuard: bSA,
        setHeadersGuard: tyQ,
        setHeadersList: eyQ,
        getHeadersList: yA0
    }
});
var C41 = E((u45, nSA) => {
    var {
        Headers: cSA,
        HeadersList: hSA,
        fill: AkQ,
        getHeadersGuard: BkQ,
        setHeadersGuard: lSA,
        setHeadersList: pSA
    } = eh(), {
        extractBody: gSA,
        cloneBody: QkQ,
        mixinBody: ZkQ,
        hasFinalizationRegistry: DkQ,
        streamRegistry: GkQ,
        bodyUnusable: FkQ
    } = Ln(), kA0 = e4(), uSA = W1("node:util"), {
        kEnumerableProperty: QC
    } = kA0, {
        isValidReasonPhrase: IkQ,
        isCancelled: YkQ,
        isAborted: WkQ,
        isBlobLike: JkQ,
        serializeJavascriptValueToJSONString: XkQ,
        isErrorLike: VkQ,
        isomorphicEncode: KkQ,
        environmentSettingsObject: CkQ
    } = tK(), {
        redirectStatusSet: HkQ,
        nullBodyStatus: zkQ
    } = xQ1(), {
        kState: zD,
        kHeaders: QT
    } = ay(), {
        webidl: U4
    } = LY(), {
        FormData: EkQ
    } = gQ1(), {
        URLSerializer: mSA
    } = qV(), {
        kConstruct: _U1
    } = XZ(), _A0 = W1("node:assert"), {
        types: UkQ
    } = W1("node:util"), wkQ = new TextEncoder("utf-8");
    class iW {
        static error() {
            return K41(xU1(), "immutable")
        }
        static json(A, B = {}) {
            if (U4.argumentLengthCheck(arguments, 1, "Response.json"), B !== null) B = U4.converters.ResponseInit(B);
            let Q = wkQ.encode(XkQ(A)),
                Z = gSA(Q),
                D = K41(mn({}), "response");
            return dSA(D, B, {
                body: Z[0],
                type: "application/json"
            }), D
        }
        static redirect(A, B = 302) {
            U4.argumentLengthCheck(arguments, 1, "Response.redirect"), A = U4.converters.USVString(A), B = U4.converters["unsigned short"](B);
            let Q;
            try {
                Q = new URL(A, CkQ.settingsObject.baseUrl)
            } catch (G) {
                throw new TypeError(`Failed to parse URL from ${A}`, {
                    cause: G
                })
            }
            if (!HkQ.has(B)) throw new RangeError(`Invalid status code ${B}`);
            let Z = K41(mn({}), "immutable");
            Z[zD].status = B;
            let D = KkQ(mSA(Q));
            return Z[zD].headersList.append("location", D, !0), Z
        }
        constructor(A = null, B = {}) {
            if (U4.util.markAsUncloneable(this), A === _U1) return;
            if (A !== null) A = U4.converters.BodyInit(A);
            B = U4.converters.ResponseInit(B), this[zD] = mn({}), this[QT] = new cSA(_U1), lSA(this[QT], "response"), pSA(this[QT], this[zD].headersList);
            let Q = null;
            if (A != null) {
                let [Z, D] = gSA(A);
                Q = {
                    body: Z,
                    type: D
                }
            }
            dSA(this, B, Q)
        }
        get type() {
            return U4.brandCheck(this, iW), this[zD].type
        }
        get url() {
            U4.brandCheck(this, iW);
            let A = this[zD].urlList,
                B = A[A.length - 1] ?? null;
            if (B === null) return "";
            return mSA(B, !0)
        }
        get redirected() {
            return U4.brandCheck(this, iW), this[zD].urlList.length > 1
        }
        get status() {
            return U4.brandCheck(this, iW), this[zD].status
        }
        get ok() {
            return U4.brandCheck(this, iW), this[zD].status >= 200 && this[zD].status <= 299
        }
        get statusText() {
            return U4.brandCheck(this, iW), this[zD].statusText
        }
        get headers() {
            return U4.brandCheck(this, iW), this[QT]
        }
        get body() {
            return U4.brandCheck(this, iW), this[zD].body ? this[zD].body.stream : null
        }
        get bodyUsed() {
            return U4.brandCheck(this, iW), !!this[zD].body && kA0.isDisturbed(this[zD].body.stream)
        }
        clone() {
            if (U4.brandCheck(this, iW), FkQ(this)) throw U4.errors.exception({
                header: "Response.clone",
                message: "Body has already been consumed."
            });
            let A = xA0(this[zD]);
            return K41(A, BkQ(this[QT]))
        } [uSA.inspect.custom](A, B) {
            if (B.depth === null) B.depth = 2;
            B.colors ??= !0;
            let Q = {
                status: this.status,
                statusText: this.statusText,
                headers: this.headers,
                body: this.body,
                bodyUsed: this.bodyUsed,
                ok: this.ok,
                redirected: this.redirected,
                type: this.type,
                url: this.url
            };
            return `Response ${uSA.formatWithOptions(B,Q)}`
        }
    }
    ZkQ(iW);
    Object.defineProperties(iW.prototype, {
        type: QC,
        url: QC,
        status: QC,
        ok: QC,
        redirected: QC,
        statusText: QC,
        headers: QC,
        clone: QC,
        body: QC,
        bodyUsed: QC,
        [Symbol.toStringTag]: {
            value: "Response",
            configurable: !0
        }
    });
    Object.defineProperties(iW, {
        json: QC,
        redirect: QC,
        error: QC
    });

    function xA0(A) {
        if (A.internalResponse) return iSA(xA0(A.internalResponse), A.type);
        let B = mn({
            ...A,
            body: null
        });
        if (A.body != null) B.body = QkQ(B, A.body);
        return B
    }

    function mn(A) {
        return {
            aborted: !1,
            rangeRequested: !1,
            timingAllowPassed: !1,
            requestIncludesCredentials: !1,
            type: "default",
            status: 200,
            timingInfo: null,
            cacheState: "",
            statusText: "",
            ...A,
            headersList: A?.headersList ? new hSA(A?.headersList) : new hSA,
            urlList: A?.urlList ? [...A.urlList] : []
        }
    }

    function xU1(A) {
        let B = VkQ(A);
        return mn({
            type: "error",
            status: 0,
            error: B ? A : new Error(A ? String(A) : A),
            aborted: A && A.name === "AbortError"
        })
    }

    function $kQ(A) {
        return A.type === "error" && A.status === 0
    }

    function kU1(A, B) {
        return B = {
            internalResponse: A,
            ...B
        }, new Proxy(A, {
            get(Q, Z) {
                return Z in B ? B[Z] : Q[Z]
            },
            set(Q, Z, D) {
                return _A0(!(Z in B)), Q[Z] = D, !0
            }
        })
    }

    function iSA(A, B) {
        if (B === "basic") return kU1(A, {
            type: "basic",
            headersList: A.headersList
        });
        else if (B === "cors") return kU1(A, {
            type: "cors",
            headersList: A.headersList
        });
        else if (B === "opaque") return kU1(A, {
            type: "opaque",
            urlList: Object.freeze([]),
            status: 0,
            statusText: "",
            body: null
        });
        else if (B === "opaqueredirect") return kU1(A, {
            type: "opaqueredirect",
            status: 0,
            statusText: "",
            headersList: [],
            body: null
        });
        else _A0(!1)
    }

    function qkQ(A, B = null) {
        return _A0(YkQ(A)), WkQ(A) ? xU1(Object.assign(new DOMException("The operation was aborted.", "AbortError"), {
            cause: B
        })) : xU1(Object.assign(new DOMException("Request was cancelled."), {
            cause: B
        }))
    }

    function dSA(A, B, Q) {
        if (B.status !== null && (B.status < 200 || B.status > 599)) throw new RangeError('init["status"] must be in the range of 200 to 599, inclusive.');
        if ("statusText" in B && B.statusText != null) {
            if (!IkQ(String(B.statusText))) throw new TypeError("Invalid statusText")
        }
        if ("status" in B && B.status != null) A[zD].status = B.status;
        if ("statusText" in B && B.statusText != null) A[zD].statusText = B.statusText;
        if ("headers" in B && B.headers != null) AkQ(A[QT], B.headers);
        if (Q) {
            if (zkQ.includes(A.status)) throw U4.errors.exception({
                header: "Response constructor",
                message: `Invalid response status code ${A.status}`
            });
            if (A[zD].body = Q.body, Q.type != null && !A[zD].headersList.contains("content-type", !0)) A[zD].headersList.append("content-type", Q.type, !0)
        }
    }

    function K41(A, B) {
        let Q = new iW(_U1);
        if (Q[zD] = A, Q[QT] = new cSA(_U1), pSA(Q[QT], A.headersList), lSA(Q[QT], B), DkQ && A.body?.stream) GkQ.register(Q, new WeakRef(A.body.stream));
        return Q
    }
    U4.converters.ReadableStream = U4.interfaceConverter(ReadableStream);
    U4.converters.FormData = U4.interfaceConverter(EkQ);
    U4.converters.URLSearchParams = U4.interfaceConverter(URLSearchParams);
    U4.converters.XMLHttpRequestBodyInit = function(A, B, Q) {
        if (typeof A === "string") return U4.converters.USVString(A, B, Q);
        if (JkQ(A)) return U4.converters.Blob(A, B, Q, {
            strict: !1
        });
        if (ArrayBuffer.isView(A) || UkQ.isArrayBuffer(A)) return U4.converters.BufferSource(A, B, Q);
        if (kA0.isFormDataLike(A)) return U4.converters.FormData(A, B, Q, {
            strict: !1
        });
        if (A instanceof URLSearchParams) return U4.converters.URLSearchParams(A, B, Q);
        return U4.converters.DOMString(A, B, Q)
    };
    U4.converters.BodyInit = function(A, B, Q) {
        if (A instanceof ReadableStream) return U4.converters.ReadableStream(A, B, Q);
        if (A?.[Symbol.asyncIterator]) return A;
        return U4.converters.XMLHttpRequestBodyInit(A, B, Q)
    };
    U4.converters.ResponseInit = U4.dictionaryConverter([{
        key: "status",
        converter: U4.converters["unsigned short"],
        defaultValue: () => 200
    }, {
        key: "statusText",
        converter: U4.converters.ByteString,
        defaultValue: () => ""
    }, {
        key: "headers",
        converter: U4.converters.HeadersInit
    }]);
    nSA.exports = {
        isNetworkError: $kQ,
        makeNetworkError: xU1,
        makeResponse: mn,
        makeAppropriateNetworkError: qkQ,
        filterResponse: iSA,
        Response: iW,
        cloneResponse: xA0,
        fromInnerResponse: K41
    }
});
var eSA = E((m45, tSA) => {
    var {
        kConnected: aSA,
        kSize: sSA
    } = XZ();
    class rSA {
        constructor(A) {
            this.value = A
        }
        deref() {
            return this.value[aSA] === 0 && this.value[sSA] === 0 ? void 0 : this.value
        }
    }
    class oSA {
        constructor(A) {
            this.finalizer = A
        }
        register(A, B) {
            if (A.on) A.on("disconnect", () => {
                if (A[aSA] === 0 && A[sSA] === 0) this.finalizer(B)
            })
        }
        unregister(A) {}
    }
    tSA.exports = function() {
        if (process.env.NODE_V8_COVERAGE && process.version.startsWith("v18")) return process._rawDebug("Using compatibility WeakRef and FinalizationRegistry"), {
            WeakRef: rSA,
            FinalizationRegistry: oSA
        };
        return {
            WeakRef,
            FinalizationRegistry
        }
    }
});
var dn = E((d45, CjA) => {
    var {
        extractBody: NkQ,
        mixinBody: LkQ,
        cloneBody: MkQ,
        bodyUnusable: AjA
    } = Ln(), {
        Headers: WjA,
        fill: RkQ,
        HeadersList: hU1,
        setHeadersGuard: bA0,
        getHeadersGuard: OkQ,
        setHeadersList: JjA,
        getHeadersList: BjA
    } = eh(), {
        FinalizationRegistry: TkQ
    } = eSA()(), bU1 = e4(), QjA = W1("node:util"), {
        isValidHTTPToken: PkQ,
        sameOrigin: ZjA,
        environmentSettingsObject: vU1
    } = tK(), {
        forbiddenMethodsSet: SkQ,
        corsSafeListedMethodsSet: jkQ,
        referrerPolicy: ykQ,
        requestRedirect: kkQ,
        requestMode: _kQ,
        requestCredentials: xkQ,
        requestCache: vkQ,
        requestDuplex: bkQ
    } = xQ1(), {
        kEnumerableProperty: nG,
        normalizedMethodRecordsBase: fkQ,
        normalizedMethodRecords: hkQ
    } = bU1, {
        kHeaders: ZC,
        kSignal: fU1,
        kState: T7,
        kDispatcher: vA0
    } = ay(), {
        webidl: YQ
    } = LY(), {
        URLSerializer: gkQ
    } = qV(), {
        kConstruct: gU1
    } = XZ(), ukQ = W1("node:assert"), {
        getMaxListeners: DjA,
        setMaxListeners: GjA,
        getEventListeners: mkQ,
        defaultMaxListeners: FjA
    } = W1("node:events"), dkQ = Symbol("abortController"), XjA = new TkQ(({
        signal: A,
        abort: B
    }) => {
        A.removeEventListener("abort", B)
    }), uU1 = new WeakMap;

    function IjA(A) {
        return B;

        function B() {
            let Q = A.deref();
            if (Q !== void 0) {
                XjA.unregister(B), this.removeEventListener("abort", B), Q.abort(this.reason);
                let Z = uU1.get(Q.signal);
                if (Z !== void 0) {
                    if (Z.size !== 0) {
                        for (let D of Z) {
                            let G = D.deref();
                            if (G !== void 0) G.abort(this.reason)
                        }
                        Z.clear()
                    }
                    uU1.delete(Q.signal)
                }
            }
        }
    }
    var YjA = !1;
    class x3 {
        constructor(A, B = {}) {
            if (YQ.util.markAsUncloneable(this), A === gU1) return;
            let Q = "Request constructor";
            YQ.argumentLengthCheck(arguments, 1, Q), A = YQ.converters.RequestInfo(A, Q, "input"), B = YQ.converters.RequestInit(B, Q, "init");
            let Z = null,
                D = null,
                G = vU1.settingsObject.baseUrl,
                F = null;
            if (typeof A === "string") {
                this[vA0] = B.dispatcher;
                let z;
                try {
                    z = new URL(A, G)
                } catch ($) {
                    throw new TypeError("Failed to parse URL from " + A, {
                        cause: $
                    })
                }
                if (z.username || z.password) throw new TypeError("Request cannot be constructed from a URL that includes credentials: " + A);
                Z = mU1({
                    urlList: [z]
                }), D = "cors"
            } else this[vA0] = B.dispatcher || A[vA0], ukQ(A instanceof x3), Z = A[T7], F = A[fU1];
            let I = vU1.settingsObject.origin,
                Y = "client";
            if (Z.window?.constructor?.name === "EnvironmentSettingsObject" && ZjA(Z.window, I)) Y = Z.window;
            if (B.window != null) throw new TypeError(`'window' option '${Y}' must be null`);
            if ("window" in B) Y = "no-window";
            Z = mU1({
                method: Z.method,
                headersList: Z.headersList,
                unsafeRequest: Z.unsafeRequest,
                client: vU1.settingsObject,
                window: Y,
                priority: Z.priority,
                origin: Z.origin,
                referrer: Z.referrer,
                referrerPolicy: Z.referrerPolicy,
                mode: Z.mode,
                credentials: Z.credentials,
                cache: Z.cache,
                redirect: Z.redirect,
                integrity: Z.integrity,
                keepalive: Z.keepalive,
                reloadNavigation: Z.reloadNavigation,
                historyNavigation: Z.historyNavigation,
                urlList: [...Z.urlList]
            });
            let W = Object.keys(B).length !== 0;
            if (W) {
                if (Z.mode === "navigate") Z.mode = "same-origin";
                Z.reloadNavigation = !1, Z.historyNavigation = !1, Z.origin = "client", Z.referrer = "client", Z.referrerPolicy = "", Z.url = Z.urlList[Z.urlList.length - 1], Z.urlList = [Z.url]
            }
            if (B.referrer !== void 0) {
                let z = B.referrer;
                if (z === "") Z.referrer = "no-referrer";
                else {
                    let $;
                    try {
                        $ = new URL(z, G)
                    } catch (L) {
                        throw new TypeError(`Referrer "${z}" is not a valid URL.`, {
                            cause: L
                        })
                    }
                    if ($.protocol === "about:" && $.hostname === "client" || I && !ZjA($, vU1.settingsObject.baseUrl)) Z.referrer = "client";
                    else Z.referrer = $
                }
            }
            if (B.referrerPolicy !== void 0) Z.referrerPolicy = B.referrerPolicy;
            let J;
            if (B.mode !== void 0) J = B.mode;
            else J = D;
            if (J === "navigate") throw YQ.errors.exception({
                header: "Request constructor",
                message: "invalid request mode navigate."
            });
            if (J != null) Z.mode = J;
            if (B.credentials !== void 0) Z.credentials = B.credentials;
            if (B.cache !== void 0) Z.cache = B.cache;
            if (Z.cache === "only-if-cached" && Z.mode !== "same-origin") throw new TypeError("'only-if-cached' can be set only with 'same-origin' mode");
            if (B.redirect !== void 0) Z.redirect = B.redirect;
            if (B.integrity != null) Z.integrity = String(B.integrity);
            if (B.keepalive !== void 0) Z.keepalive = Boolean(B.keepalive);
            if (B.method !== void 0) {
                let z = B.method,
                    $ = hkQ[z];
                if ($ !== void 0) Z.method = $;
                else {
                    if (!PkQ(z)) throw new TypeError(`'${z}' is not a valid HTTP method.`);
                    let L = z.toUpperCase();
                    if (SkQ.has(L)) throw new TypeError(`'${z}' HTTP method is unsupported.`);
                    z = fkQ[L] ?? z, Z.method = z
                }
                if (!YjA && Z.method === "patch") process.emitWarning("Using `patch` is highly likely to result in a `405 Method Not Allowed`. `PATCH` is much more likely to succeed.", {
                    code: "UNDICI-FETCH-patch"
                }), YjA = !0
            }
            if (B.signal !== void 0) F = B.signal;
            this[T7] = Z;
            let X = new AbortController;
            if (this[fU1] = X.signal, F != null) {
                if (!F || typeof F.aborted !== "boolean" || typeof F.addEventListener !== "function") throw new TypeError("Failed to construct 'Request': member signal is not of type AbortSignal.");
                if (F.aborted) X.abort(F.reason);
                else {
                    this[dkQ] = X;
                    let z = new WeakRef(X),
                        $ = IjA(z);
                    try {
                        if (typeof DjA === "function" && DjA(F) === FjA) GjA(1500, F);
                        else if (mkQ(F, "abort").length >= FjA) GjA(1500, F)
                    } catch {}
                    bU1.addAbortListener(F, $), XjA.register(X, {
                        signal: F,
                        abort: $
                    }, $)
                }
            }
            if (this[ZC] = new WjA(gU1), JjA(this[ZC], Z.headersList), bA0(this[ZC], "request"), J === "no-cors") {
                if (!jkQ.has(Z.method)) throw new TypeError(`'${Z.method} is unsupported in no-cors mode.`);
                bA0(this[ZC], "request-no-cors")
            }
            if (W) {
                let z = BjA(this[ZC]),
                    $ = B.headers !== void 0 ? B.headers : new hU1(z);
                if (z.clear(), $ instanceof hU1) {
                    for (let {
                            name: L,
                            value: N
                        }
                        of $.rawValues()) z.append(L, N, !1);
                    z.cookies = $.cookies
                } else RkQ(this[ZC], $)
            }
            let V = A instanceof x3 ? A[T7].body : null;
            if ((B.body != null || V != null) && (Z.method === "GET" || Z.method === "HEAD")) throw new TypeError("Request with GET/HEAD method cannot have body.");
            let K = null;
            if (B.body != null) {
                let [z, $] = NkQ(B.body, Z.keepalive);
                if (K = z, $ && !BjA(this[ZC]).contains("content-type", !0)) this[ZC].append("content-type", $)
            }
            let C = K ?? V;
            if (C != null && C.source == null) {
                if (K != null && B.duplex == null) throw new TypeError("RequestInit: duplex option is required when sending a body.");
                if (Z.mode !== "same-origin" && Z.mode !== "cors") throw new TypeError('If request is made from ReadableStream, mode should be "same-origin" or "cors"');
                Z.useCORSPreflightFlag = !0
            }
            let H = C;
            if (K == null && V != null) {
                if (AjA(A)) throw new TypeError("Cannot construct a Request with a Request object that has already been used.");
                let z = new TransformStream;
                V.stream.pipeThrough(z), H = {
                    source: V.source,
                    length: V.length,
                    stream: z.readable
                }
            }
            this[T7].body = H
        }
        get method() {
            return YQ.brandCheck(this, x3), this[T7].method
        }
        get url() {
            return YQ.brandCheck(this, x3), gkQ(this[T7].url)
        }
        get headers() {
            return YQ.brandCheck(this, x3), this[ZC]
        }
        get destination() {
            return YQ.brandCheck(this, x3), this[T7].destination
        }
        get referrer() {
            if (YQ.brandCheck(this, x3), this[T7].referrer === "no-referrer") return "";
            if (this[T7].referrer === "client") return "about:client";
            return this[T7].referrer.toString()
        }
        get referrerPolicy() {
            return YQ.brandCheck(this, x3), this[T7].referrerPolicy
        }
        get mode() {
            return YQ.brandCheck(this, x3), this[T7].mode
        }
        get credentials() {
            return this[T7].credentials
        }
        get cache() {
            return YQ.brandCheck(this, x3), this[T7].cache
        }
        get redirect() {
            return YQ.brandCheck(this, x3), this[T7].redirect
        }
        get integrity() {
            return YQ.brandCheck(this, x3), this[T7].integrity
        }
        get keepalive() {
            return YQ.brandCheck(this, x3), this[T7].keepalive
        }
        get isReloadNavigation() {
            return YQ.brandCheck(this, x3), this[T7].reloadNavigation
        }
        get isHistoryNavigation() {
            return YQ.brandCheck(this, x3), this[T7].historyNavigation
        }
        get signal() {
            return YQ.brandCheck(this, x3), this[fU1]
        }
        get body() {
            return YQ.brandCheck(this, x3), this[T7].body ? this[T7].body.stream : null
        }
        get bodyUsed() {
            return YQ.brandCheck(this, x3), !!this[T7].body && bU1.isDisturbed(this[T7].body.stream)
        }
        get duplex() {
            return YQ.brandCheck(this, x3), "half"
        }
        clone() {
            if (YQ.brandCheck(this, x3), AjA(this)) throw new TypeError("unusable");
            let A = VjA(this[T7]),
                B = new AbortController;
            if (this.signal.aborted) B.abort(this.signal.reason);
            else {
                let Q = uU1.get(this.signal);
                if (Q === void 0) Q = new Set, uU1.set(this.signal, Q);
                let Z = new WeakRef(B);
                Q.add(Z), bU1.addAbortListener(B.signal, IjA(Z))
            }
            return KjA(A, B.signal, OkQ(this[ZC]))
        } [QjA.inspect.custom](A, B) {
            if (B.depth === null) B.depth = 2;
            B.colors ??= !0;
            let Q = {
                method: this.method,
                url: this.url,
                headers: this.headers,
                destination: this.destination,
                referrer: this.referrer,
                referrerPolicy: this.referrerPolicy,
                mode: this.mode,
                credentials: this.credentials,
                cache: this.cache,
                redirect: this.redirect,
                integrity: this.integrity,
                keepalive: this.keepalive,
                isReloadNavigation: this.isReloadNavigation,
                isHistoryNavigation: this.isHistoryNavigation,
                signal: this.signal
            };
            return `Request ${QjA.formatWithOptions(B,Q)}`
        }
    }
    LkQ(x3);

    function mU1(A) {
        return {
            method: A.method ?? "GET",
            localURLsOnly: A.localURLsOnly ?? !1,
            unsafeRequest: A.unsafeRequest ?? !1,
            body: A.body ?? null,
            client: A.client ?? null,
            reservedClient: A.reservedClient ?? null,
            replacesClientId: A.replacesClientId ?? "",
            window: A.window ?? "client",
            keepalive: A.keepalive ?? !1,
            serviceWorkers: A.serviceWorkers ?? "all",
            initiator: A.initiator ?? "",
            destination: A.destination ?? "",
            priority: A.priority ?? null,
            origin: A.origin ?? "client",
            policyContainer: A.policyContainer ?? "client",
            referrer: A.referrer ?? "client",
            referrerPolicy: A.referrerPolicy ?? "",
            mode: A.mode ?? "no-cors",
            useCORSPreflightFlag: A.useCORSPreflightFlag ?? !1,
            credentials: A.credentials ?? "same-origin",
            useCredentials: A.useCredentials ?? !1,
            cache: A.cache ?? "default",
            redirect: A.redirect ?? "follow",
            integrity: A.integrity ?? "",
            cryptoGraphicsNonceMetadata: A.cryptoGraphicsNonceMetadata ?? "",
            parserMetadata: A.parserMetadata ?? "",
            reloadNavigation: A.reloadNavigation ?? !1,
            historyNavigation: A.historyNavigation ?? !1,
            userActivation: A.userActivation ?? !1,
            taintedOrigin: A.taintedOrigin ?? !1,
            redirectCount: A.redirectCount ?? 0,
            responseTainting: A.responseTainting ?? "basic",
            preventNoCacheCacheControlHeaderModification: A.preventNoCacheCacheControlHeaderModification ?? !1,
            done: A.done ?? !1,
            timingAllowFailed: A.timingAllowFailed ?? !1,
            urlList: A.urlList,
            url: A.urlList[0],
            headersList: A.headersList ? new hU1(A.headersList) : new hU1
        }
    }

    function VjA(A) {
        let B = mU1({
            ...A,
            body: null
        });
        if (A.body != null) B.body = MkQ(B, A.body);
        return B
    }

    function KjA(A, B, Q) {
        let Z = new x3(gU1);
        return Z[T7] = A, Z[fU1] = B, Z[ZC] = new WjA(gU1), JjA(Z[ZC], A.headersList), bA0(Z[ZC], Q), Z
    }
    Object.defineProperties(x3.prototype, {
        method: nG,
        url: nG,
        headers: nG,
        redirect: nG,
        clone: nG,
        signal: nG,
        duplex: nG,
        destination: nG,
        body: nG,
        bodyUsed: nG,
        isHistoryNavigation: nG,
        isReloadNavigation: nG,
        keepalive: nG,
        integrity: nG,
        cache: nG,
        credentials: nG,
        attribute: nG,
        referrerPolicy: nG,
        referrer: nG,
        mode: nG,
        [Symbol.toStringTag]: {
            value: "Request",
            configurable: !0
        }
    });
    YQ.converters.Request = YQ.interfaceConverter(x3);
    YQ.converters.RequestInfo = function(A, B, Q) {
        if (typeof A === "string") return YQ.converters.USVString(A, B, Q);
        if (A instanceof x3) return YQ.converters.Request(A, B, Q);
        return YQ.converters.USVString(A, B, Q)
    };
    YQ.converters.AbortSignal = YQ.interfaceConverter(AbortSignal);
    YQ.converters.RequestInit = YQ.dictionaryConverter([{
        key: "method",
        converter: YQ.converters.ByteString
    }, {
        key: "headers",
        converter: YQ.converters.HeadersInit
    }, {
        key: "body",
        converter: YQ.nullableConverter(YQ.converters.BodyInit)
    }, {
        key: "referrer",
        converter: YQ.converters.USVString
    }, {
        key: "referrerPolicy",
        converter: YQ.converters.DOMString,
        allowedValues: ykQ
    }, {
        key: "mode",
        converter: YQ.converters.DOMString,
        allowedValues: _kQ
    }, {
        key: "credentials",
        converter: YQ.converters.DOMString,
        allowedValues: xkQ
    }, {
        key: "cache",
        converter: YQ.converters.DOMString,
        allowedValues: vkQ
    }, {
        key: "redirect",
        converter: YQ.converters.DOMString,
        allowedValues: kkQ
    }, {
        key: "integrity",
        converter: YQ.converters.DOMString
    }, {
        key: "keepalive",
        converter: YQ.converters.boolean
    }, {
        key: "signal",
        converter: YQ.nullableConverter((A) => YQ.converters.AbortSignal(A, "RequestInit", "signal", {
            strict: !1
        }))
    }, {
        key: "window",
        converter: YQ.converters.any
    }, {
        key: "duplex",
        converter: YQ.converters.DOMString,
        allowedValues: bkQ
    }, {
        key: "dispatcher",
        converter: YQ.converters.any
    }]);
    CjA.exports = {
        Request: x3,
        makeRequest: mU1,
        fromInnerRequest: KjA,
        cloneRequest: VjA
    }
});
var z41 = E((c45, SjA) => {
    var {
        makeNetworkError: d5,
        makeAppropriateNetworkError: dU1,
        filterResponse: fA0,
        makeResponse: cU1,
        fromInnerResponse: ckQ
    } = C41(), {
        HeadersList: HjA
    } = eh(), {
        Request: lkQ,
        cloneRequest: pkQ
    } = dn(), Gk = W1("node:zlib"), {
        bytesMatch: ikQ,
        makePolicyContainer: nkQ,
        clonePolicyContainer: akQ,
        requestBadPort: skQ,
        TAOCheck: rkQ,
        appendRequestOriginHeader: okQ,
        responseLocationURL: tkQ,
        requestCurrentURL: tN,
        setRequestReferrerPolicyOnRedirect: ekQ,
        tryUpgradeRequestToAPotentiallyTrustworthyURL: A_Q,
        createOpaqueTimingInfo: dA0,
        appendFetchMetadata: B_Q,
        corsCheck: Q_Q,
        crossOriginResourcePolicyCheck: Z_Q,
        determineRequestsReferrer: D_Q,
        coarsenedSharedCurrentTime: H41,
        createDeferredPromise: G_Q,
        isBlobLike: F_Q,
        sameOrigin: mA0,
        isCancelled: Ag,
        isAborted: zjA,
        isErrorLike: I_Q,
        fullyReadBody: Y_Q,
        readableStreamClose: W_Q,
        isomorphicEncode: lU1,
        urlIsLocal: J_Q,
        urlIsHttpHttpsScheme: cA0,
        urlHasHttpsScheme: X_Q,
        clampAndCoarsenConnectionTimingInfo: V_Q,
        simpleRangeHeaderValue: K_Q,
        buildContentRange: C_Q,
        createInflate: H_Q,
        extractMimeType: z_Q
    } = tK(), {
        kState: $jA,
        kDispatcher: E_Q
    } = ay(), Bg = W1("node:assert"), {
        safelyExtractBody: lA0,
        extractBody: EjA
    } = Ln(), {
        redirectStatusSet: qjA,
        nullBodyStatus: NjA,
        safeMethodsSet: U_Q,
        requestBodyHeader: w_Q,
        subresourceSet: $_Q
    } = xQ1(), q_Q = W1("node:events"), {
        Readable: N_Q,
        pipeline: L_Q,
        finished: M_Q
    } = W1("node:stream"), {
        addAbortListener: R_Q,
        isErrored: O_Q,
        isReadable: pU1,
        bufferToLowerCasedHeaderName: UjA
    } = e4(), {
        dataURLProcessor: T_Q,
        serializeAMimeType: P_Q,
        minimizeSupportedMimeType: S_Q
    } = qV(), {
        getGlobalDispatcher: j_Q
    } = PU1(), {
        webidl: y_Q
    } = LY(), {
        STATUS_CODES: k_Q
    } = W1("node:http"), __Q = ["GET", "HEAD"], x_Q = typeof __UNDICI_IS_NODE__ !== "undefined" || typeof esbuildDetection !== "undefined" ? "node" : "undici", hA0;
    class pA0 extends q_Q {
        constructor(A) {
            super();
            this.dispatcher = A, this.connection = null, this.dump = !1, this.state = "ongoing"
        }
        terminate(A) {
            if (this.state !== "ongoing") return;
            this.state = "terminated", this.connection?.destroy(A), this.emit("terminated", A)
        }
        abort(A) {
            if (this.state !== "ongoing") return;
            if (this.state = "aborted", !A) A = new DOMException("The operation was aborted.", "AbortError");
            this.serializedAbortReason = A, this.connection?.destroy(A), this.emit("terminated", A)
        }
    }

    function v_Q(A) {
        LjA(A, "fetch")
    }

    function b_Q(A, B = void 0) {
        y_Q.argumentLengthCheck(arguments, 1, "globalThis.fetch");
        let Q = G_Q(),
            Z;
        try {
            Z = new lkQ(A, B)
        } catch (J) {
            return Q.reject(J), Q.promise
        }
        let D = Z[$jA];
        if (Z.signal.aborted) return gA0(Q, D, null, Z.signal.reason), Q.promise;
        if (D.client.globalObject?.constructor?.name === "ServiceWorkerGlobalScope") D.serviceWorkers = "none";
        let F = null,
            I = !1,
            Y = null;
        return R_Q(Z.signal, () => {
            I = !0, Bg(Y != null), Y.abort(Z.signal.reason);
            let J = F?.deref();
            gA0(Q, D, J, Z.signal.reason)
        }), Y = RjA({
            request: D,
            processResponseEndOfBody: v_Q,
            processResponse: (J) => {
                if (I) return;
                if (J.aborted) {
                    gA0(Q, D, F, Y.serializedAbortReason);
                    return
                }
                if (J.type === "error") {
                    Q.reject(new TypeError("fetch failed", {
                        cause: J.error
                    }));
                    return
                }
                F = new WeakRef(ckQ(J, "immutable")), Q.resolve(F.deref()), Q = null
            },
            dispatcher: Z[E_Q]
        }), Q.promise
    }

    function LjA(A, B = "other") {
        if (A.type === "error" && A.aborted) return;
        if (!A.urlList?.length) return;
        let Q = A.urlList[0],
            Z = A.timingInfo,
            D = A.cacheState;
        if (!cA0(Q)) return;
        if (Z === null) return;
        if (!A.timingAllowPassed) Z = dA0({
            startTime: Z.startTime
        }), D = "";
        Z.endTime = H41(), A.timingInfo = Z, MjA(Z, Q.href, B, globalThis, D)
    }
    var MjA = performance.markResourceTiming;

    function gA0(A, B, Q, Z) {
        if (A) A.reject(Z);
        if (B.body != null && pU1(B.body?.stream)) B.body.stream.cancel(Z).catch((G) => {
            if (G.code === "ERR_INVALID_STATE") return;
            throw G
        });
        if (Q == null) return;
        let D = Q[$jA];
        if (D.body != null && pU1(D.body?.stream)) D.body.stream.cancel(Z).catch((G) => {
            if (G.code === "ERR_INVALID_STATE") return;
            throw G
        })
    }

    function RjA({
        request: A,
        processRequestBodyChunkLength: B,
        processRequestEndOfBody: Q,
        processResponse: Z,
        processResponseEndOfBody: D,
        processResponseConsumeBody: G,
        useParallelQueue: F = !1,
        dispatcher: I = j_Q()
    }) {
        Bg(I);
        let Y = null,
            W = !1;
        if (A.client != null) Y = A.client.globalObject, W = A.client.crossOriginIsolatedCapability;
        let J = H41(W),
            X = dA0({
                startTime: J
            }),
            V = {
                controller: new pA0(I),
                request: A,
                timingInfo: X,
                processRequestBodyChunkLength: B,
                processRequestEndOfBody: Q,
                processResponse: Z,
                processResponseConsumeBody: G,
                processResponseEndOfBody: D,
                taskDestination: Y,
                crossOriginIsolatedCapability: W
            };
        if (Bg(!A.body || A.body.stream), A.window === "client") A.window = A.client?.globalObject?.constructor?.name === "Window" ? A.client : "no-window";
        if (A.origin === "client") A.origin = A.client.origin;
        if (A.policyContainer === "client")
            if (A.client != null) A.policyContainer = akQ(A.client.policyContainer);
            else A.policyContainer = nkQ();
        if (!A.headersList.contains("accept", !0)) A.headersList.append("accept", "*/*", !0);
        if (!A.headersList.contains("accept-language", !0)) A.headersList.append("accept-language", "*", !0);
        if (A.priority === null);
        if ($_Q.has(A.destination));
        return OjA(V).catch((K) => {
            V.controller.terminate(K)
        }), V.controller
    }
    async function OjA(A, B = !1) {
        let Q = A.request,
            Z = null;
        if (Q.localURLsOnly && !J_Q(tN(Q))) Z = d5("local URLs only");
        if (A_Q(Q), skQ(Q) === "blocked") Z = d5("bad port");
        if (Q.referrerPolicy === "") Q.referrerPolicy = Q.policyContainer.referrerPolicy;
        if (Q.referrer !== "no-referrer") Q.referrer = D_Q(Q);
        if (Z === null) Z = await (async () => {
            let G = tN(Q);
            if (mA0(G, Q.url) && Q.responseTainting === "basic" || G.protocol === "data:" || (Q.mode === "navigate" || Q.mode === "websocket")) return Q.responseTainting = "basic", await wjA(A);
            if (Q.mode === "same-origin") return d5('request mode cannot be "same-origin"');
            if (Q.mode === "no-cors") {
                if (Q.redirect !== "follow") return d5('redirect mode cannot be "follow" for "no-cors" request');
                return Q.responseTainting = "opaque", await wjA(A)
            }
            if (!cA0(tN(Q))) return d5("URL scheme must be a HTTP(S) scheme");
            return Q.responseTainting = "cors", await TjA(A)
        })();
        if (B) return Z;
        if (Z.status !== 0 && !Z.internalResponse) {
            if (Q.responseTainting === "cors");
            if (Q.responseTainting === "basic") Z = fA0(Z, "basic");
            else if (Q.responseTainting === "cors") Z = fA0(Z, "cors");
            else if (Q.responseTainting === "opaque") Z = fA0(Z, "opaque");
            else Bg(!1)
        }
        let D = Z.status === 0 ? Z : Z.internalResponse;
        if (D.urlList.length === 0) D.urlList.push(...Q.urlList);
        if (!Q.timingAllowFailed) Z.timingAllowPassed = !0;
        if (Z.type === "opaque" && D.status === 206 && D.rangeRequested && !Q.headers.contains("range", !0)) Z = D = d5();
        if (Z.status !== 0 && (Q.method === "HEAD" || Q.method === "CONNECT" || NjA.includes(D.status))) D.body = null, A.controller.dump = !0;
        if (Q.integrity) {
            let G = (I) => uA0(A, d5(I));
            if (Q.responseTainting === "opaque" || Z.body == null) {
                G(Z.error);
                return
            }
            let F = (I) => {
                if (!ikQ(I, Q.integrity)) {
                    G("integrity mismatch");
                    return
                }
                Z.body = lA0(I)[0], uA0(A, Z)
            };
            await Y_Q(Z.body, F, G)
        } else uA0(A, Z)
    }

    function wjA(A) {
        if (Ag(A) && A.request.redirectCount === 0) return Promise.resolve(dU1(A));
        let {
            request: B
        } = A, {
            protocol: Q
        } = tN(B);
        switch (Q) {
            case "about:":
                return Promise.resolve(d5("about scheme is not supported"));
            case "blob:": {
                if (!hA0) hA0 = W1("node:buffer").resolveObjectURL;
                let Z = tN(B);
                if (Z.search.length !== 0) return Promise.resolve(d5("NetworkError when attempting to fetch resource."));
                let D = hA0(Z.toString());
                if (B.method !== "GET" || !F_Q(D)) return Promise.resolve(d5("invalid method"));
                let G = cU1(),
                    F = D.size,
                    I = lU1(`${F}`),
                    Y = D.type;
                if (!B.headersList.contains("range", !0)) {
                    let W = EjA(D);
                    G.statusText = "OK", G.body = W[0], G.headersList.set("content-length", I, !0), G.headersList.set("content-type", Y, !0)
                } else {
                    G.rangeRequested = !0;
                    let W = B.headersList.get("range", !0),
                        J = K_Q(W, !0);
                    if (J === "failure") return Promise.resolve(d5("failed to fetch the data URL"));
                    let {
                        rangeStartValue: X,
                        rangeEndValue: V
                    } = J;
                    if (X === null) X = F - V, V = X + V - 1;
                    else {
                        if (X >= F) return Promise.resolve(d5("Range start is greater than the blob's size."));
                        if (V === null || V >= F) V = F - 1
                    }
                    let K = D.slice(X, V, Y),
                        C = EjA(K);
                    G.body = C[0];
                    let H = lU1(`${K.size}`),
                        z = C_Q(X, V, F);
                    G.status = 206, G.statusText = "Partial Content", G.headersList.set("content-length", H, !0), G.headersList.set("content-type", Y, !0), G.headersList.set("content-range", z, !0)
                }
                return Promise.resolve(G)
            }
            case "data:": {
                let Z = tN(B),
                    D = T_Q(Z);
                if (D === "failure") return Promise.resolve(d5("failed to fetch the data URL"));
                let G = P_Q(D.mimeType);
                return Promise.resolve(cU1({
                    statusText: "OK",
                    headersList: [
                        ["content-type", {
                            name: "Content-Type",
                            value: G
                        }]
                    ],
                    body: lA0(D.body)[0]
                }))
            }
            case "file:":
                return Promise.resolve(d5("not implemented... yet..."));
            case "http:":
            case "https:":
                return TjA(A).catch((Z) => d5(Z));
            default:
                return Promise.resolve(d5("unknown scheme"))
        }
    }

    function f_Q(A, B) {
        if (A.request.done = !0, A.processResponseDone != null) queueMicrotask(() => A.processResponseDone(B))
    }

    function uA0(A, B) {
        let Q = A.timingInfo,
            Z = () => {
                let G = Date.now();
                if (A.request.destination === "document") A.controller.fullTimingInfo = Q;
                A.controller.reportTimingSteps = () => {
                    if (A.request.url.protocol !== "https:") return;
                    Q.endTime = G;
                    let {
                        cacheState: I,
                        bodyInfo: Y
                    } = B;
                    if (!B.timingAllowPassed) Q = dA0(Q), I = "";
                    let W = 0;
                    if (A.request.mode !== "navigator" || !B.hasCrossOriginRedirects) {
                        W = B.status;
                        let J = z_Q(B.headersList);
                        if (J !== "failure") Y.contentType = S_Q(J)
                    }
                    if (A.request.initiatorType != null) MjA(Q, A.request.url.href, A.request.initiatorType, globalThis, I, Y, W)
                };
                let F = () => {
                    if (A.request.done = !0, A.processResponseEndOfBody != null) queueMicrotask(() => A.processResponseEndOfBody(B));
                    if (A.request.initiatorType != null) A.controller.reportTimingSteps()
                };
                queueMicrotask(() => F())
            };
        if (A.processResponse != null) queueMicrotask(() => {
            A.processResponse(B), A.processResponse = null
        });
        let D = B.type === "error" ? B : B.internalResponse ?? B;
        if (D.body == null) Z();
        else M_Q(D.body.stream, () => {
            Z()
        })
    }
    async function TjA(A) {
        let B = A.request,
            Q = null,
            Z = null,
            D = A.timingInfo;
        if (B.serviceWorkers === "all");
        if (Q === null) {
            if (B.redirect === "follow") B.serviceWorkers = "none";
            if (Z = Q = await PjA(A), B.responseTainting === "cors" && Q_Q(B, Q) === "failure") return d5("cors failure");
            if (rkQ(B, Q) === "failure") B.timingAllowFailed = !0
        }
        if ((B.responseTainting === "opaque" || Q.type === "opaque") && Z_Q(B.origin, B.client, B.destination, Z) === "blocked") return d5("blocked");
        if (qjA.has(Z.status)) {
            if (B.redirect !== "manual") A.controller.connection.destroy(void 0, !1);
            if (B.redirect === "error") Q = d5("unexpected redirect");
            else if (B.redirect === "manual") Q = Z;
            else if (B.redirect === "follow") Q = await h_Q(A, Q);
            else Bg(!1)
        }
        return Q.timingInfo = D, Q
    }

    function h_Q(A, B) {
        let Q = A.request,
            Z = B.internalResponse ? B.internalResponse : B,
            D;
        try {
            if (D = tkQ(Z, tN(Q).hash), D == null) return B
        } catch (F) {
            return Promise.resolve(d5(F))
        }
        if (!cA0(D)) return Promise.resolve(d5("URL scheme must be a HTTP(S) scheme"));
        if (Q.redirectCount === 20) return Promise.resolve(d5("redirect count exceeded"));
        if (Q.redirectCount += 1, Q.mode === "cors" && (D.username || D.password) && !mA0(Q, D)) return Promise.resolve(d5('cross origin not allowed for request mode "cors"'));
        if (Q.responseTainting === "cors" && (D.username || D.password)) return Promise.resolve(d5('URL cannot contain credentials for request mode "cors"'));
        if (Z.status !== 303 && Q.body != null && Q.body.source == null) return Promise.resolve(d5());
        if ([301, 302].includes(Z.status) && Q.method === "POST" || Z.status === 303 && !__Q.includes(Q.method)) {
            Q.method = "GET", Q.body = null;
            for (let F of w_Q) Q.headersList.delete(F)
        }
        if (!mA0(tN(Q), D)) Q.headersList.delete("authorization", !0), Q.headersList.delete("proxy-authorization", !0), Q.headersList.delete("cookie", !0), Q.headersList.delete("host", !0);
        if (Q.body != null) Bg(Q.body.source != null), Q.body = lA0(Q.body.source)[0];
        let G = A.timingInfo;
        if (G.redirectEndTime = G.postRedirectStartTime = H41(A.crossOriginIsolatedCapability), G.redirectStartTime === 0) G.redirectStartTime = G.startTime;
        return Q.urlList.push(D), ekQ(Q, Z), OjA(A, !0)
    }
    async function PjA(A, B = !1, Q = !1) {
        let Z = A.request,
            D = null,
            G = null,
            F = null,
            I = null,
            Y = !1;
        if (Z.window === "no-window" && Z.redirect === "error") D = A, G = Z;
        else G = pkQ(Z), D = {
            ...A
        }, D.request = G;
        let W = Z.credentials === "include" || Z.credentials === "same-origin" && Z.responseTainting === "basic",
            J = G.body ? G.body.length : null,
            X = null;
        if (G.body == null && ["POST", "PUT"].includes(G.method)) X = "0";
        if (J != null) X = lU1(`${J}`);
        if (X != null) G.headersList.append("content-length", X, !0);
        if (J != null && G.keepalive);
        if (G.referrer instanceof URL) G.headersList.append("referer", lU1(G.referrer.href), !0);
        if (okQ(G), B_Q(G), !G.headersList.contains("user-agent", !0)) G.headersList.append("user-agent", x_Q);
        if (G.cache === "default" && (G.headersList.contains("if-modified-since", !0) || G.headersList.contains("if-none-match", !0) || G.headersList.contains("if-unmodified-since", !0) || G.headersList.contains("if-match", !0) || G.headersList.contains("if-range", !0))) G.cache = "no-store";
        if (G.cache === "no-cache" && !G.preventNoCacheCacheControlHeaderModification && !G.headersList.contains("cache-control", !0)) G.headersList.append("cache-control", "max-age=0", !0);
        if (G.cache === "no-store" || G.cache === "reload") {
            if (!G.headersList.contains("pragma", !0)) G.headersList.append("pragma", "no-cache", !0);
            if (!G.headersList.contains("cache-control", !0)) G.headersList.append("cache-control", "no-cache", !0)
        }
        if (G.headersList.contains("range", !0)) G.headersList.append("accept-encoding", "identity", !0);
        if (!G.headersList.contains("accept-encoding", !0))
            if (X_Q(tN(G))) G.headersList.append("accept-encoding", "br, gzip, deflate", !0);
            else G.headersList.append("accept-encoding", "gzip, deflate", !0);
        if (G.headersList.delete("host", !0), I == null) G.cache = "no-store";
        if (G.cache !== "no-store" && G.cache !== "reload");
        if (F == null) {
            if (G.cache === "only-if-cached") return d5("only if cached");
            let V = await g_Q(D, W, Q);
            if (!U_Q.has(G.method) && V.status >= 200 && V.status <= 399);
            if (Y && V.status === 304);
            if (F == null) F = V
        }
        if (F.urlList = [...G.urlList], G.headersList.contains("range", !0)) F.rangeRequested = !0;
        if (F.requestIncludesCredentials = W, F.status === 407) {
            if (Z.window === "no-window") return d5();
            if (Ag(A)) return dU1(A);
            return d5("proxy authentication required")
        }
        if (F.status === 421 && !Q && (Z.body == null || Z.body.source != null)) {
            if (Ag(A)) return dU1(A);
            A.controller.connection.destroy(), F = await PjA(A, B, !0)
        }
        return F
    }
    async function g_Q(A, B = !1, Q = !1) {
        Bg(!A.controller.connection || A.controller.connection.destroyed), A.controller.connection = {
            abort: null,
            destroyed: !1,
            destroy(C, H = !0) {
                if (!this.destroyed) {
                    if (this.destroyed = !0, H) this.abort?.(C ?? new DOMException("The operation was aborted.", "AbortError"))
                }
            }
        };
        let Z = A.request,
            D = null,
            G = A.timingInfo;
        if (!0) Z.cache = "no-store";
        let I = Q ? "yes" : "no";
        if (Z.mode === "websocket");
        let Y = null;
        if (Z.body == null && A.processRequestEndOfBody) queueMicrotask(() => A.processRequestEndOfBody());
        else if (Z.body != null) {
            let C = async function*($) {
                if (Ag(A)) return;
                yield $, A.processRequestBodyChunkLength?.($.byteLength)
            }, H = () => {
                if (Ag(A)) return;
                if (A.processRequestEndOfBody) A.processRequestEndOfBody()
            }, z = ($) => {
                if (Ag(A)) return;
                if ($.name === "AbortError") A.controller.abort();
                else A.controller.terminate($)
            };
            Y = async function*() {
                try {
                    for await (let $ of Z.body.stream) yield* C($);
                    H()
                } catch ($) {
                    z($)
                }
            }()
        }
        try {
            let {
                body: C,
                status: H,
                statusText: z,
                headersList: $,
                socket: L
            } = await K({
                body: Y
            });
            if (L) D = cU1({
                status: H,
                statusText: z,
                headersList: $,
                socket: L
            });
            else {
                let N = C[Symbol.asyncIterator]();
                A.controller.next = () => N.next(), D = cU1({
                    status: H,
                    statusText: z,
                    headersList: $
                })
            }
        } catch (C) {
            if (C.name === "AbortError") return A.controller.connection.destroy(), dU1(A, C);
            return d5(C)
        }
        let W = async () => {
            await A.controller.resume()
        }, J = (C) => {
            if (!Ag(A)) A.controller.abort(C)
        }, X = new ReadableStream({
            async start(C) {
                A.controller.controller = C
            },
            async pull(C) {
                await W(C)
            },
            async cancel(C) {
                await J(C)
            },
            type: "bytes"
        });
        D.body = {
            stream: X,
            source: null,
            length: null
        }, A.controller.onAborted = V, A.controller.on("terminated", V), A.controller.resume = async () => {
            while (!0) {
                let C, H;
                try {
                    let {
                        done: $,
                        value: L
                    } = await A.controller.next();
                    if (zjA(A)) break;
                    C = $ ? void 0 : L
                } catch ($) {
                    if (A.controller.ended && !G.encodedBodySize) C = void 0;
                    else C = $, H = !0
                }
                if (C === void 0) {
                    W_Q(A.controller.controller), f_Q(A, D);
                    return
                }
                if (G.decodedBodySize += C?.byteLength ?? 0, H) {
                    A.controller.terminate(C);
                    return
                }
                let z = new Uint8Array(C);
                if (z.byteLength) A.controller.controller.enqueue(z);
                if (O_Q(X)) {
                    A.controller.terminate();
                    return
                }
                if (A.controller.controller.desiredSize <= 0) return
            }
        };

        function V(C) {
            if (zjA(A)) {
                if (D.aborted = !0, pU1(X)) A.controller.controller.error(A.controller.serializedAbortReason)
            } else if (pU1(X)) A.controller.controller.error(new TypeError("terminated", {
                cause: I_Q(C) ? C : void 0
            }));
            A.controller.connection.destroy()
        }
        return D;

        function K({
            body: C
        }) {
            let H = tN(Z),
                z = A.controller.dispatcher;
            return new Promise(($, L) => z.dispatch({
                path: H.pathname + H.search,
                origin: H.origin,
                method: Z.method,
                body: z.isMockActive ? Z.body && (Z.body.source || Z.body.stream) : C,
                headers: Z.headersList.entries,
                maxRedirections: 0,
                upgrade: Z.mode === "websocket" ? "websocket" : void 0
            }, {
                body: null,
                abort: null,
                onConnect(N) {
                    let {
                        connection: R
                    } = A.controller;
                    if (G.finalConnectionTimingInfo = V_Q(void 0, G.postRedirectStartTime, A.crossOriginIsolatedCapability), R.destroyed) N(new DOMException("The operation was aborted.", "AbortError"));
                    else A.controller.on("terminated", N), this.abort = R.abort = N;
                    G.finalNetworkRequestStartTime = H41(A.crossOriginIsolatedCapability)
                },
                onResponseStarted() {
                    G.finalNetworkResponseStartTime = H41(A.crossOriginIsolatedCapability)
                },
                onHeaders(N, R, O, P) {
                    if (N < 200) return;
                    let j = [],
                        b = "",
                        y = new HjA;
                    for (let k = 0; k < R.length; k += 2) y.append(UjA(R[k]), R[k + 1].toString("latin1"), !0);
                    let c = y.get("content-encoding", !0);
                    if (c) j = c.toLowerCase().split(",").map((k) => k.trim());
                    b = y.get("location", !0), this.body = new N_Q({
                        read: O
                    });
                    let h = [],
                        a = b && Z.redirect === "follow" && qjA.has(N);
                    if (j.length !== 0 && Z.method !== "HEAD" && Z.method !== "CONNECT" && !NjA.includes(N) && !a)
                        for (let k = j.length - 1; k >= 0; --k) {
                            let e = j[k];
                            if (e === "x-gzip" || e === "gzip") h.push(Gk.createGunzip({
                                flush: Gk.constants.Z_SYNC_FLUSH,
                                finishFlush: Gk.constants.Z_SYNC_FLUSH
                            }));
                            else if (e === "deflate") h.push(H_Q({
                                flush: Gk.constants.Z_SYNC_FLUSH,
                                finishFlush: Gk.constants.Z_SYNC_FLUSH
                            }));
                            else if (e === "br") h.push(Gk.createBrotliDecompress({
                                flush: Gk.constants.BROTLI_OPERATION_FLUSH,
                                finishFlush: Gk.constants.BROTLI_OPERATION_FLUSH
                            }));
                            else {
                                h.length = 0;
                                break
                            }
                        }
                    let n = this.onError.bind(this);
                    return $({
                        status: N,
                        statusText: P,
                        headersList: y,
                        body: h.length ? L_Q(this.body, ...h, (k) => {
                            if (k) this.onError(k)
                        }).on("error", n) : this.body.on("error", n)
                    }), !0
                },
                onData(N) {
                    if (A.controller.dump) return;
                    let R = N;
                    return G.encodedBodySize += R.byteLength, this.body.push(R)
                },
                onComplete() {
                    if (this.abort) A.controller.off("terminated", this.abort);
                    if (A.controller.onAborted) A.controller.off("terminated", A.controller.onAborted);
                    A.controller.ended = !0, this.body.push(null)
                },
                onError(N) {
                    if (this.abort) A.controller.off("terminated", this.abort);
                    this.body?.destroy(N), A.controller.terminate(N), L(N)
                },
                onUpgrade(N, R, O) {
                    if (N !== 101) return;
                    let P = new HjA;
                    for (let j = 0; j < R.length; j += 2) P.append(UjA(R[j]), R[j + 1].toString("latin1"), !0);
                    return $({
                        status: N,
                        statusText: k_Q[N],
                        headersList: P,
                        socket: O
                    }), !0
                }
            }))
        }
    }
    SjA.exports = {
        fetch: b_Q,
        Fetch: pA0,
        fetching: RjA,
        finalizeAndReportTiming: LjA
    }
});
var iA0 = E((l45, jjA) => {
    jjA.exports = {
        kState: Symbol("FileReader state"),
        kResult: Symbol("FileReader result"),
        kError: Symbol("FileReader error"),
        kLastProgressEventFired: Symbol("FileReader last progress event fired timestamp"),
        kEvents: Symbol("FileReader events"),
        kAborted: Symbol("FileReader aborted")
    }
});
var kjA = E((p45, yjA) => {
    var {
        webidl: DC
    } = LY(), iU1 = Symbol("ProgressEvent state");
    class E41 extends Event {
        constructor(A, B = {}) {
            A = DC.converters.DOMString(A, "ProgressEvent constructor", "type"), B = DC.converters.ProgressEventInit(B ?? {});
            super(A, B);
            this[iU1] = {
                lengthComputable: B.lengthComputable,
                loaded: B.loaded,
                total: B.total
            }
        }
        get lengthComputable() {
            return DC.brandCheck(this, E41), this[iU1].lengthComputable
        }
        get loaded() {
            return DC.brandCheck(this, E41), this[iU1].loaded
        }
        get total() {
            return DC.brandCheck(this, E41), this[iU1].total
        }
    }
    DC.converters.ProgressEventInit = DC.dictionaryConverter([{
        key: "lengthComputable",
        converter: DC.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "loaded",
        converter: DC.converters["unsigned long long"],
        defaultValue: () => 0
    }, {
        key: "total",
        converter: DC.converters["unsigned long long"],
        defaultValue: () => 0
    }, {
        key: "bubbles",
        converter: DC.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "cancelable",
        converter: DC.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "composed",
        converter: DC.converters.boolean,
        defaultValue: () => !1
    }]);
    yjA.exports = {
        ProgressEvent: E41
    }
});
var xjA = E((i45, _jA) => {
    function u_Q(A) {
        if (!A) return "failure";
        switch (A.trim().toLowerCase()) {
            case "unicode-1-1-utf-8":
            case "unicode11utf8":
            case "unicode20utf8":
            case "utf-8":
            case "utf8":
            case "x-unicode20utf8":
                return "UTF-8";
            case "866":
            case "cp866":
            case "csibm866":
            case "ibm866":
                return "IBM866";
            case "csisolatin2":
            case "iso-8859-2":
            case "iso-ir-101":
            case "iso8859-2":
            case "iso88592":
            case "iso_8859-2":
            case "iso_8859-2:1987":
            case "l2":
            case "latin2":
                return "ISO-8859-2";
            case "csisolatin3":
            case "iso-8859-3":
            case "iso-ir-109":
            case "iso8859-3":
            case "iso88593":
            case "iso_8859-3":
            case "iso_8859-3:1988":
            case "l3":
            case "latin3":
                return "ISO-8859-3";
            case "csisolatin4":
            case "iso-8859-4":
            case "iso-ir-110":
            case "iso8859-4":
            case "iso88594":
            case "iso_8859-4":
            case "iso_8859-4:1988":
            case "l4":
            case "latin4":
                return "ISO-8859-4";
            case "csisolatincyrillic":
            case "cyrillic":
            case "iso-8859-5":
            case "iso-ir-144":
            case "iso8859-5":
            case "iso88595":
            case "iso_8859-5":
            case "iso_8859-5:1988":
                return "ISO-8859-5";
            case "arabic":
            case "asmo-708":
            case "csiso88596e":
            case "csiso88596i":
            case "csisolatinarabic":
            case "ecma-114":
            case "iso-8859-6":
            case "iso-8859-6-e":
            case "iso-8859-6-i":
            case "iso-ir-127":
            case "iso8859-6":
            case "iso88596":
            case "iso_8859-6":
            case "iso_8859-6:1987":
                return "ISO-8859-6";
            case "csisolatingreek":
            case "ecma-118":
            case "elot_928":
            case "greek":
            case "greek8":
            case "iso-8859-7":
            case "iso-ir-126":
            case "iso8859-7":
            case "iso88597":
            case "iso_8859-7":
            case "iso_8859-7:1987":
            case "sun_eu_greek":
                return "ISO-8859-7";
            case "csiso88598e":
            case "csisolatinhebrew":
            case "hebrew":
            case "iso-8859-8":
            case "iso-8859-8-e":
            case "iso-ir-138":
            case "iso8859-8":
            case "iso88598":
            case "iso_8859-8":
            case "iso_8859-8:1988":
            case "visual":
                return "ISO-8859-8";
            case "csiso88598i":
            case "iso-8859-8-i":
            case "logical":
                return "ISO-8859-8-I";
            case "csisolatin6":
            case "iso-8859-10":
            case "iso-ir-157":
            case "iso8859-10":
            case "iso885910":
            case "l6":
            case "latin6":
                return "ISO-8859-10";
            case "iso-8859-13":
            case "iso8859-13":
            case "iso885913":
                return "ISO-8859-13";
            case "iso-8859-14":
            case "iso8859-14":
            case "iso885914":
                return "ISO-8859-14";
            case "csisolatin9":
            case "iso-8859-15":
            case "iso8859-15":
            case "iso885915":
            case "iso_8859-15":
            case "l9":
                return "ISO-8859-15";
            case "iso-8859-16":
                return "ISO-8859-16";
            case "cskoi8r":
            case "koi":
            case "koi8":
            case "koi8-r":
            case "koi8_r":
                return "KOI8-R";
            case "koi8-ru":
            case "koi8-u":
                return "KOI8-U";
            case "csmacintosh":
            case "mac":
            case "macintosh":
            case "x-mac-roman":
                return "macintosh";
            case "iso-8859-11":
            case "iso8859-11":
            case "iso885911":
            case "tis-620":
            case "windows-874":
                return "windows-874";
            case "cp1250":
            case "windows-1250":
            case "x-cp1250":
                return "windows-1250";
            case "cp1251":
            case "windows-1251":
            case "x-cp1251":
                return "windows-1251";
            case "ansi_x3.4-1968":
            case "ascii":
            case "cp1252":
            case "cp819":
            case "csisolatin1":
            case "ibm819":
            case "iso-8859-1":
            case "iso-ir-100":
            case "iso8859-1":
            case "iso88591":
            case "iso_8859-1":
            case "iso_8859-1:1987":
            case "l1":
            case "latin1":
            case "us-ascii":
            case "windows-1252":
            case "x-cp1252":
                return "windows-1252";
            case "cp1253":
            case "windows-1253":
            case "x-cp1253":
                return "windows-1253";
            case "cp1254":
            case "csisolatin5":
            case "iso-8859-9":
            case "iso-ir-148":
            case "iso8859-9":
            case "iso88599":
            case "iso_8859-9":
            case "iso_8859-9:1989":
            case "l5":
            case "latin5":
            case "windows-1254":
            case "x-cp1254":
                return "windows-1254";
            case "cp1255":
            case "windows-1255":
            case "x-cp1255":
                return "windows-1255";
            case "cp1256":
            case "windows-1256":
            case "x-cp1256":
                return "windows-1256";
            case "cp1257":
            case "windows-1257":
            case "x-cp1257":
                return "windows-1257";
            case "cp1258":
            case "windows-1258":
            case "x-cp1258":
                return "windows-1258";
            case "x-mac-cyrillic":
            case "x-mac-ukrainian":
                return "x-mac-cyrillic";
            case "chinese":
            case "csgb2312":
            case "csiso58gb231280":
            case "gb2312":
            case "gb_2312":
            case "gb_2312-80":
            case "gbk":
            case "iso-ir-58":
            case "x-gbk":
                return "GBK";
            case "gb18030":
                return "gb18030";
            case "big5":
            case "big5-hkscs":
            case "cn-big5":
            case "csbig5":
            case "x-x-big5":
                return "Big5";
            case "cseucpkdfmtjapanese":
            case "euc-jp":
            case "x-euc-jp":
                return "EUC-JP";
            case "csiso2022jp":
            case "iso-2022-jp":
                return "ISO-2022-JP";
            case "csshiftjis":
            case "ms932":
            case "ms_kanji":
            case "shift-jis":
            case "shift_jis":
            case "sjis":
            case "windows-31j":
            case "x-sjis":
                return "Shift_JIS";
            case "cseuckr":
            case "csksc56011987":
            case "euc-kr":
            case "iso-ir-149":
            case "korean":
            case "ks_c_5601-1987":
            case "ks_c_5601-1989":
            case "ksc5601":
            case "ksc_5601":
            case "windows-949":
                return "EUC-KR";
            case "csiso2022kr":
            case "hz-gb-2312":
            case "iso-2022-cn":
            case "iso-2022-cn-ext":
            case "iso-2022-kr":
            case "replacement":
                return "replacement";
            case "unicodefffe":
            case "utf-16be":
                return "UTF-16BE";
            case "csunicode":
            case "iso-10646-ucs-2":
            case "ucs-2":
            case "unicode":
            case "unicodefeff":
            case "utf-16":
            case "utf-16le":
                return "UTF-16LE";
            case "x-user-defined":
                return "x-user-defined";
            default:
                return "failure"
        }
    }
    _jA.exports = {
        getEncoding: u_Q
    }
});
var djA = E((n45, mjA) => {
    var {
        kState: cn,
        kError: nA0,
        kResult: vjA,
        kAborted: U41,
        kLastProgressEventFired: aA0
    } = iA0(), {
        ProgressEvent: m_Q
    } = kjA(), {
        getEncoding: bjA
    } = xjA(), {
        serializeAMimeType: d_Q,
        parseMIMEType: fjA
    } = qV(), {
        types: c_Q
    } = W1("node:util"), {
        StringDecoder: hjA
    } = W1("string_decoder"), {
        btoa: gjA
    } = W1("node:buffer"), l_Q = {
        enumerable: !0,
        writable: !1,
        configurable: !1
    };

    function p_Q(A, B, Q, Z) {
        if (A[cn] === "loading") throw new DOMException("Invalid state", "InvalidStateError");
        A[cn] = "loading", A[vjA] = null, A[nA0] = null;
        let G = B.stream().getReader(),
            F = [],
            I = G.read(),
            Y = !0;
        (async () => {
            while (!A[U41]) try {
                let {
                    done: W,
                    value: J
                } = await I;
                if (Y && !A[U41]) queueMicrotask(() => {
                    Fk("loadstart", A)
                });
                if (Y = !1, !W && c_Q.isUint8Array(J)) {
                    if (F.push(J), (A[aA0] === void 0 || Date.now() - A[aA0] >= 50) && !A[U41]) A[aA0] = Date.now(), queueMicrotask(() => {
                        Fk("progress", A)
                    });
                    I = G.read()
                } else if (W) {
                    queueMicrotask(() => {
                        A[cn] = "done";
                        try {
                            let X = i_Q(F, Q, B.type, Z);
                            if (A[U41]) return;
                            A[vjA] = X, Fk("load", A)
                        } catch (X) {
                            A[nA0] = X, Fk("error", A)
                        }
                        if (A[cn] !== "loading") Fk("loadend", A)
                    });
                    break
                }
            } catch (W) {
                if (A[U41]) return;
                queueMicrotask(() => {
                    if (A[cn] = "done", A[nA0] = W, Fk("error", A), A[cn] !== "loading") Fk("loadend", A)
                });
                break
            }
        })()
    }

    function Fk(A, B) {
        let Q = new m_Q(A, {
            bubbles: !1,
            cancelable: !1
        });
        B.dispatchEvent(Q)
    }

    function i_Q(A, B, Q, Z) {
        switch (B) {
            case "DataURL": {
                let D = "data:",
                    G = fjA(Q || "application/octet-stream");
                if (G !== "failure") D += d_Q(G);
                D += ";base64,";
                let F = new hjA("latin1");
                for (let I of A) D += gjA(F.write(I));
                return D += gjA(F.end()), D
            }
            case "Text": {
                let D = "failure";
                if (Z) D = bjA(Z);
                if (D === "failure" && Q) {
                    let G = fjA(Q);
                    if (G !== "failure") D = bjA(G.parameters.get("charset"))
                }
                if (D === "failure") D = "UTF-8";
                return n_Q(A, D)
            }
            case "ArrayBuffer":
                return ujA(A).buffer;
            case "BinaryString": {
                let D = "",
                    G = new hjA("latin1");
                for (let F of A) D += G.write(F);
                return D += G.end(), D
            }
        }
    }

    function n_Q(A, B) {
        let Q = ujA(A),
            Z = a_Q(Q),
            D = 0;
        if (Z !== null) B = Z, D = Z === "UTF-8" ? 3 : 2;
        let G = Q.slice(D);
        return new TextDecoder(B).decode(G)
    }

    function a_Q(A) {
        let [B, Q, Z] = A;
        if (B === 239 && Q === 187 && Z === 191) return "UTF-8";
        else if (B === 254 && Q === 255) return "UTF-16BE";
        else if (B === 255 && Q === 254) return "UTF-16LE";
        return null
    }

    function ujA(A) {
        let B = A.reduce((Z, D) => {
                return Z + D.byteLength
            }, 0),
            Q = 0;
        return A.reduce((Z, D) => {
            return Z.set(D, Q), Q += D.byteLength, Z
        }, new Uint8Array(B))
    }
    mjA.exports = {
        staticPropertyDescriptors: l_Q,
        readOperation: p_Q,
        fireAProgressEvent: Fk
    }
});
var ijA = E((a45, pjA) => {
    var {
        staticPropertyDescriptors: ln,
        readOperation: nU1,
        fireAProgressEvent: cjA
    } = djA(), {
        kState: Qg,
        kError: ljA,
        kResult: aU1,
        kEvents: U5,
        kAborted: s_Q
    } = iA0(), {
        webidl: F3
    } = LY(), {
        kEnumerableProperty: MV
    } = e4();
    class c5 extends EventTarget {
        constructor() {
            super();
            this[Qg] = "empty", this[aU1] = null, this[ljA] = null, this[U5] = {
                loadend: null,
                error: null,
                abort: null,
                load: null,
                progress: null,
                loadstart: null
            }
        }
        readAsArrayBuffer(A) {
            F3.brandCheck(this, c5), F3.argumentLengthCheck(arguments, 1, "FileReader.readAsArrayBuffer"), A = F3.converters.Blob(A, {
                strict: !1
            }), nU1(this, A, "ArrayBuffer")
        }
        readAsBinaryString(A) {
            F3.brandCheck(this, c5), F3.argumentLengthCheck(arguments, 1, "FileReader.readAsBinaryString"), A = F3.converters.Blob(A, {
                strict: !1
            }), nU1(this, A, "BinaryString")
        }
        readAsText(A, B = void 0) {
            if (F3.brandCheck(this, c5), F3.argumentLengthCheck(arguments, 1, "FileReader.readAsText"), A = F3.converters.Blob(A, {
                    strict: !1
                }), B !== void 0) B = F3.converters.DOMString(B, "FileReader.readAsText", "encoding");
            nU1(this, A, "Text", B)
        }
        readAsDataURL(A) {
            F3.brandCheck(this, c5), F3.argumentLengthCheck(arguments, 1, "FileReader.readAsDataURL"), A = F3.converters.Blob(A, {
                strict: !1
            }), nU1(this, A, "DataURL")
        }
        abort() {
            if (this[Qg] === "empty" || this[Qg] === "done") {
                this[aU1] = null;
                return
            }
            if (this[Qg] === "loading") this[Qg] = "done", this[aU1] = null;
            if (this[s_Q] = !0, cjA("abort", this), this[Qg] !== "loading") cjA("loadend", this)
        }
        get readyState() {
            switch (F3.brandCheck(this, c5), this[Qg]) {
                case "empty":
                    return this.EMPTY;
                case "loading":
                    return this.LOADING;
                case "done":
                    return this.DONE
            }
        }
        get result() {
            return F3.brandCheck(this, c5), this[aU1]
        }
        get error() {
            return F3.brandCheck(this, c5), this[ljA]
        }
        get onloadend() {
            return F3.brandCheck(this, c5), this[U5].loadend
        }
        set onloadend(A) {
            if (F3.brandCheck(this, c5), this[U5].loadend) this.removeEventListener("loadend", this[U5].loadend);
            if (typeof A === "function") this[U5].loadend = A, this.addEventListener("loadend", A);
            else this[U5].loadend = null
        }
        get onerror() {
            return F3.brandCheck(this, c5), this[U5].error
        }
        set onerror(A) {
            if (F3.brandCheck(this, c5), this[U5].error) this.removeEventListener("error", this[U5].error);
            if (typeof A === "function") this[U5].error = A, this.addEventListener("error", A);
            else this[U5].error = null
        }
        get onloadstart() {
            return F3.brandCheck(this, c5), this[U5].loadstart
        }
        set onloadstart(A) {
            if (F3.brandCheck(this, c5), this[U5].loadstart) this.removeEventListener("loadstart", this[U5].loadstart);
            if (typeof A === "function") this[U5].loadstart = A, this.addEventListener("loadstart", A);
            else this[U5].loadstart = null
        }
        get onprogress() {
            return F3.brandCheck(this, c5), this[U5].progress
        }
        set onprogress(A) {
            if (F3.brandCheck(this, c5), this[U5].progress) this.removeEventListener("progress", this[U5].progress);
            if (typeof A === "function") this[U5].progress = A, this.addEventListener("progress", A);
            else this[U5].progress = null
        }
        get onload() {
            return F3.brandCheck(this, c5), this[U5].load
        }
        set onload(A) {
            if (F3.brandCheck(this, c5), this[U5].load) this.removeEventListener("load", this[U5].load);
            if (typeof A === "function") this[U5].load = A, this.addEventListener("load", A);
            else this[U5].load = null
        }
        get onabort() {
            return F3.brandCheck(this, c5), this[U5].abort
        }
        set onabort(A) {
            if (F3.brandCheck(this, c5), this[U5].abort) this.removeEventListener("abort", this[U5].abort);
            if (typeof A === "function") this[U5].abort = A, this.addEventListener("abort", A);
            else this[U5].abort = null
        }
    }
    c5.EMPTY = c5.prototype.EMPTY = 0;
    c5.LOADING = c5.prototype.LOADING = 1;
    c5.DONE = c5.prototype.DONE = 2;
    Object.defineProperties(c5.prototype, {
        EMPTY: ln,
        LOADING: ln,
        DONE: ln,
        readAsArrayBuffer: MV,
        readAsBinaryString: MV,
        readAsText: MV,
        readAsDataURL: MV,
        abort: MV,
        readyState: MV,
        result: MV,
        error: MV,
        onloadstart: MV,
        onprogress: MV,
        onload: MV,
        onabort: MV,
        onerror: MV,
        onloadend: MV,
        [Symbol.toStringTag]: {
            value: "FileReader",
            writable: !1,
            enumerable: !1,
            configurable: !0
        }
    });
    Object.defineProperties(c5, {
        EMPTY: ln,
        LOADING: ln,
        DONE: ln
    });
    pjA.exports = {
        FileReader: c5
    }
});
var sU1 = E((s45, njA) => {
    njA.exports = {
        kConstruct: XZ().kConstruct
    }
});
var rjA = E((r45, sjA) => {
    var r_Q = W1("node:assert"),
        {
            URLSerializer: ajA
        } = qV(),
        {
            isValidHeaderName: o_Q
        } = tK();

    function t_Q(A, B, Q = !1) {
        let Z = ajA(A, Q),
            D = ajA(B, Q);
        return Z === D
    }

    function e_Q(A) {
        r_Q(A !== null);
        let B = [];
        for (let Q of A.split(","))
            if (Q = Q.trim(), o_Q(Q)) B.push(Q);
        return B
    }
    sjA.exports = {
        urlEquals: t_Q,
        getFieldValues: e_Q
    }
});
var ejA = E((o45, tjA) => {
    var {
        kConstruct: AxQ
    } = sU1(), {
        urlEquals: BxQ,
        getFieldValues: sA0
    } = rjA(), {
        kEnumerableProperty: Zg,
        isDisturbed: QxQ
    } = e4(), {
        webidl: g9
    } = LY(), {
        Response: ZxQ,
        cloneResponse: DxQ,
        fromInnerResponse: GxQ
    } = C41(), {
        Request: ZT,
        fromInnerRequest: FxQ
    } = dn(), {
        kState: Tw
    } = ay(), {
        fetching: IxQ
    } = z41(), {
        urlIsHttpHttpsScheme: rU1,
        createDeferredPromise: pn,
        readAllBytes: YxQ
    } = tK(), rA0 = W1("node:assert");
    class eN {
        #A;
        constructor() {
            if (arguments[0] !== AxQ) g9.illegalConstructor();
            g9.util.markAsUncloneable(this), this.#A = arguments[1]
        }
        async match(A, B = {}) {
            g9.brandCheck(this, eN);
            let Q = "Cache.match";
            g9.argumentLengthCheck(arguments, 1, Q), A = g9.converters.RequestInfo(A, Q, "request"), B = g9.converters.CacheQueryOptions(B, Q, "options");
            let Z = this.#D(A, B, 1);
            if (Z.length === 0) return;
            return Z[0]
        }
        async matchAll(A = void 0, B = {}) {
            g9.brandCheck(this, eN);
            let Q = "Cache.matchAll";
            if (A !== void 0) A = g9.converters.RequestInfo(A, Q, "request");
            return B = g9.converters.CacheQueryOptions(B, Q, "options"), this.#D(A, B)
        }
        async add(A) {
            g9.brandCheck(this, eN);
            let B = "Cache.add";
            g9.argumentLengthCheck(arguments, 1, B), A = g9.converters.RequestInfo(A, B, "request");
            let Q = [A];
            return await this.addAll(Q)
        }
        async addAll(A) {
            g9.brandCheck(this, eN);
            let B = "Cache.addAll";
            g9.argumentLengthCheck(arguments, 1, B);
            let Q = [],
                Z = [];
            for (let X of A) {
                if (X === void 0) throw g9.errors.conversionFailed({
                    prefix: B,
                    argument: "Argument 1",
                    types: ["undefined is not allowed"]
                });
                if (X = g9.converters.RequestInfo(X), typeof X === "string") continue;
                let V = X[Tw];
                if (!rU1(V.url) || V.method !== "GET") throw g9.errors.exception({
                    header: B,
                    message: "Expected http/s scheme when method is not GET."
                })
            }
            let D = [];
            for (let X of A) {
                let V = new ZT(X)[Tw];
                if (!rU1(V.url)) throw g9.errors.exception({
                    header: B,
                    message: "Expected http/s scheme."
                });
                V.initiator = "fetch", V.destination = "subresource", Z.push(V);
                let K = pn();
                D.push(IxQ({
                    request: V,
                    processResponse(C) {
                        if (C.type === "error" || C.status === 206 || C.status < 200 || C.status > 299) K.reject(g9.errors.exception({
                            header: "Cache.addAll",
                            message: "Received an invalid status code or the request failed."
                        }));
                        else if (C.headersList.contains("vary")) {
                            let H = sA0(C.headersList.get("vary"));
                            for (let z of H)
                                if (z === "*") {
                                    K.reject(g9.errors.exception({
                                        header: "Cache.addAll",
                                        message: "invalid vary field value"
                                    }));
                                    for (let $ of D) $.abort();
                                    return
                                }
                        }
                    },
                    processResponseEndOfBody(C) {
                        if (C.aborted) {
                            K.reject(new DOMException("aborted", "AbortError"));
                            return
                        }
                        K.resolve(C)
                    }
                })), Q.push(K.promise)
            }
            let F = await Promise.all(Q),
                I = [],
                Y = 0;
            for (let X of F) {
                let V = {
                    type: "put",
                    request: Z[Y],
                    response: X
                };
                I.push(V), Y++
            }
            let W = pn(),
                J = null;
            try {
                this.#B(I)
            } catch (X) {
                J = X
            }
            return queueMicrotask(() => {
                if (J === null) W.resolve(void 0);
                else W.reject(J)
            }), W.promise
        }
        async put(A, B) {
            g9.brandCheck(this, eN);
            let Q = "Cache.put";
            g9.argumentLengthCheck(arguments, 2, Q), A = g9.converters.RequestInfo(A, Q, "request"), B = g9.converters.Response(B, Q, "response");
            let Z = null;
            if (A instanceof ZT) Z = A[Tw];
            else Z = new ZT(A)[Tw];
            if (!rU1(Z.url) || Z.method !== "GET") throw g9.errors.exception({
                header: Q,
                message: "Expected an http/s scheme when method is not GET"
            });
            let D = B[Tw];
            if (D.status === 206) throw g9.errors.exception({
                header: Q,
                message: "Got 206 status"
            });
            if (D.headersList.contains("vary")) {
                let V = sA0(D.headersList.get("vary"));
                for (let K of V)
                    if (K === "*") throw g9.errors.exception({
                        header: Q,
                        message: "Got * vary field value"
                    })
            }
            if (D.body && (QxQ(D.body.stream) || D.body.stream.locked)) throw g9.errors.exception({
                header: Q,
                message: "Response body is locked or disturbed"
            });
            let G = DxQ(D),
                F = pn();
            if (D.body != null) {
                let K = D.body.stream.getReader();
                YxQ(K).then(F.resolve, F.reject)
            } else F.resolve(void 0);
            let I = [],
                Y = {
                    type: "put",
                    request: Z,
                    response: G
                };
            I.push(Y);
            let W = await F.promise;
            if (G.body != null) G.body.source = W;
            let J = pn(),
                X = null;
            try {
                this.#B(I)
            } catch (V) {
                X = V
            }
            return queueMicrotask(() => {
                if (X === null) J.resolve();
                else J.reject(X)
            }), J.promise
        }
        async delete(A, B = {}) {
            g9.brandCheck(this, eN);
            let Q = "Cache.delete";
            g9.argumentLengthCheck(arguments, 1, Q), A = g9.converters.RequestInfo(A, Q, "request"), B = g9.converters.CacheQueryOptions(B, Q, "options");
            let Z = null;
            if (A instanceof ZT) {
                if (Z = A[Tw], Z.method !== "GET" && !B.ignoreMethod) return !1
            } else rA0(typeof A === "string"), Z = new ZT(A)[Tw];
            let D = [],
                G = {
                    type: "delete",
                    request: Z,
                    options: B
                };
            D.push(G);
            let F = pn(),
                I = null,
                Y;
            try {
                Y = this.#B(D)
            } catch (W) {
                I = W
            }
            return queueMicrotask(() => {
                if (I === null) F.resolve(!!Y?.length);
                else F.reject(I)
            }), F.promise
        }
        async keys(A = void 0, B = {}) {
            g9.brandCheck(this, eN);
            let Q = "Cache.keys";
            if (A !== void 0) A = g9.converters.RequestInfo(A, Q, "request");
            B = g9.converters.CacheQueryOptions(B, Q, "options");
            let Z = null;
            if (A !== void 0) {
                if (A instanceof ZT) {
                    if (Z = A[Tw], Z.method !== "GET" && !B.ignoreMethod) return []
                } else if (typeof A === "string") Z = new ZT(A)[Tw]
            }
            let D = pn(),
                G = [];
            if (A === void 0)
                for (let F of this.#A) G.push(F[0]);
            else {
                let F = this.#Q(Z, B);
                for (let I of F) G.push(I[0])
            }
            return queueMicrotask(() => {
                let F = [];
                for (let I of G) {
                    let Y = FxQ(I, new AbortController().signal, "immutable");
                    F.push(Y)
                }
                D.resolve(Object.freeze(F))
            }), D.promise
        }
        #B(A) {
            let B = this.#A,
                Q = [...B],
                Z = [],
                D = [];
            try {
                for (let G of A) {
                    if (G.type !== "delete" && G.type !== "put") throw g9.errors.exception({
                        header: "Cache.#batchCacheOperations",
                        message: 'operation type does not match "delete" or "put"'
                    });
                    if (G.type === "delete" && G.response != null) throw g9.errors.exception({
                        header: "Cache.#batchCacheOperations",
                        message: "delete operation should not have an associated response"
                    });
                    if (this.#Q(G.request, G.options, Z).length) throw new DOMException("???", "InvalidStateError");
                    let F;
                    if (G.type === "delete") {
                        if (F = this.#Q(G.request, G.options), F.length === 0) return [];
                        for (let I of F) {
                            let Y = B.indexOf(I);
                            rA0(Y !== -1), B.splice(Y, 1)
                        }
                    } else if (G.type === "put") {
                        if (G.response == null) throw g9.errors.exception({
                            header: "Cache.#batchCacheOperations",
                            message: "put operation should have an associated response"
                        });
                        let I = G.request;
                        if (!rU1(I.url)) throw g9.errors.exception({
                            header: "Cache.#batchCacheOperations",
                            message: "expected http or https scheme"
                        });
                        if (I.method !== "GET") throw g9.errors.exception({
                            header: "Cache.#batchCacheOperations",
                            message: "not get method"
                        });
                        if (G.options != null) throw g9.errors.exception({
                            header: "Cache.#batchCacheOperations",
                            message: "options must not be defined"
                        });
                        F = this.#Q(G.request);
                        for (let Y of F) {
                            let W = B.indexOf(Y);
                            rA0(W !== -1), B.splice(W, 1)
                        }
                        B.push([G.request, G.response]), Z.push([G.request, G.response])
                    }
                    D.push([G.request, G.response])
                }
                return D
            } catch (G) {
                throw this.#A.length = 0, this.#A = Q, G
            }
        }
        #Q(A, B, Q) {
            let Z = [],
                D = Q ?? this.#A;
            for (let G of D) {
                let [F, I] = G;
                if (this.#Z(A, F, I, B)) Z.push(G)
            }
            return Z
        }
        #Z(A, B, Q = null, Z) {
            let D = new URL(A.url),
                G = new URL(B.url);
            if (Z?.ignoreSearch) G.search = "", D.search = "";
            if (!BxQ(D, G, !0)) return !1;
            if (Q == null || Z?.ignoreVary || !Q.headersList.contains("vary")) return !0;
            let F = sA0(Q.headersList.get("vary"));
            for (let I of F) {
                if (I === "*") return !1;
                let Y = B.headersList.get(I),
                    W = A.headersList.get(I);
                if (Y !== W) return !1
            }
            return !0
        }
        #D(A, B, Q = 1 / 0) {
            let Z = null;
            if (A !== void 0) {
                if (A instanceof ZT) {
                    if (Z = A[Tw], Z.method !== "GET" && !B.ignoreMethod) return []
                } else if (typeof A === "string") Z = new ZT(A)[Tw]
            }
            let D = [];
            if (A === void 0)
                for (let F of this.#A) D.push(F[1]);
            else {
                let F = this.#Q(Z, B);
                for (let I of F) D.push(I[1])
            }
            let G = [];
            for (let F of D) {
                let I = GxQ(F, "immutable");
                if (G.push(I.clone()), G.length >= Q) break
            }
            return Object.freeze(G)
        }
    }
    Object.defineProperties(eN.prototype, {
        [Symbol.toStringTag]: {
            value: "Cache",
            configurable: !0
        },
        match: Zg,
        matchAll: Zg,
        add: Zg,
        addAll: Zg,
        put: Zg,
        delete: Zg,
        keys: Zg
    });
    var ojA = [{
        key: "ignoreSearch",
        converter: g9.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "ignoreMethod",
        converter: g9.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "ignoreVary",
        converter: g9.converters.boolean,
        defaultValue: () => !1
    }];
    g9.converters.CacheQueryOptions = g9.dictionaryConverter(ojA);
    g9.converters.MultiCacheQueryOptions = g9.dictionaryConverter([...ojA, {
        key: "cacheName",
        converter: g9.converters.DOMString
    }]);
    g9.converters.Response = g9.interfaceConverter(ZxQ);
    g9.converters["sequence<RequestInfo>"] = g9.sequenceConverter(g9.converters.RequestInfo);
    tjA.exports = {
        Cache: eN
    }
});
var ByA = E((t45, AyA) => {
    var {
        kConstruct: w41
    } = sU1(), {
        Cache: oU1
    } = ejA(), {
        webidl: nW
    } = LY(), {
        kEnumerableProperty: $41
    } = e4();
    class Ik {
        #A = new Map;
        constructor() {
            if (arguments[0] !== w41) nW.illegalConstructor();
            nW.util.markAsUncloneable(this)
        }
        async match(A, B = {}) {
            if (nW.brandCheck(this, Ik), nW.argumentLengthCheck(arguments, 1, "CacheStorage.match"), A = nW.converters.RequestInfo(A), B = nW.converters.MultiCacheQueryOptions(B), B.cacheName != null) {
                if (this.#A.has(B.cacheName)) {
                    let Q = this.#A.get(B.cacheName);
                    return await new oU1(w41, Q).match(A, B)
                }
            } else
                for (let Q of this.#A.values()) {
                    let D = await new oU1(w41, Q).match(A, B);
                    if (D !== void 0) return D
                }
        }
        async has(A) {
            nW.brandCheck(this, Ik);
            let B = "CacheStorage.has";
            return nW.argumentLengthCheck(arguments, 1, B), A = nW.converters.DOMString(A, B, "cacheName"), this.#A.has(A)
        }
        async open(A) {
            nW.brandCheck(this, Ik);
            let B = "CacheStorage.open";
            if (nW.argumentLengthCheck(arguments, 1, B), A = nW.converters.DOMString(A, B, "cacheName"), this.#A.has(A)) {
                let Z = this.#A.get(A);
                return new oU1(w41, Z)
            }
            let Q = [];
            return this.#A.set(A, Q), new oU1(w41, Q)
        }
        async delete(A) {
            nW.brandCheck(this, Ik);
            let B = "CacheStorage.delete";
            return nW.argumentLengthCheck(arguments, 1, B), A = nW.converters.DOMString(A, B, "cacheName"), this.#A.delete(A)
        }
        async keys() {
            return nW.brandCheck(this, Ik), [...this.#A.keys()]
        }
    }
    Object.defineProperties(Ik.prototype, {
        [Symbol.toStringTag]: {
            value: "CacheStorage",
            configurable: !0
        },
        match: $41,
        has: $41,
        open: $41,
        delete: $41,
        keys: $41
    });
    AyA.exports = {
        CacheStorage: Ik
    }
});
var ZyA = E((e45, QyA) => {
    QyA.exports = {
        maxAttributeValueSize: 1024,
        maxNameValuePairSize: 4096
    }
});
var oA0 = E((A65, YyA) => {
    function WxQ(A) {
        for (let B = 0; B < A.length; ++B) {
            let Q = A.charCodeAt(B);
            if (Q >= 0 && Q <= 8 || Q >= 10 && Q <= 31 || Q === 127) return !0
        }
        return !1
    }

    function DyA(A) {
        for (let B = 0; B < A.length; ++B) {
            let Q = A.charCodeAt(B);
            if (Q < 33 || Q > 126 || Q === 34 || Q === 40 || Q === 41 || Q === 60 || Q === 62 || Q === 64 || Q === 44 || Q === 59 || Q === 58 || Q === 92 || Q === 47 || Q === 91 || Q === 93 || Q === 63 || Q === 61 || Q === 123 || Q === 125) throw new Error("Invalid cookie name")
        }
    }

    function GyA(A) {
        let B = A.length,
            Q = 0;
        if (A[0] === '"') {
            if (B === 1 || A[B - 1] !== '"') throw new Error("Invalid cookie value");
            --B, ++Q
        }
        while (Q < B) {
            let Z = A.charCodeAt(Q++);
            if (Z < 33 || Z > 126 || Z === 34 || Z === 44 || Z === 59 || Z === 92) throw new Error("Invalid cookie value")
        }
    }

    function FyA(A) {
        for (let B = 0; B < A.length; ++B) {
            let Q = A.charCodeAt(B);
            if (Q < 32 || Q === 127 || Q === 59) throw new Error("Invalid cookie path")
        }
    }

    function JxQ(A) {
        if (A.startsWith("-") || A.endsWith(".") || A.endsWith("-")) throw new Error("Invalid cookie domain")
    }
    var XxQ = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        VxQ = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        tU1 = Array(61).fill(0).map((A, B) => B.toString().padStart(2, "0"));

    function IyA(A) {
        if (typeof A === "number") A = new Date(A);
        return `${XxQ[A.getUTCDay()]}, ${tU1[A.getUTCDate()]} ${VxQ[A.getUTCMonth()]} ${A.getUTCFullYear()} ${tU1[A.getUTCHours()]}:${tU1[A.getUTCMinutes()]}:${tU1[A.getUTCSeconds()]} GMT`
    }

    function KxQ(A) {
        if (A < 0) throw new Error("Invalid cookie max-age")
    }

    function CxQ(A) {
        if (A.name.length === 0) return null;
        DyA(A.name), GyA(A.value);
        let B = [`${A.name}=${A.value}`];
        if (A.name.startsWith("__Secure-")) A.secure = !0;
        if (A.name.startsWith("__Host-")) A.secure = !0, A.domain = null, A.path = "/";
        if (A.secure) B.push("Secure");
        if (A.httpOnly) B.push("HttpOnly");
        if (typeof A.maxAge === "number") KxQ(A.maxAge), B.push(`Max-Age=${A.maxAge}`);
        if (A.domain) JxQ(A.domain), B.push(`Domain=${A.domain}`);
        if (A.path) FyA(A.path), B.push(`Path=${A.path}`);
        if (A.expires && A.expires.toString() !== "Invalid Date") B.push(`Expires=${IyA(A.expires)}`);
        if (A.sameSite) B.push(`SameSite=${A.sameSite}`);
        for (let Q of A.unparsed) {
            if (!Q.includes("=")) throw new Error("Invalid unparsed");
            let [Z, ...D] = Q.split("=");
            B.push(`${Z.trim()}=${D.join("=")}`)
        }
        return B.join("; ")
    }
    YyA.exports = {
        isCTLExcludingHtab: WxQ,
        validateCookieName: DyA,
        validateCookiePath: FyA,
        validateCookieValue: GyA,
        toIMFDate: IyA,
        stringify: CxQ
    }
});
var JyA = E((B65, WyA) => {
    var {
        maxNameValuePairSize: HxQ,
        maxAttributeValueSize: zxQ
    } = ZyA(), {
        isCTLExcludingHtab: ExQ
    } = oA0(), {
        collectASequenceOfCodePointsFast: eU1
    } = qV(), UxQ = W1("node:assert");

    function wxQ(A) {
        if (ExQ(A)) return null;
        let B = "",
            Q = "",
            Z = "",
            D = "";
        if (A.includes(";")) {
            let G = {
                position: 0
            };
            B = eU1(";", A, G), Q = A.slice(G.position)
        } else B = A;
        if (!B.includes("=")) D = B;
        else {
            let G = {
                position: 0
            };
            Z = eU1("=", B, G), D = B.slice(G.position + 1)
        }
        if (Z = Z.trim(), D = D.trim(), Z.length + D.length > HxQ) return null;
        return {
            name: Z,
            value: D,
            ...nn(Q)
        }
    }

    function nn(A, B = {}) {
        if (A.length === 0) return B;
        UxQ(A[0] === ";"), A = A.slice(1);
        let Q = "";
        if (A.includes(";")) Q = eU1(";", A, {
            position: 0
        }), A = A.slice(Q.length);
        else Q = A, A = "";
        let Z = "",
            D = "";
        if (Q.includes("=")) {
            let F = {
                position: 0
            };
            Z = eU1("=", Q, F), D = Q.slice(F.position + 1)
        } else Z = Q;
        if (Z = Z.trim(), D = D.trim(), D.length > zxQ) return nn(A, B);
        let G = Z.toLowerCase();
        if (G === "expires") {
            let F = new Date(D);
            B.expires = F
        } else if (G === "max-age") {
            let F = D.charCodeAt(0);
            if ((F < 48 || F > 57) && D[0] !== "-") return nn(A, B);
            if (!/^\d+$/.test(D)) return nn(A, B);
            let I = Number(D);
            B.maxAge = I
        } else if (G === "domain") {
            let F = D;
            if (F[0] === ".") F = F.slice(1);
            F = F.toLowerCase(), B.domain = F
        } else if (G === "path") {
            let F = "";
            if (D.length === 0 || D[0] !== "/") F = "/";
            else F = D;
            B.path = F
        } else if (G === "secure") B.secure = !0;
        else if (G === "httponly") B.httpOnly = !0;
        else if (G === "samesite") {
            let F = "Default",
                I = D.toLowerCase();
            if (I.includes("none")) F = "None";
            if (I.includes("strict")) F = "Strict";
            if (I.includes("lax")) F = "Lax";
            B.sameSite = F
        } else B.unparsed ??= [], B.unparsed.push(`${Z}=${D}`);
        return nn(A, B)
    }
    WyA.exports = {
        parseSetCookie: wxQ,
        parseUnparsedAttributes: nn
    }
});
var KyA = E((Q65, VyA) => {
    var {
        parseSetCookie: $xQ
    } = JyA(), {
        stringify: qxQ
    } = oA0(), {
        webidl: k6
    } = LY(), {
        Headers: Aw1
    } = eh();

    function NxQ(A) {
        k6.argumentLengthCheck(arguments, 1, "getCookies"), k6.brandCheck(A, Aw1, {
            strict: !1
        });
        let B = A.get("cookie"),
            Q = {};
        if (!B) return Q;
        for (let Z of B.split(";")) {
            let [D, ...G] = Z.split("=");
            Q[D.trim()] = G.join("=")
        }
        return Q
    }

    function LxQ(A, B, Q) {
        k6.brandCheck(A, Aw1, {
            strict: !1
        });
        let Z = "deleteCookie";
        k6.argumentLengthCheck(arguments, 2, Z), B = k6.converters.DOMString(B, Z, "name"), Q = k6.converters.DeleteCookieAttributes(Q), XyA(A, {
            name: B,
            value: "",
            expires: new Date(0),
            ...Q
        })
    }

    function MxQ(A) {
        k6.argumentLengthCheck(arguments, 1, "getSetCookies"), k6.brandCheck(A, Aw1, {
            strict: !1
        });
        let B = A.getSetCookie();
        if (!B) return [];
        return B.map((Q) => $xQ(Q))
    }

    function XyA(A, B) {
        k6.argumentLengthCheck(arguments, 2, "setCookie"), k6.brandCheck(A, Aw1, {
            strict: !1
        }), B = k6.converters.Cookie(B);
        let Q = qxQ(B);
        if (Q) A.append("Set-Cookie", Q)
    }
    k6.converters.DeleteCookieAttributes = k6.dictionaryConverter([{
        converter: k6.nullableConverter(k6.converters.DOMString),
        key: "path",
        defaultValue: () => null
    }, {
        converter: k6.nullableConverter(k6.converters.DOMString),
        key: "domain",
        defaultValue: () => null
    }]);
    k6.converters.Cookie = k6.dictionaryConverter([{
        converter: k6.converters.DOMString,
        key: "name"
    }, {
        converter: k6.converters.DOMString,
        key: "value"
    }, {
        converter: k6.nullableConverter((A) => {
            if (typeof A === "number") return k6.converters["unsigned long long"](A);
            return new Date(A)
        }),
        key: "expires",
        defaultValue: () => null
    }, {
        converter: k6.nullableConverter(k6.converters["long long"]),
        key: "maxAge",
        defaultValue: () => null
    }, {
        converter: k6.nullableConverter(k6.converters.DOMString),
        key: "domain",
        defaultValue: () => null
    }, {
        converter: k6.nullableConverter(k6.converters.DOMString),
        key: "path",
        defaultValue: () => null
    }, {
        converter: k6.nullableConverter(k6.converters.boolean),
        key: "secure",
        defaultValue: () => null
    }, {
        converter: k6.nullableConverter(k6.converters.boolean),
        key: "httpOnly",
        defaultValue: () => null
    }, {
        converter: k6.converters.USVString,
        key: "sameSite",
        allowedValues: ["Strict", "Lax", "None"]
    }, {
        converter: k6.sequenceConverter(k6.converters.DOMString),
        key: "unparsed",
        defaultValue: () => new Array(0)
    }]);
    VyA.exports = {
        getCookies: NxQ,
        deleteCookie: LxQ,
        getSetCookies: MxQ,
        setCookie: XyA
    }
});
var sn = E((Z65, HyA) => {
    var {
        webidl: b9
    } = LY(), {
        kEnumerableProperty: RV
    } = e4(), {
        kConstruct: CyA
    } = XZ(), {
        MessagePort: RxQ
    } = W1("node:worker_threads");
    class GC extends Event {
        #A;
        constructor(A, B = {}) {
            if (A === CyA) {
                super(arguments[1], arguments[2]);
                b9.util.markAsUncloneable(this);
                return
            }
            let Q = "MessageEvent constructor";
            b9.argumentLengthCheck(arguments, 1, Q), A = b9.converters.DOMString(A, Q, "type"), B = b9.converters.MessageEventInit(B, Q, "eventInitDict");
            super(A, B);
            this.#A = B, b9.util.markAsUncloneable(this)
        }
        get data() {
            return b9.brandCheck(this, GC), this.#A.data
        }
        get origin() {
            return b9.brandCheck(this, GC), this.#A.origin
        }
        get lastEventId() {
            return b9.brandCheck(this, GC), this.#A.lastEventId
        }
        get source() {
            return b9.brandCheck(this, GC), this.#A.source
        }
        get ports() {
            if (b9.brandCheck(this, GC), !Object.isFrozen(this.#A.ports)) Object.freeze(this.#A.ports);
            return this.#A.ports
        }
        initMessageEvent(A, B = !1, Q = !1, Z = null, D = "", G = "", F = null, I = []) {
            return b9.brandCheck(this, GC), b9.argumentLengthCheck(arguments, 1, "MessageEvent.initMessageEvent"), new GC(A, {
                bubbles: B,
                cancelable: Q,
                data: Z,
                origin: D,
                lastEventId: G,
                source: F,
                ports: I
            })
        }
        static createFastMessageEvent(A, B) {
            let Q = new GC(CyA, A, B);
            return Q.#A = B, Q.#A.data ??= null, Q.#A.origin ??= "", Q.#A.lastEventId ??= "", Q.#A.source ??= null, Q.#A.ports ??= [], Q
        }
    }
    var {
        createFastMessageEvent: OxQ
    } = GC;
    delete GC.createFastMessageEvent;
    class an extends Event {
        #A;
        constructor(A, B = {}) {
            b9.argumentLengthCheck(arguments, 1, "CloseEvent constructor"), A = b9.converters.DOMString(A, "CloseEvent constructor", "type"), B = b9.converters.CloseEventInit(B);
            super(A, B);
            this.#A = B, b9.util.markAsUncloneable(this)
        }
        get wasClean() {
            return b9.brandCheck(this, an), this.#A.wasClean
        }
        get code() {
            return b9.brandCheck(this, an), this.#A.code
        }
        get reason() {
            return b9.brandCheck(this, an), this.#A.reason
        }
    }
    class Yk extends Event {
        #A;
        constructor(A, B) {
            b9.argumentLengthCheck(arguments, 1, "ErrorEvent constructor");
            super(A, B);
            b9.util.markAsUncloneable(this), A = b9.converters.DOMString(A, "ErrorEvent constructor", "type"), B = b9.converters.ErrorEventInit(B ?? {}), this.#A = B
        }
        get message() {
            return b9.brandCheck(this, Yk), this.#A.message
        }
        get filename() {
            return b9.brandCheck(this, Yk), this.#A.filename
        }
        get lineno() {
            return b9.brandCheck(this, Yk), this.#A.lineno
        }
        get colno() {
            return b9.brandCheck(this, Yk), this.#A.colno
        }
        get error() {
            return b9.brandCheck(this, Yk), this.#A.error
        }
    }
    Object.defineProperties(GC.prototype, {
        [Symbol.toStringTag]: {
            value: "MessageEvent",
            configurable: !0
        },
        data: RV,
        origin: RV,
        lastEventId: RV,
        source: RV,
        ports: RV,
        initMessageEvent: RV
    });
    Object.defineProperties(an.prototype, {
        [Symbol.toStringTag]: {
            value: "CloseEvent",
            configurable: !0
        },
        reason: RV,
        code: RV,
        wasClean: RV
    });
    Object.defineProperties(Yk.prototype, {
        [Symbol.toStringTag]: {
            value: "ErrorEvent",
            configurable: !0
        },
        message: RV,
        filename: RV,
        lineno: RV,
        colno: RV,
        error: RV
    });
    b9.converters.MessagePort = b9.interfaceConverter(RxQ);
    b9.converters["sequence<MessagePort>"] = b9.sequenceConverter(b9.converters.MessagePort);
    var tA0 = [{
        key: "bubbles",
        converter: b9.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "cancelable",
        converter: b9.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "composed",
        converter: b9.converters.boolean,
        defaultValue: () => !1
    }];
    b9.converters.MessageEventInit = b9.dictionaryConverter([...tA0, {
        key: "data",
        converter: b9.converters.any,
        defaultValue: () => null
    }, {
        key: "origin",
        converter: b9.converters.USVString,
        defaultValue: () => ""
    }, {
        key: "lastEventId",
        converter: b9.converters.DOMString,
        defaultValue: () => ""
    }, {
        key: "source",
        converter: b9.nullableConverter(b9.converters.MessagePort),
        defaultValue: () => null
    }, {
        key: "ports",
        converter: b9.converters["sequence<MessagePort>"],
        defaultValue: () => new Array(0)
    }]);
    b9.converters.CloseEventInit = b9.dictionaryConverter([...tA0, {
        key: "wasClean",
        converter: b9.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "code",
        converter: b9.converters["unsigned short"],
        defaultValue: () => 0
    }, {
        key: "reason",
        converter: b9.converters.USVString,
        defaultValue: () => ""
    }]);
    b9.converters.ErrorEventInit = b9.dictionaryConverter([...tA0, {
        key: "message",
        converter: b9.converters.DOMString,
        defaultValue: () => ""
    }, {
        key: "filename",
        converter: b9.converters.USVString,
        defaultValue: () => ""
    }, {
        key: "lineno",
        converter: b9.converters["unsigned long"],
        defaultValue: () => 0
    }, {
        key: "colno",
        converter: b9.converters["unsigned long"],
        defaultValue: () => 0
    }, {
        key: "error",
        converter: b9.converters.any
    }]);
    HyA.exports = {
        MessageEvent: GC,
        CloseEvent: an,
        ErrorEvent: Yk,
        createFastMessageEvent: OxQ
    }
});
var Dg = E((D65, zyA) => {
    var TxQ = {
            enumerable: !0,
            writable: !1,
            configurable: !1
        },
        PxQ = {
            CONNECTING: 0,
            OPEN: 1,
            CLOSING: 2,
            CLOSED: 3
        },
        SxQ = {
            NOT_SENT: 0,
            PROCESSING: 1,
            SENT: 2
        },
        jxQ = {
            CONTINUATION: 0,
            TEXT: 1,
            BINARY: 2,
            CLOSE: 8,
            PING: 9,
            PONG: 10
        },
        yxQ = {
            INFO: 0,
            PAYLOADLENGTH_16: 2,
            PAYLOADLENGTH_64: 3,
            READ_DATA: 4
        },
        kxQ = Buffer.allocUnsafe(0),
        _xQ = {
            string: 1,
            typedArray: 2,
            arrayBuffer: 3,
            blob: 4
        };
    zyA.exports = {
        uid: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
        sentCloseFrameState: SxQ,
        staticPropertyDescriptors: TxQ,
        states: PxQ,
        opcodes: jxQ,
        maxUnsigned16Bit: 65535,
        parserStates: yxQ,
        emptyBuffer: kxQ,
        sendHints: _xQ
    }
});
var q41 = E((G65, EyA) => {
    EyA.exports = {
        kWebSocketURL: Symbol("url"),
        kReadyState: Symbol("ready state"),
        kController: Symbol("controller"),
        kResponse: Symbol("response"),
        kBinaryType: Symbol("binary type"),
        kSentClose: Symbol("sent close"),
        kReceivedClose: Symbol("received close"),
        kByteParser: Symbol("byte parser")
    }
});
var M41 = E((F65, OyA) => {
    var {
        kReadyState: N41,
        kController: xxQ,
        kResponse: vxQ,
        kBinaryType: bxQ,
        kWebSocketURL: fxQ
    } = q41(), {
        states: L41,
        opcodes: Wk
    } = Dg(), {
        ErrorEvent: hxQ,
        createFastMessageEvent: gxQ
    } = sn(), {
        isUtf8: uxQ
    } = W1("node:buffer"), {
        collectASequenceOfCodePointsFast: mxQ,
        removeHTTPWhitespace: UyA
    } = qV();

    function dxQ(A) {
        return A[N41] === L41.CONNECTING
    }

    function cxQ(A) {
        return A[N41] === L41.OPEN
    }

    function lxQ(A) {
        return A[N41] === L41.CLOSING
    }

    function pxQ(A) {
        return A[N41] === L41.CLOSED
    }

    function eA0(A, B, Q = (D, G) => new Event(D, G), Z = {}) {
        let D = Q(A, Z);
        B.dispatchEvent(D)
    }

    function ixQ(A, B, Q) {
        if (A[N41] !== L41.OPEN) return;
        let Z;
        if (B === Wk.TEXT) try {
            Z = RyA(Q)
        } catch {
            $yA(A, "Received invalid UTF-8 in text frame.");
            return
        } else if (B === Wk.BINARY)
            if (A[bxQ] === "blob") Z = new Blob([Q]);
            else Z = nxQ(Q);
        eA0("message", A, gxQ, {
            origin: A[fxQ].origin,
            data: Z
        })
    }

    function nxQ(A) {
        if (A.byteLength === A.buffer.byteLength) return A.buffer;
        return A.buffer.slice(A.byteOffset, A.byteOffset + A.byteLength)
    }

    function axQ(A) {
        if (A.length === 0) return !1;
        for (let B = 0; B < A.length; ++B) {
            let Q = A.charCodeAt(B);
            if (Q < 33 || Q > 126 || Q === 34 || Q === 40 || Q === 41 || Q === 44 || Q === 47 || Q === 58 || Q === 59 || Q === 60 || Q === 61 || Q === 62 || Q === 63 || Q === 64 || Q === 91 || Q === 92 || Q === 93 || Q === 123 || Q === 125) return !1
        }
        return !0
    }

    function sxQ(A) {
        if (A >= 1000 && A < 1015) return A !== 1004 && A !== 1005 && A !== 1006;
        return A >= 3000 && A <= 4999
    }

    function $yA(A, B) {
        let {
            [xxQ]: Q, [vxQ]: Z
        } = A;
        if (Q.abort(), Z?.socket && !Z.socket.destroyed) Z.socket.destroy();
        if (B) eA0("error", A, (D, G) => new hxQ(D, G), {
            error: new Error(B),
            message: B
        })
    }

    function qyA(A) {
        return A === Wk.CLOSE || A === Wk.PING || A === Wk.PONG
    }

    function NyA(A) {
        return A === Wk.CONTINUATION
    }

    function LyA(A) {
        return A === Wk.TEXT || A === Wk.BINARY
    }

    function rxQ(A) {
        return LyA(A) || NyA(A) || qyA(A)
    }

    function oxQ(A) {
        let B = {
                position: 0
            },
            Q = new Map;
        while (B.position < A.length) {
            let Z = mxQ(";", A, B),
                [D, G = ""] = Z.split("=");
            Q.set(UyA(D, !0, !1), UyA(G, !1, !0)), B.position++
        }
        return Q
    }

    function txQ(A) {
        for (let B = 0; B < A.length; B++) {
            let Q = A.charCodeAt(B);
            if (Q < 48 || Q > 57) return !1
        }
        return !0
    }
    var MyA = typeof process.versions.icu === "string",
        wyA = MyA ? new TextDecoder("utf-8", {
            fatal: !0
        }) : void 0,
        RyA = MyA ? wyA.decode.bind(wyA) : function(A) {
            if (uxQ(A)) return A.toString("utf-8");
            throw new TypeError("Invalid utf-8 received.")
        };
    OyA.exports = {
        isConnecting: dxQ,
        isEstablished: cxQ,
        isClosing: lxQ,
        isClosed: pxQ,
        fireEvent: eA0,
        isValidSubprotocol: axQ,
        isValidStatusCode: sxQ,
        failWebsocketConnection: $yA,
        websocketMessageReceived: ixQ,
        utf8Decode: RyA,
        isControlFrame: qyA,
        isContinuationFrame: NyA,
        isTextBinaryFrame: LyA,
        isValidOpcode: rxQ,
        parseExtensions: oxQ,
        isValidClientWindowBits: txQ
    }
});
var Bw1 = E((I65, PyA) => {
    var {
        maxUnsigned16Bit: exQ
    } = Dg(), A20, R41 = null, rn = 16386;
    try {
        A20 = W1("node:crypto")
    } catch {
        A20 = {
            randomFillSync: function A(B, Q, Z) {
                for (let D = 0; D < B.length; ++D) B[D] = Math.random() * 255 | 0;
                return B
            }
        }
    }

    function AvQ() {
        if (rn === 16386) rn = 0, A20.randomFillSync(R41 ??= Buffer.allocUnsafe(16386), 0, 16386);
        return [R41[rn++], R41[rn++], R41[rn++], R41[rn++]]
    }
    class TyA {
        constructor(A) {
            this.frameData = A
        }
        createFrame(A) {
            let B = this.frameData,
                Q = AvQ(),
                Z = B?.byteLength ?? 0,
                D = Z,
                G = 6;
            if (Z > exQ) G += 8, D = 127;
            else if (Z > 125) G += 2, D = 126;
            let F = Buffer.allocUnsafe(Z + G);
            F[0] = F[1] = 0, F[0] |= 128, F[0] = (F[0] & 240) + A; /*! ws. MIT License. Einar Otto Stangvik <einaros@gmail.com> */
            if (F[G - 4] = Q[0], F[G - 3] = Q[1], F[G - 2] = Q[2], F[G - 1] = Q[3], F[1] = D, D === 126) F.writeUInt16BE(Z, 2);
            else if (D === 127) F[2] = F[3] = 0, F.writeUIntBE(Z, 4, 6);
            F[1] |= 128;
            for (let I = 0; I < Z; ++I) F[G + I] = B[I] ^ Q[I & 3];
            return F
        }
    }
    PyA.exports = {
        WebsocketFrameSend: TyA
    }
});
var Q20 = E((Y65, vyA) => {
    var {
        uid: BvQ,
        states: O41,
        sentCloseFrameState: Qw1,
        emptyBuffer: QvQ,
        opcodes: ZvQ
    } = Dg(), {
        kReadyState: T41,
        kSentClose: Zw1,
        kByteParser: jyA,
        kReceivedClose: SyA,
        kResponse: yyA
    } = q41(), {
        fireEvent: DvQ,
        failWebsocketConnection: Jk,
        isClosing: GvQ,
        isClosed: FvQ,
        isEstablished: IvQ,
        parseExtensions: YvQ
    } = M41(), {
        channels: on
    } = Jn(), {
        CloseEvent: WvQ
    } = sn(), {
        makeRequest: JvQ
    } = dn(), {
        fetching: XvQ
    } = z41(), {
        Headers: VvQ,
        getHeadersList: KvQ
    } = eh(), {
        getDecodeSplit: CvQ
    } = tK(), {
        WebsocketFrameSend: HvQ
    } = Bw1(), B20;
    try {
        B20 = W1("node:crypto")
    } catch {}

    function zvQ(A, B, Q, Z, D, G) {
        let F = A;
        F.protocol = A.protocol === "ws:" ? "http:" : "https:";
        let I = JvQ({
            urlList: [F],
            client: Q,
            serviceWorkers: "none",
            referrer: "no-referrer",
            mode: "websocket",
            credentials: "include",
            cache: "no-store",
            redirect: "error"
        });
        if (G.headers) {
            let X = KvQ(new VvQ(G.headers));
            I.headersList = X
        }
        let Y = B20.randomBytes(16).toString("base64");
        I.headersList.append("sec-websocket-key", Y), I.headersList.append("sec-websocket-version", "13");
        for (let X of B) I.headersList.append("sec-websocket-protocol", X);
        let W = "permessage-deflate; client_max_window_bits";
        return I.headersList.append("sec-websocket-extensions", W), XvQ({
            request: I,
            useParallelQueue: !0,
            dispatcher: G.dispatcher,
            processResponse(X) {
                if (X.type === "error" || X.status !== 101) {
                    Jk(Z, "Received network error or non-101 status code.");
                    return
                }
                if (B.length !== 0 && !X.headersList.get("Sec-WebSocket-Protocol")) {
                    Jk(Z, "Server did not respond with sent protocols.");
                    return
                }
                if (X.headersList.get("Upgrade")?.toLowerCase() !== "websocket") {
                    Jk(Z, 'Server did not set Upgrade header to "websocket".');
                    return
                }
                if (X.headersList.get("Connection")?.toLowerCase() !== "upgrade") {
                    Jk(Z, 'Server did not set Connection header to "upgrade".');
                    return
                }
                let V = X.headersList.get("Sec-WebSocket-Accept"),
                    K = B20.createHash("sha1").update(Y + BvQ).digest("base64");
                if (V !== K) {
                    Jk(Z, "Incorrect hash received in Sec-WebSocket-Accept header.");
                    return
                }
                let C = X.headersList.get("Sec-WebSocket-Extensions"),
                    H;
                if (C !== null) {
                    if (H = YvQ(C), !H.has("permessage-deflate")) {
                        Jk(Z, "Sec-WebSocket-Extensions header does not match.");
                        return
                    }
                }
                let z = X.headersList.get("Sec-WebSocket-Protocol");
                if (z !== null) {
                    if (!CvQ("sec-websocket-protocol", I.headersList).includes(z)) {
                        Jk(Z, "Protocol was not set in the opening handshake.");
                        return
                    }
                }
                if (X.socket.on("data", kyA), X.socket.on("close", _yA), X.socket.on("error", xyA), on.open.hasSubscribers) on.open.publish({
                    address: X.socket.address(),
                    protocol: z,
                    extensions: C
                });
                D(X, H)
            }
        })
    }

    function EvQ(A, B, Q, Z) {
        if (GvQ(A) || FvQ(A));
        else if (!IvQ(A)) Jk(A, "Connection was closed before it was established."), A[T41] = O41.CLOSING;
        else if (A[Zw1] === Qw1.NOT_SENT) {
            A[Zw1] = Qw1.PROCESSING;
            let D = new HvQ;
            if (B !== void 0 && Q === void 0) D.frameData = Buffer.allocUnsafe(2), D.frameData.writeUInt16BE(B, 0);
            else if (B !== void 0 && Q !== void 0) D.frameData = Buffer.allocUnsafe(2 + Z), D.frameData.writeUInt16BE(B, 0), D.frameData.write(Q, 2, "utf-8");
            else D.frameData = QvQ;
            A[yyA].socket.write(D.createFrame(ZvQ.CLOSE)), A[Zw1] = Qw1.SENT, A[T41] = O41.CLOSING
        } else A[T41] = O41.CLOSING
    }

    function kyA(A) {
        if (!this.ws[jyA].write(A)) this.pause()
    }

    function _yA() {
        let {
            ws: A
        } = this, {
            [yyA]: B
        } = A;
        B.socket.off("data", kyA), B.socket.off("close", _yA), B.socket.off("error", xyA);
        let Q = A[Zw1] === Qw1.SENT && A[SyA],
            Z = 1005,
            D = "",
            G = A[jyA].closingInfo;
        if (G && !G.error) Z = G.code ?? 1005, D = G.reason;
        else if (!A[SyA]) Z = 1006;
        if (A[T41] = O41.CLOSED, DvQ("close", A, (F, I) => new WvQ(F, I), {
                wasClean: Q,
                code: Z,
                reason: D
            }), on.close.hasSubscribers) on.close.publish({
            websocket: A,
            code: Z,
            reason: D
        })
    }

    function xyA(A) {
        let {
            ws: B
        } = this;
        if (B[T41] = O41.CLOSING, on.socketError.hasSubscribers) on.socketError.publish(A);
        this.destroy()
    }
    vyA.exports = {
        establishWebSocketConnection: zvQ,
        closeWebSocketConnection: EvQ
    }
});
var hyA = E((W65, fyA) => {
    var {
        createInflateRaw: UvQ,
        Z_DEFAULT_WINDOWBITS: wvQ
    } = W1("node:zlib"), {
        isValidClientWindowBits: $vQ
    } = M41(), qvQ = Buffer.from([0, 0, 255, 255]), Dw1 = Symbol("kBuffer"), Gw1 = Symbol("kLength");
    class byA {
        #A;
        #B = {};
        constructor(A) {
            this.#B.serverNoContextTakeover = A.has("server_no_context_takeover"), this.#B.serverMaxWindowBits = A.get("server_max_window_bits")
        }
        decompress(A, B, Q) {
            if (!this.#A) {
                let Z = wvQ;
                if (this.#B.serverMaxWindowBits) {
                    if (!$vQ(this.#B.serverMaxWindowBits)) {
                        Q(new Error("Invalid server_max_window_bits"));
                        return
                    }
                    Z = Number.parseInt(this.#B.serverMaxWindowBits)
                }
                this.#A = UvQ({
                    windowBits: Z
                }), this.#A[Dw1] = [], this.#A[Gw1] = 0, this.#A.on("data", (D) => {
                    this.#A[Dw1].push(D), this.#A[Gw1] += D.length
                }), this.#A.on("error", (D) => {
                    this.#A = null, Q(D)
                })
            }
            if (this.#A.write(A), B) this.#A.write(qvQ);
            this.#A.flush(() => {
                let Z = Buffer.concat(this.#A[Dw1], this.#A[Gw1]);
                this.#A[Dw1].length = 0, this.#A[Gw1] = 0, Q(null, Z)
            })
        }
    }
    fyA.exports = {
        PerMessageDeflate: byA
    }
});
var ryA = E((J65, syA) => {
    var {
        Writable: NvQ
    } = W1("node:stream"), LvQ = W1("node:assert"), {
        parserStates: OV,
        opcodes: tn,
        states: MvQ,
        emptyBuffer: gyA,
        sentCloseFrameState: uyA
    } = Dg(), {
        kReadyState: RvQ,
        kSentClose: myA,
        kResponse: dyA,
        kReceivedClose: cyA
    } = q41(), {
        channels: Fw1
    } = Jn(), {
        isValidStatusCode: OvQ,
        isValidOpcode: TvQ,
        failWebsocketConnection: Rz,
        websocketMessageReceived: lyA,
        utf8Decode: PvQ,
        isControlFrame: pyA,
        isTextBinaryFrame: Z20,
        isContinuationFrame: SvQ
    } = M41(), {
        WebsocketFrameSend: iyA
    } = Bw1(), {
        closeWebSocketConnection: nyA
    } = Q20(), {
        PerMessageDeflate: jvQ
    } = hyA();
    class ayA extends NvQ {
        #A = [];
        #B = 0;
        #Q = !1;
        #Z = OV.INFO;
        #D = {};
        #Y = [];
        #G;
        constructor(A, B) {
            super();
            if (this.ws = A, this.#G = B == null ? new Map : B, this.#G.has("permessage-deflate")) this.#G.set("permessage-deflate", new jvQ(B))
        }
        _write(A, B, Q) {
            this.#A.push(A), this.#B += A.length, this.#Q = !0, this.run(Q)
        }
        run(A) {
            while (this.#Q)
                if (this.#Z === OV.INFO) {
                    if (this.#B < 2) return A();
                    let B = this.consume(2),
                        Q = (B[0] & 128) !== 0,
                        Z = B[0] & 15,
                        D = (B[1] & 128) === 128,
                        G = !Q && Z !== tn.CONTINUATION,
                        F = B[1] & 127,
                        I = B[0] & 64,
                        Y = B[0] & 32,
                        W = B[0] & 16;
                    if (!TvQ(Z)) return Rz(this.ws, "Invalid opcode received"), A();
                    if (D) return Rz(this.ws, "Frame cannot be masked"), A();
                    if (I !== 0 && !this.#G.has("permessage-deflate")) {
                        Rz(this.ws, "Expected RSV1 to be clear.");
                        return
                    }
                    if (Y !== 0 || W !== 0) {
                        Rz(this.ws, "RSV1, RSV2, RSV3 must be clear");
                        return
                    }
                    if (G && !Z20(Z)) {
                        Rz(this.ws, "Invalid frame type was fragmented.");
                        return
                    }
                    if (Z20(Z) && this.#Y.length > 0) {
                        Rz(this.ws, "Expected continuation frame");
                        return
                    }
                    if (this.#D.fragmented && G) {
                        Rz(this.ws, "Fragmented frame exceeded 125 bytes.");
                        return
                    }
                    if ((F > 125 || G) && pyA(Z)) {
                        Rz(this.ws, "Control frame either too large or fragmented");
                        return
                    }
                    if (SvQ(Z) && this.#Y.length === 0 && !this.#D.compressed) {
                        Rz(this.ws, "Unexpected continuation frame");
                        return
                    }
                    if (F <= 125) this.#D.payloadLength = F, this.#Z = OV.READ_DATA;
                    else if (F === 126) this.#Z = OV.PAYLOADLENGTH_16;
                    else if (F === 127) this.#Z = OV.PAYLOADLENGTH_64;
                    if (Z20(Z)) this.#D.binaryType = Z, this.#D.compressed = I !== 0;
                    this.#D.opcode = Z, this.#D.masked = D, this.#D.fin = Q, this.#D.fragmented = G
                } else if (this.#Z === OV.PAYLOADLENGTH_16) {
                if (this.#B < 2) return A();
                let B = this.consume(2);
                this.#D.payloadLength = B.readUInt16BE(0), this.#Z = OV.READ_DATA
            } else if (this.#Z === OV.PAYLOADLENGTH_64) {
                if (this.#B < 8) return A();
                let B = this.consume(8),
                    Q = B.readUInt32BE(0);
                if (Q > 2147483647) {
                    Rz(this.ws, "Received payload length > 2^31 bytes.");
                    return
                }
                let Z = B.readUInt32BE(4);
                this.#D.payloadLength = (Q << 8) + Z, this.#Z = OV.READ_DATA
            } else if (this.#Z === OV.READ_DATA) {
                if (this.#B < this.#D.payloadLength) return A();
                let B = this.consume(this.#D.payloadLength);
                if (pyA(this.#D.opcode)) this.#Q = this.parseControlFrame(B), this.#Z = OV.INFO;
                else if (!this.#D.compressed) {
                    if (this.#Y.push(B), !this.#D.fragmented && this.#D.fin) {
                        let Q = Buffer.concat(this.#Y);
                        lyA(this.ws, this.#D.binaryType, Q), this.#Y.length = 0
                    }
                    this.#Z = OV.INFO
                } else {
                    this.#G.get("permessage-deflate").decompress(B, this.#D.fin, (Q, Z) => {
                        if (Q) {
                            nyA(this.ws, 1007, Q.message, Q.message.length);
                            return
                        }
                        if (this.#Y.push(Z), !this.#D.fin) {
                            this.#Z = OV.INFO, this.#Q = !0, this.run(A);
                            return
                        }
                        lyA(this.ws, this.#D.binaryType, Buffer.concat(this.#Y)), this.#Q = !0, this.#Z = OV.INFO, this.#Y.length = 0, this.run(A)
                    }), this.#Q = !1;
                    break
                }
            }
        }
        consume(A) {
            if (A > this.#B) throw new Error("Called consume() before buffers satiated.");
            else if (A === 0) return gyA;
            if (this.#A[0].length === A) return this.#B -= this.#A[0].length, this.#A.shift();
            let B = Buffer.allocUnsafe(A),
                Q = 0;
            while (Q !== A) {
                let Z = this.#A[0],
                    {
                        length: D
                    } = Z;
                if (D + Q === A) {
                    B.set(this.#A.shift(), Q);
                    break
                } else if (D + Q > A) {
                    B.set(Z.subarray(0, A - Q), Q), this.#A[0] = Z.subarray(A - Q);
                    break
                } else B.set(this.#A.shift(), Q), Q += Z.length
            }
            return this.#B -= A, B
        }
        parseCloseBody(A) {
            LvQ(A.length !== 1);
            let B;
            if (A.length >= 2) B = A.readUInt16BE(0);
            if (B !== void 0 && !OvQ(B)) return {
                code: 1002,
                reason: "Invalid status code",
                error: !0
            };
            let Q = A.subarray(2);
            if (Q[0] === 239 && Q[1] === 187 && Q[2] === 191) Q = Q.subarray(3);
            try {
                Q = PvQ(Q)
            } catch {
                return {
                    code: 1007,
                    reason: "Invalid UTF-8",
                    error: !0
                }
            }
            return {
                code: B,
                reason: Q,
                error: !1
            }
        }
        parseControlFrame(A) {
            let {
                opcode: B,
                payloadLength: Q
            } = this.#D;
            if (B === tn.CLOSE) {
                if (Q === 1) return Rz(this.ws, "Received close frame with a 1-byte body."), !1;
                if (this.#D.closeInfo = this.parseCloseBody(A), this.#D.closeInfo.error) {
                    let {
                        code: Z,
                        reason: D
                    } = this.#D.closeInfo;
                    return nyA(this.ws, Z, D, D.length), Rz(this.ws, D), !1
                }
                if (this.ws[myA] !== uyA.SENT) {
                    let Z = gyA;
                    if (this.#D.closeInfo.code) Z = Buffer.allocUnsafe(2), Z.writeUInt16BE(this.#D.closeInfo.code, 0);
                    let D = new iyA(Z);
                    this.ws[dyA].socket.write(D.createFrame(tn.CLOSE), (G) => {
                        if (!G) this.ws[myA] = uyA.SENT
                    })
                }
                return this.ws[RvQ] = MvQ.CLOSING, this.ws[cyA] = !0, !1
            } else if (B === tn.PING) {
                if (!this.ws[cyA]) {
                    let Z = new iyA(A);
                    if (this.ws[dyA].socket.write(Z.createFrame(tn.PONG)), Fw1.ping.hasSubscribers) Fw1.ping.publish({
                        payload: A
                    })
                }
            } else if (B === tn.PONG) {
                if (Fw1.pong.hasSubscribers) Fw1.pong.publish({
                    payload: A
                })
            }
            return !0
        }
        get closingInfo() {
            return this.#D.closeInfo
        }
    }
    syA.exports = {
        ByteParser: ayA
    }
});
var QkA = E((X65, BkA) => {
    var {
        WebsocketFrameSend: yvQ
    } = Bw1(), {
        opcodes: oyA,
        sendHints: en
    } = Dg(), kvQ = m00(), tyA = Buffer[Symbol.species];
    class AkA {
        #A = new kvQ;
        #B = !1;
        #Q;
        constructor(A) {
            this.#Q = A
        }
        add(A, B, Q) {
            if (Q !== en.blob) {
                let D = eyA(A, Q);
                if (!this.#B) this.#Q.write(D, B);
                else {
                    let G = {
                        promise: null,
                        callback: B,
                        frame: D
                    };
                    this.#A.push(G)
                }
                return
            }
            let Z = {
                promise: A.arrayBuffer().then((D) => {
                    Z.promise = null, Z.frame = eyA(D, Q)
                }),
                callback: B,
                frame: null
            };
            if (this.#A.push(Z), !this.#B) this.#Z()
        }
        async #Z() {
            this.#B = !0;
            let A = this.#A;
            while (!A.isEmpty()) {
                let B = A.shift();
                if (B.promise !== null) await B.promise;
                this.#Q.write(B.frame, B.callback), B.callback = B.frame = null
            }
            this.#B = !1
        }
    }

    function eyA(A, B) {
        return new yvQ(_vQ(A, B)).createFrame(B === en.string ? oyA.TEXT : oyA.BINARY)
    }

    function _vQ(A, B) {
        switch (B) {
            case en.string:
                return Buffer.from(A);
            case en.arrayBuffer:
            case en.blob:
                return new tyA(A);
            case en.typedArray:
                return new tyA(A.buffer, A.byteOffset, A.byteLength)
        }
    }
    BkA.exports = {
        SendQueue: AkA
    }
});
var XkA = E((V65, JkA) => {
    var {
        webidl: yQ
    } = LY(), {
        URLSerializer: xvQ
    } = qV(), {
        environmentSettingsObject: ZkA
    } = tK(), {
        staticPropertyDescriptors: Xk,
        states: P41,
        sentCloseFrameState: vvQ,
        sendHints: Iw1
    } = Dg(), {
        kWebSocketURL: DkA,
        kReadyState: D20,
        kController: bvQ,
        kBinaryType: Yw1,
        kResponse: GkA,
        kSentClose: fvQ,
        kByteParser: hvQ
    } = q41(), {
        isConnecting: gvQ,
        isEstablished: uvQ,
        isClosing: mvQ,
        isValidSubprotocol: dvQ,
        fireEvent: FkA
    } = M41(), {
        establishWebSocketConnection: cvQ,
        closeWebSocketConnection: IkA
    } = Q20(), {
        ByteParser: lvQ
    } = ryA(), {
        kEnumerableProperty: Oz,
        isBlobLike: YkA
    } = e4(), {
        getGlobalDispatcher: pvQ
    } = PU1(), {
        types: WkA
    } = W1("node:util"), {
        ErrorEvent: ivQ,
        CloseEvent: nvQ
    } = sn(), {
        SendQueue: avQ
    } = QkA();
    class x5 extends EventTarget {
        #A = {
            open: null,
            error: null,
            close: null,
            message: null
        };
        #B = 0;
        #Q = "";
        #Z = "";
        #D;
        constructor(A, B = []) {
            super();
            yQ.util.markAsUncloneable(this);
            let Q = "WebSocket constructor";
            yQ.argumentLengthCheck(arguments, 1, Q);
            let Z = yQ.converters["DOMString or sequence<DOMString> or WebSocketInit"](B, Q, "options");
            A = yQ.converters.USVString(A, Q, "url"), B = Z.protocols;
            let D = ZkA.settingsObject.baseUrl,
                G;
            try {
                G = new URL(A, D)
            } catch (I) {
                throw new DOMException(I, "SyntaxError")
            }
            if (G.protocol === "http:") G.protocol = "ws:";
            else if (G.protocol === "https:") G.protocol = "wss:";
            if (G.protocol !== "ws:" && G.protocol !== "wss:") throw new DOMException(`Expected a ws: or wss: protocol, got ${G.protocol}`, "SyntaxError");
            if (G.hash || G.href.endsWith("#")) throw new DOMException("Got fragment", "SyntaxError");
            if (typeof B === "string") B = [B];
            if (B.length !== new Set(B.map((I) => I.toLowerCase())).size) throw new DOMException("Invalid Sec-WebSocket-Protocol value", "SyntaxError");
            if (B.length > 0 && !B.every((I) => dvQ(I))) throw new DOMException("Invalid Sec-WebSocket-Protocol value", "SyntaxError");
            this[DkA] = new URL(G.href);
            let F = ZkA.settingsObject;
            this[bvQ] = cvQ(G, B, F, this, (I, Y) => this.#Y(I, Y), Z), this[D20] = x5.CONNECTING, this[fvQ] = vvQ.NOT_SENT, this[Yw1] = "blob"
        }
        close(A = void 0, B = void 0) {
            yQ.brandCheck(this, x5);
            let Q = "WebSocket.close";
            if (A !== void 0) A = yQ.converters["unsigned short"](A, Q, "code", {
                clamp: !0
            });
            if (B !== void 0) B = yQ.converters.USVString(B, Q, "reason");
            if (A !== void 0) {
                if (A !== 1000 && (A < 3000 || A > 4999)) throw new DOMException("invalid code", "InvalidAccessError")
            }
            let Z = 0;
            if (B !== void 0) {
                if (Z = Buffer.byteLength(B), Z > 123) throw new DOMException(`Reason must be less than 123 bytes; received ${Z}`, "SyntaxError")
            }
            IkA(this, A, B, Z)
        }
        send(A) {
            yQ.brandCheck(this, x5);
            let B = "WebSocket.send";
            if (yQ.argumentLengthCheck(arguments, 1, B), A = yQ.converters.WebSocketSendData(A, B, "data"), gvQ(this)) throw new DOMException("Sent before connected.", "InvalidStateError");
            if (!uvQ(this) || mvQ(this)) return;
            if (typeof A === "string") {
                let Q = Buffer.byteLength(A);
                this.#B += Q, this.#D.add(A, () => {
                    this.#B -= Q
                }, Iw1.string)
            } else if (WkA.isArrayBuffer(A)) this.#B += A.byteLength, this.#D.add(A, () => {
                this.#B -= A.byteLength
            }, Iw1.arrayBuffer);
            else if (ArrayBuffer.isView(A)) this.#B += A.byteLength, this.#D.add(A, () => {
                this.#B -= A.byteLength
            }, Iw1.typedArray);
            else if (YkA(A)) this.#B += A.size, this.#D.add(A, () => {
                this.#B -= A.size
            }, Iw1.blob)
        }
        get readyState() {
            return yQ.brandCheck(this, x5), this[D20]
        }
        get bufferedAmount() {
            return yQ.brandCheck(this, x5), this.#B
        }
        get url() {
            return yQ.brandCheck(this, x5), xvQ(this[DkA])
        }
        get extensions() {
            return yQ.brandCheck(this, x5), this.#Z
        }
        get protocol() {
            return yQ.brandCheck(this, x5), this.#Q
        }
        get onopen() {
            return yQ.brandCheck(this, x5), this.#A.open
        }
        set onopen(A) {
            if (yQ.brandCheck(this, x5), this.#A.open) this.removeEventListener("open", this.#A.open);
            if (typeof A === "function") this.#A.open = A, this.addEventListener("open", A);
            else this.#A.open = null
        }
        get onerror() {
            return yQ.brandCheck(this, x5), this.#A.error
        }
        set onerror(A) {
            if (yQ.brandCheck(this, x5), this.#A.error) this.removeEventListener("error", this.#A.error);
            if (typeof A === "function") this.#A.error = A, this.addEventListener("error", A);
            else this.#A.error = null
        }
        get onclose() {
            return yQ.brandCheck(this, x5), this.#A.close
        }
        set onclose(A) {
            if (yQ.brandCheck(this, x5), this.#A.close) this.removeEventListener("close", this.#A.close);
            if (typeof A === "function") this.#A.close = A, this.addEventListener("close", A);
            else this.#A.close = null
        }
        get onmessage() {
            return yQ.brandCheck(this, x5), this.#A.message
        }
        set onmessage(A) {
            if (yQ.brandCheck(this, x5), this.#A.message) this.removeEventListener("message", this.#A.message);
            if (typeof A === "function") this.#A.message = A, this.addEventListener("message", A);
            else this.#A.message = null
        }
        get binaryType() {
            return yQ.brandCheck(this, x5), this[Yw1]
        }
        set binaryType(A) {
            if (yQ.brandCheck(this, x5), A !== "blob" && A !== "arraybuffer") this[Yw1] = "blob";
            else this[Yw1] = A
        }
        #Y(A, B) {
            this[GkA] = A;
            let Q = new lvQ(this, B);
            Q.on("drain", svQ), Q.on("error", rvQ.bind(this)), A.socket.ws = this, this[hvQ] = Q, this.#D = new avQ(A.socket), this[D20] = P41.OPEN;
            let Z = A.headersList.get("sec-websocket-extensions");
            if (Z !== null) this.#Z = Z;
            let D = A.headersList.get("sec-websocket-protocol");
            if (D !== null) this.#Q = D;
            FkA("open", this)
        }
    }
    x5.CONNECTING = x5.prototype.CONNECTING = P41.CONNECTING;
    x5.OPEN = x5.prototype.OPEN = P41.OPEN;
    x5.CLOSING = x5.prototype.CLOSING = P41.CLOSING;
    x5.CLOSED = x5.prototype.CLOSED = P41.CLOSED;
    Object.defineProperties(x5.prototype, {
        CONNECTING: Xk,
        OPEN: Xk,
        CLOSING: Xk,
        CLOSED: Xk,
        url: Oz,
        readyState: Oz,
        bufferedAmount: Oz,
        onopen: Oz,
        onerror: Oz,
        onclose: Oz,
        close: Oz,
        onmessage: Oz,
        binaryType: Oz,
        send: Oz,
        extensions: Oz,
        protocol: Oz,
        [Symbol.toStringTag]: {
            value: "WebSocket",
            writable: !1,
            enumerable: !1,
            configurable: !0
        }
    });
    Object.defineProperties(x5, {
        CONNECTING: Xk,
        OPEN: Xk,
        CLOSING: Xk,
        CLOSED: Xk
    });
    yQ.converters["sequence<DOMString>"] = yQ.sequenceConverter(yQ.converters.DOMString);
    yQ.converters["DOMString or sequence<DOMString>"] = function(A, B, Q) {
        if (yQ.util.Type(A) === "Object" && Symbol.iterator in A) return yQ.converters["sequence<DOMString>"](A);
        return yQ.converters.DOMString(A, B, Q)
    };
    yQ.converters.WebSocketInit = yQ.dictionaryConverter([{
        key: "protocols",
        converter: yQ.converters["DOMString or sequence<DOMString>"],
        defaultValue: () => new Array(0)
    }, {
        key: "dispatcher",
        converter: yQ.converters.any,
        defaultValue: () => pvQ()
    }, {
        key: "headers",
        converter: yQ.nullableConverter(yQ.converters.HeadersInit)
    }]);
    yQ.converters["DOMString or sequence<DOMString> or WebSocketInit"] = function(A) {
        if (yQ.util.Type(A) === "Object" && !(Symbol.iterator in A)) return yQ.converters.WebSocketInit(A);
        return {
            protocols: yQ.converters["DOMString or sequence<DOMString>"](A)
        }
    };
    yQ.converters.WebSocketSendData = function(A) {
        if (yQ.util.Type(A) === "Object") {
            if (YkA(A)) return yQ.converters.Blob(A, {
                strict: !1
            });
            if (ArrayBuffer.isView(A) || WkA.isArrayBuffer(A)) return yQ.converters.BufferSource(A)
        }
        return yQ.converters.USVString(A)
    };

    function svQ() {
        this.ws[GkA].socket.resume()
    }

    function rvQ(A) {
        let B, Q;
        if (A instanceof nvQ) B = A.reason, Q = A.code;
        else B = A.message;
        FkA("error", this, () => new ivQ("error", {
            error: A,
            message: B
        })), IkA(this, Q)
    }
    JkA.exports = {
        WebSocket: x5
    }
});
var G20 = E((K65, VkA) => {
    function ovQ(A) {
        return A.indexOf("\x00") === -1
    }

    function tvQ(A) {
        if (A.length === 0) return !1;
        for (let B = 0; B < A.length; B++)
            if (A.charCodeAt(B) < 48 || A.charCodeAt(B) > 57) return !1;
        return !0
    }

    function evQ(A) {
        return new Promise((B) => {
            setTimeout(B, A).unref()
        })
    }
    VkA.exports = {
        isValidLastEventId: ovQ,
        isASCIINumber: tvQ,
        delay: evQ
    }
});
var EkA = E((C65, zkA) => {
    var {
        Transform: AbQ
    } = W1("node:stream"), {
        isASCIINumber: KkA,
        isValidLastEventId: CkA
    } = G20(), DT = [239, 187, 191];
    class HkA extends AbQ {
        state = null;
        checkBOM = !0;
        crlfCheck = !1;
        eventEndCheck = !1;
        buffer = null;
        pos = 0;
        event = {
            data: void 0,
            event: void 0,
            id: void 0,
            retry: void 0
        };
        constructor(A = {}) {
            A.readableObjectMode = !0;
            super(A);
            if (this.state = A.eventSourceSettings || {}, A.push) this.push = A.push
        }
        _transform(A, B, Q) {
            if (A.length === 0) {
                Q();
                return
            }
            if (this.buffer) this.buffer = Buffer.concat([this.buffer, A]);
            else this.buffer = A;
            if (this.checkBOM) switch (this.buffer.length) {
                case 1:
                    if (this.buffer[0] === DT[0]) {
                        Q();
                        return
                    }
                    this.checkBOM = !1, Q();
                    return;
                case 2:
                    if (this.buffer[0] === DT[0] && this.buffer[1] === DT[1]) {
                        Q();
                        return
                    }
                    this.checkBOM = !1;
                    break;
                case 3:
                    if (this.buffer[0] === DT[0] && this.buffer[1] === DT[1] && this.buffer[2] === DT[2]) {
                        this.buffer = Buffer.alloc(0), this.checkBOM = !1, Q();
                        return
                    }
                    this.checkBOM = !1;
                    break;
                default:
                    if (this.buffer[0] === DT[0] && this.buffer[1] === DT[1] && this.buffer[2] === DT[2]) this.buffer = this.buffer.subarray(3);
                    this.checkBOM = !1;
                    break
            }
            while (this.pos < this.buffer.length) {
                if (this.eventEndCheck) {
                    if (this.crlfCheck) {
                        if (this.buffer[this.pos] === 10) {
                            this.buffer = this.buffer.subarray(this.pos + 1), this.pos = 0, this.crlfCheck = !1;
                            continue
                        }
                        this.crlfCheck = !1
                    }
                    if (this.buffer[this.pos] === 10 || this.buffer[this.pos] === 13) {
                        if (this.buffer[this.pos] === 13) this.crlfCheck = !0;
                        if (this.buffer = this.buffer.subarray(this.pos + 1), this.pos = 0, this.event.data !== void 0 || this.event.event || this.event.id || this.event.retry) this.processEvent(this.event);
                        this.clearEvent();
                        continue
                    }
                    this.eventEndCheck = !1;
                    continue
                }
                if (this.buffer[this.pos] === 10 || this.buffer[this.pos] === 13) {
                    if (this.buffer[this.pos] === 13) this.crlfCheck = !0;
                    this.parseLine(this.buffer.subarray(0, this.pos), this.event), this.buffer = this.buffer.subarray(this.pos + 1), this.pos = 0, this.eventEndCheck = !0;
                    continue
                }
                this.pos++
            }
            Q()
        }
        parseLine(A, B) {
            if (A.length === 0) return;
            let Q = A.indexOf(58);
            if (Q === 0) return;
            let Z = "",
                D = "";
            if (Q !== -1) {
                Z = A.subarray(0, Q).toString("utf8");
                let G = Q + 1;
                if (A[G] === 32) ++G;
                D = A.subarray(G).toString("utf8")
            } else Z = A.toString("utf8"), D = "";
            switch (Z) {
                case "data":
                    if (B[Z] === void 0) B[Z] = D;
                    else B[Z] += `
${D}`;
                    break;
                case "retry":
                    if (KkA(D)) B[Z] = D;
                    break;
                case "id":
                    if (CkA(D)) B[Z] = D;
                    break;
                case "event":
                    if (D.length > 0) B[Z] = D;
                    break
            }
        }
        processEvent(A) {
            if (A.retry && KkA(A.retry)) this.state.reconnectionTime = parseInt(A.retry, 10);
            if (A.id && CkA(A.id)) this.state.lastEventId = A.id;
            if (A.data !== void 0) this.push({
                type: A.event || "message",
                options: {
                    data: A.data,
                    lastEventId: this.state.lastEventId,
                    origin: this.state.origin
                }
            })
        }
        clearEvent() {
            this.event = {
                data: void 0,
                event: void 0,
                id: void 0,
                retry: void 0
            }
        }
    }
    zkA.exports = {
        EventSourceStream: HkA
    }
});
var RkA = E((H65, MkA) => {
    var {
        pipeline: BbQ
    } = W1("node:stream"), {
        fetching: QbQ
    } = z41(), {
        makeRequest: ZbQ
    } = dn(), {
        webidl: GT
    } = LY(), {
        EventSourceStream: DbQ
    } = EkA(), {
        parseMIMEType: GbQ
    } = qV(), {
        createFastMessageEvent: FbQ
    } = sn(), {
        isNetworkError: UkA
    } = C41(), {
        delay: IbQ
    } = G20(), {
        kEnumerableProperty: Gg
    } = e4(), {
        environmentSettingsObject: wkA
    } = tK(), $kA = !1, qkA = 3000, S41 = 0, NkA = 1, j41 = 2, YbQ = "anonymous", WbQ = "use-credentials";
    class Aa extends EventTarget {
        #A = {
            open: null,
            error: null,
            message: null
        };
        #B = null;
        #Q = !1;
        #Z = S41;
        #D = null;
        #Y = null;
        #G;
        #J;
        constructor(A, B = {}) {
            super();
            GT.util.markAsUncloneable(this);
            let Q = "EventSource constructor";
            if (GT.argumentLengthCheck(arguments, 1, Q), !$kA) $kA = !0, process.emitWarning("EventSource is experimental, expect them to change at any time.", {
                code: "UNDICI-ES"
            });
            A = GT.converters.USVString(A, Q, "url"), B = GT.converters.EventSourceInitDict(B, Q, "eventSourceInitDict"), this.#G = B.dispatcher, this.#J = {
                lastEventId: "",
                reconnectionTime: qkA
            };
            let Z = wkA,
                D;
            try {
                D = new URL(A, Z.settingsObject.baseUrl), this.#J.origin = D.origin
            } catch (I) {
                throw new DOMException(I, "SyntaxError")
            }
            this.#B = D.href;
            let G = YbQ;
            if (B.withCredentials) G = WbQ, this.#Q = !0;
            let F = {
                redirect: "follow",
                keepalive: !0,
                mode: "cors",
                credentials: G === "anonymous" ? "same-origin" : "omit",
                referrer: "no-referrer"
            };
            F.client = wkA.settingsObject, F.headersList = [
                ["accept", {
                    name: "accept",
                    value: "text/event-stream"
                }]
            ], F.cache = "no-store", F.initiator = "other", F.urlList = [new URL(this.#B)], this.#D = ZbQ(F), this.#W()
        }
        get readyState() {
            return this.#Z
        }
        get url() {
            return this.#B
        }
        get withCredentials() {
            return this.#Q
        }
        #W() {
            if (this.#Z === j41) return;
            this.#Z = S41;
            let A = {
                    request: this.#D,
                    dispatcher: this.#G
                },
                B = (Q) => {
                    if (UkA(Q)) this.dispatchEvent(new Event("error")), this.close();
                    this.#X()
                };
            A.processResponseEndOfBody = B, A.processResponse = (Q) => {
                if (UkA(Q))
                    if (Q.aborted) {
                        this.close(), this.dispatchEvent(new Event("error"));
                        return
                    } else {
                        this.#X();
                        return
                    } let Z = Q.headersList.get("content-type", !0),
                    D = Z !== null ? GbQ(Z) : "failure",
                    G = D !== "failure" && D.essence === "text/event-stream";
                if (Q.status !== 200 || G === !1) {
                    this.close(), this.dispatchEvent(new Event("error"));
                    return
                }
                this.#Z = NkA, this.dispatchEvent(new Event("open")), this.#J.origin = Q.urlList[Q.urlList.length - 1].origin;
                let F = new DbQ({
                    eventSourceSettings: this.#J,
                    push: (I) => {
                        this.dispatchEvent(FbQ(I.type, I.options))
                    }
                });
                BbQ(Q.body.stream, F, (I) => {
                    if (I?.aborted === !1) this.close(), this.dispatchEvent(new Event("error"))
                })
            }, this.#Y = QbQ(A)
        }
        async #X() {
            if (this.#Z === j41) return;
            if (this.#Z = S41, this.dispatchEvent(new Event("error")), await IbQ(this.#J.reconnectionTime), this.#Z !== S41) return;
            if (this.#J.lastEventId.length) this.#D.headersList.set("last-event-id", this.#J.lastEventId, !0);
            this.#W()
        }
        close() {
            if (GT.brandCheck(this, Aa), this.#Z === j41) return;
            this.#Z = j41, this.#Y.abort(), this.#D = null
        }
        get onopen() {
            return this.#A.open
        }
        set onopen(A) {
            if (this.#A.open) this.removeEventListener("open", this.#A.open);
            if (typeof A === "function") this.#A.open = A, this.addEventListener("open", A);
            else this.#A.open = null
        }
        get onmessage() {
            return this.#A.message
        }
        set onmessage(A) {
            if (this.#A.message) this.removeEventListener("message", this.#A.message);
            if (typeof A === "function") this.#A.message = A, this.addEventListener("message", A);
            else this.#A.message = null
        }
        get onerror() {
            return this.#A.error
        }
        set onerror(A) {
            if (this.#A.error) this.removeEventListener("error", this.#A.error);
            if (typeof A === "function") this.#A.error = A, this.addEventListener("error", A);
            else this.#A.error = null
        }
    }
    var LkA = {
        CONNECTING: {
            __proto__: null,
            configurable: !1,
            enumerable: !0,
            value: S41,
            writable: !1
        },
        OPEN: {
            __proto__: null,
            configurable: !1,
            enumerable: !0,
            value: NkA,
            writable: !1
        },
        CLOSED: {
            __proto__: null,
            configurable: !1,
            enumerable: !0,
            value: j41,
            writable: !1
        }
    };
    Object.defineProperties(Aa, LkA);
    Object.defineProperties(Aa.prototype, LkA);
    Object.defineProperties(Aa.prototype, {
        close: Gg,
        onerror: Gg,
        onmessage: Gg,
        onopen: Gg,
        readyState: Gg,
        url: Gg,
        withCredentials: Gg
    });
    GT.converters.EventSourceInitDict = GT.dictionaryConverter([{
        key: "withCredentials",
        converter: GT.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "dispatcher",
        converter: GT.converters.any
    }]);
    MkA.exports = {
        EventSource: Aa,
        defaultReconnectionTime: qkA
    }
});
var F20 = E((dbQ, HQ) => {
    var JbQ = tQ1(),
        OkA = yQ1(),
        XbQ = jn(),
        VbQ = YTA(),
        KbQ = yn(),
        CbQ = e00(),
        HbQ = PTA(),
        zbQ = vTA(),
        TkA = E5(),
        Jw1 = e4(),
        {
            InvalidArgumentError: Ww1
        } = TkA,
        Ba = PPA(),
        EbQ = _Q1(),
        UbQ = MA0(),
        wbQ = KSA(),
        $bQ = OA0(),
        qbQ = KA0(),
        NbQ = wU1(),
        {
            getGlobalDispatcher: PkA,
            setGlobalDispatcher: LbQ
        } = PU1(),
        MbQ = SU1(),
        RbQ = WU1(),
        ObQ = JU1();
    Object.assign(OkA.prototype, Ba);
    dbQ.Dispatcher = OkA;
    dbQ.Client = JbQ;
    dbQ.Pool = XbQ;
    dbQ.BalancedPool = VbQ;
    dbQ.Agent = KbQ;
    dbQ.ProxyAgent = CbQ;
    dbQ.EnvHttpProxyAgent = HbQ;
    dbQ.RetryAgent = zbQ;
    dbQ.RetryHandler = NbQ;
    dbQ.DecoratorHandler = MbQ;
    dbQ.RedirectHandler = RbQ;
    dbQ.createRedirectInterceptor = ObQ;
    dbQ.interceptors = {
        redirect: $SA(),
        retry: NSA(),
        dump: RSA(),
        dns: jSA()
    };
    dbQ.buildConnector = EbQ;
    dbQ.errors = TkA;
    dbQ.util = {
        parseHeaders: Jw1.parseHeaders,
        headerNameToString: Jw1.headerNameToString
    };

    function y41(A) {
        return (B, Q, Z) => {
            if (typeof Q === "function") Z = Q, Q = null;
            if (!B || typeof B !== "string" && typeof B !== "object" && !(B instanceof URL)) throw new Ww1("invalid url");
            if (Q != null && typeof Q !== "object") throw new Ww1("invalid opts");
            if (Q && Q.path != null) {
                if (typeof Q.path !== "string") throw new Ww1("invalid opts.path");
                let F = Q.path;
                if (!Q.path.startsWith("/")) F = `/${F}`;
                B = new URL(Jw1.parseOrigin(B).origin + F)
            } else {
                if (!Q) Q = typeof B === "object" ? B : {};
                B = Jw1.parseURL(B)
            }
            let {
                agent: D,
                dispatcher: G = PkA()
            } = Q;
            if (D) throw new Ww1("unsupported opts.agent. Did you mean opts.client?");
            return A.call(G, {
                ...Q,
                origin: B.origin,
                path: B.search ? `${B.pathname}${B.search}` : B.pathname,
                method: Q.method || (Q.body ? "PUT" : "GET")
            }, Z)
        }
    }
    dbQ.setGlobalDispatcher = LbQ;
    dbQ.getGlobalDispatcher = PkA;
    var TbQ = z41().fetch;
    dbQ.fetch = async function A(B, Q = void 0) {
        try {
            return await TbQ(B, Q)
        } catch (Z) {
            if (Z && typeof Z === "object") Error.captureStackTrace(Z);
            throw Z
        }
    };
    dbQ.Headers = eh().Headers;
    dbQ.Response = C41().Response;
    dbQ.Request = dn().Request;
    dbQ.FormData = gQ1().FormData;
    dbQ.File = globalThis.File ?? W1("node:buffer").File;
    dbQ.FileReader = ijA().FileReader;
    var {
        setGlobalOrigin: PbQ,
        getGlobalOrigin: SbQ
    } = J00();
    dbQ.setGlobalOrigin = PbQ;
    dbQ.getGlobalOrigin = SbQ;
    var {
        CacheStorage: jbQ
    } = ByA(), {
        kConstruct: ybQ
    } = sU1();
    dbQ.caches = new jbQ(ybQ);
    var {
        deleteCookie: kbQ,
        getCookies: _bQ,
        getSetCookies: xbQ,
        setCookie: vbQ
    } = KyA();
    dbQ.deleteCookie = kbQ;
    dbQ.getCookies = _bQ;
    dbQ.getSetCookies = xbQ;
    dbQ.setCookie = vbQ;
    var {
        parseMIMEType: bbQ,
        serializeAMimeType: fbQ
    } = qV();
    dbQ.parseMIMEType = bbQ;
    dbQ.serializeAMimeType = fbQ;
    var {
        CloseEvent: hbQ,
        ErrorEvent: gbQ,
        MessageEvent: ubQ
    } = sn();
    dbQ.WebSocket = XkA().WebSocket;
    dbQ.CloseEvent = hbQ;
    dbQ.ErrorEvent = gbQ;
    dbQ.MessageEvent = ubQ;
    dbQ.request = y41(Ba.request);
    dbQ.stream = y41(Ba.stream);
    dbQ.pipeline = y41(Ba.pipeline);
    dbQ.connect = y41(Ba.connect);
    dbQ.upgrade = y41(Ba.upgrade);
    dbQ.MockClient = UbQ;
    dbQ.MockPool = $bQ;
    dbQ.MockAgent = wbQ;
    dbQ.mockErrors = qbQ;
    var {
        EventSource: mbQ
    } = RkA();
    dbQ.EventSource = mbQ
});
var V_A = E((c85, X_A) => {
    X_A.exports = W_A;

    function W_A(A, B, Q) {
        if (A instanceof RegExp) A = Y_A(A, Q);
        if (B instanceof RegExp) B = Y_A(B, Q);
        var Z = J_A(A, B, Q);
        return Z && {
            start: Z[0],
            end: Z[1],
            pre: Q.slice(0, Z[0]),
            body: Q.slice(Z[0] + A.length, Z[1]),
            post: Q.slice(Z[1] + B.length)
        }
    }

    function Y_A(A, B) {
        var Q = B.match(A);
        return Q ? Q[0] : null
    }
    W_A.range = J_A;

    function J_A(A, B, Q) {
        var Z, D, G, F, I, Y = Q.indexOf(A),
            W = Q.indexOf(B, Y + 1),
            J = Y;
        if (Y >= 0 && W > 0) {
            if (A === B) return [Y, W];
            Z = [], G = Q.length;
            while (J >= 0 && !I) {
                if (J == Y) Z.push(J), Y = Q.indexOf(A, J + 1);
                else if (Z.length == 1) I = [Z.pop(), W];
                else {
                    if (D = Z.pop(), D < G) G = D, F = W;
                    W = Q.indexOf(B, J + 1)
                }
                J = Y < W && Y >= 0 ? Y : W
            }
            if (Z.length) I = [G, F]
        }
        return I
    }
});
var $_A = E((l85, w_A) => {
    var K_A = V_A();
    w_A.exports = IhQ;
    var C_A = "\x00SLASH" + Math.random() + "\x00",
        H_A = "\x00OPEN" + Math.random() + "\x00",
        E20 = "\x00CLOSE" + Math.random() + "\x00",
        z_A = "\x00COMMA" + Math.random() + "\x00",
        E_A = "\x00PERIOD" + Math.random() + "\x00";

    function z20(A) {
        return parseInt(A, 10) == A ? parseInt(A, 10) : A.charCodeAt(0)
    }

    function GhQ(A) {
        return A.split("\\\\").join(C_A).split("\\{").join(H_A).split("\\}").join(E20).split("\\,").join(z_A).split("\\.").join(E_A)
    }

    function FhQ(A) {
        return A.split(C_A).join("\\").split(H_A).join("{").split(E20).join("}").split(z_A).join(",").split(E_A).join(".")
    }

    function U_A(A) {
        if (!A) return [""];
        var B = [],
            Q = K_A("{", "}", A);
        if (!Q) return A.split(",");
        var {
            pre: Z,
            body: D,
            post: G
        } = Q, F = Z.split(",");
        F[F.length - 1] += "{" + D + "}";
        var I = U_A(G);
        if (G.length) F[F.length - 1] += I.shift(), F.push.apply(F, I);
        return B.push.apply(B, F), B
    }

    function IhQ(A) {
        if (!A) return [];
        if (A.substr(0, 2) === "{}") A = "\\{\\}" + A.substr(2);
        return b41(GhQ(A), !0).map(FhQ)
    }

    function YhQ(A) {
        return "{" + A + "}"
    }

    function WhQ(A) {
        return /^-?0\d/.test(A)
    }

    function JhQ(A, B) {
        return A <= B
    }

    function XhQ(A, B) {
        return A >= B
    }

    function b41(A, B) {
        var Q = [],
            Z = K_A("{", "}", A);
        if (!Z) return [A];
        var D = Z.pre,
            G = Z.post.length ? b41(Z.post, !1) : [""];
        if (/\$$/.test(Z.pre))
            for (var F = 0; F < G.length; F++) {
                var I = D + "{" + Z.body + "}" + G[F];
                Q.push(I)
            } else {
                var Y = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/.test(Z.body),
                    W = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/.test(Z.body),
                    J = Y || W,
                    X = Z.body.indexOf(",") >= 0;
                if (!J && !X) {
                    if (Z.post.match(/,.*\}/)) return A = Z.pre + "{" + Z.body + E20 + Z.post, b41(A);
                    return [A]
                }
                var V;
                if (J) V = Z.body.split(/\.\./);
                else if (V = U_A(Z.body), V.length === 1) {
                    if (V = b41(V[0], !1).map(YhQ), V.length === 1) return G.map(function(c) {
                        return Z.pre + V[0] + c
                    })
                }
                var K;
                if (J) {
                    var C = z20(V[0]),
                        H = z20(V[1]),
                        z = Math.max(V[0].length, V[1].length),
                        $ = V.length == 3 ? Math.abs(z20(V[2])) : 1,
                        L = JhQ,
                        N = H < C;
                    if (N) $ *= -1, L = XhQ;
                    var R = V.some(WhQ);
                    K = [];
                    for (var O = C; L(O, H); O += $) {
                        var P;
                        if (W) {
                            if (P = String.fromCharCode(O), P === "\\") P = ""
                        } else if (P = String(O), R) {
                            var j = z - P.length;
                            if (j > 0) {
                                var b = new Array(j + 1).join("0");
                                if (O < 0) P = "-" + b + P.slice(1);
                                else P = b + P
                            }
                        }
                        K.push(P)
                    }
                } else {
                    K = [];
                    for (var y = 0; y < V.length; y++) K.push.apply(K, b41(V[y], !1))
                }
                for (var y = 0; y < K.length; y++)
                    for (var F = 0; F < G.length; F++) {
                        var I = D + K[y] + G[F];
                        if (!B || J || I) Q.push(I)
                    }
            }
        return Q
    }
});
var l5 = E((GxA) => {
    Object.defineProperty(GxA, "__esModule", {
        value: !0
    });
    GxA.isFunction = void 0;

    function ygQ(A) {
        return typeof A === "function"
    }
    GxA.isFunction = ygQ
});
var wk = E((IxA) => {
    Object.defineProperty(IxA, "__esModule", {
        value: !0
    });
    IxA.createErrorClass = void 0;

    function kgQ(A) {
        var B = function(Z) {
                Error.call(Z), Z.stack = new Error().stack
            },
            Q = A(B);
        return Q.prototype = Object.create(Error.prototype), Q.prototype.constructor = Q, Q
    }
    IxA.createErrorClass = kgQ
});
var x20 = E((WxA) => {
    Object.defineProperty(WxA, "__esModule", {
        value: !0
    });
    WxA.UnsubscriptionError = void 0;
    var _gQ = wk();
    WxA.UnsubscriptionError = _gQ.createErrorClass(function(A) {
        return function B(Q) {
            A(this), this.message = Q ? Q.length + ` errors occurred during unsubscription:
` + Q.map(function(Z, D) {
                return D + 1 + ") " + Z.toString()
            }).join(`
  `) : "", this.name = "UnsubscriptionError", this.errors = Q
        }
    })
});
var XT = E((XxA) => {
    Object.defineProperty(XxA, "__esModule", {
        value: !0
    });
    XxA.arrRemove = void 0;

    function xgQ(A, B) {
        if (A) {
            var Q = A.indexOf(B);
            0 <= Q && A.splice(Q, 1)
        }
    }
    XxA.arrRemove = xgQ
});
var YC = E((TV) => {
    var KxA = TV && TV.__values || function(A) {
            var B = typeof Symbol === "function" && Symbol.iterator,
                Q = B && A[B],
                Z = 0;
            if (Q) return Q.call(A);
            if (A && typeof A.length === "number") return {
                next: function() {
                    if (A && Z >= A.length) A = void 0;
                    return {
                        value: A && A[Z++],
                        done: !A
                    }
                }
            };
            throw new TypeError(B ? "Object is not iterable." : "Symbol.iterator is not defined.")
        },
        CxA = TV && TV.__read || function(A, B) {
            var Q = typeof Symbol === "function" && A[Symbol.iterator];
            if (!Q) return A;
            var Z = Q.call(A),
                D, G = [],
                F;
            try {
                while ((B === void 0 || B-- > 0) && !(D = Z.next()).done) G.push(D.value)
            } catch (I) {
                F = {
                    error: I
                }
            } finally {
                try {
                    if (D && !D.done && (Q = Z.return)) Q.call(Z)
                } finally {
                    if (F) throw F.error
                }
            }
            return G
        },
        HxA = TV && TV.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(TV, "__esModule", {
        value: !0
    });
    TV.isSubscription = TV.EMPTY_SUBSCRIPTION = TV.Subscription = void 0;
    var o41 = l5(),
        v20 = x20(),
        zxA = XT(),
        b20 = function() {
            function A(B) {
                this.initialTeardown = B, this.closed = !1, this._parentage = null, this._finalizers = null
            }
            return A.prototype.unsubscribe = function() {
                var B, Q, Z, D, G;
                if (!this.closed) {
                    this.closed = !0;
                    var F = this._parentage;
                    if (F)
                        if (this._parentage = null, Array.isArray(F)) try {
                            for (var I = KxA(F), Y = I.next(); !Y.done; Y = I.next()) {
                                var W = Y.value;
                                W.remove(this)
                            }
                        } catch (H) {
                            B = {
                                error: H
                            }
                        } finally {
                            try {
                                if (Y && !Y.done && (Q = I.return)) Q.call(I)
                            } finally {
                                if (B) throw B.error
                            }
                        } else F.remove(this);
                    var J = this.initialTeardown;
                    if (o41.isFunction(J)) try {
                        J()
                    } catch (H) {
                        G = H instanceof v20.UnsubscriptionError ? H.errors : [H]
                    }
                    var X = this._finalizers;
                    if (X) {
                        this._finalizers = null;
                        try {
                            for (var V = KxA(X), K = V.next(); !K.done; K = V.next()) {
                                var C = K.value;
                                try {
                                    ExA(C)
                                } catch (H) {
                                    if (G = G !== null && G !== void 0 ? G : [], H instanceof v20.UnsubscriptionError) G = HxA(HxA([], CxA(G)), CxA(H.errors));
                                    else G.push(H)
                                }
                            }
                        } catch (H) {
                            Z = {
                                error: H
                            }
                        } finally {
                            try {
                                if (K && !K.done && (D = V.return)) D.call(V)
                            } finally {
                                if (Z) throw Z.error
                            }
                        }
                    }
                    if (G) throw new v20.UnsubscriptionError(G)
                }
            }, A.prototype.add = function(B) {
                var Q;
                if (B && B !== this)
                    if (this.closed) ExA(B);
                    else {
                        if (B instanceof A) {
                            if (B.closed || B._hasParent(this)) return;
                            B._addParent(this)
                        }(this._finalizers = (Q = this._finalizers) !== null && Q !== void 0 ? Q : []).push(B)
                    }
            }, A.prototype._hasParent = function(B) {
                var Q = this._parentage;
                return Q === B || Array.isArray(Q) && Q.includes(B)
            }, A.prototype._addParent = function(B) {
                var Q = this._parentage;
                this._parentage = Array.isArray(Q) ? (Q.push(B), Q) : Q ? [Q, B] : B
            }, A.prototype._removeParent = function(B) {
                var Q = this._parentage;
                if (Q === B) this._parentage = null;
                else if (Array.isArray(Q)) zxA.arrRemove(Q, B)
            }, A.prototype.remove = function(B) {
                var Q = this._finalizers;
                if (Q && zxA.arrRemove(Q, B), B instanceof A) B._removeParent(this)
            }, A.EMPTY = function() {
                var B = new A;
                return B.closed = !0, B
            }(), A
        }();
    TV.Subscription = b20;
    TV.EMPTY_SUBSCRIPTION = b20.EMPTY;

    function vgQ(A) {
        return A instanceof b20 || A && "closed" in A && o41.isFunction(A.remove) && o41.isFunction(A.add) && o41.isFunction(A.unsubscribe)
    }
    TV.isSubscription = vgQ;

    function ExA(A) {
        if (o41.isFunction(A)) A();
        else A.unsubscribe()
    }
});
var Ha = E((UxA) => {
    Object.defineProperty(UxA, "__esModule", {
        value: !0
    });
    UxA.config = void 0;
    UxA.config = {
        onUnhandledError: null,
        onStoppedNotification: null,
        Promise: void 0,
        useDeprecatedSynchronousErrorHandling: !1,
        useDeprecatedNextContext: !1
    }
});
var f20 = E((GL) => {
    var $xA = GL && GL.__read || function(A, B) {
            var Q = typeof Symbol === "function" && A[Symbol.iterator];
            if (!Q) return A;
            var Z = Q.call(A),
                D, G = [],
                F;
            try {
                while ((B === void 0 || B-- > 0) && !(D = Z.next()).done) G.push(D.value)
            } catch (I) {
                F = {
                    error: I
                }
            } finally {
                try {
                    if (D && !D.done && (Q = Z.return)) Q.call(Z)
                } finally {
                    if (F) throw F.error
                }
            }
            return G
        },
        qxA = GL && GL.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(GL, "__esModule", {
        value: !0
    });
    GL.timeoutProvider = void 0;
    GL.timeoutProvider = {
        setTimeout: function(A, B) {
            var Q = [];
            for (var Z = 2; Z < arguments.length; Z++) Q[Z - 2] = arguments[Z];
            var D = GL.timeoutProvider.delegate;
            if (D === null || D === void 0 ? void 0 : D.setTimeout) return D.setTimeout.apply(D, qxA([A, B], $xA(Q)));
            return setTimeout.apply(void 0, qxA([A, B], $xA(Q)))
        },
        clearTimeout: function(A) {
            var B = GL.timeoutProvider.delegate;
            return ((B === null || B === void 0 ? void 0 : B.clearTimeout) || clearTimeout)(A)
        },
        delegate: void 0
    }
});
var h20 = E((NxA) => {
    Object.defineProperty(NxA, "__esModule", {
        value: !0
    });
    NxA.reportUnhandledError = void 0;
    var bgQ = Ha(),
        fgQ = f20();

    function hgQ(A) {
        fgQ.timeoutProvider.setTimeout(function() {
            var B = bgQ.config.onUnhandledError;
            if (B) B(A);
            else throw A
        })
    }
    NxA.reportUnhandledError = hgQ
});
var TY = E((MxA) => {
    Object.defineProperty(MxA, "__esModule", {
        value: !0
    });
    MxA.noop = void 0;

    function ggQ() {}
    MxA.noop = ggQ
});
var PxA = E((OxA) => {
    Object.defineProperty(OxA, "__esModule", {
        value: !0
    });
    OxA.createNotification = OxA.nextNotification = OxA.errorNotification = OxA.COMPLETE_NOTIFICATION = void 0;
    OxA.COMPLETE_NOTIFICATION = function() {
        return iw1("C", void 0, void 0)
    }();

    function ugQ(A) {
        return iw1("E", void 0, A)
    }
    OxA.errorNotification = ugQ;

    function mgQ(A) {
        return iw1("N", A, void 0)
    }
    OxA.nextNotification = mgQ;

    function iw1(A, B, Q) {
        return {
            kind: A,
            value: B,
            error: Q
        }
    }
    OxA.createNotification = iw1
});
var nw1 = E((jxA) => {
    Object.defineProperty(jxA, "__esModule", {
        value: !0
    });
    jxA.captureError = jxA.errorContext = void 0;
    var SxA = Ha(),
        zg = null;

    function pgQ(A) {
        if (SxA.config.useDeprecatedSynchronousErrorHandling) {
            var B = !zg;
            if (B) zg = {
                errorThrown: !1,
                error: null
            };
            if (A(), B) {
                var Q = zg,
                    Z = Q.errorThrown,
                    D = Q.error;
                if (zg = null, Z) throw D
            }
        } else A()
    }
    jxA.errorContext = pgQ;

    function igQ(A) {
        if (SxA.config.useDeprecatedSynchronousErrorHandling && zg) zg.errorThrown = !0, zg.error = A
    }
    jxA.captureError = igQ
});
var za = E((xw) => {
    var xxA = xw && xw.__extends || function() {
        var A = function(B, Q) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(Z, D) {
                Z.__proto__ = D
            } || function(Z, D) {
                for (var G in D)
                    if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
            }, A(B, Q)
        };
        return function(B, Q) {
            if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
            A(B, Q);

            function Z() {
                this.constructor = B
            }
            B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
        }
    }();
    Object.defineProperty(xw, "__esModule", {
        value: !0
    });
    xw.EMPTY_OBSERVER = xw.SafeSubscriber = xw.Subscriber = void 0;
    var agQ = l5(),
        kxA = YC(),
        d20 = Ha(),
        sgQ = h20(),
        _xA = TY(),
        g20 = PxA(),
        rgQ = f20(),
        ogQ = nw1(),
        vxA = function(A) {
            xxA(B, A);

            function B(Q) {
                var Z = A.call(this) || this;
                if (Z.isStopped = !1, Q) {
                    if (Z.destination = Q, kxA.isSubscription(Q)) Q.add(Z)
                } else Z.destination = xw.EMPTY_OBSERVER;
                return Z
            }
            return B.create = function(Q, Z, D) {
                return new bxA(Q, Z, D)
            }, B.prototype.next = function(Q) {
                if (this.isStopped) m20(g20.nextNotification(Q), this);
                else this._next(Q)
            }, B.prototype.error = function(Q) {
                if (this.isStopped) m20(g20.errorNotification(Q), this);
                else this.isStopped = !0, this._error(Q)
            }, B.prototype.complete = function() {
                if (this.isStopped) m20(g20.COMPLETE_NOTIFICATION, this);
                else this.isStopped = !0, this._complete()
            }, B.prototype.unsubscribe = function() {
                if (!this.closed) this.isStopped = !0, A.prototype.unsubscribe.call(this), this.destination = null
            }, B.prototype._next = function(Q) {
                this.destination.next(Q)
            }, B.prototype._error = function(Q) {
                try {
                    this.destination.error(Q)
                } finally {
                    this.unsubscribe()
                }
            }, B.prototype._complete = function() {
                try {
                    this.destination.complete()
                } finally {
                    this.unsubscribe()
                }
            }, B
        }(kxA.Subscription);
    xw.Subscriber = vxA;
    var tgQ = Function.prototype.bind;

    function u20(A, B) {
        return tgQ.call(A, B)
    }
    var egQ = function() {
            function A(B) {
                this.partialObserver = B
            }
            return A.prototype.next = function(B) {
                var Q = this.partialObserver;
                if (Q.next) try {
                    Q.next(B)
                } catch (Z) {
                    aw1(Z)
                }
            }, A.prototype.error = function(B) {
                var Q = this.partialObserver;
                if (Q.error) try {
                    Q.error(B)
                } catch (Z) {
                    aw1(Z)
                } else aw1(B)
            }, A.prototype.complete = function() {
                var B = this.partialObserver;
                if (B.complete) try {
                    B.complete()
                } catch (Q) {
                    aw1(Q)
                }
            }, A
        }(),
        bxA = function(A) {
            xxA(B, A);

            function B(Q, Z, D) {
                var G = A.call(this) || this,
                    F;
                if (agQ.isFunction(Q) || !Q) F = {
                    next: Q !== null && Q !== void 0 ? Q : void 0,
                    error: Z !== null && Z !== void 0 ? Z : void 0,
                    complete: D !== null && D !== void 0 ? D : void 0
                };
                else {
                    var I;
                    if (G && d20.config.useDeprecatedNextContext) I = Object.create(Q), I.unsubscribe = function() {
                        return G.unsubscribe()
                    }, F = {
                        next: Q.next && u20(Q.next, I),
                        error: Q.error && u20(Q.error, I),
                        complete: Q.complete && u20(Q.complete, I)
                    };
                    else F = Q
                }
                return G.destination = new egQ(F), G
            }
            return B
        }(vxA);
    xw.SafeSubscriber = bxA;

    function aw1(A) {
        if (d20.config.useDeprecatedSynchronousErrorHandling) ogQ.captureError(A);
        else sgQ.reportUnhandledError(A)
    }

    function AuQ(A) {
        throw A
    }

    function m20(A, B) {
        var Q = d20.config.onStoppedNotification;
        Q && rgQ.timeoutProvider.setTimeout(function() {
            return Q(A, B)
        })
    }
    xw.EMPTY_OBSERVER = {
        closed: !0,
        next: _xA.noop,
        error: AuQ,
        complete: _xA.noop
    }
});
var t41 = E((fxA) => {
    Object.defineProperty(fxA, "__esModule", {
        value: !0
    });
    fxA.observable = void 0;
    fxA.observable = function() {
        return typeof Symbol === "function" && Symbol.observable || "@@observable"
    }()
});
var PY = E((gxA) => {
    Object.defineProperty(gxA, "__esModule", {
        value: !0
    });
    gxA.identity = void 0;

    function BuQ(A) {
        return A
    }
    gxA.identity = BuQ
});
var e41 = E((dxA) => {
    Object.defineProperty(dxA, "__esModule", {
        value: !0
    });
    dxA.pipeFromArray = dxA.pipe = void 0;
    var QuQ = PY();

    function ZuQ() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        return mxA(A)
    }
    dxA.pipe = ZuQ;

    function mxA(A) {
        if (A.length === 0) return QuQ.identity;
        if (A.length === 1) return A[0];
        return function B(Q) {
            return A.reduce(function(Z, D) {
                return D(Z)
            }, Q)
        }
    }
    dxA.pipeFromArray = mxA
});
var I3 = E((pxA) => {
    Object.defineProperty(pxA, "__esModule", {
        value: !0
    });
    pxA.Observable = void 0;
    var l20 = za(),
        GuQ = YC(),
        FuQ = t41(),
        IuQ = e41(),
        YuQ = Ha(),
        c20 = l5(),
        WuQ = nw1(),
        JuQ = function() {
            function A(B) {
                if (B) this._subscribe = B
            }
            return A.prototype.lift = function(B) {
                var Q = new A;
                return Q.source = this, Q.operator = B, Q
            }, A.prototype.subscribe = function(B, Q, Z) {
                var D = this,
                    G = VuQ(B) ? B : new l20.SafeSubscriber(B, Q, Z);
                return WuQ.errorContext(function() {
                    var F = D,
                        I = F.operator,
                        Y = F.source;
                    G.add(I ? I.call(G, Y) : Y ? D._subscribe(G) : D._trySubscribe(G))
                }), G
            }, A.prototype._trySubscribe = function(B) {
                try {
                    return this._subscribe(B)
                } catch (Q) {
                    B.error(Q)
                }
            }, A.prototype.forEach = function(B, Q) {
                var Z = this;
                return Q = lxA(Q), new Q(function(D, G) {
                    var F = new l20.SafeSubscriber({
                        next: function(I) {
                            try {
                                B(I)
                            } catch (Y) {
                                G(Y), F.unsubscribe()
                            }
                        },
                        error: G,
                        complete: D
                    });
                    Z.subscribe(F)
                })
            }, A.prototype._subscribe = function(B) {
                var Q;
                return (Q = this.source) === null || Q === void 0 ? void 0 : Q.subscribe(B)
            }, A.prototype[FuQ.observable] = function() {
                return this
            }, A.prototype.pipe = function() {
                var B = [];
                for (var Q = 0; Q < arguments.length; Q++) B[Q] = arguments[Q];
                return IuQ.pipeFromArray(B)(this)
            }, A.prototype.toPromise = function(B) {
                var Q = this;
                return B = lxA(B), new B(function(Z, D) {
                    var G;
                    Q.subscribe(function(F) {
                        return G = F
                    }, function(F) {
                        return D(F)
                    }, function() {
                        return Z(G)
                    })
                })
            }, A.create = function(B) {
                return new A(B)
            }, A
        }();
    pxA.Observable = JuQ;

    function lxA(A) {
        var B;
        return (B = A !== null && A !== void 0 ? A : YuQ.config.Promise) !== null && B !== void 0 ? B : Promise
    }

    function XuQ(A) {
        return A && c20.isFunction(A.next) && c20.isFunction(A.error) && c20.isFunction(A.complete)
    }

    function VuQ(A) {
        return A && A instanceof l20.Subscriber || XuQ(A) && GuQ.isSubscription(A)
    }
});
var FB = E((axA) => {
    Object.defineProperty(axA, "__esModule", {
        value: !0
    });
    axA.operate = axA.hasLift = void 0;
    var KuQ = l5();

    function nxA(A) {
        return KuQ.isFunction(A === null || A === void 0 ? void 0 : A.lift)
    }
    axA.hasLift = nxA;

    function CuQ(A) {
        return function(B) {
            if (nxA(B)) return B.lift(function(Q) {
                try {
                    return A(Q, this)
                } catch (Z) {
                    this.error(Z)
                }
            });
            throw new TypeError("Unable to lift unknown Observable type")
        }
    }
    axA.operate = CuQ
});
var U9 = E(($k) => {
    var zuQ = $k && $k.__extends || function() {
        var A = function(B, Q) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(Z, D) {
                Z.__proto__ = D
            } || function(Z, D) {
                for (var G in D)
                    if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
            }, A(B, Q)
        };
        return function(B, Q) {
            if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
            A(B, Q);

            function Z() {
                this.constructor = B
            }
            B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
        }
    }();
    Object.defineProperty($k, "__esModule", {
        value: !0
    });
    $k.OperatorSubscriber = $k.createOperatorSubscriber = void 0;
    var EuQ = za();

    function UuQ(A, B, Q, Z, D) {
        return new rxA(A, B, Q, Z, D)
    }
    $k.createOperatorSubscriber = UuQ;
    var rxA = function(A) {
        zuQ(B, A);

        function B(Q, Z, D, G, F, I) {
            var Y = A.call(this, Q) || this;
            return Y.onFinalize = F, Y.shouldUnsubscribe = I, Y._next = Z ? function(W) {
                try {
                    Z(W)
                } catch (J) {
                    Q.error(J)
                }
            } : A.prototype._next, Y._error = G ? function(W) {
                try {
                    G(W)
                } catch (J) {
                    Q.error(J)
                } finally {
                    this.unsubscribe()
                }
            } : A.prototype._error, Y._complete = D ? function() {
                try {
                    D()
                } catch (W) {
                    Q.error(W)
                } finally {
                    this.unsubscribe()
                }
            } : A.prototype._complete, Y
        }
        return B.prototype.unsubscribe = function() {
            var Q;
            if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
                var Z = this.closed;
                A.prototype.unsubscribe.call(this), !Z && ((Q = this.onFinalize) === null || Q === void 0 || Q.call(this))
            }
        }, B
    }(EuQ.Subscriber);
    $k.OperatorSubscriber = rxA
});
var sw1 = E((oxA) => {
    Object.defineProperty(oxA, "__esModule", {
        value: !0
    });
    oxA.refCount = void 0;
    var wuQ = FB(),
        $uQ = U9();

    function quQ() {
        return wuQ.operate(function(A, B) {
            var Q = null;
            A._refCount++;
            var Z = $uQ.createOperatorSubscriber(B, void 0, void 0, void 0, function() {
                if (!A || A._refCount <= 0 || 0 < --A._refCount) {
                    Q = null;
                    return
                }
                var D = A._connection,
                    G = Q;
                if (Q = null, D && (!G || D === G)) D.unsubscribe();
                B.unsubscribe()
            });
            if (A.subscribe(Z), !Z.closed) Q = A.connect()
        })
    }
    oxA.refCount = quQ
});
var A61 = E((Ea) => {
    var NuQ = Ea && Ea.__extends || function() {
        var A = function(B, Q) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(Z, D) {
                Z.__proto__ = D
            } || function(Z, D) {
                for (var G in D)
                    if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
            }, A(B, Q)
        };
        return function(B, Q) {
            if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
            A(B, Q);

            function Z() {
                this.constructor = B
            }
            B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
        }
    }();
    Object.defineProperty(Ea, "__esModule", {
        value: !0
    });
    Ea.ConnectableObservable = void 0;
    var LuQ = I3(),
        exA = YC(),
        MuQ = sw1(),
        RuQ = U9(),
        OuQ = FB(),
        TuQ = function(A) {
            NuQ(B, A);

            function B(Q, Z) {
                var D = A.call(this) || this;
                if (D.source = Q, D.subjectFactory = Z, D._subject = null, D._refCount = 0, D._connection = null, OuQ.hasLift(Q)) D.lift = Q.lift;
                return D
            }
            return B.prototype._subscribe = function(Q) {
                return this.getSubject().subscribe(Q)
            }, B.prototype.getSubject = function() {
                var Q = this._subject;
                if (!Q || Q.isStopped) this._subject = this.subjectFactory();
                return this._subject
            }, B.prototype._teardown = function() {
                this._refCount = 0;
                var Q = this._connection;
                this._subject = this._connection = null, Q === null || Q === void 0 || Q.unsubscribe()
            }, B.prototype.connect = function() {
                var Q = this,
                    Z = this._connection;
                if (!Z) {
                    Z = this._connection = new exA.Subscription;
                    var D = this.getSubject();
                    if (Z.add(this.source.subscribe(RuQ.createOperatorSubscriber(D, void 0, function() {
                            Q._teardown(), D.complete()
                        }, function(G) {
                            Q._teardown(), D.error(G)
                        }, function() {
                            return Q._teardown()
                        }))), Z.closed) this._connection = null, Z = exA.Subscription.EMPTY
                }
                return Z
            }, B.prototype.refCount = function() {
                return MuQ.refCount()(this)
            }, B
        }(LuQ.Observable);
    Ea.ConnectableObservable = TuQ
});
var BvA = E((AvA) => {
    Object.defineProperty(AvA, "__esModule", {
        value: !0
    });
    AvA.performanceTimestampProvider = void 0;
    AvA.performanceTimestampProvider = {
        now: function() {
            return (AvA.performanceTimestampProvider.delegate || performance).now()
        },
        delegate: void 0
    }
});
var i20 = E((vw) => {
    var QvA = vw && vw.__read || function(A, B) {
            var Q = typeof Symbol === "function" && A[Symbol.iterator];
            if (!Q) return A;
            var Z = Q.call(A),
                D, G = [],
                F;
            try {
                while ((B === void 0 || B-- > 0) && !(D = Z.next()).done) G.push(D.value)
            } catch (I) {
                F = {
                    error: I
                }
            } finally {
                try {
                    if (D && !D.done && (Q = Z.return)) Q.call(Z)
                } finally {
                    if (F) throw F.error
                }
            }
            return G
        },
        ZvA = vw && vw.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(vw, "__esModule", {
        value: !0
    });
    vw.animationFrameProvider = void 0;
    var PuQ = YC();
    vw.animationFrameProvider = {
        schedule: function(A) {
            var B = requestAnimationFrame,
                Q = cancelAnimationFrame,
                Z = vw.animationFrameProvider.delegate;
            if (Z) B = Z.requestAnimationFrame, Q = Z.cancelAnimationFrame;
            var D = B(function(G) {
                Q = void 0, A(G)
            });
            return new PuQ.Subscription(function() {
                return Q === null || Q === void 0 ? void 0 : Q(D)
            })
        },
        requestAnimationFrame: function() {
            var A = [];
            for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
            var Q = vw.animationFrameProvider.delegate;
            return ((Q === null || Q === void 0 ? void 0 : Q.requestAnimationFrame) || requestAnimationFrame).apply(void 0, ZvA([], QvA(A)))
        },
        cancelAnimationFrame: function() {
            var A = [];
            for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
            var Q = vw.animationFrameProvider.delegate;
            return ((Q === null || Q === void 0 ? void 0 : Q.cancelAnimationFrame) || cancelAnimationFrame).apply(void 0, ZvA([], QvA(A)))
        },
        delegate: void 0
    }
});
var YvA = E((FvA) => {
    Object.defineProperty(FvA, "__esModule", {
        value: !0
    });
    FvA.animationFrames = void 0;
    var SuQ = I3(),
        juQ = BvA(),
        DvA = i20();

    function yuQ(A) {
        return A ? GvA(A) : kuQ
    }
    FvA.animationFrames = yuQ;

    function GvA(A) {
        return new SuQ.Observable(function(B) {
            var Q = A || juQ.performanceTimestampProvider,
                Z = Q.now(),
                D = 0,
                G = function() {
                    if (!B.closed) D = DvA.animationFrameProvider.requestAnimationFrame(function(F) {
                        D = 0;
                        var I = Q.now();
                        B.next({
                            timestamp: A ? I : F,
                            elapsed: I - Z
                        }), G()
                    })
                };
            return G(),
                function() {
                    if (D) DvA.animationFrameProvider.cancelAnimationFrame(D)
                }
        })
    }
    var kuQ = GvA()
});
var n20 = E((WvA) => {
    Object.defineProperty(WvA, "__esModule", {
        value: !0
    });
    WvA.ObjectUnsubscribedError = void 0;
    var _uQ = wk();
    WvA.ObjectUnsubscribedError = _uQ.createErrorClass(function(A) {
        return function B() {
            A(this), this.name = "ObjectUnsubscribedError", this.message = "object unsubscribed"
        }
    })
});
var SY = E((FL) => {
    var VvA = FL && FL.__extends || function() {
            var A = function(B, Q) {
                return A = Object.setPrototypeOf || {
                    __proto__: []
                }
                instanceof Array && function(Z, D) {
                    Z.__proto__ = D
                } || function(Z, D) {
                    for (var G in D)
                        if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
                }, A(B, Q)
            };
            return function(B, Q) {
                if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
                A(B, Q);

                function Z() {
                    this.constructor = B
                }
                B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
            }
        }(),
        xuQ = FL && FL.__values || function(A) {
            var B = typeof Symbol === "function" && Symbol.iterator,
                Q = B && A[B],
                Z = 0;
            if (Q) return Q.call(A);
            if (A && typeof A.length === "number") return {
                next: function() {
                    if (A && Z >= A.length) A = void 0;
                    return {
                        value: A && A[Z++],
                        done: !A
                    }
                }
            };
            throw new TypeError(B ? "Object is not iterable." : "Symbol.iterator is not defined.")
        };
    Object.defineProperty(FL, "__esModule", {
        value: !0
    });
    FL.AnonymousSubject = FL.Subject = void 0;
    var XvA = I3(),
        s20 = YC(),
        vuQ = n20(),
        buQ = XT(),
        a20 = nw1(),
        KvA = function(A) {
            VvA(B, A);

            function B() {
                var Q = A.call(this) || this;
                return Q.closed = !1, Q.currentObservers = null, Q.observers = [], Q.isStopped = !1, Q.hasError = !1, Q.thrownError = null, Q
            }
            return B.prototype.lift = function(Q) {
                var Z = new r20(this, this);
                return Z.operator = Q, Z
            }, B.prototype._throwIfClosed = function() {
                if (this.closed) throw new vuQ.ObjectUnsubscribedError
            }, B.prototype.next = function(Q) {
                var Z = this;
                a20.errorContext(function() {
                    var D, G;
                    if (Z._throwIfClosed(), !Z.isStopped) {
                        if (!Z.currentObservers) Z.currentObservers = Array.from(Z.observers);
                        try {
                            for (var F = xuQ(Z.currentObservers), I = F.next(); !I.done; I = F.next()) {
                                var Y = I.value;
                                Y.next(Q)
                            }
                        } catch (W) {
                            D = {
                                error: W
                            }
                        } finally {
                            try {
                                if (I && !I.done && (G = F.return)) G.call(F)
                            } finally {
                                if (D) throw D.error
                            }
                        }
                    }
                })
            }, B.prototype.error = function(Q) {
                var Z = this;
                a20.errorContext(function() {
                    if (Z._throwIfClosed(), !Z.isStopped) {
                        Z.hasError = Z.isStopped = !0, Z.thrownError = Q;
                        var D = Z.observers;
                        while (D.length) D.shift().error(Q)
                    }
                })
            }, B.prototype.complete = function() {
                var Q = this;
                a20.errorContext(function() {
                    if (Q._throwIfClosed(), !Q.isStopped) {
                        Q.isStopped = !0;
                        var Z = Q.observers;
                        while (Z.length) Z.shift().complete()
                    }
                })
            }, B.prototype.unsubscribe = function() {
                this.isStopped = this.closed = !0, this.observers = this.currentObservers = null
            }, Object.defineProperty(B.prototype, "observed", {
                get: function() {
                    var Q;
                    return ((Q = this.observers) === null || Q === void 0 ? void 0 : Q.length) > 0
                },
                enumerable: !1,
                configurable: !0
            }), B.prototype._trySubscribe = function(Q) {
                return this._throwIfClosed(), A.prototype._trySubscribe.call(this, Q)
            }, B.prototype._subscribe = function(Q) {
                return this._throwIfClosed(), this._checkFinalizedStatuses(Q), this._innerSubscribe(Q)
            }, B.prototype._innerSubscribe = function(Q) {
                var Z = this,
                    D = this,
                    G = D.hasError,
                    F = D.isStopped,
                    I = D.observers;
                if (G || F) return s20.EMPTY_SUBSCRIPTION;
                return this.currentObservers = null, I.push(Q), new s20.Subscription(function() {
                    Z.currentObservers = null, buQ.arrRemove(I, Q)
                })
            }, B.prototype._checkFinalizedStatuses = function(Q) {
                var Z = this,
                    D = Z.hasError,
                    G = Z.thrownError,
                    F = Z.isStopped;
                if (D) Q.error(G);
                else if (F) Q.complete()
            }, B.prototype.asObservable = function() {
                var Q = new XvA.Observable;
                return Q.source = this, Q
            }, B.create = function(Q, Z) {
                return new r20(Q, Z)
            }, B
        }(XvA.Observable);
    FL.Subject = KvA;
    var r20 = function(A) {
        VvA(B, A);

        function B(Q, Z) {
            var D = A.call(this) || this;
            return D.destination = Q, D.source = Z, D
        }
        return B.prototype.next = function(Q) {
            var Z, D;
            (D = (Z = this.destination) === null || Z === void 0 ? void 0 : Z.next) === null || D === void 0 || D.call(Z, Q)
        }, B.prototype.error = function(Q) {
            var Z, D;
            (D = (Z = this.destination) === null || Z === void 0 ? void 0 : Z.error) === null || D === void 0 || D.call(Z, Q)
        }, B.prototype.complete = function() {
            var Q, Z;
            (Z = (Q = this.destination) === null || Q === void 0 ? void 0 : Q.complete) === null || Z === void 0 || Z.call(Q)
        }, B.prototype._subscribe = function(Q) {
            var Z, D;
            return (D = (Z = this.source) === null || Z === void 0 ? void 0 : Z.subscribe(Q)) !== null && D !== void 0 ? D : s20.EMPTY_SUBSCRIPTION
        }, B
    }(KvA);
    FL.AnonymousSubject = r20
});
var o20 = E((Ua) => {
    var fuQ = Ua && Ua.__extends || function() {
        var A = function(B, Q) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(Z, D) {
                Z.__proto__ = D
            } || function(Z, D) {
                for (var G in D)
                    if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
            }, A(B, Q)
        };
        return function(B, Q) {
            if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
            A(B, Q);

            function Z() {
                this.constructor = B
            }
            B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
        }
    }();
    Object.defineProperty(Ua, "__esModule", {
        value: !0
    });
    Ua.BehaviorSubject = void 0;
    var huQ = SY(),
        guQ = function(A) {
            fuQ(B, A);

            function B(Q) {
                var Z = A.call(this) || this;
                return Z._value = Q, Z
            }
            return Object.defineProperty(B.prototype, "value", {
                get: function() {
                    return this.getValue()
                },
                enumerable: !1,
                configurable: !0
            }), B.prototype._subscribe = function(Q) {
                var Z = A.prototype._subscribe.call(this, Q);
                return !Z.closed && Q.next(this._value), Z
            }, B.prototype.getValue = function() {
                var Q = this,
                    Z = Q.hasError,
                    D = Q.thrownError,
                    G = Q._value;
                if (Z) throw D;
                return this._throwIfClosed(), G
            }, B.prototype.next = function(Q) {
                A.prototype.next.call(this, this._value = Q)
            }, B
        }(huQ.Subject);
    Ua.BehaviorSubject = guQ
});
var rw1 = E((CvA) => {
    Object.defineProperty(CvA, "__esModule", {
        value: !0
    });
    CvA.dateTimestampProvider = void 0;
    CvA.dateTimestampProvider = {
        now: function() {
            return (CvA.dateTimestampProvider.delegate || Date).now()
        },
        delegate: void 0
    }
});
var ow1 = E((wa) => {
    var uuQ = wa && wa.__extends || function() {
        var A = function(B, Q) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(Z, D) {
                Z.__proto__ = D
            } || function(Z, D) {
                for (var G in D)
                    if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
            }, A(B, Q)
        };
        return function(B, Q) {
            if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
            A(B, Q);

            function Z() {
                this.constructor = B
            }
            B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
        }
    }();
    Object.defineProperty(wa, "__esModule", {
        value: !0
    });
    wa.ReplaySubject = void 0;
    var muQ = SY(),
        duQ = rw1(),
        cuQ = function(A) {
            uuQ(B, A);

            function B(Q, Z, D) {
                if (Q === void 0) Q = 1 / 0;
                if (Z === void 0) Z = 1 / 0;
                if (D === void 0) D = duQ.dateTimestampProvider;
                var G = A.call(this) || this;
                return G._bufferSize = Q, G._windowTime = Z, G._timestampProvider = D, G._buffer = [], G._infiniteTimeWindow = !0, G._infiniteTimeWindow = Z === 1 / 0, G._bufferSize = Math.max(1, Q), G._windowTime = Math.max(1, Z), G
            }
            return B.prototype.next = function(Q) {
                var Z = this,
                    D = Z.isStopped,
                    G = Z._buffer,
                    F = Z._infiniteTimeWindow,
                    I = Z._timestampProvider,
                    Y = Z._windowTime;
                if (!D) G.push(Q), !F && G.push(I.now() + Y);
                this._trimBuffer(), A.prototype.next.call(this, Q)
            }, B.prototype._subscribe = function(Q) {
                this._throwIfClosed(), this._trimBuffer();
                var Z = this._innerSubscribe(Q),
                    D = this,
                    G = D._infiniteTimeWindow,
                    F = D._buffer,
                    I = F.slice();
                for (var Y = 0; Y < I.length && !Q.closed; Y += G ? 1 : 2) Q.next(I[Y]);
                return this._checkFinalizedStatuses(Q), Z
            }, B.prototype._trimBuffer = function() {
                var Q = this,
                    Z = Q._bufferSize,
                    D = Q._timestampProvider,
                    G = Q._buffer,
                    F = Q._infiniteTimeWindow,
                    I = (F ? 1 : 2) * Z;
                if (Z < 1 / 0 && I < G.length && G.splice(0, G.length - I), !F) {
                    var Y = D.now(),
                        W = 0;
                    for (var J = 1; J < G.length && G[J] <= Y; J += 2) W = J;
                    W && G.splice(0, W + 1)
                }
            }, B
        }(muQ.Subject);
    wa.ReplaySubject = cuQ
});
var tw1 = E(($a) => {
    var luQ = $a && $a.__extends || function() {
        var A = function(B, Q) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(Z, D) {
                Z.__proto__ = D
            } || function(Z, D) {
                for (var G in D)
                    if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
            }, A(B, Q)
        };
        return function(B, Q) {
            if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
            A(B, Q);

            function Z() {
                this.constructor = B
            }
            B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
        }
    }();
    Object.defineProperty($a, "__esModule", {
        value: !0
    });
    $a.AsyncSubject = void 0;
    var puQ = SY(),
        iuQ = function(A) {
            luQ(B, A);

            function B() {
                var Q = A !== null && A.apply(this, arguments) || this;
                return Q._value = null, Q._hasValue = !1, Q._isComplete = !1, Q
            }
            return B.prototype._checkFinalizedStatuses = function(Q) {
                var Z = this,
                    D = Z.hasError,
                    G = Z._hasValue,
                    F = Z._value,
                    I = Z.thrownError,
                    Y = Z.isStopped,
                    W = Z._isComplete;
                if (D) Q.error(I);
                else if (Y || W) G && Q.next(F), Q.complete()
            }, B.prototype.next = function(Q) {
                if (!this.isStopped) this._value = Q, this._hasValue = !0
            }, B.prototype.complete = function() {
                var Q = this,
                    Z = Q._hasValue,
                    D = Q._value,
                    G = Q._isComplete;
                if (!G) this._isComplete = !0, Z && A.prototype.next.call(this, D), A.prototype.complete.call(this)
            }, B
        }(puQ.Subject);
    $a.AsyncSubject = iuQ
});
var HvA = E((qa) => {
    var nuQ = qa && qa.__extends || function() {
        var A = function(B, Q) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(Z, D) {
                Z.__proto__ = D
            } || function(Z, D) {
                for (var G in D)
                    if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
            }, A(B, Q)
        };
        return function(B, Q) {
            if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
            A(B, Q);

            function Z() {
                this.constructor = B
            }
            B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
        }
    }();
    Object.defineProperty(qa, "__esModule", {
        value: !0
    });
    qa.Action = void 0;
    var auQ = YC(),
        suQ = function(A) {
            nuQ(B, A);

            function B(Q, Z) {
                return A.call(this) || this
            }
            return B.prototype.schedule = function(Q, Z) {
                if (Z === void 0) Z = 0;
                return this
            }, B
        }(auQ.Subscription);
    qa.Action = suQ
});
var UvA = E((IL) => {
    var zvA = IL && IL.__read || function(A, B) {
            var Q = typeof Symbol === "function" && A[Symbol.iterator];
            if (!Q) return A;
            var Z = Q.call(A),
                D, G = [],
                F;
            try {
                while ((B === void 0 || B-- > 0) && !(D = Z.next()).done) G.push(D.value)
            } catch (I) {
                F = {
                    error: I
                }
            } finally {
                try {
                    if (D && !D.done && (Q = Z.return)) Q.call(Z)
                } finally {
                    if (F) throw F.error
                }
            }
            return G
        },
        EvA = IL && IL.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(IL, "__esModule", {
        value: !0
    });
    IL.intervalProvider = void 0;
    IL.intervalProvider = {
        setInterval: function(A, B) {
            var Q = [];
            for (var Z = 2; Z < arguments.length; Z++) Q[Z - 2] = arguments[Z];
            var D = IL.intervalProvider.delegate;
            if (D === null || D === void 0 ? void 0 : D.setInterval) return D.setInterval.apply(D, EvA([A, B], zvA(Q)));
            return setInterval.apply(void 0, EvA([A, B], zvA(Q)))
        },
        clearInterval: function(A) {
            var B = IL.intervalProvider.delegate;
            return ((B === null || B === void 0 ? void 0 : B.clearInterval) || clearInterval)(A)
        },
        delegate: void 0
    }
});
var La = E((Na) => {
    var ruQ = Na && Na.__extends || function() {
        var A = function(B, Q) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(Z, D) {
                Z.__proto__ = D
            } || function(Z, D) {
                for (var G in D)
                    if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
            }, A(B, Q)
        };
        return function(B, Q) {
            if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
            A(B, Q);

            function Z() {
                this.constructor = B
            }
            B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
        }
    }();
    Object.defineProperty(Na, "__esModule", {
        value: !0
    });
    Na.AsyncAction = void 0;
    var ouQ = HvA(),
        wvA = UvA(),
        tuQ = XT(),
        euQ = function(A) {
            ruQ(B, A);

            function B(Q, Z) {
                var D = A.call(this, Q, Z) || this;
                return D.scheduler = Q, D.work = Z, D.pending = !1, D
            }
            return B.prototype.schedule = function(Q, Z) {
                var D;
                if (Z === void 0) Z = 0;
                if (this.closed) return this;
                this.state = Q;
                var G = this.id,
                    F = this.scheduler;
                if (G != null) this.id = this.recycleAsyncId(F, G, Z);
                return this.pending = !0, this.delay = Z, this.id = (D = this.id) !== null && D !== void 0 ? D : this.requestAsyncId(F, this.id, Z), this
            }, B.prototype.requestAsyncId = function(Q, Z, D) {
                if (D === void 0) D = 0;
                return wvA.intervalProvider.setInterval(Q.flush.bind(Q, this), D)
            }, B.prototype.recycleAsyncId = function(Q, Z, D) {
                if (D === void 0) D = 0;
                if (D != null && this.delay === D && this.pending === !1) return Z;
                if (Z != null) wvA.intervalProvider.clearInterval(Z);
                return
            }, B.prototype.execute = function(Q, Z) {
                if (this.closed) return new Error("executing a cancelled action");
                this.pending = !1;
                var D = this._execute(Q, Z);
                if (D) return D;
                else if (this.pending === !1 && this.id != null) this.id = this.recycleAsyncId(this.scheduler, this.id, null)
            }, B.prototype._execute = function(Q, Z) {
                var D = !1,
                    G;
                try {
                    this.work(Q)
                } catch (F) {
                    D = !0, G = F ? F : new Error("Scheduled action threw falsy error")
                }
                if (D) return this.unsubscribe(), G
            }, B.prototype.unsubscribe = function() {
                if (!this.closed) {
                    var Q = this,
                        Z = Q.id,
                        D = Q.scheduler,
                        G = D.actions;
                    if (this.work = this.state = this.scheduler = null, this.pending = !1, tuQ.arrRemove(G, this), Z != null) this.id = this.recycleAsyncId(D, Z, null);
                    this.delay = null, A.prototype.unsubscribe.call(this)
                }
            }, B
        }(ouQ.Action);
    Na.AsyncAction = euQ
});
var LvA = E((qvA) => {
    Object.defineProperty(qvA, "__esModule", {
        value: !0
    });
    qvA.TestTools = qvA.Immediate = void 0;
    var AmQ = 1,
        e20, ew1 = {};

    function $vA(A) {
        if (A in ew1) return delete ew1[A], !0;
        return !1
    }
    qvA.Immediate = {
        setImmediate: function(A) {
            var B = AmQ++;
            if (ew1[B] = !0, !e20) e20 = Promise.resolve();
            return e20.then(function() {
                return $vA(B) && A()
            }), B
        },
        clearImmediate: function(A) {
            $vA(A)
        }
    };
    qvA.TestTools = {
        pending: function() {
            return Object.keys(ew1).length
        }
    }
});
var RvA = E((YL) => {
    var QmQ = YL && YL.__read || function(A, B) {
            var Q = typeof Symbol === "function" && A[Symbol.iterator];
            if (!Q) return A;
            var Z = Q.call(A),
                D, G = [],
                F;
            try {
                while ((B === void 0 || B-- > 0) && !(D = Z.next()).done) G.push(D.value)
            } catch (I) {
                F = {
                    error: I
                }
            } finally {
                try {
                    if (D && !D.done && (Q = Z.return)) Q.call(Z)
                } finally {
                    if (F) throw F.error
                }
            }
            return G
        },
        ZmQ = YL && YL.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(YL, "__esModule", {
        value: !0
    });
    YL.immediateProvider = void 0;
    var MvA = LvA(),
        DmQ = MvA.Immediate.setImmediate,
        GmQ = MvA.Immediate.clearImmediate;
    YL.immediateProvider = {
        setImmediate: function() {
            var A = [];
            for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
            var Q = YL.immediateProvider.delegate;
            return ((Q === null || Q === void 0 ? void 0 : Q.setImmediate) || DmQ).apply(void 0, ZmQ([], QmQ(A)))
        },
        clearImmediate: function(A) {
            var B = YL.immediateProvider.delegate;
            return ((B === null || B === void 0 ? void 0 : B.clearImmediate) || GmQ)(A)
        },
        delegate: void 0
    }
});
var TvA = E((Ma) => {
    var FmQ = Ma && Ma.__extends || function() {
        var A = function(B, Q) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(Z, D) {
                Z.__proto__ = D
            } || function(Z, D) {
                for (var G in D)
                    if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
            }, A(B, Q)
        };
        return function(B, Q) {
            if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
            A(B, Q);

            function Z() {
                this.constructor = B
            }
            B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
        }
    }();
    Object.defineProperty(Ma, "__esModule", {
        value: !0
    });
    Ma.AsapAction = void 0;
    var ImQ = La(),
        OvA = RvA(),
        YmQ = function(A) {
            FmQ(B, A);

            function B(Q, Z) {
                var D = A.call(this, Q, Z) || this;
                return D.scheduler = Q, D.work = Z, D
            }
            return B.prototype.requestAsyncId = function(Q, Z, D) {
                if (D === void 0) D = 0;
                if (D !== null && D > 0) return A.prototype.requestAsyncId.call(this, Q, Z, D);
                return Q.actions.push(this), Q._scheduled || (Q._scheduled = OvA.immediateProvider.setImmediate(Q.flush.bind(Q, void 0)))
            }, B.prototype.recycleAsyncId = function(Q, Z, D) {
                var G;
                if (D === void 0) D = 0;
                if (D != null ? D > 0 : this.delay > 0) return A.prototype.recycleAsyncId.call(this, Q, Z, D);
                var F = Q.actions;
                if (Z != null && ((G = F[F.length - 1]) === null || G === void 0 ? void 0 : G.id) !== Z) {
                    if (OvA.immediateProvider.clearImmediate(Z), Q._scheduled === Z) Q._scheduled = void 0
                }
                return
            }, B
        }(ImQ.AsyncAction);
    Ma.AsapAction = YmQ
});
var AB0 = E((PvA) => {
    Object.defineProperty(PvA, "__esModule", {
        value: !0
    });
    PvA.Scheduler = void 0;
    var WmQ = rw1(),
        JmQ = function() {
            function A(B, Q) {
                if (Q === void 0) Q = A.now;
                this.schedulerActionCtor = B, this.now = Q
            }
            return A.prototype.schedule = function(B, Q, Z) {
                if (Q === void 0) Q = 0;
                return new this.schedulerActionCtor(this, B).schedule(Z, Q)
            }, A.now = WmQ.dateTimestampProvider.now, A
        }();
    PvA.Scheduler = JmQ
});
var Oa = E((Ra) => {
    var XmQ = Ra && Ra.__extends || function() {
        var A = function(B, Q) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(Z, D) {
                Z.__proto__ = D
            } || function(Z, D) {
                for (var G in D)
                    if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
            }, A(B, Q)
        };
        return function(B, Q) {
            if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
            A(B, Q);

            function Z() {
                this.constructor = B
            }
            B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
        }
    }();
    Object.defineProperty(Ra, "__esModule", {
        value: !0
    });
    Ra.AsyncScheduler = void 0;
    var jvA = AB0(),
        VmQ = function(A) {
            XmQ(B, A);

            function B(Q, Z) {
                if (Z === void 0) Z = jvA.Scheduler.now;
                var D = A.call(this, Q, Z) || this;
                return D.actions = [], D._active = !1, D
            }
            return B.prototype.flush = function(Q) {
                var Z = this.actions;
                if (this._active) {
                    Z.push(Q);
                    return
                }
                var D;
                this._active = !0;
                do
                    if (D = Q.execute(Q.state, Q.delay)) break; while (Q = Z.shift());
                if (this._active = !1, D) {
                    while (Q = Z.shift()) Q.unsubscribe();
                    throw D
                }
            }, B
        }(jvA.Scheduler);
    Ra.AsyncScheduler = VmQ
});
var yvA = E((Ta) => {
    var KmQ = Ta && Ta.__extends || function() {
        var A = function(B, Q) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(Z, D) {
                Z.__proto__ = D
            } || function(Z, D) {
                for (var G in D)
                    if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
            }, A(B, Q)
        };
        return function(B, Q) {
            if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
            A(B, Q);

            function Z() {
                this.constructor = B
            }
            B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
        }
    }();
    Object.defineProperty(Ta, "__esModule", {
        value: !0
    });
    Ta.AsapScheduler = void 0;
    var CmQ = Oa(),
        HmQ = function(A) {
            KmQ(B, A);

            function B() {
                return A !== null && A.apply(this, arguments) || this
            }
            return B.prototype.flush = function(Q) {
                this._active = !0;
                var Z = this._scheduled;
                this._scheduled = void 0;
                var D = this.actions,
                    G;
                Q = Q || D.shift();
                do
                    if (G = Q.execute(Q.state, Q.delay)) break; while ((Q = D[0]) && Q.id === Z && D.shift());
                if (this._active = !1, G) {
                    while ((Q = D[0]) && Q.id === Z && D.shift()) Q.unsubscribe();
                    throw G
                }
            }, B
        }(CmQ.AsyncScheduler);
    Ta.AsapScheduler = HmQ
});
var vvA = E((kvA) => {
    Object.defineProperty(kvA, "__esModule", {
        value: !0
    });
    kvA.asap = kvA.asapScheduler = void 0;
    var zmQ = TvA(),
        EmQ = yvA();
    kvA.asapScheduler = new EmQ.AsapScheduler(zmQ.AsapAction);
    kvA.asap = kvA.asapScheduler
});
var PV = E((bvA) => {
    Object.defineProperty(bvA, "__esModule", {
        value: !0
    });
    bvA.async = bvA.asyncScheduler = void 0;
    var UmQ = La(),
        wmQ = Oa();
    bvA.asyncScheduler = new wmQ.AsyncScheduler(UmQ.AsyncAction);
    bvA.async = bvA.asyncScheduler
});
var gvA = E((Pa) => {
    var $mQ = Pa && Pa.__extends || function() {
        var A = function(B, Q) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(Z, D) {
                Z.__proto__ = D
            } || function(Z, D) {
                for (var G in D)
                    if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
            }, A(B, Q)
        };
        return function(B, Q) {
            if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
            A(B, Q);

            function Z() {
                this.constructor = B
            }
            B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
        }
    }();
    Object.defineProperty(Pa, "__esModule", {
        value: !0
    });
    Pa.QueueAction = void 0;
    var qmQ = La(),
        NmQ = function(A) {
            $mQ(B, A);

            function B(Q, Z) {
                var D = A.call(this, Q, Z) || this;
                return D.scheduler = Q, D.work = Z, D
            }
            return B.prototype.schedule = function(Q, Z) {
                if (Z === void 0) Z = 0;
                if (Z > 0) return A.prototype.schedule.call(this, Q, Z);
                return this.delay = Z, this.state = Q, this.scheduler.flush(this), this
            }, B.prototype.execute = function(Q, Z) {
                return Z > 0 || this.closed ? A.prototype.execute.call(this, Q, Z) : this._execute(Q, Z)
            }, B.prototype.requestAsyncId = function(Q, Z, D) {
                if (D === void 0) D = 0;
                if (D != null && D > 0 || D == null && this.delay > 0) return A.prototype.requestAsyncId.call(this, Q, Z, D);
                return Q.flush(this), 0
            }, B
        }(qmQ.AsyncAction);
    Pa.QueueAction = NmQ
});
var uvA = E((Sa) => {
    var LmQ = Sa && Sa.__extends || function() {
        var A = function(B, Q) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(Z, D) {
                Z.__proto__ = D
            } || function(Z, D) {
                for (var G in D)
                    if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
            }, A(B, Q)
        };
        return function(B, Q) {
            if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
            A(B, Q);

            function Z() {
                this.constructor = B
            }
            B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
        }
    }();
    Object.defineProperty(Sa, "__esModule", {
        value: !0
    });
    Sa.QueueScheduler = void 0;
    var MmQ = Oa(),
        RmQ = function(A) {
            LmQ(B, A);

            function B() {
                return A !== null && A.apply(this, arguments) || this
            }
            return B
        }(MmQ.AsyncScheduler);
    Sa.QueueScheduler = RmQ
});
var lvA = E((mvA) => {
    Object.defineProperty(mvA, "__esModule", {
        value: !0
    });
    mvA.queue = mvA.queueScheduler = void 0;
    var OmQ = gvA(),
        TmQ = uvA();
    mvA.queueScheduler = new TmQ.QueueScheduler(OmQ.QueueAction);
    mvA.queue = mvA.queueScheduler
});
var ivA = E((ja) => {
    var PmQ = ja && ja.__extends || function() {
        var A = function(B, Q) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(Z, D) {
                Z.__proto__ = D
            } || function(Z, D) {
                for (var G in D)
                    if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
            }, A(B, Q)
        };
        return function(B, Q) {
            if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
            A(B, Q);

            function Z() {
                this.constructor = B
            }
            B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
        }
    }();
    Object.defineProperty(ja, "__esModule", {
        value: !0
    });
    ja.AnimationFrameAction = void 0;
    var SmQ = La(),
        pvA = i20(),
        jmQ = function(A) {
            PmQ(B, A);

            function B(Q, Z) {
                var D = A.call(this, Q, Z) || this;
                return D.scheduler = Q, D.work = Z, D
            }
            return B.prototype.requestAsyncId = function(Q, Z, D) {
                if (D === void 0) D = 0;
                if (D !== null && D > 0) return A.prototype.requestAsyncId.call(this, Q, Z, D);
                return Q.actions.push(this), Q._scheduled || (Q._scheduled = pvA.animationFrameProvider.requestAnimationFrame(function() {
                    return Q.flush(void 0)
                }))
            }, B.prototype.recycleAsyncId = function(Q, Z, D) {
                var G;
                if (D === void 0) D = 0;
                if (D != null ? D > 0 : this.delay > 0) return A.prototype.recycleAsyncId.call(this, Q, Z, D);
                var F = Q.actions;
                if (Z != null && Z === Q._scheduled && ((G = F[F.length - 1]) === null || G === void 0 ? void 0 : G.id) !== Z) pvA.animationFrameProvider.cancelAnimationFrame(Z), Q._scheduled = void 0;
                return
            }, B
        }(SmQ.AsyncAction);
    ja.AnimationFrameAction = jmQ
});
var nvA = E((ya) => {
    var ymQ = ya && ya.__extends || function() {
        var A = function(B, Q) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(Z, D) {
                Z.__proto__ = D
            } || function(Z, D) {
                for (var G in D)
                    if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
            }, A(B, Q)
        };
        return function(B, Q) {
            if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
            A(B, Q);

            function Z() {
                this.constructor = B
            }
            B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
        }
    }();
    Object.defineProperty(ya, "__esModule", {
        value: !0
    });
    ya.AnimationFrameScheduler = void 0;
    var kmQ = Oa(),
        _mQ = function(A) {
            ymQ(B, A);

            function B() {
                return A !== null && A.apply(this, arguments) || this
            }
            return B.prototype.flush = function(Q) {
                this._active = !0;
                var Z;
                if (Q) Z = Q.id;
                else Z = this._scheduled, this._scheduled = void 0;
                var D = this.actions,
                    G;
                Q = Q || D.shift();
                do
                    if (G = Q.execute(Q.state, Q.delay)) break; while ((Q = D[0]) && Q.id === Z && D.shift());
                if (this._active = !1, G) {
                    while ((Q = D[0]) && Q.id === Z && D.shift()) Q.unsubscribe();
                    throw G
                }
            }, B
        }(kmQ.AsyncScheduler);
    ya.AnimationFrameScheduler = _mQ
});
var ovA = E((avA) => {
    Object.defineProperty(avA, "__esModule", {
        value: !0
    });
    avA.animationFrame = avA.animationFrameScheduler = void 0;
    var xmQ = ivA(),
        vmQ = nvA();
    avA.animationFrameScheduler = new vmQ.AnimationFrameScheduler(xmQ.AnimationFrameAction);
    avA.animationFrame = avA.animationFrameScheduler
});
var AbA = E((qk) => {
    var tvA = qk && qk.__extends || function() {
        var A = function(B, Q) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(Z, D) {
                Z.__proto__ = D
            } || function(Z, D) {
                for (var G in D)
                    if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
            }, A(B, Q)
        };
        return function(B, Q) {
            if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
            A(B, Q);

            function Z() {
                this.constructor = B
            }
            B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
        }
    }();
    Object.defineProperty(qk, "__esModule", {
        value: !0
    });
    qk.VirtualAction = qk.VirtualTimeScheduler = void 0;
    var bmQ = La(),
        fmQ = YC(),
        hmQ = Oa(),
        gmQ = function(A) {
            tvA(B, A);

            function B(Q, Z) {
                if (Q === void 0) Q = evA;
                if (Z === void 0) Z = 1 / 0;
                var D = A.call(this, Q, function() {
                    return D.frame
                }) || this;
                return D.maxFrames = Z, D.frame = 0, D.index = -1, D
            }
            return B.prototype.flush = function() {
                var Q = this,
                    Z = Q.actions,
                    D = Q.maxFrames,
                    G, F;
                while ((F = Z[0]) && F.delay <= D)
                    if (Z.shift(), this.frame = F.delay, G = F.execute(F.state, F.delay)) break;
                if (G) {
                    while (F = Z.shift()) F.unsubscribe();
                    throw G
                }
            }, B.frameTimeFactor = 10, B
        }(hmQ.AsyncScheduler);
    qk.VirtualTimeScheduler = gmQ;
    var evA = function(A) {
        tvA(B, A);

        function B(Q, Z, D) {
            if (D === void 0) D = Q.index += 1;
            var G = A.call(this, Q, Z) || this;
            return G.scheduler = Q, G.work = Z, G.index = D, G.active = !0, G.index = Q.index = D, G
        }
        return B.prototype.schedule = function(Q, Z) {
            if (Z === void 0) Z = 0;
            if (Number.isFinite(Z)) {
                if (!this.id) return A.prototype.schedule.call(this, Q, Z);
                this.active = !1;
                var D = new B(this.scheduler, this.work);
                return this.add(D), D.schedule(Q, Z)
            } else return fmQ.Subscription.EMPTY
        }, B.prototype.requestAsyncId = function(Q, Z, D) {
            if (D === void 0) D = 0;
            this.delay = Q.frame + D;
            var G = Q.actions;
            return G.push(this), G.sort(B.sortActions), 1
        }, B.prototype.recycleAsyncId = function(Q, Z, D) {
            if (D === void 0) D = 0;
            return
        }, B.prototype._execute = function(Q, Z) {
            if (this.active === !0) return A.prototype._execute.call(this, Q, Z)
        }, B.sortActions = function(Q, Z) {
            if (Q.delay === Z.delay)
                if (Q.index === Z.index) return 0;
                else if (Q.index > Z.index) return 1;
            else return -1;
            else if (Q.delay > Z.delay) return 1;
            else return -1
        }, B
    }(bmQ.AsyncAction);
    qk.VirtualAction = evA
});
var bw = E((QbA) => {
    Object.defineProperty(QbA, "__esModule", {
        value: !0
    });
    QbA.empty = QbA.EMPTY = void 0;
    var BbA = I3();
    QbA.EMPTY = new BbA.Observable(function(A) {
        return A.complete()
    });

    function umQ(A) {
        return A ? mmQ(A) : QbA.EMPTY
    }
    QbA.empty = umQ;

    function mmQ(A) {
        return new BbA.Observable(function(B) {
            return A.schedule(function() {
                return B.complete()
            })
        })
    }
});
var B61 = E((GbA) => {
    Object.defineProperty(GbA, "__esModule", {
        value: !0
    });
    GbA.isScheduler = void 0;
    var dmQ = l5();

    function cmQ(A) {
        return A && dmQ.isFunction(A.schedule)
    }
    GbA.isScheduler = cmQ
});
var SV = E((IbA) => {
    Object.defineProperty(IbA, "__esModule", {
        value: !0
    });
    IbA.popNumber = IbA.popScheduler = IbA.popResultSelector = void 0;
    var lmQ = l5(),
        pmQ = B61();

    function BB0(A) {
        return A[A.length - 1]
    }

    function imQ(A) {
        return lmQ.isFunction(BB0(A)) ? A.pop() : void 0
    }
    IbA.popResultSelector = imQ;

    function nmQ(A) {
        return pmQ.isScheduler(BB0(A)) ? A.pop() : void 0
    }
    IbA.popScheduler = nmQ;

    function amQ(A, B) {
        return typeof BB0(A) === "number" ? A.pop() : B
    }
    IbA.popNumber = amQ
});
var A$1 = E((WbA) => {
    Object.defineProperty(WbA, "__esModule", {
        value: !0
    });
    WbA.isArrayLike = void 0;
    WbA.isArrayLike = function(A) {
        return A && typeof A.length === "number" && typeof A !== "function"
    }
});
var QB0 = E((XbA) => {
    Object.defineProperty(XbA, "__esModule", {
        value: !0
    });
    XbA.isPromise = void 0;
    var omQ = l5();

    function tmQ(A) {
        return omQ.isFunction(A === null || A === void 0 ? void 0 : A.then)
    }
    XbA.isPromise = tmQ
});
var ZB0 = E((KbA) => {
    Object.defineProperty(KbA, "__esModule", {
        value: !0
    });
    KbA.isInteropObservable = void 0;
    var emQ = t41(),
        AdQ = l5();

    function BdQ(A) {
        return AdQ.isFunction(A[emQ.observable])
    }
    KbA.isInteropObservable = BdQ
});
var DB0 = E((HbA) => {
    Object.defineProperty(HbA, "__esModule", {
        value: !0
    });
    HbA.isAsyncIterable = void 0;
    var QdQ = l5();

    function ZdQ(A) {
        return Symbol.asyncIterator && QdQ.isFunction(A === null || A === void 0 ? void 0 : A[Symbol.asyncIterator])
    }
    HbA.isAsyncIterable = ZdQ
});
var GB0 = E((EbA) => {
    Object.defineProperty(EbA, "__esModule", {
        value: !0
    });
    EbA.createInvalidObservableTypeError = void 0;

    function DdQ(A) {
        return new TypeError("You provided " + (A !== null && typeof A === "object" ? "an invalid object" : "'" + A + "'") + " where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.")
    }
    EbA.createInvalidObservableTypeError = DdQ
});
var FB0 = E(($bA) => {
    Object.defineProperty($bA, "__esModule", {
        value: !0
    });
    $bA.iterator = $bA.getSymbolIterator = void 0;

    function wbA() {
        if (typeof Symbol !== "function" || !Symbol.iterator) return "@@iterator";
        return Symbol.iterator
    }
    $bA.getSymbolIterator = wbA;
    $bA.iterator = wbA()
});
var IB0 = E((NbA) => {
    Object.defineProperty(NbA, "__esModule", {
        value: !0
    });
    NbA.isIterable = void 0;
    var FdQ = FB0(),
        IdQ = l5();

    function YdQ(A) {
        return IdQ.isFunction(A === null || A === void 0 ? void 0 : A[FdQ.iterator])
    }
    NbA.isIterable = YdQ
});
var B$1 = E((yz) => {
    var WdQ = yz && yz.__generator || function(A, B) {
            var Q = {
                    label: 0,
                    sent: function() {
                        if (G[0] & 1) throw G[1];
                        return G[1]
                    },
                    trys: [],
                    ops: []
                },
                Z, D, G, F;
            return F = {
                next: I(0),
                throw: I(1),
                return: I(2)
            }, typeof Symbol === "function" && (F[Symbol.iterator] = function() {
                return this
            }), F;

            function I(W) {
                return function(J) {
                    return Y([W, J])
                }
            }

            function Y(W) {
                if (Z) throw new TypeError("Generator is already executing.");
                while (Q) try {
                    if (Z = 1, D && (G = W[0] & 2 ? D.return : W[0] ? D.throw || ((G = D.return) && G.call(D), 0) : D.next) && !(G = G.call(D, W[1])).done) return G;
                    if (D = 0, G) W = [W[0] & 2, G.value];
                    switch (W[0]) {
                        case 0:
                        case 1:
                            G = W;
                            break;
                        case 4:
                            return Q.label++, {
                                value: W[1],
                                done: !1
                            };
                        case 5:
                            Q.label++, D = W[1], W = [0];
                            continue;
                        case 7:
                            W = Q.ops.pop(), Q.trys.pop();
                            continue;
                        default:
                            if ((G = Q.trys, !(G = G.length > 0 && G[G.length - 1])) && (W[0] === 6 || W[0] === 2)) {
                                Q = 0;
                                continue
                            }
                            if (W[0] === 3 && (!G || W[1] > G[0] && W[1] < G[3])) {
                                Q.label = W[1];
                                break
                            }
                            if (W[0] === 6 && Q.label < G[1]) {
                                Q.label = G[1], G = W;
                                break
                            }
                            if (G && Q.label < G[2]) {
                                Q.label = G[2], Q.ops.push(W);
                                break
                            }
                            if (G[2]) Q.ops.pop();
                            Q.trys.pop();
                            continue
                    }
                    W = B.call(A, Q)
                } catch (J) {
                    W = [6, J], D = 0
                } finally {
                    Z = G = 0
                }
                if (W[0] & 5) throw W[1];
                return {
                    value: W[0] ? W[1] : void 0,
                    done: !0
                }
            }
        },
        ka = yz && yz.__await || function(A) {
            return this instanceof ka ? (this.v = A, this) : new ka(A)
        },
        JdQ = yz && yz.__asyncGenerator || function(A, B, Q) {
            if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
            var Z = Q.apply(A, B || []),
                D, G = [];
            return D = {}, F("next"), F("throw"), F("return"), D[Symbol.asyncIterator] = function() {
                return this
            }, D;

            function F(V) {
                if (Z[V]) D[V] = function(K) {
                    return new Promise(function(C, H) {
                        G.push([V, K, C, H]) > 1 || I(V, K)
                    })
                }
            }

            function I(V, K) {
                try {
                    Y(Z[V](K))
                } catch (C) {
                    X(G[0][3], C)
                }
            }

            function Y(V) {
                V.value instanceof ka ? Promise.resolve(V.value.v).then(W, J) : X(G[0][2], V)
            }

            function W(V) {
                I("next", V)
            }

            function J(V) {
                I("throw", V)
            }

            function X(V, K) {
                if (V(K), G.shift(), G.length) I(G[0][0], G[0][1])
            }
        };
    Object.defineProperty(yz, "__esModule", {
        value: !0
    });
    yz.isReadableStreamLike = yz.readableStreamLikeToAsyncGenerator = void 0;
    var XdQ = l5();

    function VdQ(A) {
        return JdQ(this, arguments, function B() {
            var Q, Z, D, G;
            return WdQ(this, function(F) {
                switch (F.label) {
                    case 0:
                        Q = A.getReader(), F.label = 1;
                    case 1:
                        F.trys.push([1, , 9, 10]), F.label = 2;
                    case 2:
                        return [4, ka(Q.read())];
                    case 3:
                        if (Z = F.sent(), D = Z.value, G = Z.done, !G) return [3, 5];
                        return [4, ka(void 0)];
                    case 4:
                        return [2, F.sent()];
                    case 5:
                        return [4, ka(D)];
                    case 6:
                        return [4, F.sent()];
                    case 7:
                        return F.sent(), [3, 2];
                    case 8:
                        return [3, 10];
                    case 9:
                        return Q.releaseLock(), [7];
                    case 10:
                        return [2]
                }
            })
        })
    }
    yz.readableStreamLikeToAsyncGenerator = VdQ;

    function KdQ(A) {
        return XdQ.isFunction(A === null || A === void 0 ? void 0 : A.getReader)
    }
    yz.isReadableStreamLike = KdQ
});
var W4 = E((KZ) => {
    var CdQ = KZ && KZ.__awaiter || function(A, B, Q, Z) {
            function D(G) {
                return G instanceof Q ? G : new Q(function(F) {
                    F(G)
                })
            }
            return new(Q || (Q = Promise))(function(G, F) {
                function I(J) {
                    try {
                        W(Z.next(J))
                    } catch (X) {
                        F(X)
                    }
                }

                function Y(J) {
                    try {
                        W(Z.throw(J))
                    } catch (X) {
                        F(X)
                    }
                }

                function W(J) {
                    J.done ? G(J.value) : D(J.value).then(I, Y)
                }
                W((Z = Z.apply(A, B || [])).next())
            })
        },
        HdQ = KZ && KZ.__generator || function(A, B) {
            var Q = {
                    label: 0,
                    sent: function() {
                        if (G[0] & 1) throw G[1];
                        return G[1]
                    },
                    trys: [],
                    ops: []
                },
                Z, D, G, F;
            return F = {
                next: I(0),
                throw: I(1),
                return: I(2)
            }, typeof Symbol === "function" && (F[Symbol.iterator] = function() {
                return this
            }), F;

            function I(W) {
                return function(J) {
                    return Y([W, J])
                }
            }

            function Y(W) {
                if (Z) throw new TypeError("Generator is already executing.");
                while (Q) try {
                    if (Z = 1, D && (G = W[0] & 2 ? D.return : W[0] ? D.throw || ((G = D.return) && G.call(D), 0) : D.next) && !(G = G.call(D, W[1])).done) return G;
                    if (D = 0, G) W = [W[0] & 2, G.value];
                    switch (W[0]) {
                        case 0:
                        case 1:
                            G = W;
                            break;
                        case 4:
                            return Q.label++, {
                                value: W[1],
                                done: !1
                            };
                        case 5:
                            Q.label++, D = W[1], W = [0];
                            continue;
                        case 7:
                            W = Q.ops.pop(), Q.trys.pop();
                            continue;
                        default:
                            if ((G = Q.trys, !(G = G.length > 0 && G[G.length - 1])) && (W[0] === 6 || W[0] === 2)) {
                                Q = 0;
                                continue
                            }
                            if (W[0] === 3 && (!G || W[1] > G[0] && W[1] < G[3])) {
                                Q.label = W[1];
                                break
                            }
                            if (W[0] === 6 && Q.label < G[1]) {
                                Q.label = G[1], G = W;
                                break
                            }
                            if (G && Q.label < G[2]) {
                                Q.label = G[2], Q.ops.push(W);
                                break
                            }
                            if (G[2]) Q.ops.pop();
                            Q.trys.pop();
                            continue
                    }
                    W = B.call(A, Q)
                } catch (J) {
                    W = [6, J], D = 0
                } finally {
                    Z = G = 0
                }
                if (W[0] & 5) throw W[1];
                return {
                    value: W[0] ? W[1] : void 0,
                    done: !0
                }
            }
        },
        zdQ = KZ && KZ.__asyncValues || function(A) {
            if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
            var B = A[Symbol.asyncIterator],
                Q;
            return B ? B.call(A) : (A = typeof YB0 === "function" ? YB0(A) : A[Symbol.iterator](), Q = {}, Z("next"), Z("throw"), Z("return"), Q[Symbol.asyncIterator] = function() {
                return this
            }, Q);

            function Z(G) {
                Q[G] = A[G] && function(F) {
                    return new Promise(function(I, Y) {
                        F = A[G](F), D(I, Y, F.done, F.value)
                    })
                }
            }

            function D(G, F, I, Y) {
                Promise.resolve(Y).then(function(W) {
                    G({
                        value: W,
                        done: I
                    })
                }, F)
            }
        },
        YB0 = KZ && KZ.__values || function(A) {
            var B = typeof Symbol === "function" && Symbol.iterator,
                Q = B && A[B],
                Z = 0;
            if (Q) return Q.call(A);
            if (A && typeof A.length === "number") return {
                next: function() {
                    if (A && Z >= A.length) A = void 0;
                    return {
                        value: A && A[Z++],
                        done: !A
                    }
                }
            };
            throw new TypeError(B ? "Object is not iterable." : "Symbol.iterator is not defined.")
        };
    Object.defineProperty(KZ, "__esModule", {
        value: !0
    });
    KZ.fromReadableStreamLike = KZ.fromAsyncIterable = KZ.fromIterable = KZ.fromPromise = KZ.fromArrayLike = KZ.fromInteropObservable = KZ.innerFrom = void 0;
    var EdQ = A$1(),
        UdQ = QB0(),
        _a = I3(),
        wdQ = ZB0(),
        $dQ = DB0(),
        qdQ = GB0(),
        NdQ = IB0(),
        MbA = B$1(),
        LdQ = l5(),
        MdQ = h20(),
        RdQ = t41();

    function OdQ(A) {
        if (A instanceof _a.Observable) return A;
        if (A != null) {
            if (wdQ.isInteropObservable(A)) return RbA(A);
            if (EdQ.isArrayLike(A)) return ObA(A);
            if (UdQ.isPromise(A)) return TbA(A);
            if ($dQ.isAsyncIterable(A)) return WB0(A);
            if (NdQ.isIterable(A)) return PbA(A);
            if (MbA.isReadableStreamLike(A)) return SbA(A)
        }
        throw qdQ.createInvalidObservableTypeError(A)
    }
    KZ.innerFrom = OdQ;

    function RbA(A) {
        return new _a.Observable(function(B) {
            var Q = A[RdQ.observable]();
            if (LdQ.isFunction(Q.subscribe)) return Q.subscribe(B);
            throw new TypeError("Provided object does not correctly implement Symbol.observable")
        })
    }
    KZ.fromInteropObservable = RbA;

    function ObA(A) {
        return new _a.Observable(function(B) {
            for (var Q = 0; Q < A.length && !B.closed; Q++) B.next(A[Q]);
            B.complete()
        })
    }
    KZ.fromArrayLike = ObA;

    function TbA(A) {
        return new _a.Observable(function(B) {
            A.then(function(Q) {
                if (!B.closed) B.next(Q), B.complete()
            }, function(Q) {
                return B.error(Q)
            }).then(null, MdQ.reportUnhandledError)
        })
    }
    KZ.fromPromise = TbA;

    function PbA(A) {
        return new _a.Observable(function(B) {
            var Q, Z;
            try {
                for (var D = YB0(A), G = D.next(); !G.done; G = D.next()) {
                    var F = G.value;
                    if (B.next(F), B.closed) return
                }
            } catch (I) {
                Q = {
                    error: I
                }
            } finally {
                try {
                    if (G && !G.done && (Z = D.return)) Z.call(D)
                } finally {
                    if (Q) throw Q.error
                }
            }
            B.complete()
        })
    }
    KZ.fromIterable = PbA;

    function WB0(A) {
        return new _a.Observable(function(B) {
            TdQ(A, B).catch(function(Q) {
                return B.error(Q)
            })
        })
    }
    KZ.fromAsyncIterable = WB0;

    function SbA(A) {
        return WB0(MbA.readableStreamLikeToAsyncGenerator(A))
    }
    KZ.fromReadableStreamLike = SbA;

    function TdQ(A, B) {
        var Q, Z, D, G;
        return CdQ(this, void 0, void 0, function() {
            var F, I;
            return HdQ(this, function(Y) {
                switch (Y.label) {
                    case 0:
                        Y.trys.push([0, 5, 6, 11]), Q = zdQ(A), Y.label = 1;
                    case 1:
                        return [4, Q.next()];
                    case 2:
                        if (Z = Y.sent(), !!Z.done) return [3, 4];
                        if (F = Z.value, B.next(F), B.closed) return [2];
                        Y.label = 3;
                    case 3:
                        return [3, 1];
                    case 4:
                        return [3, 11];
                    case 5:
                        return I = Y.sent(), D = {
                            error: I
                        }, [3, 11];
                    case 6:
                        if (Y.trys.push([6, , 9, 10]), !(Z && !Z.done && (G = Q.return))) return [3, 8];
                        return [4, G.call(Q)];
                    case 7:
                        Y.sent(), Y.label = 8;
                    case 8:
                        return [3, 10];
                    case 9:
                        if (D) throw D.error;
                        return [7];
                    case 10:
                        return [7];
                    case 11:
                        return B.complete(), [2]
                }
            })
        })
    }
});
var VT = E((jbA) => {
    Object.defineProperty(jbA, "__esModule", {
        value: !0
    });
    jbA.executeSchedule = void 0;

    function PdQ(A, B, Q, Z, D) {
        if (Z === void 0) Z = 0;
        if (D === void 0) D = !1;
        var G = B.schedule(function() {
            if (Q(), D) A.add(this.schedule(null, Z));
            else this.unsubscribe()
        }, Z);
        if (A.add(G), !D) return G
    }
    jbA.executeSchedule = PdQ
});
var xa = E((kbA) => {
    Object.defineProperty(kbA, "__esModule", {
        value: !0
    });
    kbA.observeOn = void 0;
    var JB0 = VT(),
        SdQ = FB(),
        jdQ = U9();

    function ydQ(A, B) {
        if (B === void 0) B = 0;
        return SdQ.operate(function(Q, Z) {
            Q.subscribe(jdQ.createOperatorSubscriber(Z, function(D) {
                return JB0.executeSchedule(Z, A, function() {
                    return Z.next(D)
                }, B)
            }, function() {
                return JB0.executeSchedule(Z, A, function() {
                    return Z.complete()
                }, B)
            }, function(D) {
                return JB0.executeSchedule(Z, A, function() {
                    return Z.error(D)
                }, B)
            }))
        })
    }
    kbA.observeOn = ydQ
});
var va = E((xbA) => {
    Object.defineProperty(xbA, "__esModule", {
        value: !0
    });
    xbA.subscribeOn = void 0;
    var kdQ = FB();

    function _dQ(A, B) {
        if (B === void 0) B = 0;
        return kdQ.operate(function(Q, Z) {
            Z.add(A.schedule(function() {
                return Q.subscribe(Z)
            }, B))
        })
    }
    xbA.subscribeOn = _dQ
});