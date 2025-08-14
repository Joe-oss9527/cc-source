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