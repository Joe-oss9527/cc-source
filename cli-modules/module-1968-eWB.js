var eWB = E((Y23, tWB) => {
    var {
        create: Ad6,
        defineProperty: XD1,
        getOwnPropertyDescriptor: Bd6,
        getOwnPropertyNames: Qd6,
        getPrototypeOf: Zd6
    } = Object, Dd6 = Object.prototype.hasOwnProperty, OI = (A, B) => XD1(A, "name", {
        value: B,
        configurable: !0
    }), Gd6 = (A, B) => {
        for (var Q in B) XD1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, uWB = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Qd6(B))
                if (!Dd6.call(A, D) && D !== Q) XD1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Bd6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Fd6 = (A, B, Q) => (Q = A != null ? Ad6(Zd6(A)) : {}, uWB(B || !A || !A.__esModule ? XD1(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), Id6 = (A) => uWB(XD1({}, "__esModule", {
        value: !0
    }), A), mWB = {};
    Gd6(mWB, {
        DEFAULT_REQUEST_TIMEOUT: () => Vd6,
        NodeHttp2Handler: () => Ed6,
        NodeHttpHandler: () => Kd6,
        streamCollector: () => wd6
    });
    tWB.exports = Id6(mWB);
    var dWB = $z0(),
        cWB = fWB(),
        oz0 = W1("http"),
        tz0 = W1("https"),
        Yd6 = ["ECONNRESET", "EPIPE", "ETIMEDOUT"],
        lWB = OI((A) => {
            let B = {};
            for (let Q of Object.keys(A)) {
                let Z = A[Q];
                B[Q] = Array.isArray(Z) ? Z.join(",") : Z
            }
            return B
        }, "getTransformedHeaders"),
        Wd6 = OI((A, B, Q = 0) => {
            if (!Q) return;
            let Z = setTimeout(() => {
                A.destroy(), B(Object.assign(new Error(`Socket timed out without establishing a connection within ${Q} ms`), {
                    name: "TimeoutError"
                }))
            }, Q);
            A.on("socket", (D) => {
                if (D.connecting) D.on("connect", () => {
                    clearTimeout(Z)
                });
                else clearTimeout(Z)
            })
        }, "setConnectionTimeout"),
        Jd6 = OI((A, {
            keepAlive: B,
            keepAliveMsecs: Q
        }) => {
            if (B !== !0) return;
            A.on("socket", (Z) => {
                Z.setKeepAlive(B, Q || 0)
            })
        }, "setSocketKeepAlive"),
        Xd6 = OI((A, B, Q = 0) => {
            A.setTimeout(Q, () => {
                A.destroy(), B(Object.assign(new Error(`Connection timed out after ${Q} ms`), {
                    name: "TimeoutError"
                }))
            })
        }, "setSocketTimeout"),
        pWB = W1("stream"),
        hWB = 1000;
    async function ez0(A, B, Q = hWB) {
        let Z = B.headers ?? {},
            D = Z.Expect || Z.expect,
            G = -1,
            F = !1;
        if (D === "100-continue") await Promise.race([new Promise((I) => {
            G = Number(setTimeout(I, Math.max(hWB, Q)))
        }), new Promise((I) => {
            A.on("continue", () => {
                clearTimeout(G), I()
            }), A.on("error", () => {
                F = !0, clearTimeout(G), I()
            })
        })]);
        if (!F) iWB(A, B.body)
    }
    OI(ez0, "writeRequestBody");

    function iWB(A, B) {
        if (B instanceof pWB.Readable) {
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
    OI(iWB, "writeBody");
    var Vd6 = 0,
        nWB = class A {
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
            static create(B) {
                if (typeof(B == null ? void 0 : B.handle) === "function") return B;
                return new A(B)
            }
            static checkSocketUsage(B, Q) {
                var Z, D;
                let {
                    sockets: G,
                    requests: F,
                    maxSockets: I
                } = B;
                if (typeof I !== "number" || I === 1 / 0) return Q;
                let Y = 15000;
                if (Date.now() - Y < Q) return Q;
                if (G && F)
                    for (let W in G) {
                        let J = ((Z = G[W]) == null ? void 0 : Z.length) ?? 0,
                            X = ((D = F[W]) == null ? void 0 : D.length) ?? 0;
                        if (J >= I && X >= 2 * I) return console.warn("@smithy/node-http-handler:WARN", `socket usage at capacity=${J} and ${X} additional requests are enqueued.`, "See https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/node-configuring-maxsockets.html", "or increase socketAcquisitionWarningTimeout=(millis) in the NodeHttpHandler config."), Date.now()
                    }
                return Q
            }
            resolveDefaultConfig(B) {
                let {
                    requestTimeout: Q,
                    connectionTimeout: Z,
                    socketTimeout: D,
                    httpAgent: G,
                    httpsAgent: F
                } = B || {}, I = !0, Y = 50;
                return {
                    connectionTimeout: Z,
                    requestTimeout: Q ?? D,
                    httpAgent: (() => {
                        if (G instanceof oz0.Agent || typeof(G == null ? void 0 : G.destroy) === "function") return G;
                        return new oz0.Agent({
                            keepAlive: !0,
                            maxSockets: 50,
                            ...G
                        })
                    })(),
                    httpsAgent: (() => {
                        if (F instanceof tz0.Agent || typeof(F == null ? void 0 : F.destroy) === "function") return F;
                        return new tz0.Agent({
                            keepAlive: !0,
                            maxSockets: 50,
                            ...F
                        })
                    })()
                }
            }
            destroy() {
                var B, Q, Z, D;
                (Q = (B = this.config) == null ? void 0 : B.httpAgent) == null || Q.destroy(), (D = (Z = this.config) == null ? void 0 : Z.httpsAgent) == null || D.destroy()
            }
            async handle(B, {
                abortSignal: Q
            } = {}) {
                if (!this.config) this.config = await this.configProvider;
                let Z;
                return new Promise((D, G) => {
                    let F = void 0,
                        I = OI(async (L) => {
                            await F, clearTimeout(Z), D(L)
                        }, "resolve"),
                        Y = OI(async (L) => {
                            await F, G(L)
                        }, "reject");
                    if (!this.config) throw new Error("Node HTTP request handler config is not resolved");
                    if (Q == null ? void 0 : Q.aborted) {
                        let L = new Error("Request aborted");
                        L.name = "AbortError", Y(L);
                        return
                    }
                    let W = B.protocol === "https:",
                        J = W ? this.config.httpsAgent : this.config.httpAgent;
                    Z = setTimeout(() => {
                        this.socketWarningTimestamp = A.checkSocketUsage(J, this.socketWarningTimestamp)
                    }, this.config.socketAcquisitionWarningTimeout ?? (this.config.requestTimeout ?? 2000) + (this.config.connectionTimeout ?? 1000));
                    let X = cWB.buildQueryString(B.query || {}),
                        V = void 0;
                    if (B.username != null || B.password != null) {
                        let L = B.username ?? "",
                            N = B.password ?? "";
                        V = `${L}:${N}`
                    }
                    let K = B.path;
                    if (X) K += `?${X}`;
                    if (B.fragment) K += `#${B.fragment}`;
                    let C = {
                            headers: B.headers,
                            host: B.hostname,
                            method: B.method,
                            path: K,
                            port: B.port,
                            agent: J,
                            auth: V
                        },
                        z = (W ? tz0.request : oz0.request)(C, (L) => {
                            let N = new dWB.HttpResponse({
                                statusCode: L.statusCode || -1,
                                reason: L.statusMessage,
                                headers: lWB(L.headers),
                                body: L
                            });
                            I({
                                response: N
                            })
                        });
                    if (z.on("error", (L) => {
                            if (Yd6.includes(L.code)) Y(Object.assign(L, {
                                name: "TimeoutError"
                            }));
                            else Y(L)
                        }), Wd6(z, Y, this.config.connectionTimeout), Xd6(z, Y, this.config.requestTimeout), Q) Q.onabort = () => {
                        z.abort();
                        let L = new Error("Request aborted");
                        L.name = "AbortError", Y(L)
                    };
                    let $ = C.agent;
                    if (typeof $ === "object" && "keepAlive" in $) Jd6(z, {
                        keepAlive: $.keepAlive,
                        keepAliveMsecs: $.keepAliveMsecs
                    });
                    F = ez0(z, B, this.config.requestTimeout).catch(G)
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
        };
    OI(nWB, "NodeHttpHandler");
    var Kd6 = nWB,
        gWB = W1("http2"),
        Cd6 = Fd6(W1("http2")),
        aWB = class A {
            constructor(B) {
                this.sessions = [], this.sessions = B ?? []
            }
            poll() {
                if (this.sessions.length > 0) return this.sessions.shift()
            }
            offerLast(B) {
                this.sessions.push(B)
            }
            contains(B) {
                return this.sessions.includes(B)
            }
            remove(B) {
                this.sessions = this.sessions.filter((Q) => Q !== B)
            } [Symbol.iterator]() {
                return this.sessions[Symbol.iterator]()
            }
            destroy(B) {
                for (let Q of this.sessions)
                    if (Q === B) {
                        if (!Q.destroyed) Q.destroy()
                    }
            }
        };
    OI(aWB, "NodeHttp2ConnectionPool");
    var Hd6 = aWB,
        sWB = class A {
            constructor(B) {
                if (this.sessionCache = new Map, this.config = B, this.config.maxConcurrency && this.config.maxConcurrency <= 0) throw new RangeError("maxConcurrency must be greater than zero.")
            }
            lease(B, Q) {
                let Z = this.getUrlString(B),
                    D = this.sessionCache.get(Z);
                if (D) {
                    let Y = D.poll();
                    if (Y && !this.config.disableConcurrency) return Y
                }
                let G = Cd6.default.connect(Z);
                if (this.config.maxConcurrency) G.settings({
                    maxConcurrentStreams: this.config.maxConcurrency
                }, (Y) => {
                    if (Y) throw new Error("Fail to set maxConcurrentStreams to " + this.config.maxConcurrency + "when creating new session for " + B.destination.toString())
                });
                G.unref();
                let F = OI(() => {
                    G.destroy(), this.deleteSession(Z, G)
                }, "destroySessionCb");
                if (G.on("goaway", F), G.on("error", F), G.on("frameError", F), G.on("close", () => this.deleteSession(Z, G)), Q.requestTimeout) G.setTimeout(Q.requestTimeout, F);
                let I = this.sessionCache.get(Z) || new Hd6;
                return I.offerLast(G), this.sessionCache.set(Z, I), G
            }
            deleteSession(B, Q) {
                let Z = this.sessionCache.get(B);
                if (!Z) return;
                if (!Z.contains(Q)) return;
                Z.remove(Q), this.sessionCache.set(B, Z)
            }
            release(B, Q) {
                var Z;
                let D = this.getUrlString(B);
                (Z = this.sessionCache.get(D)) == null || Z.offerLast(Q)
            }
            destroy() {
                for (let [B, Q] of this.sessionCache) {
                    for (let Z of Q) {
                        if (!Z.destroyed) Z.destroy();
                        Q.remove(Z)
                    }
                    this.sessionCache.delete(B)
                }
            }
            setMaxConcurrentStreams(B) {
                if (this.config.maxConcurrency && this.config.maxConcurrency <= 0) throw new RangeError("maxConcurrentStreams must be greater than zero.");
                this.config.maxConcurrency = B
            }
            setDisableConcurrentStreams(B) {
                this.config.disableConcurrency = B
            }
            getUrlString(B) {
                return B.destination.toString()
            }
        };
    OI(sWB, "NodeHttp2ConnectionManager");
    var zd6 = sWB,
        rWB = class A {
            constructor(B) {
                this.metadata = {
                    handlerProtocol: "h2"
                }, this.connectionManager = new zd6({}), this.configProvider = new Promise((Q, Z) => {
                    if (typeof B === "function") B().then((D) => {
                        Q(D || {})
                    }).catch(Z);
                    else Q(B || {})
                })
            }
            static create(B) {
                if (typeof(B == null ? void 0 : B.handle) === "function") return B;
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
                    var I;
                    let Y = !1,
                        W = void 0,
                        J = OI(async (y) => {
                            await W, G(y)
                        }, "resolve"),
                        X = OI(async (y) => {
                            await W, F(y)
                        }, "reject");
                    if (Q == null ? void 0 : Q.aborted) {
                        Y = !0;
                        let y = new Error("Request aborted");
                        y.name = "AbortError", X(y);
                        return
                    }
                    let {
                        hostname: V,
                        method: K,
                        port: C,
                        protocol: H,
                        query: z
                    } = B, $ = "";
                    if (B.username != null || B.password != null) {
                        let y = B.username ?? "",
                            c = B.password ?? "";
                        $ = `${y}:${c}@`
                    }
                    let L = `${H}//${$}${V}${C?`:${C}`:""}`,
                        N = {
                            destination: new URL(L)
                        },
                        R = this.connectionManager.lease(N, {
                            requestTimeout: (I = this.config) == null ? void 0 : I.sessionTimeout,
                            disableConcurrentStreams: D || !1
                        }),
                        O = OI((y) => {
                            if (D) this.destroySession(R);
                            Y = !0, X(y)
                        }, "rejectWithDestroy"),
                        P = cWB.buildQueryString(z || {}),
                        j = B.path;
                    if (P) j += `?${P}`;
                    if (B.fragment) j += `#${B.fragment}`;
                    let b = R.request({
                        ...B.headers,
                        [gWB.constants.HTTP2_HEADER_PATH]: j,
                        [gWB.constants.HTTP2_HEADER_METHOD]: K
                    });
                    if (R.ref(), b.on("response", (y) => {
                            let c = new dWB.HttpResponse({
                                statusCode: y[":status"] || -1,
                                headers: lWB(y),
                                body: b
                            });
                            if (Y = !0, J({
                                    response: c
                                }), D) R.close(), this.connectionManager.deleteSession(L, R)
                        }), Z) b.setTimeout(Z, () => {
                        b.close();
                        let y = new Error(`Stream timed out because of no activity for ${Z} ms`);
                        y.name = "TimeoutError", O(y)
                    });
                    if (Q) Q.onabort = () => {
                        b.close();
                        let y = new Error("Request aborted");
                        y.name = "AbortError", O(y)
                    };
                    b.on("frameError", (y, c, h) => {
                        O(new Error(`Frame type id ${y} in stream id ${h} has failed with code ${c}.`))
                    }), b.on("error", O), b.on("aborted", () => {
                        O(new Error(`HTTP/2 stream is abnormally aborted in mid-communication with result code ${b.rstCode}.`))
                    }), b.on("close", () => {
                        if (R.unref(), D) R.destroy();
                        if (!Y) O(new Error("Unexpected error: http2 request did not get a response"))
                    }), W = ez0(b, B, Z)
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
        };
    OI(rWB, "NodeHttp2Handler");
    var Ed6 = rWB,
        oWB = class A extends pWB.Writable {
            constructor() {
                super(...arguments);
                this.bufferedBytes = []
            }
            _write(B, Q, Z) {
                this.bufferedBytes.push(B), Z()
            }
        };
    OI(oWB, "Collector");
    var Ud6 = oWB,
        wd6 = OI((A) => new Promise((B, Q) => {
            let Z = new Ud6;
            A.pipe(Z), A.on("error", (D) => {
                Z.end(), Q(D)
            }), Z.on("error", Q), Z.on("finish", function() {
                let D = new Uint8Array(Buffer.concat(this.bufferedBytes));
                B(D)
            })
        }), "streamCollector")
});