var Uz0 = E((qA3, QFB) => {
    var {
        defineProperty: Uk1,
        getOwnPropertyDescriptor: ab6,
        getOwnPropertyNames: sb6
    } = Object, rb6 = Object.prototype.hasOwnProperty, kM = (A, B) => Uk1(A, "name", {
        value: B,
        configurable: !0
    }), ob6 = (A, B) => {
        for (var Q in B) Uk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, tb6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of sb6(B))
                if (!rb6.call(A, D) && D !== Q) Uk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ab6(B, D)) || Z.enumerable
                })
        }
        return A
    }, eb6 = (A) => tb6(Uk1({}, "__esModule", {
        value: !0
    }), A), oGB = {};
    ob6(oGB, {
        FetchHttpHandler: () => Bf6,
        keepAliveSupport: () => Ek1,
        streamCollector: () => Zf6
    });
    QFB.exports = eb6(oGB);
    var rGB = kGB(),
        Af6 = uGB();

    function Ez0(A, B) {
        return new Request(A, B)
    }
    kM(Ez0, "createRequest");

    function tGB(A = 0) {
        return new Promise((B, Q) => {
            if (A) setTimeout(() => {
                let Z = new Error(`Request did not complete within ${A} ms`);
                Z.name = "TimeoutError", Q(Z)
            }, A)
        })
    }
    kM(tGB, "requestTimeout");
    var Ek1 = {
            supported: void 0
        },
        Bf6 = class A {
            static {
                kM(this, "FetchHttpHandler")
            }
            static create(B) {
                if (typeof B?.handle === "function") return B;
                return new A(B)
            }
            constructor(B) {
                if (typeof B === "function") this.configProvider = B().then((Q) => Q || {});
                else this.config = B ?? {}, this.configProvider = Promise.resolve(this.config);
                if (Ek1.supported === void 0) Ek1.supported = Boolean(typeof Request !== "undefined" && "keepalive" in Ez0("https://[::1]"))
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
                    I = Af6.buildQueryString(B.query || {});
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
                if (Ek1.supported) K.keepalive = D;
                if (typeof this.config.requestInit === "function") Object.assign(K, this.config.requestInit(B));
                let C = kM(() => {}, "removeSignalEventListener"),
                    H = Ez0(X, K),
                    z = [fetch(H).then(($) => {
                        let L = $.headers,
                            N = {};
                        for (let O of L.entries()) N[O[0]] = O[1];
                        if ($.body == null) return $.blob().then((O) => ({
                            response: new rGB.HttpResponse({
                                headers: N,
                                reason: $.statusText,
                                statusCode: $.status,
                                body: O
                            })
                        }));
                        return {
                            response: new rGB.HttpResponse({
                                headers: N,
                                reason: $.statusText,
                                statusCode: $.status,
                                body: $.body
                            })
                        }
                    }), tGB(Z)];
                if (Q) z.push(new Promise(($, L) => {
                    let N = kM(() => {
                        let R = new Error("Request aborted");
                        R.name = "AbortError", L(R)
                    }, "onAbort");
                    if (typeof Q.addEventListener === "function") {
                        let R = Q;
                        R.addEventListener("abort", N, {
                            once: !0
                        }), C = kM(() => R.removeEventListener("abort", N), "removeSignalEventListener")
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
        Qf6 = sGB(),
        Zf6 = kM(async (A) => {
            if (typeof Blob === "function" && A instanceof Blob || A.constructor?.name === "Blob") {
                if (Blob.prototype.arrayBuffer !== void 0) return new Uint8Array(await A.arrayBuffer());
                return eGB(A)
            }
            return AFB(A)
        }, "streamCollector");
    async function eGB(A) {
        let B = await BFB(A),
            Q = Qf6.fromBase64(B);
        return new Uint8Array(Q)
    }
    kM(eGB, "collectBlob");
    async function AFB(A) {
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
    kM(AFB, "collectStream");

    function BFB(A) {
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
    kM(BFB, "readToBase64")
});