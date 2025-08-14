var _3 = E((Rt8, M0A) => {
    var {
        create: mh9,
        defineProperty: Z91,
        getOwnPropertyDescriptor: dh9,
        getOwnPropertyNames: ch9,
        getPrototypeOf: lh9
    } = Object, ph9 = Object.prototype.hasOwnProperty, k3 = (A, B) => Z91(A, "name", {
        value: B,
        configurable: !0
    }), ih9 = (A, B) => {
        for (var Q in B) Z91(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, H0A = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of ch9(B))
                if (!ph9.call(A, D) && D !== Q) Z91(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = dh9(B, D)) || Z.enumerable
                })
        }
        return A
    }, nh9 = (A, B, Q) => (Q = A != null ? mh9(lh9(A)) : {}, H0A(B || !A || !A.__esModule ? Z91(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), ah9 = (A) => H0A(Z91({}, "__esModule", {
        value: !0
    }), A), z0A = {};
    ih9(z0A, {
        DEFAULT_REQUEST_TIMEOUT: () => N0A,
        NodeHttp2Handler: () => Dg9,
        NodeHttpHandler: () => Ag9,
        streamCollector: () => Fg9
    });
    M0A.exports = ah9(z0A);
    var E0A = Q0A(),
        U0A = J0A(),
        zn1 = W1("http"),
        En1 = W1("https"),
        sh9 = ["ECONNRESET", "EPIPE", "ETIMEDOUT"],
        w0A = k3((A) => {
            let B = {};
            for (let Q of Object.keys(A)) {
                let Z = A[Q];
                B[Q] = Array.isArray(Z) ? Z.join(",") : Z
            }
            return B
        }, "getTransformedHeaders"),
        KV = {
            setTimeout: (A, B) => setTimeout(A, B),
            clearTimeout: (A) => clearTimeout(A)
        },
        X0A = 1000,
        rh9 = k3((A, B, Q = 0) => {
            if (!Q) return -1;
            let Z = k3((D) => {
                let G = KV.setTimeout(() => {
                        A.destroy(), B(Object.assign(new Error(`Socket timed out without establishing a connection within ${Q} ms`), {
                            name: "TimeoutError"
                        }))
                    }, Q - D),
                    F = k3((I) => {
                        if (I?.connecting) I.on("connect", () => {
                            KV.clearTimeout(G)
                        });
                        else KV.clearTimeout(G)
                    }, "doWithSocket");
                if (A.socket) F(A.socket);
                else A.on("socket", F)
            }, "registerTimeout");
            if (Q < 2000) return Z(0), 0;
            return KV.setTimeout(Z.bind(null, X0A), X0A)
        }, "setConnectionTimeout"),
        oh9 = 3000,
        th9 = k3((A, {
            keepAlive: B,
            keepAliveMsecs: Q
        }, Z = oh9) => {
            if (B !== !0) return -1;
            let D = k3(() => {
                if (A.socket) A.socket.setKeepAlive(B, Q || 0);
                else A.on("socket", (G) => {
                    G.setKeepAlive(B, Q || 0)
                })
            }, "registerListener");
            if (Z === 0) return D(), 0;
            return KV.setTimeout(D, Z)
        }, "setSocketKeepAlive"),
        V0A = 3000,
        eh9 = k3((A, B, Q = N0A) => {
            let Z = k3((D) => {
                let G = Q - D,
                    F = k3(() => {
                        A.destroy(), B(Object.assign(new Error(`Connection timed out after ${Q} ms`), {
                            name: "TimeoutError"
                        }))
                    }, "onTimeout");
                if (A.socket) A.socket.setTimeout(G, F), A.on("close", () => A.socket?.removeListener("timeout", F));
                else A.setTimeout(G, F)
            }, "registerTimeout");
            if (0 < Q && Q < 6000) return Z(0), 0;
            return KV.setTimeout(Z.bind(null, Q === 0 ? 0 : V0A), V0A)
        }, "setSocketTimeout"),
        $0A = W1("stream"),
        K0A = 6000;
    async function Un1(A, B, Q = K0A) {
        let Z = B.headers ?? {},
            D = Z.Expect || Z.expect,
            G = -1,
            F = !0;
        if (D === "100-continue") F = await Promise.race([new Promise((I) => {
            G = Number(KV.setTimeout(() => I(!0), Math.max(K0A, Q)))
        }), new Promise((I) => {
            A.on("continue", () => {
                KV.clearTimeout(G), I(!0)
            }), A.on("response", () => {
                KV.clearTimeout(G), I(!1)
            }), A.on("error", () => {
                KV.clearTimeout(G), I(!1)
            })
        })]);
        if (F) q0A(A, B.body)
    }
    k3(Un1, "writeRequestBody");

    function q0A(A, B) {
        if (B instanceof $0A.Readable) {
            B.pipe(A);
            return
        }
        if (B) {
            if (Buffer.isBuffer(B) || typeof B === "string") {
                A.end(B);
                return
            }
            let Q = B;
            if (typeof Q === "object" && Q.buffer && typeof Q.byteOffset === "number" && typeof Q.byteLength === "number") {
                A.end(Buffer.from(Q.buffer, Q.byteOffset, Q.byteLength));
                return
            }
            A.end(Buffer.from(B));
            return
        }
        A.end()
    }
    k3(q0A, "writeBody");
    var N0A = 0,
        Ag9 = class A {
            constructor(B) {
                this.socketWarningTimestamp = 0, this.metadata = {
                    handlerProtocol: "http/1.1"
                }, this.configProvider = new Promise((Q, Z) => {
                    if (typeof B === "function") B().then((D) => {
                        Q(this.resolveDefaultConfig(D))
                    }).catch(Z);
                    else Q(this.resolveDefaultConfig(B))
                })
            }
            static {
                k3(this, "NodeHttpHandler")
            }
            static create(B) {
                if (typeof B?.handle === "function") return B;
                return new A(B)
            }
            static checkSocketUsage(B, Q, Z = console) {
                let {
                    sockets: D,
                    requests: G,
                    maxSockets: F
                } = B;
                if (typeof F !== "number" || F === 1 / 0) return Q;
                let I = 15000;
                if (Date.now() - I < Q) return Q;
                if (D && G)
                    for (let Y in D) {
                        let W = D[Y]?.length ?? 0,
                            J = G[Y]?.length ?? 0;
                        if (W >= F && J >= 2 * F) return Z?.warn?.(`@smithy/node-http-handler:WARN - socket usage at capacity=${W} and ${J} additional requests are enqueued.
See https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/node-configuring-maxsockets.html
or increase socketAcquisitionWarningTimeout=(millis) in the NodeHttpHandler config.`), Date.now()
                    }
                return Q
            }
            resolveDefaultConfig(B) {
                let {
                    requestTimeout: Q,
                    connectionTimeout: Z,
                    socketTimeout: D,
                    socketAcquisitionWarningTimeout: G,
                    httpAgent: F,
                    httpsAgent: I
                } = B || {}, Y = !0, W = 50;
                return {
                    connectionTimeout: Z,
                    requestTimeout: Q ?? D,
                    socketAcquisitionWarningTimeout: G,
                    httpAgent: (() => {
                        if (F instanceof zn1.Agent || typeof F?.destroy === "function") return F;
                        return new zn1.Agent({
                            keepAlive: !0,
                            maxSockets: 50,
                            ...F
                        })
                    })(),
                    httpsAgent: (() => {
                        if (I instanceof En1.Agent || typeof I?.destroy === "function") return I;
                        return new En1.Agent({
                            keepAlive: !0,
                            maxSockets: 50,
                            ...I
                        })
                    })(),
                    logger: console
                }
            }
            destroy() {
                this.config?.httpAgent?.destroy(), this.config?.httpsAgent?.destroy()
            }
            async handle(B, {
                abortSignal: Q
            } = {}) {
                if (!this.config) this.config = await this.configProvider;
                return new Promise((Z, D) => {
                    let G = void 0,
                        F = [],
                        I = k3(async (N) => {
                            await G, F.forEach(KV.clearTimeout), Z(N)
                        }, "resolve"),
                        Y = k3(async (N) => {
                            await G, F.forEach(KV.clearTimeout), D(N)
                        }, "reject");
                    if (!this.config) throw new Error("Node HTTP request handler config is not resolved");
                    if (Q?.aborted) {
                        let N = new Error("Request aborted");
                        N.name = "AbortError", Y(N);
                        return
                    }
                    let W = B.protocol === "https:",
                        J = W ? this.config.httpsAgent : this.config.httpAgent;
                    F.push(KV.setTimeout(() => {
                        this.socketWarningTimestamp = A.checkSocketUsage(J, this.socketWarningTimestamp, this.config.logger)
                    }, this.config.socketAcquisitionWarningTimeout ?? (this.config.requestTimeout ?? 2000) + (this.config.connectionTimeout ?? 1000)));
                    let X = U0A.buildQueryString(B.query || {}),
                        V = void 0;
                    if (B.username != null || B.password != null) {
                        let N = B.username ?? "",
                            R = B.password ?? "";
                        V = `${N}:${R}`
                    }
                    let K = B.path;
                    if (X) K += `?${X}`;
                    if (B.fragment) K += `#${B.fragment}`;
                    let C = B.hostname ?? "";
                    if (C[0] === "[" && C.endsWith("]")) C = B.hostname.slice(1, -1);
                    else C = B.hostname;
                    let H = {
                            headers: B.headers,
                            host: C,
                            method: B.method,
                            path: K,
                            port: B.port,
                            agent: J,
                            auth: V
                        },
                        $ = (W ? En1.request : zn1.request)(H, (N) => {
                            let R = new E0A.HttpResponse({
                                statusCode: N.statusCode || -1,
                                reason: N.statusMessage,
                                headers: w0A(N.headers),
                                body: N
                            });
                            I({
                                response: R
                            })
                        });
                    if ($.on("error", (N) => {
                            if (sh9.includes(N.code)) Y(Object.assign(N, {
                                name: "TimeoutError"
                            }));
                            else Y(N)
                        }), Q) {
                        let N = k3(() => {
                            $.destroy();
                            let R = new Error("Request aborted");
                            R.name = "AbortError", Y(R)
                        }, "onAbort");
                        if (typeof Q.addEventListener === "function") {
                            let R = Q;
                            R.addEventListener("abort", N, {
                                once: !0
                            }), $.once("close", () => R.removeEventListener("abort", N))
                        } else Q.onabort = N
                    }
                    F.push(rh9($, Y, this.config.connectionTimeout)), F.push(eh9($, Y, this.config.requestTimeout));
                    let L = H.agent;
                    if (typeof L === "object" && "keepAlive" in L) F.push(th9($, {
                        keepAlive: L.keepAlive,
                        keepAliveMsecs: L.keepAliveMsecs
                    }));
                    G = Un1($, B, this.config.requestTimeout).catch((N) => {
                        return F.forEach(KV.clearTimeout), D(N)
                    })
                })
            }
            updateHttpClientConfig(B, Q) {
                this.config = void 0, this.configProvider = this.configProvider.then((Z) => {
                    return {
                        ...Z,
                        [B]: Q
                    }
                })
            }
            httpHandlerConfigs() {
                return this.config ?? {}
            }
        },
        C0A = W1("http2"),
        Bg9 = nh9(W1("http2")),
        Qg9 = class {
            constructor(A) {
                this.sessions = [], this.sessions = A ?? []
            }
            static {
                k3(this, "NodeHttp2ConnectionPool")
            }
            poll() {
                if (this.sessions.length > 0) return this.sessions.shift()
            }
            offerLast(A) {
                this.sessions.push(A)
            }
            contains(A) {
                return this.sessions.includes(A)
            }
            remove(A) {
                this.sessions = this.sessions.filter((B) => B !== A)
            } [Symbol.iterator]() {
                return this.sessions[Symbol.iterator]()
            }
            destroy(A) {
                for (let B of this.sessions)
                    if (B === A) {
                        if (!B.destroyed) B.destroy()
                    }
            }
        },
        Zg9 = class {
            constructor(A) {
                if (this.sessionCache = new Map, this.config = A, this.config.maxConcurrency && this.config.maxConcurrency <= 0) throw new RangeError("maxConcurrency must be greater than zero.")
            }
            static {
                k3(this, "NodeHttp2ConnectionManager")
            }
            lease(A, B) {
                let Q = this.getUrlString(A),
                    Z = this.sessionCache.get(Q);
                if (Z) {
                    let I = Z.poll();
                    if (I && !this.config.disableConcurrency) return I
                }
                let D = Bg9.default.connect(Q);
                if (this.config.maxConcurrency) D.settings({
                    maxConcurrentStreams: this.config.maxConcurrency
                }, (I) => {
                    if (I) throw new Error("Fail to set maxConcurrentStreams to " + this.config.maxConcurrency + "when creating new session for " + A.destination.toString())
                });
                D.unref();
                let G = k3(() => {
                    D.destroy(), this.deleteSession(Q, D)
                }, "destroySessionCb");
                if (D.on("goaway", G), D.on("error", G), D.on("frameError", G), D.on("close", () => this.deleteSession(Q, D)), B.requestTimeout) D.setTimeout(B.requestTimeout, G);
                let F = this.sessionCache.get(Q) || new Qg9;
                return F.offerLast(D), this.sessionCache.set(Q, F), D
            }
            deleteSession(A, B) {
                let Q = this.sessionCache.get(A);
                if (!Q) return;
                if (!Q.contains(B)) return;
                Q.remove(B), this.sessionCache.set(A, Q)
            }
            release(A, B) {
                let Q = this.getUrlString(A);
                this.sessionCache.get(Q)?.offerLast(B)
            }
            destroy() {
                for (let [A, B] of this.sessionCache) {
                    for (let Q of B) {
                        if (!Q.destroyed) Q.destroy();
                        B.remove(Q)
                    }
                    this.sessionCache.delete(A)
                }
            }
            setMaxConcurrentStreams(A) {
                if (A && A <= 0) throw new RangeError("maxConcurrentStreams must be greater than zero.");
                this.config.maxConcurrency = A
            }
            setDisableConcurrentStreams(A) {
                this.config.disableConcurrency = A
            }
            getUrlString(A) {
                return A.destination.toString()
            }
        },
        Dg9 = class A {
            constructor(B) {
                this.metadata = {
                    handlerProtocol: "h2"
                }, this.connectionManager = new Zg9({}), this.configProvider = new Promise((Q, Z) => {
                    if (typeof B === "function") B().then((D) => {
                        Q(D || {})
                    }).catch(Z);
                    else Q(B || {})
                })
            }
            static {
                k3(this, "NodeHttp2Handler")
            }
            static create(B) {
                if (typeof B?.handle === "function") return B;
                return new A(B)
            }
            destroy() {
                this.connectionManager.destroy()
            }
            async handle(B, {
                abortSignal: Q
            } = {}) {
                if (!this.config) {
                    if (this.config = await this.configProvider, this.connectionManager.setDisableConcurrentStreams(this.config.disableConcurrentStreams || !1), this.config.maxConcurrentStreams) this.connectionManager.setMaxConcurrentStreams(this.config.maxConcurrentStreams)
                }
                let {
                    requestTimeout: Z,
                    disableConcurrentStreams: D
                } = this.config;
                return new Promise((G, F) => {
                    let I = !1,
                        Y = void 0,
                        W = k3(async (b) => {
                            await Y, G(b)
                        }, "resolve"),
                        J = k3(async (b) => {
                            await Y, F(b)
                        }, "reject");
                    if (Q?.aborted) {
                        I = !0;
                        let b = new Error("Request aborted");
                        b.name = "AbortError", J(b);
                        return
                    }
                    let {
                        hostname: X,
                        method: V,
                        port: K,
                        protocol: C,
                        query: H
                    } = B, z = "";
                    if (B.username != null || B.password != null) {
                        let b = B.username ?? "",
                            y = B.password ?? "";
                        z = `${b}:${y}@`
                    }
                    let $ = `${C}//${z}${X}${K?`:${K}`:""}`,
                        L = {
                            destination: new URL($)
                        },
                        N = this.connectionManager.lease(L, {
                            requestTimeout: this.config?.sessionTimeout,
                            disableConcurrentStreams: D || !1
                        }),
                        R = k3((b) => {
                            if (D) this.destroySession(N);
                            I = !0, J(b)
                        }, "rejectWithDestroy"),
                        O = U0A.buildQueryString(H || {}),
                        P = B.path;
                    if (O) P += `?${O}`;
                    if (B.fragment) P += `#${B.fragment}`;
                    let j = N.request({
                        ...B.headers,
                        [C0A.constants.HTTP2_HEADER_PATH]: P,
                        [C0A.constants.HTTP2_HEADER_METHOD]: V
                    });
                    if (N.ref(), j.on("response", (b) => {
                            let y = new E0A.HttpResponse({
                                statusCode: b[":status"] || -1,
                                headers: w0A(b),
                                body: j
                            });
                            if (I = !0, W({
                                    response: y
                                }), D) N.close(), this.connectionManager.deleteSession($, N)
                        }), Z) j.setTimeout(Z, () => {
                        j.close();
                        let b = new Error(`Stream timed out because of no activity for ${Z} ms`);
                        b.name = "TimeoutError", R(b)
                    });
                    if (Q) {
                        let b = k3(() => {
                            j.close();
                            let y = new Error("Request aborted");
                            y.name = "AbortError", R(y)
                        }, "onAbort");
                        if (typeof Q.addEventListener === "function") {
                            let y = Q;
                            y.addEventListener("abort", b, {
                                once: !0
                            }), j.once("close", () => y.removeEventListener("abort", b))
                        } else Q.onabort = b
                    }
                    j.on("frameError", (b, y, c) => {
                        R(new Error(`Frame type id ${b} in stream id ${c} has failed with code ${y}.`))
                    }), j.on("error", R), j.on("aborted", () => {
                        R(new Error(`HTTP/2 stream is abnormally aborted in mid-communication with result code ${j.rstCode}.`))
                    }), j.on("close", () => {
                        if (N.unref(), D) N.destroy();
                        if (!I) R(new Error("Unexpected error: http2 request did not get a response"))
                    }), Y = Un1(j, B, Z)
                })
            }
            updateHttpClientConfig(B, Q) {
                this.config = void 0, this.configProvider = this.configProvider.then((Z) => {
                    return {
                        ...Z,
                        [B]: Q
                    }
                })
            }
            httpHandlerConfigs() {
                return this.config ?? {}
            }
            destroySession(B) {
                if (!B.destroyed) B.destroy()
            }
        },
        Gg9 = class extends $0A.Writable {
            constructor() {
                super(...arguments);
                this.bufferedBytes = []
            }
            static {
                k3(this, "Collector")
            }
            _write(A, B, Q) {
                this.bufferedBytes.push(A), Q()
            }
        },
        Fg9 = k3((A) => {
            if (Ig9(A)) return L0A(A);
            return new Promise((B, Q) => {
                let Z = new Gg9;
                A.pipe(Z), A.on("error", (D) => {
                    Z.end(), Q(D)
                }), Z.on("error", Q), Z.on("finish", function() {
                    let D = new Uint8Array(Buffer.concat(this.bufferedBytes));
                    B(D)
                })
            })
        }, "streamCollector"),
        Ig9 = k3((A) => typeof ReadableStream === "function" && A instanceof ReadableStream, "isReadableStreamInstance");
    async function L0A(A) {
        let B = [],
            Q = A.getReader(),
            Z = !1,
            D = 0;
        while (!Z) {
            let {
                done: I,
                value: Y
            } = await Q.read();
            if (Y) B.push(Y), D += Y.length;
            Z = I
        }
        let G = new Uint8Array(D),
            F = 0;
        for (let I of B) G.set(I, F), F += I.length;
        return G
    }
    k3(L0A, "collectReadableStream")
});