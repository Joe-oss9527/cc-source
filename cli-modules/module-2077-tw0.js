var tw0 = E((LqB) => {
    Object.defineProperty(LqB, "__esModule", {
        value: !0
    });
    LqB.AwsRequestSigner = void 0;
    var qqB = E11(),
        $qB = "AWS4-HMAC-SHA256",
        J98 = "aws4_request";
    class NqB {
        constructor(A, B) {
            this.getCredentials = A, this.region = B, this.crypto = qqB.createCrypto()
        }
        async getRequestOptions(A) {
            if (!A.url) throw new Error('"url" is required in "amzOptions"');
            let B = typeof A.data === "object" ? JSON.stringify(A.data) : A.data,
                Q = A.url,
                Z = A.method || "GET",
                D = A.body || B,
                G = A.headers,
                F = await this.getCredentials(),
                I = new URL(Q),
                Y = await V98({
                    crypto: this.crypto,
                    host: I.host,
                    canonicalUri: I.pathname,
                    canonicalQuerystring: I.search.substr(1),
                    method: Z,
                    region: this.region,
                    securityCredentials: F,
                    requestPayload: D,
                    additionalAmzHeaders: G
                }),
                W = Object.assign(Y.amzDate ? {
                    "x-amz-date": Y.amzDate
                } : {}, {
                    Authorization: Y.authorizationHeader,
                    host: I.host
                }, G || {});
            if (F.token) Object.assign(W, {
                "x-amz-security-token": F.token
            });
            let J = {
                url: Q,
                method: Z,
                headers: W
            };
            if (typeof D !== "undefined") J.body = D;
            return J
        }
    }
    LqB.AwsRequestSigner = NqB;
    async function pD1(A, B, Q) {
        return await A.signWithHmacSha256(B, Q)
    }
    async function X98(A, B, Q, Z, D) {
        let G = await pD1(A, `AWS4${B}`, Q),
            F = await pD1(A, G, Z),
            I = await pD1(A, F, D);
        return await pD1(A, I, "aws4_request")
    }
    async function V98(A) {
        let B = A.additionalAmzHeaders || {},
            Q = A.requestPayload || "",
            Z = A.host.split(".")[0],
            D = new Date,
            G = D.toISOString().replace(/[-:]/g, "").replace(/\.[0-9]+/, ""),
            F = D.toISOString().replace(/[-]/g, "").replace(/T.*/, ""),
            I = {};
        if (Object.keys(B).forEach((N) => {
                I[N.toLowerCase()] = B[N]
            }), A.securityCredentials.token) I["x-amz-security-token"] = A.securityCredentials.token;
        let Y = Object.assign({
                host: A.host
            }, I.date ? {} : {
                "x-amz-date": G
            }, I),
            W = "",
            J = Object.keys(Y).sort();
        J.forEach((N) => {
            W += `${N}:${Y[N]}
`
        });
        let X = J.join(";"),
            V = await A.crypto.sha256DigestHex(Q),
            K = `${A.method}
${A.canonicalUri}
${A.canonicalQuerystring}
${W}
${X}
${V}`,
            C = `${F}/${A.region}/${Z}/${J98}`,
            H = `${$qB}
${G}
${C}
` + await A.crypto.sha256DigestHex(K),
            z = await X98(A.crypto, A.securityCredentials.secretAccessKey, F, A.region, Z),
            $ = await pD1(A.crypto, z, H),
            L = `${$qB} Credential=${A.securityCredentials.accessKeyId}/${C}, SignedHeaders=${X}, Signature=${qqB.fromArrayBufferToHex($)}`;
        return {
            amzDate: I.date ? void 0 : G,
            authorizationHeader: L,
            canonicalQuerystring: A.canonicalQuerystring
        }
    }
});