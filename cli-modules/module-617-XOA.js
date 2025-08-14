var XOA = E((Q45, JOA) => {
    var IQ = W1("node:assert"),
        cQ = e4(),
        {
            channels: AOA
        } = Jn(),
        N00 = Q00(),
        {
            RequestContentLengthMismatchError: ch,
            ResponseContentLengthMismatchError: FTQ,
            RequestAbortedError: FOA,
            HeadersTimeoutError: ITQ,
            HeadersOverflowError: YTQ,
            SocketError: ZU1,
            InformationalError: Mn,
            BodyTimeoutError: WTQ,
            HTTPParserError: JTQ,
            ResponseExceededMaxSizeError: XTQ
        } = E5(),
        {
            kUrl: IOA,
            kReset: NV,
            kClient: O00,
            kParser: HD,
            kBlocking: cQ1,
            kRunning: cW,
            kPending: VTQ,
            kSize: BOA,
            kWriting: ry,
            kQueue: $w,
            kNoRef: mQ1,
            kKeepAliveDefaultTimeout: KTQ,
            kHostHeader: CTQ,
            kPendingIdx: HTQ,
            kRunningIdx: $z,
            kError: qz,
            kPipelining: BU1,
            kSocket: Rn,
            kKeepAliveTimeoutValue: DU1,
            kMaxHeadersSize: L00,
            kKeepAliveMaxTimeout: zTQ,
            kKeepAliveTimeoutThreshold: ETQ,
            kHeadersTimeout: UTQ,
            kBodyTimeout: wTQ,
            kStrictContentLength: T00,
            kMaxRequests: QOA,
            kCounter: $TQ,
            kMaxResponseSize: qTQ,
            kOnError: NTQ,
            kResume: sy,
            kHTTPContext: YOA
        } = XZ(),
        pN = sMA(),
        LTQ = Buffer.alloc(0),
        tE1 = Buffer[Symbol.species],
        eE1 = cQ.addListener,
        MTQ = cQ.removeAllListeners,
        M00;
    async function RTQ() {
        let A = process.env.JEST_WORKER_ID ? Y00() : void 0,
            B;
        try {
            B = await WebAssembly.compile(tMA())
        } catch (Q) {
            B = await WebAssembly.compile(A || Y00())
        }
        return await WebAssembly.instantiate(B, {
            env: {
                wasm_on_url: (Q, Z, D) => {
                    return 0
                },
                wasm_on_status: (Q, Z, D) => {
                    IQ(PF.ptr === Q);
                    let G = Z - nN + iN.byteOffset;
                    return PF.onStatus(new tE1(iN.buffer, G, D)) || 0
                },
                wasm_on_message_begin: (Q) => {
                    return IQ(PF.ptr === Q), PF.onMessageBegin() || 0
                },
                wasm_on_header_field: (Q, Z, D) => {
                    IQ(PF.ptr === Q);
                    let G = Z - nN + iN.byteOffset;
                    return PF.onHeaderField(new tE1(iN.buffer, G, D)) || 0
                },
                wasm_on_header_value: (Q, Z, D) => {
                    IQ(PF.ptr === Q);
                    let G = Z - nN + iN.byteOffset;
                    return PF.onHeaderValue(new tE1(iN.buffer, G, D)) || 0
                },
                wasm_on_headers_complete: (Q, Z, D, G) => {
                    return IQ(PF.ptr === Q), PF.onHeadersComplete(Z, Boolean(D), Boolean(G)) || 0
                },
                wasm_on_body: (Q, Z, D) => {
                    IQ(PF.ptr === Q);
                    let G = Z - nN + iN.byteOffset;
                    return PF.onBody(new tE1(iN.buffer, G, D)) || 0
                },
                wasm_on_message_complete: (Q) => {
                    return IQ(PF.ptr === Q), PF.onMessageComplete() || 0
                }
            }
        })
    }
    var R00 = null,
        P00 = RTQ();
    P00.catch();
    var PF = null,
        iN = null,
        AU1 = 0,
        nN = null,
        OTQ = 0,
        dQ1 = 1,
        On = 2 | dQ1,
        QU1 = 4 | dQ1,
        S00 = 8 | OTQ;
    class WOA {
        constructor(A, B, {
            exports: Q
        }) {
            IQ(Number.isFinite(A[L00]) && A[L00] > 0), this.llhttp = Q, this.ptr = this.llhttp.llhttp_alloc(pN.TYPE.RESPONSE), this.client = A, this.socket = B, this.timeout = null, this.timeoutValue = null, this.timeoutType = null, this.statusCode = null, this.statusText = "", this.upgrade = !1, this.headers = [], this.headersSize = 0, this.headersMaxSize = A[L00], this.shouldKeepAlive = !1, this.paused = !1, this.resume = this.resume.bind(this), this.bytesRead = 0, this.keepAlive = "", this.contentLength = "", this.connection = "", this.maxResponseSize = A[qTQ]
        }
        setTimeout(A, B) {
            if (A !== this.timeoutValue || B & dQ1 ^ this.timeoutType & dQ1) {
                if (this.timeout) N00.clearTimeout(this.timeout), this.timeout = null;
                if (A)
                    if (B & dQ1) this.timeout = N00.setFastTimeout(ZOA, A, new WeakRef(this));
                    else this.timeout = setTimeout(ZOA, A, new WeakRef(this)), this.timeout.unref();
                this.timeoutValue = A
            } else if (this.timeout) {
                if (this.timeout.refresh) this.timeout.refresh()
            }
            this.timeoutType = B
        }
        resume() {
            if (this.socket.destroyed || !this.paused) return;
            if (IQ(this.ptr != null), IQ(PF == null), this.llhttp.llhttp_resume(this.ptr), IQ(this.timeoutType === QU1), this.timeout) {
                if (this.timeout.refresh) this.timeout.refresh()
            }
            this.paused = !1, this.execute(this.socket.read() || LTQ), this.readMore()
        }
        readMore() {
            while (!this.paused && this.ptr) {
                let A = this.socket.read();
                if (A === null) break;
                this.execute(A)
            }
        }
        execute(A) {
            IQ(this.ptr != null), IQ(PF == null), IQ(!this.paused);
            let {
                socket: B,
                llhttp: Q
            } = this;
            if (A.length > AU1) {
                if (nN) Q.free(nN);
                AU1 = Math.ceil(A.length / 4096) * 4096, nN = Q.malloc(AU1)
            }
            new Uint8Array(Q.memory.buffer, nN, AU1).set(A);
            try {
                let Z;
                try {
                    iN = A, PF = this, Z = Q.llhttp_execute(this.ptr, nN, A.length)
                } catch (G) {
                    throw G
                } finally {
                    PF = null, iN = null
                }
                let D = Q.llhttp_get_error_pos(this.ptr) - nN;
                if (Z === pN.ERROR.PAUSED_UPGRADE) this.onUpgrade(A.slice(D));
                else if (Z === pN.ERROR.PAUSED) this.paused = !0, B.unshift(A.slice(D));
                else if (Z !== pN.ERROR.OK) {
                    let G = Q.llhttp_get_error_reason(this.ptr),
                        F = "";
                    if (G) {
                        let I = new Uint8Array(Q.memory.buffer, G).indexOf(0);
                        F = "Response does not match the HTTP/1.1 protocol (" + Buffer.from(Q.memory.buffer, G, I).toString() + ")"
                    }
                    throw new JTQ(F, pN.ERROR[Z], A.slice(D))
                }
            } catch (Z) {
                cQ.destroy(B, Z)
            }
        }
        destroy() {
            IQ(this.ptr != null), IQ(PF == null), this.llhttp.llhttp_free(this.ptr), this.ptr = null, this.timeout && N00.clearTimeout(this.timeout), this.timeout = null, this.timeoutValue = null, this.timeoutType = null, this.paused = !1
        }
        onStatus(A) {
            this.statusText = A.toString()
        }
        onMessageBegin() {
            let {
                socket: A,
                client: B
            } = this;
            if (A.destroyed) return -1;
            let Q = B[$w][B[$z]];
            if (!Q) return -1;
            Q.onResponseStarted()
        }
        onHeaderField(A) {
            let B = this.headers.length;
            if ((B & 1) === 0) this.headers.push(A);
            else this.headers[B - 1] = Buffer.concat([this.headers[B - 1], A]);
            this.trackHeader(A.length)
        }
        onHeaderValue(A) {
            let B = this.headers.length;
            if ((B & 1) === 1) this.headers.push(A), B += 1;
            else this.headers[B - 1] = Buffer.concat([this.headers[B - 1], A]);
            let Q = this.headers[B - 2];
            if (Q.length === 10) {
                let Z = cQ.bufferToLowerCasedHeaderName(Q);
                if (Z === "keep-alive") this.keepAlive += A.toString();
                else if (Z === "connection") this.connection += A.toString()
            } else if (Q.length === 14 && cQ.bufferToLowerCasedHeaderName(Q) === "content-length") this.contentLength += A.toString();
            this.trackHeader(A.length)
        }
        trackHeader(A) {
            if (this.headersSize += A, this.headersSize >= this.headersMaxSize) cQ.destroy(this.socket, new YTQ)
        }
        onUpgrade(A) {
            let {
                upgrade: B,
                client: Q,
                socket: Z,
                headers: D,
                statusCode: G
            } = this;
            IQ(B), IQ(Q[Rn] === Z), IQ(!Z.destroyed), IQ(!this.paused), IQ((D.length & 1) === 0);
            let F = Q[$w][Q[$z]];
            IQ(F), IQ(F.upgrade || F.method === "CONNECT"), this.statusCode = null, this.statusText = "", this.shouldKeepAlive = null, this.headers = [], this.headersSize = 0, Z.unshift(A), Z[HD].destroy(), Z[HD] = null, Z[O00] = null, Z[qz] = null, MTQ(Z), Q[Rn] = null, Q[YOA] = null, Q[$w][Q[$z]++] = null, Q.emit("disconnect", Q[IOA], [Q], new Mn("upgrade"));
            try {
                F.onUpgrade(G, D, Z)
            } catch (I) {
                cQ.destroy(Z, I)
            }
            Q[sy]()
        }
        onHeadersComplete(A, B, Q) {
            let {
                client: Z,
                socket: D,
                headers: G,
                statusText: F
            } = this;
            if (D.destroyed) return -1;
            let I = Z[$w][Z[$z]];
            if (!I) return -1;
            if (IQ(!this.upgrade), IQ(this.statusCode < 200), A === 100) return cQ.destroy(D, new ZU1("bad response", cQ.getSocketInfo(D))), -1;
            if (B && !I.upgrade) return cQ.destroy(D, new ZU1("bad upgrade", cQ.getSocketInfo(D))), -1;
            if (IQ(this.timeoutType === On), this.statusCode = A, this.shouldKeepAlive = Q || I.method === "HEAD" && !D[NV] && this.connection.toLowerCase() === "keep-alive", this.statusCode >= 200) {
                let W = I.bodyTimeout != null ? I.bodyTimeout : Z[wTQ];
                this.setTimeout(W, QU1)
            } else if (this.timeout) {
                if (this.timeout.refresh) this.timeout.refresh()
            }
            if (I.method === "CONNECT") return IQ(Z[cW] === 1), this.upgrade = !0, 2;
            if (B) return IQ(Z[cW] === 1), this.upgrade = !0, 2;
            if (IQ((this.headers.length & 1) === 0), this.headers = [], this.headersSize = 0, this.shouldKeepAlive && Z[BU1]) {
                let W = this.keepAlive ? cQ.parseKeepAliveTimeout(this.keepAlive) : null;
                if (W != null) {
                    let J = Math.min(W - Z[ETQ], Z[zTQ]);
                    if (J <= 0) D[NV] = !0;
                    else Z[DU1] = J
                } else Z[DU1] = Z[KTQ]
            } else D[NV] = !0;
            let Y = I.onHeaders(A, G, this.resume, F) === !1;
            if (I.aborted) return -1;
            if (I.method === "HEAD") return 1;
            if (A < 200) return 1;
            if (D[cQ1]) D[cQ1] = !1, Z[sy]();
            return Y ? pN.ERROR.PAUSED : 0
        }
        onBody(A) {
            let {
                client: B,
                socket: Q,
                statusCode: Z,
                maxResponseSize: D
            } = this;
            if (Q.destroyed) return -1;
            let G = B[$w][B[$z]];
            if (IQ(G), IQ(this.timeoutType === QU1), this.timeout) {
                if (this.timeout.refresh) this.timeout.refresh()
            }
            if (IQ(Z >= 200), D > -1 && this.bytesRead + A.length > D) return cQ.destroy(Q, new XTQ), -1;
            if (this.bytesRead += A.length, G.onData(A) === !1) return pN.ERROR.PAUSED
        }
        onMessageComplete() {
            let {
                client: A,
                socket: B,
                statusCode: Q,
                upgrade: Z,
                headers: D,
                contentLength: G,
                bytesRead: F,
                shouldKeepAlive: I
            } = this;
            if (B.destroyed && (!Q || I)) return -1;
            if (Z) return;
            IQ(Q >= 100), IQ((this.headers.length & 1) === 0);
            let Y = A[$w][A[$z]];
            if (IQ(Y), this.statusCode = null, this.statusText = "", this.bytesRead = 0, this.contentLength = "", this.keepAlive = "", this.connection = "", this.headers = [], this.headersSize = 0, Q < 200) return;
            if (Y.method !== "HEAD" && G && F !== parseInt(G, 10)) return cQ.destroy(B, new FTQ), -1;
            if (Y.onComplete(D), A[$w][A[$z]++] = null, B[ry]) return IQ(A[cW] === 0), cQ.destroy(B, new Mn("reset")), pN.ERROR.PAUSED;
            else if (!I) return cQ.destroy(B, new Mn("reset")), pN.ERROR.PAUSED;
            else if (B[NV] && A[cW] === 0) return cQ.destroy(B, new Mn("reset")), pN.ERROR.PAUSED;
            else if (A[BU1] == null || A[BU1] === 1) setImmediate(() => A[sy]());
            else A[sy]()
        }
    }

    function ZOA(A) {
        let {
            socket: B,
            timeoutType: Q,
            client: Z,
            paused: D
        } = A.deref();
        if (Q === On) {
            if (!B[ry] || B.writableNeedDrain || Z[cW] > 1) IQ(!D, "cannot be paused while waiting for headers"), cQ.destroy(B, new ITQ)
        } else if (Q === QU1) {
            if (!D) cQ.destroy(B, new WTQ)
        } else if (Q === S00) IQ(Z[cW] === 0 && Z[DU1]), cQ.destroy(B, new Mn("socket idle timeout"))
    }
    async function TTQ(A, B) {
        if (A[Rn] = B, !R00) R00 = await P00, P00 = null;
        B[mQ1] = !1, B[ry] = !1, B[NV] = !1, B[cQ1] = !1, B[HD] = new WOA(A, B, R00), eE1(B, "error", function(Z) {
            IQ(Z.code !== "ERR_TLS_CERT_ALTNAME_INVALID");
            let D = this[HD];
            if (Z.code === "ECONNRESET" && D.statusCode && !D.shouldKeepAlive) {
                D.onMessageComplete();
                return
            }
            this[qz] = Z, this[O00][NTQ](Z)
        }), eE1(B, "readable", function() {
            let Z = this[HD];
            if (Z) Z.readMore()
        }), eE1(B, "end", function() {
            let Z = this[HD];
            if (Z.statusCode && !Z.shouldKeepAlive) {
                Z.onMessageComplete();
                return
            }
            cQ.destroy(this, new ZU1("other side closed", cQ.getSocketInfo(this)))
        }), eE1(B, "close", function() {
            let Z = this[O00],
                D = this[HD];
            if (D) {
                if (!this[qz] && D.statusCode && !D.shouldKeepAlive) D.onMessageComplete();
                this[HD].destroy(), this[HD] = null
            }
            let G = this[qz] || new ZU1("closed", cQ.getSocketInfo(this));
            if (Z[Rn] = null, Z[YOA] = null, Z.destroyed) {
                IQ(Z[VTQ] === 0);
                let F = Z[$w].splice(Z[$z]);
                for (let I = 0; I < F.length; I++) {
                    let Y = F[I];
                    cQ.errorRequest(Z, Y, G)
                }
            } else if (Z[cW] > 0 && G.code !== "UND_ERR_INFO") {
                let F = Z[$w][Z[$z]];
                Z[$w][Z[$z]++] = null, cQ.errorRequest(Z, F, G)
            }
            Z[HTQ] = Z[$z], IQ(Z[cW] === 0), Z.emit("disconnect", Z[IOA], [Z], G), Z[sy]()
        });
        let Q = !1;
        return B.on("close", () => {
            Q = !0
        }), {
            version: "h1",
            defaultPipelining: 1,
            write(...Z) {
                return jTQ(A, ...Z)
            },
            resume() {
                PTQ(A)
            },
            destroy(Z, D) {
                if (Q) queueMicrotask(D);
                else B.destroy(Z).on("close", D)
            },
            get destroyed() {
                return B.destroyed
            },
            busy(Z) {
                if (B[ry] || B[NV] || B[cQ1]) return !0;
                if (Z) {
                    if (A[cW] > 0 && !Z.idempotent) return !0;
                    if (A[cW] > 0 && (Z.upgrade || Z.method === "CONNECT")) return !0;
                    if (A[cW] > 0 && cQ.bodyLength(Z.body) !== 0 && (cQ.isStream(Z.body) || cQ.isAsyncIterable(Z.body) || cQ.isFormDataLike(Z.body))) return !0
                }
                return !1
            }
        }
    }

    function PTQ(A) {
        let B = A[Rn];
        if (B && !B.destroyed) {
            if (A[BOA] === 0) {
                if (!B[mQ1] && B.unref) B.unref(), B[mQ1] = !0
            } else if (B[mQ1] && B.ref) B.ref(), B[mQ1] = !1;
            if (A[BOA] === 0) {
                if (B[HD].timeoutType !== S00) B[HD].setTimeout(A[DU1], S00)
            } else if (A[cW] > 0 && B[HD].statusCode < 200) {
                if (B[HD].timeoutType !== On) {
                    let Q = A[$w][A[$z]],
                        Z = Q.headersTimeout != null ? Q.headersTimeout : A[UTQ];
                    B[HD].setTimeout(Z, On)
                }
            }
        }
    }

    function STQ(A) {
        return A !== "GET" && A !== "HEAD" && A !== "OPTIONS" && A !== "TRACE" && A !== "CONNECT"
    }

    function jTQ(A, B) {
        let {
            method: Q,
            path: Z,
            host: D,
            upgrade: G,
            blocking: F,
            reset: I
        } = B, {
            body: Y,
            headers: W,
            contentLength: J
        } = B, X = Q === "PUT" || Q === "POST" || Q === "PATCH" || Q === "QUERY" || Q === "PROPFIND" || Q === "PROPPATCH";
        if (cQ.isFormDataLike(Y)) {
            if (!M00) M00 = Ln().extractBody;
            let [z, $] = M00(Y);
            if (B.contentType == null) W.push("content-type", $);
            Y = z.stream, J = z.length
        } else if (cQ.isBlobLike(Y) && B.contentType == null && Y.type) W.push("content-type", Y.type);
        if (Y && typeof Y.read === "function") Y.read(0);
        let V = cQ.bodyLength(Y);
        if (J = V ?? J, J === null) J = B.contentLength;
        if (J === 0 && !X) J = null;
        if (STQ(Q) && J > 0 && B.contentLength !== null && B.contentLength !== J) {
            if (A[T00]) return cQ.errorRequest(A, B, new ch), !1;
            process.emitWarning(new ch)
        }
        let K = A[Rn],
            C = (z) => {
                if (B.aborted || B.completed) return;
                cQ.errorRequest(A, B, z || new FOA), cQ.destroy(Y), cQ.destroy(K, new Mn("aborted"))
            };
        try {
            B.onConnect(C)
        } catch (z) {
            cQ.errorRequest(A, B, z)
        }
        if (B.aborted) return !1;
        if (Q === "HEAD") K[NV] = !0;
        if (G || Q === "CONNECT") K[NV] = !0;
        if (I != null) K[NV] = I;
        if (A[QOA] && K[$TQ]++ >= A[QOA]) K[NV] = !0;
        if (F) K[cQ1] = !0;
        let H = `${Q} ${Z} HTTP/1.1\r
`;
        if (typeof D === "string") H += `host: ${D}\r
`;
        else H += A[CTQ];
        if (G) H += `connection: upgrade\r
upgrade: ${G}\r
`;
        else if (A[BU1] && !K[NV]) H += `connection: keep-alive\r
`;
        else H += `connection: close\r
`;
        if (Array.isArray(W))
            for (let z = 0; z < W.length; z += 2) {
                let $ = W[z + 0],
                    L = W[z + 1];
                if (Array.isArray(L))
                    for (let N = 0; N < L.length; N++) H += `${$}: ${L[N]}\r
`;
                else H += `${$}: ${L}\r
`
            }
        if (AOA.sendHeaders.hasSubscribers) AOA.sendHeaders.publish({
            request: B,
            headers: H,
            socket: K
        });
        if (!Y || V === 0) DOA(C, null, A, B, K, J, H, X);
        else if (cQ.isBuffer(Y)) DOA(C, Y, A, B, K, J, H, X);
        else if (cQ.isBlobLike(Y))
            if (typeof Y.stream === "function") GOA(C, Y.stream(), A, B, K, J, H, X);
            else kTQ(C, Y, A, B, K, J, H, X);
        else if (cQ.isStream(Y)) yTQ(C, Y, A, B, K, J, H, X);
        else if (cQ.isIterable(Y)) GOA(C, Y, A, B, K, J, H, X);
        else IQ(!1);
        return !0
    }

    function yTQ(A, B, Q, Z, D, G, F, I) {
        IQ(G !== 0 || Q[cW] === 0, "stream body cannot be pipelined");
        let Y = !1,
            W = new j00({
                abort: A,
                socket: D,
                request: Z,
                contentLength: G,
                client: Q,
                expectsPayload: I,
                header: F
            }),
            J = function(C) {
                if (Y) return;
                try {
                    if (!W.write(C) && this.pause) this.pause()
                } catch (H) {
                    cQ.destroy(this, H)
                }
            },
            X = function() {
                if (Y) return;
                if (B.resume) B.resume()
            },
            V = function() {
                if (queueMicrotask(() => {
                        B.removeListener("error", K)
                    }), !Y) {
                    let C = new FOA;
                    queueMicrotask(() => K(C))
                }
            },
            K = function(C) {
                if (Y) return;
                if (Y = !0, IQ(D.destroyed || D[ry] && Q[cW] <= 1), D.off("drain", X).off("error", K), B.removeListener("data", J).removeListener("end", K).removeListener("close", V), !C) try {
                    W.end()
                } catch (H) {
                    C = H
                }
                if (W.destroy(C), C && (C.code !== "UND_ERR_INFO" || C.message !== "reset")) cQ.destroy(B, C);
                else cQ.destroy(B)
            };
        if (B.on("data", J).on("end", K).on("error", K).on("close", V), B.resume) B.resume();
        if (D.on("drain", X).on("error", K), B.errorEmitted ?? B.errored) setImmediate(() => K(B.errored));
        else if (B.endEmitted ?? B.readableEnded) setImmediate(() => K(null));
        if (B.closeEmitted ?? B.closed) setImmediate(V)
    }

    function DOA(A, B, Q, Z, D, G, F, I) {
        try {
            if (!B)
                if (G === 0) D.write(`${F}content-length: 0\r
\r
`, "latin1");
                else IQ(G === null, "no body must not have content length"), D.write(`${F}\r
`, "latin1");
            else if (cQ.isBuffer(B)) {
                if (IQ(G === B.byteLength, "buffer body must have content length"), D.cork(), D.write(`${F}content-length: ${G}\r
\r
`, "latin1"), D.write(B), D.uncork(), Z.onBodySent(B), !I && Z.reset !== !1) D[NV] = !0
            }
            Z.onRequestSent(), Q[sy]()
        } catch (Y) {
            A(Y)
        }
    }
    async function kTQ(A, B, Q, Z, D, G, F, I) {
        IQ(G === B.size, "blob body must have content length");
        try {
            if (G != null && G !== B.size) throw new ch;
            let Y = Buffer.from(await B.arrayBuffer());
            if (D.cork(), D.write(`${F}content-length: ${G}\r
\r
`, "latin1"), D.write(Y), D.uncork(), Z.onBodySent(Y), Z.onRequestSent(), !I && Z.reset !== !1) D[NV] = !0;
            Q[sy]()
        } catch (Y) {
            A(Y)
        }
    }
    async function GOA(A, B, Q, Z, D, G, F, I) {
        IQ(G !== 0 || Q[cW] === 0, "iterator body cannot be pipelined");
        let Y = null;

        function W() {
            if (Y) {
                let V = Y;
                Y = null, V()
            }
        }
        let J = () => new Promise((V, K) => {
            if (IQ(Y === null), D[qz]) K(D[qz]);
            else Y = V
        });
        D.on("close", W).on("drain", W);
        let X = new j00({
            abort: A,
            socket: D,
            request: Z,
            contentLength: G,
            client: Q,
            expectsPayload: I,
            header: F
        });
        try {
            for await (let V of B) {
                if (D[qz]) throw D[qz];
                if (!X.write(V)) await J()
            }
            X.end()
        } catch (V) {
            X.destroy(V)
        } finally {
            D.off("close", W).off("drain", W)
        }
    }
    class j00 {
        constructor({
            abort: A,
            socket: B,
            request: Q,
            contentLength: Z,
            client: D,
            expectsPayload: G,
            header: F
        }) {
            this.socket = B, this.request = Q, this.contentLength = Z, this.client = D, this.bytesWritten = 0, this.expectsPayload = G, this.header = F, this.abort = A, B[ry] = !0
        }
        write(A) {
            let {
                socket: B,
                request: Q,
                contentLength: Z,
                client: D,
                bytesWritten: G,
                expectsPayload: F,
                header: I
            } = this;
            if (B[qz]) throw B[qz];
            if (B.destroyed) return !1;
            let Y = Buffer.byteLength(A);
            if (!Y) return !0;
            if (Z !== null && G + Y > Z) {
                if (D[T00]) throw new ch;
                process.emitWarning(new ch)
            }
            if (B.cork(), G === 0) {
                if (!F && Q.reset !== !1) B[NV] = !0;
                if (Z === null) B.write(`${I}transfer-encoding: chunked\r
`, "latin1");
                else B.write(`${I}content-length: ${Z}\r
\r
`, "latin1")
            }
            if (Z === null) B.write(`\r
${Y.toString(16)}\r
`, "latin1");
            this.bytesWritten += Y;
            let W = B.write(A);
            if (B.uncork(), Q.onBodySent(A), !W) {
                if (B[HD].timeout && B[HD].timeoutType === On) {
                    if (B[HD].timeout.refresh) B[HD].timeout.refresh()
                }
            }
            return W
        }
        end() {
            let {
                socket: A,
                contentLength: B,
                client: Q,
                bytesWritten: Z,
                expectsPayload: D,
                header: G,
                request: F
            } = this;
            if (F.onRequestSent(), A[ry] = !1, A[qz]) throw A[qz];
            if (A.destroyed) return;
            if (Z === 0)
                if (D) A.write(`${G}content-length: 0\r
\r
`, "latin1");
                else A.write(`${G}\r
`, "latin1");
            else if (B === null) A.write(`\r
0\r
\r
`, "latin1");
            if (B !== null && Z !== B)
                if (Q[T00]) throw new ch;
                else process.emitWarning(new ch);
            if (A[HD].timeout && A[HD].timeoutType === On) {
                if (A[HD].timeout.refresh) A[HD].timeout.refresh()
            }
            Q[sy]()
        }
        destroy(A) {
            let {
                socket: B,
                client: Q,
                abort: Z
            } = this;
            if (B[ry] = !1, A) IQ(Q[cW] <= 1, "pipeline should only contain this request"), Z(A)
        }
    }
    JOA.exports = TTQ
});