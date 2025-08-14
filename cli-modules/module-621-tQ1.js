var tQ1 = E((F45, vOA) => {
    var eO = W1("node:assert"),
        jOA = W1("node:net"),
        WPQ = W1("node:http"),
        lh = e4(),
        {
            channels: Pn
        } = Jn(),
        JPQ = zMA(),
        XPQ = Cn(),
        {
            InvalidArgumentError: oD,
            InformationalError: VPQ,
            ClientDestroyedError: KPQ
        } = E5(),
        CPQ = _Q1(),
        {
            kUrl: sN,
            kServerName: ey,
            kClient: HPQ,
            kBusy: f00,
            kConnect: zPQ,
            kResuming: ph,
            kRunning: rQ1,
            kPending: oQ1,
            kSize: sQ1,
            kQueue: Mw,
            kConnected: EPQ,
            kConnecting: Sn,
            kNeedDrain: Bk,
            kKeepAliveDefaultTimeout: ROA,
            kHostHeader: UPQ,
            kPendingIdx: Rw,
            kRunningIdx: AT,
            kError: wPQ,
            kPipelining: XU1,
            kKeepAliveTimeoutValue: $PQ,
            kMaxHeadersSize: qPQ,
            kKeepAliveMaxTimeout: NPQ,
            kKeepAliveTimeoutThreshold: LPQ,
            kHeadersTimeout: MPQ,
            kBodyTimeout: RPQ,
            kStrictContentLength: OPQ,
            kConnector: iQ1,
            kMaxRedirections: TPQ,
            kMaxRequests: h00,
            kCounter: PPQ,
            kClose: SPQ,
            kDestroy: jPQ,
            kDispatch: yPQ,
            kInterceptors: OOA,
            kLocalAddress: nQ1,
            kMaxResponseSize: kPQ,
            kOnError: _PQ,
            kHTTPContext: tD,
            kMaxConcurrentStreams: xPQ,
            kResume: aQ1
        } = XZ(),
        vPQ = XOA(),
        bPQ = wOA(),
        TOA = !1,
        Ak = Symbol("kClosedResolve"),
        POA = () => {};

    function yOA(A) {
        return A[XU1] ?? A[tD]?.defaultPipelining ?? 1
    }
    class kOA extends XPQ {
        constructor(A, {
            interceptors: B,
            maxHeaderSize: Q,
            headersTimeout: Z,
            socketTimeout: D,
            requestTimeout: G,
            connectTimeout: F,
            bodyTimeout: I,
            idleTimeout: Y,
            keepAlive: W,
            keepAliveTimeout: J,
            maxKeepAliveTimeout: X,
            keepAliveMaxTimeout: V,
            keepAliveTimeoutThreshold: K,
            socketPath: C,
            pipelining: H,
            tls: z,
            strictContentLength: $,
            maxCachedSessions: L,
            maxRedirections: N,
            connect: R,
            maxRequestsPerClient: O,
            localAddress: P,
            maxResponseSize: j,
            autoSelectFamily: b,
            autoSelectFamilyAttemptTimeout: y,
            maxConcurrentStreams: c,
            allowH2: h
        } = {}) {
            super();
            if (W !== void 0) throw new oD("unsupported keepAlive, use pipelining=0 instead");
            if (D !== void 0) throw new oD("unsupported socketTimeout, use headersTimeout & bodyTimeout instead");
            if (G !== void 0) throw new oD("unsupported requestTimeout, use headersTimeout & bodyTimeout instead");
            if (Y !== void 0) throw new oD("unsupported idleTimeout, use keepAliveTimeout instead");
            if (X !== void 0) throw new oD("unsupported maxKeepAliveTimeout, use keepAliveMaxTimeout instead");
            if (Q != null && !Number.isFinite(Q)) throw new oD("invalid maxHeaderSize");
            if (C != null && typeof C !== "string") throw new oD("invalid socketPath");
            if (F != null && (!Number.isFinite(F) || F < 0)) throw new oD("invalid connectTimeout");
            if (J != null && (!Number.isFinite(J) || J <= 0)) throw new oD("invalid keepAliveTimeout");
            if (V != null && (!Number.isFinite(V) || V <= 0)) throw new oD("invalid keepAliveMaxTimeout");
            if (K != null && !Number.isFinite(K)) throw new oD("invalid keepAliveTimeoutThreshold");
            if (Z != null && (!Number.isInteger(Z) || Z < 0)) throw new oD("headersTimeout must be a positive integer or zero");
            if (I != null && (!Number.isInteger(I) || I < 0)) throw new oD("bodyTimeout must be a positive integer or zero");
            if (R != null && typeof R !== "function" && typeof R !== "object") throw new oD("connect must be a function or an object");
            if (N != null && (!Number.isInteger(N) || N < 0)) throw new oD("maxRedirections must be a positive number");
            if (O != null && (!Number.isInteger(O) || O < 0)) throw new oD("maxRequestsPerClient must be a positive number");
            if (P != null && (typeof P !== "string" || jOA.isIP(P) === 0)) throw new oD("localAddress must be valid string IP address");
            if (j != null && (!Number.isInteger(j) || j < -1)) throw new oD("maxResponseSize must be a positive number");
            if (y != null && (!Number.isInteger(y) || y < -1)) throw new oD("autoSelectFamilyAttemptTimeout must be a positive number");
            if (h != null && typeof h !== "boolean") throw new oD("allowH2 must be a valid boolean value");
            if (c != null && (typeof c !== "number" || c < 1)) throw new oD("maxConcurrentStreams must be a positive integer, greater than 0");
            if (typeof R !== "function") R = CPQ({
                ...z,
                maxCachedSessions: L,
                allowH2: h,
                socketPath: C,
                timeout: F,
                ...b ? {
                    autoSelectFamily: b,
                    autoSelectFamilyAttemptTimeout: y
                } : void 0,
                ...R
            });
            if (B?.Client && Array.isArray(B.Client)) {
                if (this[OOA] = B.Client, !TOA) TOA = !0, process.emitWarning("Client.Options#interceptor is deprecated. Use Dispatcher#compose instead.", {
                    code: "UNDICI-CLIENT-INTERCEPTOR-DEPRECATED"
                })
            } else this[OOA] = [fPQ({
                maxRedirections: N
            })];
            this[sN] = lh.parseOrigin(A), this[iQ1] = R, this[XU1] = H != null ? H : 1, this[qPQ] = Q || WPQ.maxHeaderSize, this[ROA] = J == null ? 4000 : J, this[NPQ] = V == null ? 600000 : V, this[LPQ] = K == null ? 2000 : K, this[$PQ] = this[ROA], this[ey] = null, this[nQ1] = P != null ? P : null, this[ph] = 0, this[Bk] = 0, this[UPQ] = `host: ${this[sN].hostname}${this[sN].port?`:${this[sN].port}`:""}\r
`, this[RPQ] = I != null ? I : 300000, this[MPQ] = Z != null ? Z : 300000, this[OPQ] = $ == null ? !0 : $, this[TPQ] = N, this[h00] = O, this[Ak] = null, this[kPQ] = j > -1 ? j : -1, this[xPQ] = c != null ? c : 100, this[tD] = null, this[Mw] = [], this[AT] = 0, this[Rw] = 0, this[aQ1] = (a) => g00(this, a), this[_PQ] = (a) => _OA(this, a)
        }
        get pipelining() {
            return this[XU1]
        }
        set pipelining(A) {
            this[XU1] = A, this[aQ1](!0)
        }
        get[oQ1]() {
            return this[Mw].length - this[Rw]
        }
        get[rQ1]() {
            return this[Rw] - this[AT]
        }
        get[sQ1]() {
            return this[Mw].length - this[AT]
        }
        get[EPQ]() {
            return !!this[tD] && !this[Sn] && !this[tD].destroyed
        }
        get[f00]() {
            return Boolean(this[tD]?.busy(null) || this[sQ1] >= (yOA(this) || 1) || this[oQ1] > 0)
        } [zPQ](A) {
            xOA(this), this.once("connect", A)
        } [yPQ](A, B) {
            let Q = A.origin || this[sN].origin,
                Z = new JPQ(Q, A, B);
            if (this[Mw].push(Z), this[ph]);
            else if (lh.bodyLength(Z.body) == null && lh.isIterable(Z.body)) this[ph] = 1, queueMicrotask(() => g00(this));
            else this[aQ1](!0);
            if (this[ph] && this[Bk] !== 2 && this[f00]) this[Bk] = 2;
            return this[Bk] < 2
        }
        async [SPQ]() {
            return new Promise((A) => {
                if (this[sQ1]) this[Ak] = A;
                else A(null)
            })
        }
        async [jPQ](A) {
            return new Promise((B) => {
                let Q = this[Mw].splice(this[Rw]);
                for (let D = 0; D < Q.length; D++) {
                    let G = Q[D];
                    lh.errorRequest(this, G, A)
                }
                let Z = () => {
                    if (this[Ak]) this[Ak](), this[Ak] = null;
                    B(null)
                };
                if (this[tD]) this[tD].destroy(A, Z), this[tD] = null;
                else queueMicrotask(Z);
                this[aQ1]()
            })
        }
    }
    var fPQ = JU1();

    function _OA(A, B) {
        if (A[rQ1] === 0 && B.code !== "UND_ERR_INFO" && B.code !== "UND_ERR_SOCKET") {
            eO(A[Rw] === A[AT]);
            let Q = A[Mw].splice(A[AT]);
            for (let Z = 0; Z < Q.length; Z++) {
                let D = Q[Z];
                lh.errorRequest(A, D, B)
            }
            eO(A[sQ1] === 0)
        }
    }
    async function xOA(A) {
        eO(!A[Sn]), eO(!A[tD]);
        let {
            host: B,
            hostname: Q,
            protocol: Z,
            port: D
        } = A[sN];
        if (Q[0] === "[") {
            let G = Q.indexOf("]");
            eO(G !== -1);
            let F = Q.substring(1, G);
            eO(jOA.isIP(F)), Q = F
        }
        if (A[Sn] = !0, Pn.beforeConnect.hasSubscribers) Pn.beforeConnect.publish({
            connectParams: {
                host: B,
                hostname: Q,
                protocol: Z,
                port: D,
                version: A[tD]?.version,
                servername: A[ey],
                localAddress: A[nQ1]
            },
            connector: A[iQ1]
        });
        try {
            let G = await new Promise((F, I) => {
                A[iQ1]({
                    host: B,
                    hostname: Q,
                    protocol: Z,
                    port: D,
                    servername: A[ey],
                    localAddress: A[nQ1]
                }, (Y, W) => {
                    if (Y) I(Y);
                    else F(W)
                })
            });
            if (A.destroyed) {
                lh.destroy(G.on("error", POA), new KPQ);
                return
            }
            eO(G);
            try {
                A[tD] = G.alpnProtocol === "h2" ? await bPQ(A, G) : await vPQ(A, G)
            } catch (F) {
                throw G.destroy().on("error", POA), F
            }
            if (A[Sn] = !1, G[PPQ] = 0, G[h00] = A[h00], G[HPQ] = A, G[wPQ] = null, Pn.connected.hasSubscribers) Pn.connected.publish({
                connectParams: {
                    host: B,
                    hostname: Q,
                    protocol: Z,
                    port: D,
                    version: A[tD]?.version,
                    servername: A[ey],
                    localAddress: A[nQ1]
                },
                connector: A[iQ1],
                socket: G
            });
            A.emit("connect", A[sN], [A])
        } catch (G) {
            if (A.destroyed) return;
            if (A[Sn] = !1, Pn.connectError.hasSubscribers) Pn.connectError.publish({
                connectParams: {
                    host: B,
                    hostname: Q,
                    protocol: Z,
                    port: D,
                    version: A[tD]?.version,
                    servername: A[ey],
                    localAddress: A[nQ1]
                },
                connector: A[iQ1],
                error: G
            });
            if (G.code === "ERR_TLS_CERT_ALTNAME_INVALID") {
                eO(A[rQ1] === 0);
                while (A[oQ1] > 0 && A[Mw][A[Rw]].servername === A[ey]) {
                    let F = A[Mw][A[Rw]++];
                    lh.errorRequest(A, F, G)
                }
            } else _OA(A, G);
            A.emit("connectionError", A[sN], [A], G)
        }
        A[aQ1]()
    }

    function SOA(A) {
        A[Bk] = 0, A.emit("drain", A[sN], [A])
    }

    function g00(A, B) {
        if (A[ph] === 2) return;
        if (A[ph] = 2, hPQ(A, B), A[ph] = 0, A[AT] > 256) A[Mw].splice(0, A[AT]), A[Rw] -= A[AT], A[AT] = 0
    }

    function hPQ(A, B) {
        while (!0) {
            if (A.destroyed) {
                eO(A[oQ1] === 0);
                return
            }
            if (A[Ak] && !A[sQ1]) {
                A[Ak](), A[Ak] = null;
                return
            }
            if (A[tD]) A[tD].resume();
            if (A[f00]) A[Bk] = 2;
            else if (A[Bk] === 2) {
                if (B) A[Bk] = 1, queueMicrotask(() => SOA(A));
                else SOA(A);
                continue
            }
            if (A[oQ1] === 0) return;
            if (A[rQ1] >= (yOA(A) || 1)) return;
            let Q = A[Mw][A[Rw]];
            if (A[sN].protocol === "https:" && A[ey] !== Q.servername) {
                if (A[rQ1] > 0) return;
                A[ey] = Q.servername, A[tD]?.destroy(new VPQ("servername changed"), () => {
                    A[tD] = null, g00(A)
                })
            }
            if (A[Sn]) return;
            if (!A[tD]) {
                xOA(A);
                return
            }
            if (A[tD].destroyed) return;
            if (A[tD].busy(Q)) return;
            if (!Q.aborted && A[tD].write(Q)) A[Rw]++;
            else A[Mw].splice(A[Rw], 1)
        }
    }
    vOA.exports = kOA
});