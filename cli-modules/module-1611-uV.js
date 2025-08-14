var uV = E((Ga2) => {
    Object.defineProperty(Ga2, "__esModule", {
        value: !0
    });
    Ga2.parseUri = eJ6;
    Ga2.splitHostPort = AX6;
    Ga2.combineHostPort = BX6;
    Ga2.uriToString = QX6;
    var tJ6 = /^(?:([A-Za-z0-9+.-]+):)?(?:\/\/([^/]*)\/)?(.+)$/;

    function eJ6(A) {
        let B = tJ6.exec(A);
        if (B === null) return null;
        return {
            scheme: B[1],
            authority: B[2],
            path: B[3]
        }
    }
    var Da2 = /^\d+$/;

    function AX6(A) {
        if (A.startsWith("[")) {
            let B = A.indexOf("]");
            if (B === -1) return null;
            let Q = A.substring(1, B);
            if (Q.indexOf(":") === -1) return null;
            if (A.length > B + 1)
                if (A[B + 1] === ":") {
                    let Z = A.substring(B + 2);
                    if (Da2.test(Z)) return {
                        host: Q,
                        port: +Z
                    };
                    else return null
                } else return null;
            else return {
                host: Q
            }
        } else {
            let B = A.split(":");
            if (B.length === 2)
                if (Da2.test(B[1])) return {
                    host: B[0],
                    port: +B[1]
                };
                else return null;
            else return {
                host: A
            }
        }
    }

    function BX6(A) {
        if (A.port === void 0) return A.host;
        else if (A.host.includes(":")) return `[${A.host}]:${A.port}`;
        else return `${A.host}:${A.port}`
    }

    function QX6(A) {
        let B = "";
        if (A.scheme !== void 0) B += A.scheme + ":";
        if (A.authority !== void 0) B += "//" + A.authority + "/";
        return B += A.path, B
    }
});