var UX0 = E((Dt2) => {
    Object.defineProperty(Dt2, "__esModule", {
        value: !0
    });
    Dt2.parseCIDR = Qt2;
    Dt2.mapProxyName = az6;
    Dt2.getProxiedConnection = sz6;
    var W71 = G7(),
        _t = b6(),
        Bt2 = W1("net"),
        gz6 = W1("http"),
        uz6 = G7(),
        At2 = LE(),
        J71 = uV(),
        mz6 = W1("url"),
        dz6 = EX0(),
        cz6 = "proxy";

    function xt(A) {
        uz6.trace(_t.LogVerbosity.DEBUG, cz6, A)
    }

    function lz6() {
        let A = "",
            B = "";
        if (process.env.grpc_proxy) B = "grpc_proxy", A = process.env.grpc_proxy;
        else if (process.env.https_proxy) B = "https_proxy", A = process.env.https_proxy;
        else if (process.env.http_proxy) B = "http_proxy", A = process.env.http_proxy;
        else return {};
        let Q;
        try {
            Q = new mz6.URL(A)
        } catch (I) {
            return W71.log(_t.LogVerbosity.ERROR, `cannot parse value of "${B}" env var`), {}
        }
        if (Q.protocol !== "http:") return W71.log(_t.LogVerbosity.ERROR, `"${Q.protocol}" scheme not supported in proxy URI`), {};
        let Z = null;
        if (Q.username)
            if (Q.password) W71.log(_t.LogVerbosity.INFO, "userinfo found in proxy URI"), Z = decodeURIComponent(`${Q.username}:${Q.password}`);
            else Z = Q.username;
        let {
            hostname: D,
            port: G
        } = Q;
        if (G === "") G = "80";
        let F = {
            address: `${D}:${G}`
        };
        if (Z) F.creds = Z;
        return xt("Proxy server " + F.address + " set by environment variable " + B), F
    }

    function pz6() {
        let A = process.env.no_grpc_proxy,
            B = "no_grpc_proxy";
        if (!A) A = process.env.no_proxy, B = "no_proxy";
        if (A) return xt("No proxy server list set by environment variable " + B), A.split(",");
        else return []
    }

    function Qt2(A) {
        let B = A.split("/");
        if (B.length !== 2) return null;
        let Q = parseInt(B[1], 10);
        if (!Bt2.isIPv4(B[0]) || Number.isNaN(Q) || Q < 0 || Q > 32) return null;
        return {
            ip: Zt2(B[0]),
            prefixLength: Q
        }
    }

    function Zt2(A) {
        return A.split(".").reduce((B, Q) => (B << 8) + parseInt(Q, 10), 0)
    }

    function iz6(A, B) {
        let Q = A.ip,
            Z = -1 << 32 - A.prefixLength;
        return (Zt2(B) & Z) === (Q & Z)
    }

    function nz6(A) {
        for (let B of pz6()) {
            let Q = Qt2(B);
            if (Bt2.isIPv4(A) && Q && iz6(Q, A)) return !0;
            else if (A.endsWith(B)) return !0
        }
        return !1
    }

    function az6(A, B) {
        var Q;
        let Z = {
            target: A,
            extraOptions: {}
        };
        if (((Q = B["grpc.enable_http_proxy"]) !== null && Q !== void 0 ? Q : 1) === 0) return Z;
        if (A.scheme === "unix") return Z;
        let D = lz6();
        if (!D.address) return Z;
        let G = J71.splitHostPort(A.path);
        if (!G) return Z;
        let F = G.host;
        if (nz6(F)) return xt("Not using proxy for target in no_proxy list: " + J71.uriToString(A)), Z;
        let I = {
            "grpc.http_connect_target": J71.uriToString(A)
        };
        if (D.creds) I["grpc.http_connect_creds"] = D.creds;
        return {
            target: {
                scheme: "dns",
                path: D.address
            },
            extraOptions: I
        }
    }

    function sz6(A, B) {
        var Q;
        if (!("grpc.http_connect_target" in B)) return Promise.resolve(null);
        let Z = B["grpc.http_connect_target"],
            D = J71.parseUri(Z);
        if (D === null) return Promise.resolve(null);
        let G = J71.splitHostPort(D.path);
        if (G === null) return Promise.resolve(null);
        let F = `${G.host}:${(Q=G.port)!==null&&Q!==void 0?Q:dz6.DEFAULT_PORT}`,
            I = {
                method: "CONNECT",
                path: F
            },
            Y = {
                Host: F
            };
        if (At2.isTcpSubchannelAddress(A)) I.host = A.host, I.port = A.port;
        else I.socketPath = A.path;
        if ("grpc.http_connect_creds" in B) Y["Proxy-Authorization"] = "Basic " + Buffer.from(B["grpc.http_connect_creds"]).toString("base64");
        I.headers = Y;
        let W = At2.subchannelAddressToString(A);
        return xt("Using proxy " + W + " to connect to " + I.path), new Promise((J, X) => {
            let V = gz6.request(I);
            V.once("connect", (K, C, H) => {
                if (V.removeAllListeners(), C.removeAllListeners(), K.statusCode === 200) {
                    if (xt("Successfully connected to " + I.path + " through proxy " + W), H.length > 0) C.unshift(H);
                    xt("Successfully established a plaintext connection to " + I.path + " through proxy " + W), J(C)
                } else W71.log(_t.LogVerbosity.ERROR, "Failed to connect to " + I.path + " through proxy " + W + " with status " + K.statusCode), X()
            }), V.once("error", (K) => {
                V.removeAllListeners(), W71.log(_t.LogVerbosity.ERROR, "Failed to connect to proxy " + W + " with error " + K.message), X()
            }), V.end()
        })
    }
});