var dJ1 = E((Xf0) => {
    Object.defineProperty(Xf0, "__esModule", {
        value: !0
    });
    var xc1 = EA(),
        BG9 = "7";

    function Jf0(A) {
        let B = A.protocol ? `${A.protocol}:` : "",
            Q = A.port ? `:${A.port}` : "";
        return `${B}//${A.host}${Q}${A.path?`/${A.path}`:""}/api/`
    }

    function QG9(A) {
        return `${Jf0(A)}${A.projectId}/envelope/`
    }

    function ZG9(A, B) {
        return xc1.urlEncode({
            sentry_key: A.publicKey,
            sentry_version: BG9,
            ...B && {
                sentry_client: `${B.name}/${B.version}`
            }
        })
    }

    function DG9(A, B = {}) {
        let Q = typeof B === "string" ? B : B.tunnel,
            Z = typeof B === "string" || !B._metadata ? void 0 : B._metadata.sdk;
        return Q ? Q : `${QG9(A)}?${ZG9(A,Z)}`
    }

    function GG9(A, B) {
        let Q = xc1.makeDsn(A);
        if (!Q) return "";
        let Z = `${Jf0(Q)}embed/error-page/`,
            D = `dsn=${xc1.dsnToString(Q)}`;
        for (let G in B) {
            if (G === "dsn") continue;
            if (G === "onClose") continue;
            if (G === "user") {
                let F = B.user;
                if (!F) continue;
                if (F.name) D += `&name=${encodeURIComponent(F.name)}`;
                if (F.email) D += `&email=${encodeURIComponent(F.email)}`
            } else D += `&${encodeURIComponent(G)}=${encodeURIComponent(B[G])}`
        }
        return `${Z}?${D}`
    }
    Xf0.getEnvelopeEndpointWithUrlEncodedAuth = DG9;
    Xf0.getReportDialogEndpoint = GG9
});