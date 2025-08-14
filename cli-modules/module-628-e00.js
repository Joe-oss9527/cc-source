var e00 = E((K45, qTA) => {
    var {
        kProxy: SSQ,
        kClose: jSQ,
        kDestroy: ySQ,
        kInterceptors: kSQ
    } = XZ(), {
        URL: Q41
    } = W1("node:url"), _SQ = yn(), xSQ = jn(), vSQ = Cn(), {
        InvalidArgumentError: UU1,
        RequestAbortedError: bSQ,
        SecureProxyConnectionError: fSQ
    } = E5(), ETA = _Q1(), zU1 = Symbol("proxy agent"), EU1 = Symbol("proxy client"), Z41 = Symbol("proxy headers"), t00 = Symbol("request tls settings"), UTA = Symbol("proxy tls settings"), wTA = Symbol("connect endpoint function");

    function hSQ(A) {
        return A === "https:" ? 443 : 80
    }

    function gSQ(A, B) {
        return new xSQ(A, B)
    }
    var uSQ = () => {};
    class $TA extends vSQ {
        constructor(A) {
            super();
            if (!A || typeof A === "object" && !(A instanceof Q41) && !A.uri) throw new UU1("Proxy uri is mandatory");
            let {
                clientFactory: B = gSQ
            } = A;
            if (typeof B !== "function") throw new UU1("Proxy opts.clientFactory must be a function.");
            let Q = this.#A(A),
                {
                    href: Z,
                    origin: D,
                    port: G,
                    protocol: F,
                    username: I,
                    password: Y,
                    hostname: W
                } = Q;
            if (this[SSQ] = {
                    uri: Z,
                    protocol: F
                }, this[kSQ] = A.interceptors?.ProxyAgent && Array.isArray(A.interceptors.ProxyAgent) ? A.interceptors.ProxyAgent : [], this[t00] = A.requestTls, this[UTA] = A.proxyTls, this[Z41] = A.headers || {}, A.auth && A.token) throw new UU1("opts.auth cannot be used in combination with opts.token");
            else if (A.auth) this[Z41]["proxy-authorization"] = `Basic ${A.auth}`;
            else if (A.token) this[Z41]["proxy-authorization"] = A.token;
            else if (I && Y) this[Z41]["proxy-authorization"] = `Basic ${Buffer.from(`${decodeURIComponent(I)}:${decodeURIComponent(Y)}`).toString("base64")}`;
            let J = ETA({
                ...A.proxyTls
            });
            this[wTA] = ETA({
                ...A.requestTls
            }), this[EU1] = B(Q, {
                connect: J
            }), this[zU1] = new _SQ({
                ...A,
                connect: async (X, V) => {
                    let K = X.host;
                    if (!X.port) K += `:${hSQ(X.protocol)}`;
                    try {
                        let {
                            socket: C,
                            statusCode: H
                        } = await this[EU1].connect({
                            origin: D,
                            port: G,
                            path: K,
                            signal: X.signal,
                            headers: {
                                ...this[Z41],
                                host: X.host
                            },
                            servername: this[UTA]?.servername || W
                        });
                        if (H !== 200) C.on("error", uSQ).destroy(), V(new bSQ(`Proxy response (${H}) !== 200 when HTTP Tunneling`));
                        if (X.protocol !== "https:") {
                            V(null, C);
                            return
                        }
                        let z;
                        if (this[t00]) z = this[t00].servername;
                        else z = X.servername;
                        this[wTA]({
                            ...X,
                            servername: z,
                            httpSocket: C
                        }, V)
                    } catch (C) {
                        if (C.code === "ERR_TLS_CERT_ALTNAME_INVALID") V(new fSQ(C));
                        else V(C)
                    }
                }
            })
        }
        dispatch(A, B) {
            let Q = mSQ(A.headers);
            if (dSQ(Q), Q && !("host" in Q) && !("Host" in Q)) {
                let {
                    host: Z
                } = new Q41(A.origin);
                Q.host = Z
            }
            return this[zU1].dispatch({
                ...A,
                headers: Q
            }, B)
        }
        #A(A) {
            if (typeof A === "string") return new Q41(A);
            else if (A instanceof Q41) return A;
            else return new Q41(A.uri)
        }
        async [jSQ]() {
            await this[zU1].close(), await this[EU1].close()
        }
        async [ySQ]() {
            await this[zU1].destroy(), await this[EU1].destroy()
        }
    }

    function mSQ(A) {
        if (Array.isArray(A)) {
            let B = {};
            for (let Q = 0; Q < A.length; Q += 2) B[A[Q]] = A[Q + 1];
            return B
        }
        return A
    }

    function dSQ(A) {
        if (A && Object.keys(A).find((Q) => Q.toLowerCase() === "proxy-authorization")) throw new UU1("Proxy-Authorization should be sent in ProxyAgent constructor")
    }
    qTA.exports = $TA
});