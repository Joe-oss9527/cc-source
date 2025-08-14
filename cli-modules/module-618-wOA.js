var wOA = E((Z45, UOA) => {
    var Nz = W1("node:assert"),
        {
            pipeline: _TQ
        } = W1("node:stream"),
        y6 = e4(),
        {
            RequestContentLengthMismatchError: y00,
            RequestAbortedError: VOA,
            SocketError: lQ1,
            InformationalError: k00
        } = E5(),
        {
            kUrl: GU1,
            kReset: IU1,
            kClient: Tn,
            kRunning: YU1,
            kPending: xTQ,
            kQueue: oy,
            kPendingIdx: _00,
            kRunningIdx: qw,
            kError: Lw,
            kSocket: XI,
            kStrictContentLength: vTQ,
            kOnError: x00,
            kMaxConcurrentStreams: EOA,
            kHTTP2Session: Nw,
            kResume: ty,
            kSize: bTQ,
            kHTTPContext: fTQ
        } = XZ(),
        tO = Symbol("open streams"),
        KOA, COA = !1,
        FU1;
    try {
        FU1 = W1("node:http2")
    } catch {
        FU1 = {
            constants: {}
        }
    }
    var {
        constants: {
            HTTP2_HEADER_AUTHORITY: hTQ,
            HTTP2_HEADER_METHOD: gTQ,
            HTTP2_HEADER_PATH: uTQ,
            HTTP2_HEADER_SCHEME: mTQ,
            HTTP2_HEADER_CONTENT_LENGTH: dTQ,
            HTTP2_HEADER_EXPECT: cTQ,
            HTTP2_HEADER_STATUS: lTQ
        }
    } = FU1;

    function pTQ(A) {
        let B = [];
        for (let [Q, Z] of Object.entries(A))
            if (Array.isArray(Z))
                for (let D of Z) B.push(Buffer.from(Q), Buffer.from(D));
            else B.push(Buffer.from(Q), Buffer.from(Z));
        return B
    }
    async function iTQ(A, B) {
        if (A[XI] = B, !COA) COA = !0, process.emitWarning("H2 support is experimental, expect them to change at any time.", {
            code: "UNDICI-H2"
        });
        let Q = FU1.connect(A[GU1], {
            createConnection: () => B,
            peerMaxConcurrentStreams: A[EOA]
        });
        Q[tO] = 0, Q[Tn] = A, Q[XI] = B, y6.addListener(Q, "error", aTQ), y6.addListener(Q, "frameError", sTQ), y6.addListener(Q, "end", rTQ), y6.addListener(Q, "goaway", oTQ), y6.addListener(Q, "close", function() {
            let {
                [Tn]: D
            } = this, {
                [XI]: G
            } = D, F = this[XI][Lw] || this[Lw] || new lQ1("closed", y6.getSocketInfo(G));
            if (D[Nw] = null, D.destroyed) {
                Nz(D[xTQ] === 0);
                let I = D[oy].splice(D[qw]);
                for (let Y = 0; Y < I.length; Y++) {
                    let W = I[Y];
                    y6.errorRequest(D, W, F)
                }
            }
        }), Q.unref(), A[Nw] = Q, B[Nw] = Q, y6.addListener(B, "error", function(D) {
            Nz(D.code !== "ERR_TLS_CERT_ALTNAME_INVALID"), this[Lw] = D, this[Tn][x00](D)
        }), y6.addListener(B, "end", function() {
            y6.destroy(this, new lQ1("other side closed", y6.getSocketInfo(this)))
        }), y6.addListener(B, "close", function() {
            let D = this[Lw] || new lQ1("closed", y6.getSocketInfo(this));
            if (A[XI] = null, this[Nw] != null) this[Nw].destroy(D);
            A[_00] = A[qw], Nz(A[YU1] === 0), A.emit("disconnect", A[GU1], [A], D), A[ty]()
        });
        let Z = !1;
        return B.on("close", () => {
            Z = !0
        }), {
            version: "h2",
            defaultPipelining: 1 / 0,
            write(...D) {
                return eTQ(A, ...D)
            },
            resume() {
                nTQ(A)
            },
            destroy(D, G) {
                if (Z) queueMicrotask(G);
                else B.destroy(D).on("close", G)
            },
            get destroyed() {
                return B.destroyed
            },
            busy() {
                return !1
            }
        }
    }

    function nTQ(A) {
        let B = A[XI];
        if (B?.destroyed === !1)
            if (A[bTQ] === 0 && A[EOA] === 0) B.unref(), A[Nw].unref();
            else B.ref(), A[Nw].ref()
    }

    function aTQ(A) {
        Nz(A.code !== "ERR_TLS_CERT_ALTNAME_INVALID"), this[XI][Lw] = A, this[Tn][x00](A)
    }

    function sTQ(A, B, Q) {
        if (Q === 0) {
            let Z = new k00(`HTTP/2: "frameError" received - type ${A}, code ${B}`);
            this[XI][Lw] = Z, this[Tn][x00](Z)
        }
    }

    function rTQ() {
        let A = new lQ1("other side closed", y6.getSocketInfo(this[XI]));
        this.destroy(A), y6.destroy(this[XI], A)
    }

    function oTQ(A) {
        let B = this[Lw] || new lQ1(`HTTP/2: "GOAWAY" frame received with code ${A}`, y6.getSocketInfo(this)),
            Q = this[Tn];
        if (Q[XI] = null, Q[fTQ] = null, this[Nw] != null) this[Nw].destroy(B), this[Nw] = null;
        if (y6.destroy(this[XI], B), Q[qw] < Q[oy].length) {
            let Z = Q[oy][Q[qw]];
            Q[oy][Q[qw]++] = null, y6.errorRequest(Q, Z, B), Q[_00] = Q[qw]
        }
        Nz(Q[YU1] === 0), Q.emit("disconnect", Q[GU1], [Q], B), Q[ty]()
    }

    function tTQ(A) {
        return A !== "GET" && A !== "HEAD" && A !== "OPTIONS" && A !== "TRACE" && A !== "CONNECT"
    }

    function eTQ(A, B) {
        let Q = A[Nw],
            {
                method: Z,
                path: D,
                host: G,
                upgrade: F,
                expectContinue: I,
                signal: Y,
                headers: W
            } = B,
            {
                body: J
            } = B;
        if (F) return y6.errorRequest(A, B, new Error("Upgrade not supported for H2")), !1;
        let X = {};
        for (let R = 0; R < W.length; R += 2) {
            let O = W[R + 0],
                P = W[R + 1];
            if (Array.isArray(P))
                for (let j = 0; j < P.length; j++)
                    if (X[O]) X[O] += `,${P[j]}`;
                    else X[O] = P[j];
            else X[O] = P
        }
        let V, {
            hostname: K,
            port: C
        } = A[GU1];
        X[hTQ] = G || `${K}${C?`:${C}`:""}`, X[gTQ] = Z;
        let H = (R) => {
            if (B.aborted || B.completed) return;
            if (R = R || new VOA, y6.errorRequest(A, B, R), V != null) y6.destroy(V, R);
            y6.destroy(J, R), A[oy][A[qw]++] = null, A[ty]()
        };
        try {
            B.onConnect(H)
        } catch (R) {
            y6.errorRequest(A, B, R)
        }
        if (B.aborted) return !1;
        if (Z === "CONNECT") {
            if (Q.ref(), V = Q.request(X, {
                    endStream: !1,
                    signal: Y
                }), V.id && !V.pending) B.onUpgrade(null, null, V), ++Q[tO], A[oy][A[qw]++] = null;
            else V.once("ready", () => {
                B.onUpgrade(null, null, V), ++Q[tO], A[oy][A[qw]++] = null
            });
            return V.once("close", () => {
                if (Q[tO] -= 1, Q[tO] === 0) Q.unref()
            }), !0
        }
        X[uTQ] = D, X[mTQ] = "https";
        let z = Z === "PUT" || Z === "POST" || Z === "PATCH";
        if (J && typeof J.read === "function") J.read(0);
        let $ = y6.bodyLength(J);
        if (y6.isFormDataLike(J)) {
            KOA ??= Ln().extractBody;
            let [R, O] = KOA(J);
            X["content-type"] = O, J = R.stream, $ = R.length
        }
        if ($ == null) $ = B.contentLength;
        if ($ === 0 || !z) $ = null;
        if (tTQ(Z) && $ > 0 && B.contentLength != null && B.contentLength !== $) {
            if (A[vTQ]) return y6.errorRequest(A, B, new y00), !1;
            process.emitWarning(new y00)
        }
        if ($ != null) Nz(J, "no body must not have content length"), X[dTQ] = `${$}`;
        Q.ref();
        let L = Z === "GET" || Z === "HEAD" || J === null;
        if (I) X[cTQ] = "100-continue", V = Q.request(X, {
            endStream: L,
            signal: Y
        }), V.once("continue", N);
        else V = Q.request(X, {
            endStream: L,
            signal: Y
        }), N();
        return ++Q[tO], V.once("response", (R) => {
            let {
                [lTQ]: O, ...P
            } = R;
            if (B.onResponseStarted(), B.aborted) {
                let j = new VOA;
                y6.errorRequest(A, B, j), y6.destroy(V, j);
                return
            }
            if (B.onHeaders(Number(O), pTQ(P), V.resume.bind(V), "") === !1) V.pause();
            V.on("data", (j) => {
                if (B.onData(j) === !1) V.pause()
            })
        }), V.once("end", () => {
            if (V.state?.state == null || V.state.state < 6) B.onComplete([]);
            if (Q[tO] === 0) Q.unref();
            H(new k00("HTTP/2: stream half-closed (remote)")), A[oy][A[qw]++] = null, A[_00] = A[qw], A[ty]()
        }), V.once("close", () => {
            if (Q[tO] -= 1, Q[tO] === 0) Q.unref()
        }), V.once("error", function(R) {
            H(R)
        }), V.once("frameError", (R, O) => {
            H(new k00(`HTTP/2: "frameError" received - type ${R}, code ${O}`))
        }), !0;

        function N() {
            if (!J || $ === 0) HOA(H, V, null, A, B, A[XI], $, z);
            else if (y6.isBuffer(J)) HOA(H, V, J, A, B, A[XI], $, z);
            else if (y6.isBlobLike(J))
                if (typeof J.stream === "function") zOA(H, V, J.stream(), A, B, A[XI], $, z);
                else BPQ(H, V, J, A, B, A[XI], $, z);
            else if (y6.isStream(J)) APQ(H, A[XI], z, V, J, A, B, $);
            else if (y6.isIterable(J)) zOA(H, V, J, A, B, A[XI], $, z);
            else Nz(!1)
        }
    }

    function HOA(A, B, Q, Z, D, G, F, I) {
        try {
            if (Q != null && y6.isBuffer(Q)) Nz(F === Q.byteLength, "buffer body must have content length"), B.cork(), B.write(Q), B.uncork(), B.end(), D.onBodySent(Q);
            if (!I) G[IU1] = !0;
            D.onRequestSent(), Z[ty]()
        } catch (Y) {
            A(Y)
        }
    }

    function APQ(A, B, Q, Z, D, G, F, I) {
        Nz(I !== 0 || G[YU1] === 0, "stream body cannot be pipelined");
        let Y = _TQ(D, Z, (J) => {
            if (J) y6.destroy(Y, J), A(J);
            else {
                if (y6.removeAllListeners(Y), F.onRequestSent(), !Q) B[IU1] = !0;
                G[ty]()
            }
        });
        y6.addListener(Y, "data", W);

        function W(J) {
            F.onBodySent(J)
        }
    }
    async function BPQ(A, B, Q, Z, D, G, F, I) {
        Nz(F === Q.size, "blob body must have content length");
        try {
            if (F != null && F !== Q.size) throw new y00;
            let Y = Buffer.from(await Q.arrayBuffer());
            if (B.cork(), B.write(Y), B.uncork(), B.end(), D.onBodySent(Y), D.onRequestSent(), !I) G[IU1] = !0;
            Z[ty]()
        } catch (Y) {
            A(Y)
        }
    }
    async function zOA(A, B, Q, Z, D, G, F, I) {
        Nz(F !== 0 || Z[YU1] === 0, "iterator body cannot be pipelined");
        let Y = null;

        function W() {
            if (Y) {
                let X = Y;
                Y = null, X()
            }
        }
        let J = () => new Promise((X, V) => {
            if (Nz(Y === null), G[Lw]) V(G[Lw]);
            else Y = X
        });
        B.on("close", W).on("drain", W);
        try {
            for await (let X of Q) {
                if (G[Lw]) throw G[Lw];
                let V = B.write(X);
                if (D.onBodySent(X), !V) await J()
            }
            if (B.end(), D.onRequestSent(), !I) G[IU1] = !0;
            Z[ty]()
        } catch (X) {
            A(X)
        } finally {
            B.off("close", W).off("drain", W)
        }
    }
    UOA.exports = iTQ
});