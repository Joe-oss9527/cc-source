var f10 = E((Uz) => {
    var ILQ = Uz && Uz.__createBinding || (Object.create ? function(A, B, Q, Z) {
            if (Z === void 0) Z = Q;
            var D = Object.getOwnPropertyDescriptor(B, Q);
            if (!D || ("get" in D ? !B.__esModule : D.writable || D.configurable)) D = {
                enumerable: !0,
                get: function() {
                    return B[Q]
                }
            };
            Object.defineProperty(A, Z, D)
        } : function(A, B, Q, Z) {
            if (Z === void 0) Z = Q;
            A[Z] = B[Q]
        }),
        YLQ = Uz && Uz.__setModuleDefault || (Object.create ? function(A, B) {
            Object.defineProperty(A, "default", {
                enumerable: !0,
                value: B
            })
        } : function(A, B) {
            A.default = B
        }),
        ELA = Uz && Uz.__importStar || function(A) {
            if (A && A.__esModule) return A;
            var B = {};
            if (A != null) {
                for (var Q in A)
                    if (Q !== "default" && Object.prototype.hasOwnProperty.call(A, Q)) ILQ(B, A, Q)
            }
            return YLQ(B, A), B
        },
        ULA = Uz && Uz.__importDefault || function(A) {
            return A && A.__esModule ? A : {
                default: A
            }
        };
    Object.defineProperty(Uz, "__esModule", {
        value: !0
    });
    Uz.HttpsProxyAgent = void 0;
    var jE1 = ELA(W1("net")),
        CLA = ELA(W1("tls")),
        WLQ = ULA(W1("assert")),
        JLQ = ULA(kB1()),
        XLQ = VLA(),
        VLQ = W1("url"),
        KLQ = KLA(),
        SQ1 = JLQ.default("https-proxy-agent"),
        HLA = (A) => {
            if (A.servername === void 0 && A.host && !jE1.isIP(A.host)) return {
                ...A,
                servername: A.host
            };
            return A
        };
    class b10 extends XLQ.Agent {
        constructor(A, B) {
            super(B);
            this.options = {
                path: void 0
            }, this.proxy = typeof A === "string" ? new VLQ.URL(A) : A, this.proxyHeaders = B?.headers ?? {}, SQ1("Creating new HttpsProxyAgent instance: %o", this.proxy.href);
            let Q = (this.proxy.hostname || this.proxy.host).replace(/^\[|\]$/g, ""),
                Z = this.proxy.port ? parseInt(this.proxy.port, 10) : this.proxy.protocol === "https:" ? 443 : 80;
            this.connectOpts = {
                ALPNProtocols: ["http/1.1"],
                ...B ? zLA(B, "headers") : null,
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
            if (Q.protocol === "https:") SQ1("Creating `tls.Socket`: %o", this.connectOpts), Z = CLA.connect(HLA(this.connectOpts));
            else SQ1("Creating `net.Socket`: %o", this.connectOpts), Z = jE1.connect(this.connectOpts);
            let D = typeof this.proxyHeaders === "function" ? this.proxyHeaders() : {
                    ...this.proxyHeaders
                },
                G = jE1.isIPv6(B.host) ? `[${B.host}]` : B.host,
                F = `CONNECT ${G}:${B.port} HTTP/1.1\r
`;
            if (Q.username || Q.password) {
                let X = `${decodeURIComponent(Q.username)}:${decodeURIComponent(Q.password)}`;
                D["Proxy-Authorization"] = `Basic ${Buffer.from(X).toString("base64")}`
            }
            if (D.Host = `${G}:${B.port}`, !D["Proxy-Connection"]) D["Proxy-Connection"] = this.keepAlive ? "Keep-Alive" : "close";
            for (let X of Object.keys(D)) F += `${X}: ${D[X]}\r
`;
            let I = KLQ.parseProxyResponse(Z);
            Z.write(`${F}\r
`);
            let {
                connect: Y,
                buffered: W
            } = await I;
            if (A.emit("proxyConnect", Y), this.emit("proxyConnect", Y, A), Y.statusCode === 200) {
                if (A.once("socket", CLQ), B.secureEndpoint) return SQ1("Upgrading socket connection to TLS"), CLA.connect({
                    ...zLA(HLA(B), "host", "path", "port"),
                    socket: Z
                });
                return Z
            }
            Z.destroy();
            let J = new jE1.Socket({
                writable: !1
            });
            return J.readable = !0, A.once("socket", (X) => {
                SQ1("Replaying proxy buffer for failed request"), WLQ.default(X.listenerCount("data") > 0), X.push(W), X.push(null)
            }), J
        }
    }
    b10.protocols = ["http", "https"];
    Uz.HttpsProxyAgent = b10;

    function CLQ(A) {
        A.resume()
    }

    function zLA(A, ...B) {
        let Q = {},
            Z;
        for (Z in A)
            if (!B.includes(Z)) Q[Z] = A[Z];
        return Q
    }
});