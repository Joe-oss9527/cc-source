var ll0 = E((cl0) => {
    Object.defineProperty(cl0, "__esModule", {
        value: !0
    });
    var NO = jQ(),
        JN = EA(),
        pX1 = KB1(),
        fl0 = "HttpClient",
        pq9 = (A = {}) => {
            let B = {
                failedRequestStatusCodes: [
                    [500, 599]
                ],
                failedRequestTargets: [/.*/],
                ...A
            };
            return {
                name: fl0,
                setupOnce() {},
                setup(Q) {
                    AN9(Q, B), BN9(Q, B)
                }
            }
        },
        hl0 = NO.defineIntegration(pq9),
        iq9 = NO.convertIntegrationFnToClass(fl0, hl0);

    function nq9(A, B, Q, Z) {
        if (ul0(A, Q.status, Q.url)) {
            let D = QN9(B, Z),
                G, F, I, Y;
            if (dl0())[{
                headers: G,
                cookies: I
            }, {
                headers: F,
                cookies: Y
            }] = [{
                cookieHeader: "Cookie",
                obj: D
            }, {
                cookieHeader: "Set-Cookie",
                obj: Q
            }].map(({
                cookieHeader: J,
                obj: X
            }) => {
                let V = rq9(X.headers),
                    K;
                try {
                    let C = V[J] || V[J.toLowerCase()] || void 0;
                    if (C) K = gl0(C)
                } catch (C) {
                    pX1.DEBUG_BUILD && JN.logger.log(`Could not extract cookies from header ${J}`)
                }
                return {
                    headers: V,
                    cookies: K
                }
            });
            let W = ml0({
                url: D.url,
                method: D.method,
                status: Q.status,
                requestHeaders: G,
                responseHeaders: F,
                requestCookies: I,
                responseCookies: Y
            });
            NO.captureEvent(W)
        }
    }

    function aq9(A, B, Q, Z) {
        if (ul0(A, B.status, B.responseURL)) {
            let D, G, F;
            if (dl0()) {
                try {
                    let Y = B.getResponseHeader("Set-Cookie") || B.getResponseHeader("set-cookie") || void 0;
                    if (Y) G = gl0(Y)
                } catch (Y) {
                    pX1.DEBUG_BUILD && JN.logger.log("Could not extract cookies from response headers")
                }
                try {
                    F = oq9(B)
                } catch (Y) {
                    pX1.DEBUG_BUILD && JN.logger.log("Could not extract headers from response")
                }
                D = Z
            }
            let I = ml0({
                url: B.responseURL,
                method: Q,
                status: B.status,
                requestHeaders: D,
                responseHeaders: F,
                responseCookies: G
            });
            NO.captureEvent(I)
        }
    }

    function sq9(A) {
        if (A) {
            let B = A["Content-Length"] || A["content-length"];
            if (B) return parseInt(B, 10)
        }
        return
    }

    function gl0(A) {
        return A.split("; ").reduce((B, Q) => {
            let [Z, D] = Q.split("=");
            return B[Z] = D, B
        }, {})
    }

    function rq9(A) {
        let B = {};
        return A.forEach((Q, Z) => {
            B[Z] = Q
        }), B
    }

    function oq9(A) {
        let B = A.getAllResponseHeaders();
        if (!B) return {};
        return B.split(`\r
`).reduce((Q, Z) => {
            let [D, G] = Z.split(": ");
            return Q[D] = G, Q
        }, {})
    }

    function tq9(A, B) {
        return A.some((Q) => {
            if (typeof Q === "string") return B.includes(Q);
            return Q.test(B)
        })
    }

    function eq9(A, B) {
        return A.some((Q) => {
            if (typeof Q === "number") return Q === B;
            return B >= Q[0] && B <= Q[1]
        })
    }

    function AN9(A, B) {
        if (!JN.supportsNativeFetch()) return;
        JN.addFetchInstrumentationHandler((Q) => {
            if (NO.getClient() !== A) return;
            let {
                response: Z,
                args: D
            } = Q, [G, F] = D;
            if (!Z) return;
            nq9(B, G, Z, F)
        })
    }

    function BN9(A, B) {
        if (!("XMLHttpRequest" in JN.GLOBAL_OBJ)) return;
        JN.addXhrInstrumentationHandler((Q) => {
            if (NO.getClient() !== A) return;
            let Z = Q.xhr,
                D = Z[JN.SENTRY_XHR_DATA_KEY];
            if (!D) return;
            let {
                method: G,
                request_headers: F
            } = D;
            try {
                aq9(B, Z, G, F)
            } catch (I) {
                pX1.DEBUG_BUILD && JN.logger.warn("Error while extracting response event form XHR response", I)
            }
        })
    }

    function ul0(A, B, Q) {
        return eq9(A.failedRequestStatusCodes, B) && tq9(A.failedRequestTargets, Q) && !NO.isSentryRequestUrl(Q, NO.getClient())
    }

    function ml0(A) {
        let B = `HTTP Client Error with status code: ${A.status}`,
            Q = {
                message: B,
                exception: {
                    values: [{
                        type: "Error",
                        value: B
                    }]
                },
                request: {
                    url: A.url,
                    method: A.method,
                    headers: A.requestHeaders,
                    cookies: A.requestCookies
                },
                contexts: {
                    response: {
                        status_code: A.status,
                        headers: A.responseHeaders,
                        cookies: A.responseCookies,
                        body_size: sq9(A.responseHeaders)
                    }
                }
            };
        return JN.addExceptionMechanism(Q, {
            type: "http.client",
            handled: !1
        }), Q
    }

    function QN9(A, B) {
        if (!B && A instanceof Request) return A;
        if (A instanceof Request && A.bodyUsed) return A;
        return new Request(A, B)
    }

    function dl0() {
        let A = NO.getClient();
        return A ? Boolean(A.getOptions().sendDefaultPii) : !1
    }
    cl0.HttpClient = iq9;
    cl0.httpClientIntegration = hl0
});