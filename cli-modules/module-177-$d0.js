var $d0 = E((wd0) => {
    var {
        _optionalChain: YN
    } = EA();
    Object.defineProperty(wd0, "__esModule", {
        value: !0
    });
    var yl1 = W1("url"),
        wE9 = gf();

    function $E9(A) {
        let {
            protocol: B,
            hostname: Q,
            port: Z
        } = Ud0(A), D = A.path ? A.path : "/";
        return `${B}//${Q}${Z}${D}`
    }

    function Ed0(A) {
        let {
            protocol: B,
            hostname: Q,
            port: Z
        } = Ud0(A), D = A.pathname || "/", G = A.auth ? qE9(A.auth) : "";
        return `${B}//${G}${Q}${Z}${D}`
    }

    function qE9(A) {
        let [B, Q] = A.split(":");
        return `${B?"[Filtered]":""}:${Q?"[Filtered]":""}@`
    }

    function NE9(A, B, Q) {
        if (!A) return A;
        let [Z, D] = A.split(" ");
        if (B.host && !B.protocol) B.protocol = YN([Q, "optionalAccess", (G) => G.agent, "optionalAccess", (G) => G.protocol]), D = Ed0(B);
        if (YN([D, "optionalAccess", (G) => G.startsWith, "call", (G) => G("///")])) D = D.slice(2);
        return `${Z} ${D}`
    }

    function kl1(A) {
        let B = {
            protocol: A.protocol,
            hostname: typeof A.hostname === "string" && A.hostname.startsWith("[") ? A.hostname.slice(1, -1) : A.hostname,
            hash: A.hash,
            search: A.search,
            pathname: A.pathname,
            path: `${A.pathname||""}${A.search||""}`,
            href: A.href
        };
        if (A.port !== "") B.port = Number(A.port);
        if (A.username || A.password) B.auth = `${A.username}:${A.password}`;
        return B
    }

    function LE9(A, B) {
        let Q, Z;
        if (typeof B[B.length - 1] === "function") Q = B.pop();
        if (typeof B[0] === "string") Z = kl1(new yl1.URL(B[0]));
        else if (B[0] instanceof yl1.URL) Z = kl1(B[0]);
        else {
            Z = B[0];
            try {
                let D = new yl1.URL(Z.path || "", `${Z.protocol||"http:"}//${Z.hostname}`);
                Z = {
                    pathname: D.pathname,
                    search: D.search,
                    hash: D.hash,
                    ...Z
                }
            } catch (D) {}
        }
        if (B.length === 2) Z = {
            ...Z,
            ...B[1]
        };
        if (Z.protocol === void 0)
            if (wE9.NODE_VERSION.major > 8) Z.protocol = YN([YN([A, "optionalAccess", (D) => D.globalAgent]), "optionalAccess", (D) => D.protocol]) || YN([Z.agent, "optionalAccess", (D) => D.protocol]) || YN([Z._defaultAgent, "optionalAccess", (D) => D.protocol]);
            else Z.protocol = YN([Z.agent, "optionalAccess", (D) => D.protocol]) || YN([Z._defaultAgent, "optionalAccess", (D) => D.protocol]) || YN([YN([A, "optionalAccess", (D) => D.globalAgent]), "optionalAccess", (D) => D.protocol]);
        if (Q) return [Z, Q];
        else return [Z]
    }

    function Ud0(A) {
        let B = A.protocol || "",
            Q = A.hostname || A.host || "",
            Z = !A.port || A.port === 80 || A.port === 443 || /^(.*):(\d+)$/.test(Q) ? "" : `:${A.port}`;
        return {
            protocol: B,
            hostname: Q,
            port: Z
        }
    }
    wd0.cleanSpanDescription = NE9;
    wd0.extractRawUrl = $E9;
    wd0.extractUrl = Ed0;
    wd0.normalizeRequestArgs = LE9;
    wd0.urlToOptions = kl1
});