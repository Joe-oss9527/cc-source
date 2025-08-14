var nx0 = E((ix0) => {
    Object.defineProperty(ix0, "__esModule", {
        value: !0
    });
    var nB9 = ux0(),
        aB9 = rq(),
        dx0 = lH(),
        sB9 = tU(),
        rB9 = P21(),
        oB9 = ld1(),
        tB9 = {
            ip: !1,
            request: !0,
            transaction: !0,
            user: !0
        },
        eB9 = ["cookies", "data", "headers", "method", "query_string", "url"],
        cx0 = ["id", "username", "email"];

    function A99(A, B, Q) {
        if (!A) return;
        if (!A.metadata.source || A.metadata.source === "url") {
            let [Z, D] = KJ1(B, {
                path: !0,
                method: !0
            });
            A.updateName(Z), A.setMetadata({
                source: D
            })
        }
        if (A.setAttribute("url", B.originalUrl || B.url), B.baseUrl) A.setAttribute("baseUrl", B.baseUrl);
        A.setData("query", lx0(B, Q))
    }

    function KJ1(A, B = {}) {
        let Q = A.method && A.method.toUpperCase(),
            Z = "",
            D = "url";
        if (B.customRoute || A.route) Z = B.customRoute || `${A.baseUrl||""}${A.route&&A.route.path}`, D = "route";
        else if (A.originalUrl || A.url) Z = oB9.stripUrlQueryAndFragment(A.originalUrl || A.url || "");
        let G = "";
        if (B.method && Q) G += Q;
        if (B.method && B.path) G += " ";
        if (B.path && Z) G += Z;
        return [G, D]
    }

    function B99(A, B) {
        switch (B) {
            case "path":
                return KJ1(A, {
                    path: !0
                })[0];
            case "handler":
                return A.route && A.route.stack && A.route.stack[0] && A.route.stack[0].name || "<anonymous>";
            case "methodPath":
            default: {
                let Q = A._reconstructedRoute ? A._reconstructedRoute : void 0;
                return KJ1(A, {
                    path: !0,
                    method: !0,
                    customRoute: Q
                })[0]
            }
        }
    }

    function Q99(A, B) {
        let Q = {};
        return (Array.isArray(B) ? B : cx0).forEach((D) => {
            if (A && D in A) Q[D] = A[D]
        }), Q
    }

    function pd1(A, B) {
        let {
            include: Q = eB9,
            deps: Z
        } = B || {}, D = {}, G = A.headers || {}, F = A.method, I = G.host || A.hostname || A.host || "<no host>", Y = A.protocol === "https" || A.socket && A.socket.encrypted ? "https" : "http", W = A.originalUrl || A.url || "", J = W.startsWith(Y) ? W : `${Y}://${I}${W}`;
        return Q.forEach((X) => {
            switch (X) {
                case "headers": {
                    if (D.headers = G, !Q.includes("cookies")) delete D.headers.cookie;
                    break
                }
                case "method": {
                    D.method = F;
                    break
                }
                case "url": {
                    D.url = J;
                    break
                }
                case "cookies": {
                    D.cookies = A.cookies || G.cookie && nB9.parseCookie(G.cookie) || {};
                    break
                }
                case "query_string": {
                    D.query_string = lx0(A, Z);
                    break
                }
                case "data": {
                    if (F === "GET" || F === "HEAD") break;
                    if (A.body !== void 0) D.data = dx0.isString(A.body) ? A.body : JSON.stringify(rB9.normalize(A.body));
                    break
                }
                default:
                    if ({}.hasOwnProperty.call(A, X)) D[X] = A[X]
            }
        }), D
    }

    function Z99(A, B, Q) {
        let Z = {
            ...tB9,
            ...Q && Q.include
        };
        if (Z.request) {
            let D = Array.isArray(Z.request) ? pd1(B, {
                include: Z.request,
                deps: Q && Q.deps
            }) : pd1(B, {
                deps: Q && Q.deps
            });
            A.request = {
                ...A.request,
                ...D
            }
        }
        if (Z.user) {
            let D = B.user && dx0.isPlainObject(B.user) ? Q99(B.user, Z.user) : {};
            if (Object.keys(D).length) A.user = {
                ...A.user,
                ...D
            }
        }
        if (Z.ip) {
            let D = B.ip || B.socket && B.socket.remoteAddress;
            if (D) A.user = {
                ...A.user,
                ip_address: D
            }
        }
        if (Z.transaction && !A.transaction) A.transaction = B99(B, Z.transaction);
        return A
    }

    function lx0(A, B) {
        let Q = A.originalUrl || A.url || "";
        if (!Q) return;
        if (Q.startsWith("/")) Q = `http://dogs.are.great${Q}`;
        try {
            return A.query || typeof URL !== "undefined" && new URL(Q).search.slice(1) || B && B.url && B.url.parse(Q).query || void 0
        } catch (Z) {
            return
        }
    }

    function px0(A) {
        let B = {};
        try {
            A.forEach((Q, Z) => {
                if (typeof Q === "string") B[Z] = Q
            })
        } catch (Q) {
            aB9.DEBUG_BUILD && sB9.logger.warn("Sentry failed extracting headers from a request object. If you see this, please file an issue.")
        }
        return B
    }

    function D99(A) {
        let B = px0(A.headers);
        return {
            method: A.method,
            url: A.url,
            headers: B
        }
    }
    ix0.DEFAULT_USER_INCLUDES = cx0;
    ix0.addRequestDataToEvent = Z99;
    ix0.addRequestDataToTransaction = A99;
    ix0.extractPathForTransaction = KJ1;
    ix0.extractRequestData = pd1;
    ix0.winterCGHeadersToDict = px0;
    ix0.winterCGRequestToRequestData = D99
});