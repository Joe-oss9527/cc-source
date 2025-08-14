var V9A = E((Oe8, X9A) => {
    var {
        defineProperty: $C1,
        getOwnPropertyDescriptor: Yl9,
        getOwnPropertyNames: Wl9
    } = Object, Jl9 = Object.prototype.hasOwnProperty, CY = (A, B) => $C1(A, "name", {
        value: B,
        configurable: !0
    }), Xl9 = (A, B) => {
        for (var Q in B) $C1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Vl9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Wl9(B))
                if (!Jl9.call(A, D) && D !== Q) $C1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Yl9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Kl9 = (A) => Vl9($C1({}, "__esModule", {
        value: !0
    }), A), cBA = {};
    Xl9(cBA, {
        ALGORITHM_IDENTIFIER: () => CC1,
        ALGORITHM_IDENTIFIER_V4A: () => El9,
        ALGORITHM_QUERY_PARAM: () => lBA,
        ALWAYS_UNSIGNABLE_HEADERS: () => tBA,
        AMZ_DATE_HEADER: () => Va1,
        AMZ_DATE_QUERY_PARAM: () => Ya1,
        AUTH_HEADER: () => Xa1,
        CREDENTIAL_QUERY_PARAM: () => pBA,
        DATE_HEADER: () => aBA,
        EVENT_ALGORITHM_IDENTIFIER: () => B9A,
        EXPIRES_QUERY_PARAM: () => nBA,
        GENERATED_HEADERS: () => sBA,
        HOST_HEADER: () => Hl9,
        KEY_TYPE_IDENTIFIER: () => Ka1,
        MAX_CACHE_SIZE: () => Z9A,
        MAX_PRESIGNED_TTL: () => D9A,
        PROXY_HEADER_PATTERN: () => eBA,
        REGION_SET_PARAM: () => Cl9,
        SEC_HEADER_PATTERN: () => A9A,
        SHA256_HEADER: () => wC1,
        SIGNATURE_HEADER: () => rBA,
        SIGNATURE_QUERY_PARAM: () => Wa1,
        SIGNED_HEADERS_QUERY_PARAM: () => iBA,
        SignatureV4: () => Pl9,
        SignatureV4Base: () => J9A,
        TOKEN_HEADER: () => oBA,
        TOKEN_QUERY_PARAM: () => Ja1,
        UNSIGNABLE_PATTERNS: () => zl9,
        UNSIGNED_PAYLOAD: () => Q9A,
        clearCredentialCache: () => wl9,
        createScope: () => zC1,
        getCanonicalHeaders: () => Ga1,
        getCanonicalQuery: () => W9A,
        getPayloadHash: () => EC1,
        getSigningKey: () => G9A,
        hasHeader: () => F9A,
        moveHeadersToQuery: () => Y9A,
        prepareRequest: () => Ia1,
        signatureV4aContainer: () => Sl9
    });
    X9A.exports = Kl9(cBA);
    var gBA = nB(),
        lBA = "X-Amz-Algorithm",
        pBA = "X-Amz-Credential",
        Ya1 = "X-Amz-Date",
        iBA = "X-Amz-SignedHeaders",
        nBA = "X-Amz-Expires",
        Wa1 = "X-Amz-Signature",
        Ja1 = "X-Amz-Security-Token",
        Cl9 = "X-Amz-Region-Set",
        Xa1 = "authorization",
        Va1 = Ya1.toLowerCase(),
        aBA = "date",
        sBA = [Xa1, Va1, aBA],
        rBA = Wa1.toLowerCase(),
        wC1 = "x-amz-content-sha256",
        oBA = Ja1.toLowerCase(),
        Hl9 = "host",
        tBA = {
            authorization: !0,
            "cache-control": !0,
            connection: !0,
            expect: !0,
            from: !0,
            "keep-alive": !0,
            "max-forwards": !0,
            pragma: !0,
            referer: !0,
            te: !0,
            trailer: !0,
            "transfer-encoding": !0,
            upgrade: !0,
            "user-agent": !0,
            "x-amzn-trace-id": !0
        },
        eBA = /^proxy-/,
        A9A = /^sec-/,
        zl9 = [/^proxy-/i, /^sec-/i],
        CC1 = "AWS4-HMAC-SHA256",
        El9 = "AWS4-ECDSA-P256-SHA256",
        B9A = "AWS4-HMAC-SHA256-PAYLOAD",
        Q9A = "UNSIGNED-PAYLOAD",
        Z9A = 50,
        Ka1 = "aws4_request",
        D9A = 604800,
        $y = Ey(),
        Ul9 = nB(),
        pp = {},
        HC1 = [],
        zC1 = CY((A, B, Q) => `${A}/${B}/${Q}/${Ka1}`, "createScope"),
        G9A = CY(async (A, B, Q, Z, D) => {
            let G = await uBA(A, B.secretAccessKey, B.accessKeyId),
                F = `${Q}:${Z}:${D}:${$y.toHex(G)}:${B.sessionToken}`;
            if (F in pp) return pp[F];
            HC1.push(F);
            while (HC1.length > Z9A) delete pp[HC1.shift()];
            let I = `AWS4${B.secretAccessKey}`;
            for (let Y of [Q, Z, D, Ka1]) I = await uBA(A, I, Y);
            return pp[F] = I
        }, "getSigningKey"),
        wl9 = CY(() => {
            HC1.length = 0, Object.keys(pp).forEach((A) => {
                delete pp[A]
            })
        }, "clearCredentialCache"),
        uBA = CY((A, B, Q) => {
            let Z = new A(B);
            return Z.update(Ul9.toUint8Array(Q)), Z.digest()
        }, "hmac"),
        Ga1 = CY(({
            headers: A
        }, B, Q) => {
            let Z = {};
            for (let D of Object.keys(A).sort()) {
                if (A[D] == null) continue;
                let G = D.toLowerCase();
                if (G in tBA || B?.has(G) || eBA.test(G) || A9A.test(G)) {
                    if (!Q || Q && !Q.has(G)) continue
                }
                Z[G] = A[D].trim().replace(/\s+/g, " ")
            }
            return Z
        }, "getCanonicalHeaders"),
        $l9 = xBA(),
        ql9 = nB(),
        EC1 = CY(async ({
            headers: A,
            body: B
        }, Q) => {
            for (let Z of Object.keys(A))
                if (Z.toLowerCase() === wC1) return A[Z];
            if (B == null) return "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
            else if (typeof B === "string" || ArrayBuffer.isView(B) || $l9.isArrayBuffer(B)) {
                let Z = new Q;
                return Z.update(ql9.toUint8Array(B)), $y.toHex(await Z.digest())
            }
            return Q9A
        }, "getPayloadHash"),
        mBA = nB(),
        Nl9 = class {
            static {
                CY(this, "HeaderFormatter")
            }
            format(A) {
                let B = [];
                for (let D of Object.keys(A)) {
                    let G = mBA.fromUtf8(D);
                    B.push(Uint8Array.from([G.byteLength]), G, this.formatHeaderValue(A[D]))
                }
                let Q = new Uint8Array(B.reduce((D, G) => D + G.byteLength, 0)),
                    Z = 0;
                for (let D of B) Q.set(D, Z), Z += D.byteLength;
                return Q
            }
            formatHeaderValue(A) {
                switch (A.type) {
                    case "boolean":
                        return Uint8Array.from([A.value ? 0 : 1]);
                    case "byte":
                        return Uint8Array.from([2, A.value]);
                    case "short":
                        let B = new DataView(new ArrayBuffer(3));
                        return B.setUint8(0, 3), B.setInt16(1, A.value, !1), new Uint8Array(B.buffer);
                    case "integer":
                        let Q = new DataView(new ArrayBuffer(5));
                        return Q.setUint8(0, 4), Q.setInt32(1, A.value, !1), new Uint8Array(Q.buffer);
                    case "long":
                        let Z = new Uint8Array(9);
                        return Z[0] = 5, Z.set(A.value.bytes, 1), Z;
                    case "binary":
                        let D = new DataView(new ArrayBuffer(3 + A.value.byteLength));
                        D.setUint8(0, 6), D.setUint16(1, A.value.byteLength, !1);
                        let G = new Uint8Array(D.buffer);
                        return G.set(A.value, 3), G;
                    case "string":
                        let F = mBA.fromUtf8(A.value),
                            I = new DataView(new ArrayBuffer(3 + F.byteLength));
                        I.setUint8(0, 7), I.setUint16(1, F.byteLength, !1);
                        let Y = new Uint8Array(I.buffer);
                        return Y.set(F, 3), Y;
                    case "timestamp":
                        let W = new Uint8Array(9);
                        return W[0] = 8, W.set(Ml9.fromNumber(A.value.valueOf()).bytes, 1), W;
                    case "uuid":
                        if (!Ll9.test(A.value)) throw new Error(`Invalid UUID received: ${A.value}`);
                        let J = new Uint8Array(17);
                        return J[0] = 9, J.set($y.fromHex(A.value.replace(/\-/g, "")), 1), J
                }
            }
        },
        Ll9 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        Ml9 = class A {
            constructor(B) {
                if (this.bytes = B, B.byteLength !== 8) throw new Error("Int64 buffers must be exactly 8 bytes")
            }
            static {
                CY(this, "Int64")
            }
            static fromNumber(B) {
                if (B > 9223372036854776000 || B < -9223372036854776000) throw new Error(`${B} is too large (or, if negative, too small) to represent as an Int64`);
                let Q = new Uint8Array(8);
                for (let Z = 7, D = Math.abs(Math.round(B)); Z > -1 && D > 0; Z--, D /= 256) Q[Z] = D;
                if (B < 0) Fa1(Q);
                return new A(Q)
            }
            valueOf() {
                let B = this.bytes.slice(0),
                    Q = B[0] & 128;
                if (Q) Fa1(B);
                return parseInt($y.toHex(B), 16) * (Q ? -1 : 1)
            }
            toString() {
                return String(this.valueOf())
            }
        };

    function Fa1(A) {
        for (let B = 0; B < 8; B++) A[B] ^= 255;
        for (let B = 7; B > -1; B--)
            if (A[B]++, A[B] !== 0) break
    }
    CY(Fa1, "negate");
    var F9A = CY((A, B) => {
            A = A.toLowerCase();
            for (let Q of Object.keys(B))
                if (A === Q.toLowerCase()) return !0;
            return !1
        }, "hasHeader"),
        I9A = VV(),
        Y9A = CY((A, B = {}) => {
            let {
                headers: Q,
                query: Z = {}
            } = I9A.HttpRequest.clone(A);
            for (let D of Object.keys(Q)) {
                let G = D.toLowerCase();
                if (G.slice(0, 6) === "x-amz-" && !B.unhoistableHeaders?.has(G) || B.hoistableHeaders?.has(G)) Z[D] = Q[D], delete Q[D]
            }
            return {
                ...A,
                headers: Q,
                query: Z
            }
        }, "moveHeadersToQuery"),
        Ia1 = CY((A) => {
            A = I9A.HttpRequest.clone(A);
            for (let B of Object.keys(A.headers))
                if (sBA.indexOf(B.toLowerCase()) > -1) delete A.headers[B];
            return A
        }, "prepareRequest"),
        dBA = C5(),
        Rl9 = nB(),
        UC1 = hBA(),
        W9A = CY(({
            query: A = {}
        }) => {
            let B = [],
                Q = {};
            for (let Z of Object.keys(A)) {
                if (Z.toLowerCase() === rBA) continue;
                let D = UC1.escapeUri(Z);
                B.push(D);
                let G = A[Z];
                if (typeof G === "string") Q[D] = `${D}=${UC1.escapeUri(G)}`;
                else if (Array.isArray(G)) Q[D] = G.slice(0).reduce((F, I) => F.concat([`${D}=${UC1.escapeUri(I)}`]), []).sort().join("&")
            }
            return B.sort().map((Z) => Q[Z]).filter((Z) => Z).join("&")
        }, "getCanonicalQuery"),
        Ol9 = CY((A) => Tl9(A).toISOString().replace(/\.\d{3}Z$/, "Z"), "iso8601"),
        Tl9 = CY((A) => {
            if (typeof A === "number") return new Date(A * 1000);
            if (typeof A === "string") {
                if (Number(A)) return new Date(Number(A) * 1000);
                return new Date(A)
            }
            return A
        }, "toDate"),
        J9A = class {
            static {
                CY(this, "SignatureV4Base")
            }
            constructor({
                applyChecksum: A,
                credentials: B,
                region: Q,
                service: Z,
                sha256: D,
                uriEscapePath: G = !0
            }) {
                this.service = Z, this.sha256 = D, this.uriEscapePath = G, this.applyChecksum = typeof A === "boolean" ? A : !0, this.regionProvider = dBA.normalizeProvider(Q), this.credentialProvider = dBA.normalizeProvider(B)
            }
            createCanonicalRequest(A, B, Q) {
                let Z = Object.keys(B).sort();
                return `${A.method}
${this.getCanonicalPath(A)}
${W9A(A)}
${Z.map((D)=>`${D}:${B[D]}`).join(`
`)}

${Z.join(";")}
${Q}`
            }
            async createStringToSign(A, B, Q, Z) {
                let D = new this.sha256;
                D.update(Rl9.toUint8Array(Q));
                let G = await D.digest();
                return `${Z}
${A}
${B}
${$y.toHex(G)}`
            }
            getCanonicalPath({
                path: A
            }) {
                if (this.uriEscapePath) {
                    let B = [];
                    for (let D of A.split("/")) {
                        if (D?.length === 0) continue;
                        if (D === ".") continue;
                        if (D === "..") B.pop();
                        else B.push(D)
                    }
                    let Q = `${A?.startsWith("/")?"/":""}${B.join("/")}${B.length>0&&A?.endsWith("/")?"/":""}`;
                    return UC1.escapeUri(Q).replace(/%2F/g, "/")
                }
                return A
            }
            validateResolvedCredentials(A) {
                if (typeof A !== "object" || typeof A.accessKeyId !== "string" || typeof A.secretAccessKey !== "string") throw new Error("Resolved credential object is not valid")
            }
            formatDate(A) {
                let B = Ol9(A).replace(/[\-:]/g, "");
                return {
                    longDate: B,
                    shortDate: B.slice(0, 8)
                }
            }
            getCanonicalHeaderList(A) {
                return Object.keys(A).sort().join(";")
            }
        },
        Pl9 = class extends J9A {
            constructor({
                applyChecksum: A,
                credentials: B,
                region: Q,
                service: Z,
                sha256: D,
                uriEscapePath: G = !0
            }) {
                super({
                    applyChecksum: A,
                    credentials: B,
                    region: Q,
                    service: Z,
                    sha256: D,
                    uriEscapePath: G
                });
                this.headerFormatter = new Nl9
            }
            static {
                CY(this, "SignatureV4")
            }
            async presign(A, B = {}) {
                let {
                    signingDate: Q = new Date,
                    expiresIn: Z = 3600,
                    unsignableHeaders: D,
                    unhoistableHeaders: G,
                    signableHeaders: F,
                    hoistableHeaders: I,
                    signingRegion: Y,
                    signingService: W
                } = B, J = await this.credentialProvider();
                this.validateResolvedCredentials(J);
                let X = Y ?? await this.regionProvider(),
                    {
                        longDate: V,
                        shortDate: K
                    } = this.formatDate(Q);
                if (Z > D9A) return Promise.reject("Signature version 4 presigned URLs must have an expiration date less than one week in the future");
                let C = zC1(K, X, W ?? this.service),
                    H = Y9A(Ia1(A), {
                        unhoistableHeaders: G,
                        hoistableHeaders: I
                    });
                if (J.sessionToken) H.query[Ja1] = J.sessionToken;
                H.query[lBA] = CC1, H.query[pBA] = `${J.accessKeyId}/${C}`, H.query[Ya1] = V, H.query[nBA] = Z.toString(10);
                let z = Ga1(H, D, F);
                return H.query[iBA] = this.getCanonicalHeaderList(z), H.query[Wa1] = await this.getSignature(V, C, this.getSigningKey(J, X, K, W), this.createCanonicalRequest(H, z, await EC1(A, this.sha256))), H
            }
            async sign(A, B) {
                if (typeof A === "string") return this.signString(A, B);
                else if (A.headers && A.payload) return this.signEvent(A, B);
                else if (A.message) return this.signMessage(A, B);
                else return this.signRequest(A, B)
            }
            async signEvent({
                headers: A,
                payload: B
            }, {
                signingDate: Q = new Date,
                priorSignature: Z,
                signingRegion: D,
                signingService: G
            }) {
                let F = D ?? await this.regionProvider(),
                    {
                        shortDate: I,
                        longDate: Y
                    } = this.formatDate(Q),
                    W = zC1(I, F, G ?? this.service),
                    J = await EC1({
                        headers: {},
                        body: B
                    }, this.sha256),
                    X = new this.sha256;
                X.update(A);
                let V = $y.toHex(await X.digest()),
                    K = [B9A, Y, W, Z, V, J].join(`
`);
                return this.signString(K, {
                    signingDate: Q,
                    signingRegion: F,
                    signingService: G
                })
            }
            async signMessage(A, {
                signingDate: B = new Date,
                signingRegion: Q,
                signingService: Z
            }) {
                return this.signEvent({
                    headers: this.headerFormatter.format(A.message.headers),
                    payload: A.message.body
                }, {
                    signingDate: B,
                    signingRegion: Q,
                    signingService: Z,
                    priorSignature: A.priorSignature
                }).then((G) => {
                    return {
                        message: A.message,
                        signature: G
                    }
                })
            }
            async signString(A, {
                signingDate: B = new Date,
                signingRegion: Q,
                signingService: Z
            } = {}) {
                let D = await this.credentialProvider();
                this.validateResolvedCredentials(D);
                let G = Q ?? await this.regionProvider(),
                    {
                        shortDate: F
                    } = this.formatDate(B),
                    I = new this.sha256(await this.getSigningKey(D, G, F, Z));
                return I.update(gBA.toUint8Array(A)), $y.toHex(await I.digest())
            }
            async signRequest(A, {
                signingDate: B = new Date,
                signableHeaders: Q,
                unsignableHeaders: Z,
                signingRegion: D,
                signingService: G
            } = {}) {
                let F = await this.credentialProvider();
                this.validateResolvedCredentials(F);
                let I = D ?? await this.regionProvider(),
                    Y = Ia1(A),
                    {
                        longDate: W,
                        shortDate: J
                    } = this.formatDate(B),
                    X = zC1(J, I, G ?? this.service);
                if (Y.headers[Va1] = W, F.sessionToken) Y.headers[oBA] = F.sessionToken;
                let V = await EC1(Y, this.sha256);
                if (!F9A(wC1, Y.headers) && this.applyChecksum) Y.headers[wC1] = V;
                let K = Ga1(Y, Z, Q),
                    C = await this.getSignature(W, X, this.getSigningKey(F, I, J, G), this.createCanonicalRequest(Y, K, V));
                return Y.headers[Xa1] = `${CC1} Credential=${F.accessKeyId}/${X}, SignedHeaders=${this.getCanonicalHeaderList(K)}, Signature=${C}`, Y
            }
            async getSignature(A, B, Q, Z) {
                let D = await this.createStringToSign(A, B, Z, CC1),
                    G = new this.sha256(await Q);
                return G.update(gBA.toUint8Array(D)), $y.toHex(await G.digest())
            }
            getSigningKey(A, B, Q, Z) {
                return G9A(this.sha256, A, Q, B, Z || this.service)
            }
        },
        Sl9 = {
            SignatureV4a: null
        }
});