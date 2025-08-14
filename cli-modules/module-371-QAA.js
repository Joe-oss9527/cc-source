var QAA = E((bt8, BAA) => {
    var {
        defineProperty: dK1,
        getOwnPropertyDescriptor: ig9,
        getOwnPropertyNames: ng9
    } = Object, ag9 = Object.prototype.hasOwnProperty, zN = (A, B) => dK1(A, "name", {
        value: B,
        configurable: !0
    }), sg9 = (A, B) => {
        for (var Q in B) dK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, rg9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of ng9(B))
                if (!ag9.call(A, D) && D !== Q) dK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ig9(B, D)) || Z.enumerable
                })
        }
        return A
    }, og9 = (A) => rg9(dK1({}, "__esModule", {
        value: !0
    }), A), r0A = {};
    sg9(r0A, {
        FetchHttpHandler: () => eg9,
        keepAliveSupport: () => mK1,
        streamCollector: () => Bu9
    });
    BAA.exports = og9(r0A);
    var s0A = u0A(),
        tg9 = a0A();

    function qn1(A, B) {
        return new Request(A, B)
    }
    zN(qn1, "createRequest");

    function o0A(A = 0) {
        return new Promise((B, Q) => {
            if (A) setTimeout(() => {
                let Z = new Error(`Request did not complete within ${A} ms`);
                Z.name = "TimeoutError", Q(Z)
            }, A)
        })
    }
    zN(o0A, "requestTimeout");
    var mK1 = {
            supported: void 0
        },
        eg9 = class A {
            static {
                zN(this, "FetchHttpHandler")
            }
            static create(B) {
                if (typeof B?.handle === "function") return B;
                return new A(B)
            }
            constructor(B) {
                if (typeof B === "function") this.configProvider = B().then((Q) => Q || {});
                else this.config = B ?? {}, this.configProvider = Promise.resolve(this.config);
                if (mK1.supported === void 0) mK1.supported = Boolean(typeof Request !== "undefined" && "keepalive" in qn1("https://[::1]"))
            }
            destroy() {}
            async handle(B, {
                abortSignal: Q
            } = {}) {
                if (!this.config) this.config = await this.configProvider;
                let Z = this.config.requestTimeout,
                    D = this.config.keepAlive === !0,
                    G = this.config.credentials;
                if (Q?.aborted) {
                    let $ = new Error("Request aborted");
                    return $.name = "AbortError", Promise.reject($)
                }
                let F = B.path,
                    I = tg9.buildQueryString(B.query || {});
                if (I) F += `?${I}`;
                if (B.fragment) F += `#${B.fragment}`;
                let Y = "";
                if (B.username != null || B.password != null) {
                    let $ = B.username ?? "",
                        L = B.password ?? "";
                    Y = `${$}:${L}@`
                }
                let {
                    port: W,
                    method: J
                } = B, X = `${B.protocol}//${Y}${B.hostname}${W?`:${W}`:""}${F}`, V = J === "GET" || J === "HEAD" ? void 0 : B.body, K = {
                    body: V,
                    headers: new Headers(B.headers),
                    method: J,
                    credentials: G
                };
                if (this.config?.cache) K.cache = this.config.cache;
                if (V) K.duplex = "half";
                if (typeof AbortController !== "undefined") K.signal = Q;
                if (mK1.supported) K.keepalive = D;
                if (typeof this.config.requestInit === "function") Object.assign(K, this.config.requestInit(B));
                let C = zN(() => {}, "removeSignalEventListener"),
                    H = qn1(X, K),
                    z = [fetch(H).then(($) => {
                        let L = $.headers,
                            N = {};
                        for (let O of L.entries()) N[O[0]] = O[1];
                        if ($.body == null) return $.blob().then((O) => ({
                            response: new s0A.HttpResponse({
                                headers: N,
                                reason: $.statusText,
                                statusCode: $.status,
                                body: O
                            })
                        }));
                        return {
                            response: new s0A.HttpResponse({
                                headers: N,
                                reason: $.statusText,
                                statusCode: $.status,
                                body: $.body
                            })
                        }
                    }), o0A(Z)];
                if (Q) z.push(new Promise(($, L) => {
                    let N = zN(() => {
                        let R = new Error("Request aborted");
                        R.name = "AbortError", L(R)
                    }, "onAbort");
                    if (typeof Q.addEventListener === "function") {
                        let R = Q;
                        R.addEventListener("abort", N, {
                            once: !0
                        }), C = zN(() => R.removeEventListener("abort", N), "removeSignalEventListener")
                    } else Q.onabort = N
                }));
                return Promise.race(z).finally(C)
            }
            updateHttpClientConfig(B, Q) {
                this.config = void 0, this.configProvider = this.configProvider.then((Z) => {
                    return Z[B] = Q, Z
                })
            }
            httpHandlerConfigs() {
                return this.config ?? {}
            }
        },
        Au9 = xp(),
        Bu9 = zN(async (A) => {
            if (typeof Blob === "function" && A instanceof Blob || A.constructor?.name === "Blob") {
                if (Blob.prototype.arrayBuffer !== void 0) return new Uint8Array(await A.arrayBuffer());
                return t0A(A)
            }
            return e0A(A)
        }, "streamCollector");
    async function t0A(A) {
        let B = await AAA(A),
            Q = Au9.fromBase64(B);
        return new Uint8Array(Q)
    }
    zN(t0A, "collectBlob");
    async function e0A(A) {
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
    zN(e0A, "collectStream");

    function AAA(A) {
        return new Promise((B, Q) => {
            let Z = new FileReader;
            Z.onloadend = () => {
                if (Z.readyState !== 2) return Q(new Error("Reader aborted too early"));
                let D = Z.result ?? "",
                    G = D.indexOf(","),
                    F = G > -1 ? G + 1 : D.length;
                B(D.substring(F))
            }, Z.onabort = () => Q(new Error("Read aborted")), Z.onerror = () => Q(Z.error), Z.readAsDataURL(A)
        })
    }
    zN(AAA, "readToBase64")
});