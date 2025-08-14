var Jd1 = E((O_0) => {
    Object.defineProperty(O_0, "__esModule", {
        value: !0
    });
    var J09 = rq(),
        L21 = tU(),
        X09 = /^(?:(\w+):)\/\/(?:(\w+)(?::(\w+)?)?@)([\w.-]+)(?::(\d+))?\/(.+)/;

    function V09(A) {
        return A === "http" || A === "https"
    }

    function K09(A, B = !1) {
        let {
            host: Q,
            path: Z,
            pass: D,
            port: G,
            projectId: F,
            protocol: I,
            publicKey: Y
        } = A;
        return `${I}://${Y}${B&&D?`:${D}`:""}@${Q}${G?`:${G}`:""}/${Z?`${Z}/`:Z}${F}`
    }

    function M_0(A) {
        let B = X09.exec(A);
        if (!B) {
            L21.consoleSandbox(() => {
                console.error(`Invalid Sentry Dsn: ${A}`)
            });
            return
        }
        let [Q, Z, D = "", G, F = "", I] = B.slice(1), Y = "", W = I, J = W.split("/");
        if (J.length > 1) Y = J.slice(0, -1).join("/"), W = J.pop();
        if (W) {
            let X = W.match(/^\d+/);
            if (X) W = X[0]
        }
        return R_0({
            host: G,
            pass: D,
            path: Y,
            projectId: W,
            port: F,
            protocol: Q,
            publicKey: Z
        })
    }

    function R_0(A) {
        return {
            protocol: A.protocol,
            publicKey: A.publicKey || "",
            pass: A.pass || "",
            host: A.host,
            port: A.port || "",
            path: A.path || "",
            projectId: A.projectId
        }
    }

    function C09(A) {
        if (!J09.DEBUG_BUILD) return !0;
        let {
            port: B,
            projectId: Q,
            protocol: Z
        } = A;
        if (["protocol", "publicKey", "host", "projectId"].find((F) => {
                if (!A[F]) return L21.logger.error(`Invalid Sentry Dsn: ${F} missing`), !0;
                return !1
            })) return !1;
        if (!Q.match(/^\d+$/)) return L21.logger.error(`Invalid Sentry Dsn: Invalid projectId ${Q}`), !1;
        if (!V09(Z)) return L21.logger.error(`Invalid Sentry Dsn: Invalid protocol ${Z}`), !1;
        if (B && isNaN(parseInt(B, 10))) return L21.logger.error(`Invalid Sentry Dsn: Invalid port ${B}`), !1;
        return !0
    }

    function H09(A) {
        let B = typeof A === "string" ? M_0(A) : R_0(A);
        if (!B || !C09(B)) return;
        return B
    }
    O_0.dsnFromString = M_0;
    O_0.dsnToString = K09;
    O_0.makeDsn = H09
});