var hm0 = E((fm0) => {
    var {
        _nullishCoalesce: eH9,
        _optionalChain: Az9
    } = EA();
    Object.defineProperty(fm0, "__esModule", {
        value: !0
    });
    var WB1 = W1("net"),
        vm0 = W1("tls"),
        Bz9 = W1("url"),
        Qz9 = EA(),
        Zz9 = km0(),
        Dz9 = xm0();

    function JB1(...A) {
        Qz9.logger.log("[https-proxy-agent]", ...A)
    }
    class Ol1 extends Zz9.Agent {
        static __initStatic() {
            this.protocols = ["http", "https"]
        }
        constructor(A, B) {
            super(B);
            this.options = {}, this.proxy = typeof A === "string" ? new Bz9.URL(A) : A, this.proxyHeaders = eH9(Az9([B, "optionalAccess", (D) => D.headers]), () => ({})), JB1("Creating new HttpsProxyAgent instance: %o", this.proxy.href);
            let Q = (this.proxy.hostname || this.proxy.host).replace(/^\[|\]$/g, ""),
                Z = this.proxy.port ? parseInt(this.proxy.port, 10) : this.proxy.protocol === "https:" ? 443 : 80;
            this.connectOpts = {
                ALPNProtocols: ["http/1.1"],
                ...B ? bm0(B, "headers") : null,
                host: Q,
                port: Z
            }
        }
        async connect(A, B) {
            let {
                proxy: Q
            } = this;
            if (!B.host) throw new TypeError('No "host" provided');
            let Z;
            if (Q.protocol === "https:") {
                JB1("Creating `tls.Socket`: %o", this.connectOpts);
                let X = this.connectOpts.servername || this.connectOpts.host;
                Z = vm0.connect({
                    ...this.connectOpts,
                    servername: X && WB1.isIP(X) ? void 0 : X
                })
            } else JB1("Creating `net.Socket`: %o", this.connectOpts), Z = WB1.connect(this.connectOpts);
            let D = typeof this.proxyHeaders === "function" ? this.proxyHeaders() : {
                    ...this.proxyHeaders
                },
                G = WB1.isIPv6(B.host) ? `[${B.host}]` : B.host,
                F = `CONNECT ${G}:${B.port} HTTP/1.1\r
`;
            if (Q.username || Q.password) {
                let X = `${decodeURIComponent(Q.username)}:${decodeURIComponent(Q.password)}`;
                D["Proxy-Authorization"] = `Basic ${Buffer.from(X).toString("base64")}`
            }
            if (D.Host = `${G}:${B.port}`, !D["Proxy-Connection"]) D["Proxy-Connection"] = this.keepAlive ? "Keep-Alive" : "close";
            for (let X of Object.keys(D)) F += `${X}: ${D[X]}\r
`;
            let I = Dz9.parseProxyResponse(Z);
            Z.write(`${F}\r
`);
            let {
                connect: Y,
                buffered: W
            } = await I;
            if (A.emit("proxyConnect", Y), this.emit("proxyConnect", Y, A), Y.statusCode === 200) {
                if (A.once("socket", Gz9), B.secureEndpoint) {
                    JB1("Upgrading socket connection to TLS");
                    let X = B.servername || B.host;
                    return vm0.connect({
                        ...bm0(B, "host", "path", "port"),
                        socket: Z,
                        servername: WB1.isIP(X) ? void 0 : X
                    })
                }
                return Z
            }
            Z.destroy();
            let J = new WB1.Socket({
                writable: !1
            });
            return J.readable = !0, A.once("socket", (X) => {
                JB1("Replaying proxy buffer for failed request"), X.push(W), X.push(null)
            }), J
        }
    }
    Ol1.__initStatic();

    function Gz9(A) {
        A.resume()
    }

    function bm0(A, ...B) {
        let Q = {},
            Z;
        for (Z in A)
            if (!B.includes(Z)) Q[Z] = A[Z];
        return Q
    }
    fm0.HttpsProxyAgent = Ol1
});