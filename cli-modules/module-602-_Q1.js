var _Q1 = E((mQ5, SMA) => {
    var qMQ = W1("node:net"),
        RMA = W1("node:assert"),
        PMA = e4(),
        {
            InvalidArgumentError: NMQ,
            ConnectTimeoutError: LMQ
        } = E5(),
        gE1 = Q00();

    function OMA() {}
    var Z00, D00;
    if (global.FinalizationRegistry && !(process.env.NODE_V8_COVERAGE || process.env.UNDICI_NO_FG)) D00 = class A {
        constructor(B) {
            this._maxCachedSessions = B, this._sessionCache = new Map, this._sessionRegistry = new global.FinalizationRegistry((Q) => {
                if (this._sessionCache.size < this._maxCachedSessions) return;
                let Z = this._sessionCache.get(Q);
                if (Z !== void 0 && Z.deref() === void 0) this._sessionCache.delete(Q)
            })
        }
        get(B) {
            let Q = this._sessionCache.get(B);
            return Q ? Q.deref() : null
        }
        set(B, Q) {
            if (this._maxCachedSessions === 0) return;
            this._sessionCache.set(B, new WeakRef(Q)), this._sessionRegistry.register(Q, B)
        }
    };
    else D00 = class A {
        constructor(B) {
            this._maxCachedSessions = B, this._sessionCache = new Map
        }
        get(B) {
            return this._sessionCache.get(B)
        }
        set(B, Q) {
            if (this._maxCachedSessions === 0) return;
            if (this._sessionCache.size >= this._maxCachedSessions) {
                let {
                    value: Z
                } = this._sessionCache.keys().next();
                this._sessionCache.delete(Z)
            }
            this._sessionCache.set(B, Q)
        }
    };

    function MMQ({
        allowH2: A,
        maxCachedSessions: B,
        socketPath: Q,
        timeout: Z,
        session: D,
        ...G
    }) {
        if (B != null && (!Number.isInteger(B) || B < 0)) throw new NMQ("maxCachedSessions must be a positive integer or zero");
        let F = {
                path: Q,
                ...G
            },
            I = new D00(B == null ? 100 : B);
        return Z = Z == null ? 1e4 : Z, A = A != null ? A : !1,
            function Y({
                hostname: W,
                host: J,
                protocol: X,
                port: V,
                servername: K,
                localAddress: C,
                httpSocket: H
            }, z) {
                let $;
                if (X === "https:") {
                    if (!Z00) Z00 = W1("node:tls");
                    K = K || F.servername || PMA.getServerName(J) || null;
                    let N = K || W;
                    RMA(N);
                    let R = D || I.get(N) || null;
                    V = V || 443, $ = Z00.connect({
                        highWaterMark: 16384,
                        ...F,
                        servername: K,
                        session: R,
                        localAddress: C,
                        ALPNProtocols: A ? ["http/1.1", "h2"] : ["http/1.1"],
                        socket: H,
                        port: V,
                        host: W
                    }), $.on("session", function(O) {
                        I.set(N, O)
                    })
                } else RMA(!H, "httpSocket can only be sent on TLS update"), V = V || 80, $ = qMQ.connect({
                    highWaterMark: 65536,
                    ...F,
                    localAddress: C,
                    port: V,
                    host: W
                });
                if (F.keepAlive == null || F.keepAlive) {
                    let N = F.keepAliveInitialDelay === void 0 ? 60000 : F.keepAliveInitialDelay;
                    $.setKeepAlive(!0, N)
                }
                let L = RMQ(new WeakRef($), {
                    timeout: Z,
                    hostname: W,
                    port: V
                });
                return $.setNoDelay(!0).once(X === "https:" ? "secureConnect" : "connect", function() {
                    if (queueMicrotask(L), z) {
                        let N = z;
                        z = null, N(null, this)
                    }
                }).on("error", function(N) {
                    if (queueMicrotask(L), z) {
                        let R = z;
                        z = null, R(N)
                    }
                }), $
            }
    }
    var RMQ = process.platform === "win32" ? (A, B) => {
        if (!B.timeout) return OMA;
        let Q = null,
            Z = null,
            D = gE1.setFastTimeout(() => {
                Q = setImmediate(() => {
                    Z = setImmediate(() => TMA(A.deref(), B))
                })
            }, B.timeout);
        return () => {
            gE1.clearFastTimeout(D), clearImmediate(Q), clearImmediate(Z)
        }
    } : (A, B) => {
        if (!B.timeout) return OMA;
        let Q = null,
            Z = gE1.setFastTimeout(() => {
                Q = setImmediate(() => {
                    TMA(A.deref(), B)
                })
            }, B.timeout);
        return () => {
            gE1.clearFastTimeout(Z), clearImmediate(Q)
        }
    };

    function TMA(A, B) {
        if (A == null) return;
        let Q = "Connect Timeout Error";
        if (Array.isArray(A.autoSelectFamilyAttemptedAddresses)) Q += ` (attempted addresses: ${A.autoSelectFamilyAttemptedAddresses.join(", ")},`;
        else Q += ` (attempted address: ${B.hostname}:${B.port},`;
        Q += ` timeout: ${B.timeout}ms)`, PMA.destroy(A, new LMQ(Q))
    }
    SMA.exports = MMQ
});