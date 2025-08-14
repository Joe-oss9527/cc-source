var Pl1 = E((mm0) => {
    var {
        _nullishCoalesce: Tl1
    } = EA();
    Object.defineProperty(mm0, "__esModule", {
        value: !0
    });
    var Iz9 = W1("http"),
        Yz9 = W1("https"),
        Wz9 = W1("stream"),
        um0 = W1("url"),
        Jz9 = W1("zlib"),
        gm0 = jQ(),
        Xz9 = EA(),
        Vz9 = hm0(),
        Kz9 = 32768;

    function Cz9(A) {
        return new Wz9.Readable({
            read() {
                this.push(A), this.push(null)
            }
        })
    }

    function Hz9(A) {
        let B;
        try {
            B = new um0.URL(A.url)
        } catch (Y) {
            return Xz9.consoleSandbox(() => {
                console.warn("[@sentry/node]: Invalid dsn or tunnel option, will not send any events. The tunnel option must be a full URL when used.")
            }), gm0.createTransport(A, () => Promise.resolve({}))
        }
        let Q = B.protocol === "https:",
            Z = zz9(B, A.proxy || (Q ? process.env.https_proxy : void 0) || process.env.http_proxy),
            D = Q ? Yz9 : Iz9,
            G = A.keepAlive === void 0 ? !1 : A.keepAlive,
            F = Z ? new Vz9.HttpsProxyAgent(Z) : new D.Agent({
                keepAlive: G,
                maxSockets: 30,
                timeout: 2000
            }),
            I = Ez9(A, Tl1(A.httpModule, () => D), F);
        return gm0.createTransport(A, I)
    }

    function zz9(A, B) {
        let {
            no_proxy: Q
        } = process.env;
        if (Q && Q.split(",").some((D) => A.host.endsWith(D) || A.hostname.endsWith(D))) return;
        else return B
    }

    function Ez9(A, B, Q) {
        let {
            hostname: Z,
            pathname: D,
            port: G,
            protocol: F,
            search: I
        } = new um0.URL(A.url);
        return function Y(W) {
            return new Promise((J, X) => {
                let V = Cz9(W.body),
                    K = {
                        ...A.headers
                    };
                if (W.body.length > Kz9) K["content-encoding"] = "gzip", V = V.pipe(Jz9.createGzip());
                let C = B.request({
                    method: "POST",
                    agent: Q,
                    headers: K,
                    hostname: Z,
                    path: `${D}${I}`,
                    port: G,
                    protocol: F,
                    ca: A.caCerts
                }, (H) => {
                    H.on("data", () => {}), H.on("end", () => {}), H.setEncoding("utf8");
                    let z = Tl1(H.headers["retry-after"], () => null),
                        $ = Tl1(H.headers["x-sentry-rate-limits"], () => null);
                    J({
                        statusCode: H.statusCode,
                        headers: {
                            "retry-after": z,
                            "x-sentry-rate-limits": Array.isArray($) ? $[0] : $
                        }
                    })
                });
                C.on("error", X), V.pipe(C)
            })
        }
    }
    mm0.makeNodeTransport = Hz9
});