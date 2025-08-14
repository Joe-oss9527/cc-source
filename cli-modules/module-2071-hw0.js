var hw0 = E((QqB) => {
    Object.defineProperty(QqB, "__esModule", {
        value: !0
    });
    QqB.OAuthClientAuthHandler = void 0;
    QqB.getErrorFromOAuthErrorResponse = cB8;
    var AqB = W1("querystring"),
        mB8 = E11(),
        dB8 = ["PUT", "POST", "PATCH"];
    class BqB {
        constructor(A) {
            this.clientAuthentication = A, this.crypto = mB8.createCrypto()
        }
        applyClientAuthenticationOptions(A, B) {
            if (this.injectAuthenticatedHeaders(A, B), !B) this.injectAuthenticatedRequestBody(A)
        }
        injectAuthenticatedHeaders(A, B) {
            var Q;
            if (B) A.headers = A.headers || {}, Object.assign(A.headers, {
                Authorization: `Bearer ${B}}`
            });
            else if (((Q = this.clientAuthentication) === null || Q === void 0 ? void 0 : Q.confidentialClientType) === "basic") {
                A.headers = A.headers || {};
                let Z = this.clientAuthentication.clientId,
                    D = this.clientAuthentication.clientSecret || "",
                    G = this.crypto.encodeBase64StringUtf8(`${Z}:${D}`);
                Object.assign(A.headers, {
                    Authorization: `Basic ${G}`
                })
            }
        }
        injectAuthenticatedRequestBody(A) {
            var B;
            if (((B = this.clientAuthentication) === null || B === void 0 ? void 0 : B.confidentialClientType) === "request-body") {
                let Q = (A.method || "GET").toUpperCase();
                if (dB8.indexOf(Q) !== -1) {
                    let Z, D = A.headers || {};
                    for (let G in D)
                        if (G.toLowerCase() === "content-type" && D[G]) {
                            Z = D[G].toLowerCase();
                            break
                        } if (Z === "application/x-www-form-urlencoded") {
                        A.data = A.data || "";
                        let G = AqB.parse(A.data);
                        Object.assign(G, {
                            client_id: this.clientAuthentication.clientId,
                            client_secret: this.clientAuthentication.clientSecret || ""
                        }), A.data = AqB.stringify(G)
                    } else if (Z === "application/json") A.data = A.data || {}, Object.assign(A.data, {
                        client_id: this.clientAuthentication.clientId,
                        client_secret: this.clientAuthentication.clientSecret || ""
                    });
                    else throw new Error(`${Z} content-types are not supported with ${this.clientAuthentication.confidentialClientType} client authentication`)
                } else throw new Error(`${Q} HTTP method does not support ${this.clientAuthentication.confidentialClientType} client authentication`)
            }
        }
        static get RETRY_CONFIG() {
            return {
                retry: !0,
                retryConfig: {
                    httpMethodsToRetry: ["GET", "PUT", "POST", "HEAD", "OPTIONS", "DELETE"]
                }
            }
        }
    }
    QqB.OAuthClientAuthHandler = BqB;

    function cB8(A, B) {
        let {
            error: Q,
            error_description: Z,
            error_uri: D
        } = A, G = `Error code ${Q}`;
        if (typeof Z !== "undefined") G += `: ${Z}`;
        if (typeof D !== "undefined") G += ` - ${D}`;
        let F = new Error(G);
        if (B) {
            let I = Object.keys(B);
            if (B.stack) I.push("stack");
            I.forEach((Y) => {
                if (Y !== "message") Object.defineProperty(F, Y, {
                    value: B[Y],
                    writable: !1,
                    enumerable: !0
                })
            })
        }
        return F
    }
});