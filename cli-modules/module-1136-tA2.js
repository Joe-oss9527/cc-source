var tA2 = E((kH5, oA2) => {
    var {
        defineProperty: CN1,
        getOwnPropertyDescriptor: wY4,
        getOwnPropertyNames: $Y4
    } = Object, qY4 = Object.prototype.hasOwnProperty, hY = (A, B) => CN1(A, "name", {
        value: B,
        configurable: !0
    }), NY4 = (A, B) => {
        for (var Q in B) CN1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, LY4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of $Y4(B))
                if (!qY4.call(A, D) && D !== Q) CN1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = wY4(B, D)) || Z.enumerable
                })
        }
        return A
    }, MY4 = (A) => LY4(CN1({}, "__esModule", {
        value: !0
    }), A), SA2 = {};
    NY4(SA2, {
        ALGORITHM_IDENTIFIER: () => YN1,
        ALGORITHM_IDENTIFIER_V4A: () => PY4,
        ALGORITHM_QUERY_PARAM: () => jA2,
        ALWAYS_UNSIGNABLE_HEADERS: () => hA2,
        AMZ_DATE_HEADER: () => V60,
        AMZ_DATE_QUERY_PARAM: () => Y60,
        AUTH_HEADER: () => X60,
        CREDENTIAL_QUERY_PARAM: () => yA2,
        DATE_HEADER: () => xA2,
        EVENT_ALGORITHM_IDENTIFIER: () => mA2,
        EXPIRES_QUERY_PARAM: () => _A2,
        GENERATED_HEADERS: () => vA2,
        HOST_HEADER: () => OY4,
        KEY_TYPE_IDENTIFIER: () => K60,
        MAX_CACHE_SIZE: () => cA2,
        MAX_PRESIGNED_TTL: () => lA2,
        PROXY_HEADER_PATTERN: () => gA2,
        REGION_SET_PARAM: () => RY4,
        SEC_HEADER_PATTERN: () => uA2,
        SHA256_HEADER: () => KN1,
        SIGNATURE_HEADER: () => bA2,
        SIGNATURE_QUERY_PARAM: () => W60,
        SIGNED_HEADERS_QUERY_PARAM: () => kA2,
        SignatureV4: () => gY4,
        SignatureV4Base: () => rA2,
        TOKEN_HEADER: () => fA2,
        TOKEN_QUERY_PARAM: () => J60,
        UNSIGNABLE_PATTERNS: () => TY4,
        UNSIGNED_PAYLOAD: () => dA2,
        clearCredentialCache: () => jY4,
        createScope: () => JN1,
        getCanonicalHeaders: () => G60,
        getCanonicalQuery: () => sA2,
        getPayloadHash: () => XN1,
        getSigningKey: () => pA2,
        hasHeader: () => iA2,
        moveHeadersToQuery: () => aA2,
        prepareRequest: () => I60,
        signatureV4aContainer: () => uY4
    });
    oA2.exports = MY4(SA2);
    var RA2 = nB(),
        jA2 = "X-Amz-Algorithm",
        yA2 = "X-Amz-Credential",
        Y60 = "X-Amz-Date",
        kA2 = "X-Amz-SignedHeaders",
        _A2 = "X-Amz-Expires",
        W60 = "X-Amz-Signature",
        J60 = "X-Amz-Security-Token",
        RY4 = "X-Amz-Region-Set",
        X60 = "authorization",
        V60 = Y60.toLowerCase(),
        xA2 = "date",
        vA2 = [X60, V60, xA2],
        bA2 = W60.toLowerCase(),
        KN1 = "x-amz-content-sha256",
        fA2 = J60.toLowerCase(),
        OY4 = "host",
        hA2 = {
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
        gA2 = /^proxy-/,
        uA2 = /^sec-/,
        TY4 = [/^proxy-/i, /^sec-/i],
        YN1 = "AWS4-HMAC-SHA256",
        PY4 = "AWS4-ECDSA-P256-SHA256",
        mA2 = "AWS4-HMAC-SHA256-PAYLOAD",
        dA2 = "UNSIGNED-PAYLOAD",
        cA2 = 50,
        K60 = "aws4_request",
        lA2 = 604800,
        G_ = Ey(),
        SY4 = nB(),
        ps = {},
        WN1 = [],
        JN1 = hY((A, B, Q) => `${A}/${B}/${Q}/${K60}`, "createScope"),
        pA2 = hY(async (A, B, Q, Z, D) => {
            let G = await OA2(A, B.secretAccessKey, B.accessKeyId),
                F = `${Q}:${Z}:${D}:${G_.toHex(G)}:${B.sessionToken}`;
            if (F in ps) return ps[F];
            WN1.push(F);
            while (WN1.length > cA2) delete ps[WN1.shift()];
            let I = `AWS4${B.secretAccessKey}`;
            for (let Y of [Q, Z, D, K60]) I = await OA2(A, I, Y);
            return ps[F] = I
        }, "getSigningKey"),
        jY4 = hY(() => {
            WN1.length = 0, Object.keys(ps).forEach((A) => {
                delete ps[A]
            })
        }, "clearCredentialCache"),
        OA2 = hY((A, B, Q) => {
            let Z = new A(B);
            return Z.update(SY4.toUint8Array(Q)), Z.digest()
        }, "hmac"),
        G60 = hY(({
            headers: A
        }, B, Q) => {
            let Z = {};
            for (let D of Object.keys(A).sort()) {
                if (A[D] == null) continue;
                let G = D.toLowerCase();
                if (G in hA2 || B?.has(G) || gA2.test(G) || uA2.test(G)) {
                    if (!Q || Q && !Q.has(G)) continue
                }
                Z[G] = A[D].trim().replace(/\s+/g, " ")
            }
            return Z
        }, "getCanonicalHeaders"),
        yY4 = $A2(),
        kY4 = nB(),
        XN1 = hY(async ({
            headers: A,
            body: B
        }, Q) => {
            for (let Z of Object.keys(A))
                if (Z.toLowerCase() === KN1) return A[Z];
            if (B == null) return "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
            else if (typeof B === "string" || ArrayBuffer.isView(B) || yY4.isArrayBuffer(B)) {
                let Z = new Q;
                return Z.update(kY4.toUint8Array(B)), G_.toHex(await Z.digest())
            }
            return dA2
        }, "getPayloadHash"),
        TA2 = nB(),
        _Y4 = class {
            static {
                hY(this, "HeaderFormatter")
            }
            format(A) {
                let B = [];
                for (let D of Object.keys(A)) {
                    let G = TA2.fromUtf8(D);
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
                        let F = TA2.fromUtf8(A.value),
                            I = new DataView(new ArrayBuffer(3 + F.byteLength));
                        I.setUint8(0, 7), I.setUint16(1, F.byteLength, !1);
                        let Y = new Uint8Array(I.buffer);
                        return Y.set(F, 3), Y;
                    case "timestamp":
                        let W = new Uint8Array(9);
                        return W[0] = 8, W.set(vY4.fromNumber(A.value.valueOf()).bytes, 1), W;
                    case "uuid":
                        if (!xY4.test(A.value)) throw new Error(`Invalid UUID received: ${A.value}`);
                        let J = new Uint8Array(17);
                        return J[0] = 9, J.set(G_.fromHex(A.value.replace(/\-/g, "")), 1), J
                }
            }
        },
        xY4 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        vY4 = class A {
            constructor(B) {
                if (this.bytes = B, B.byteLength !== 8) throw new Error("Int64 buffers must be exactly 8 bytes")
            }
            static {
                hY(this, "Int64")
            }
            static fromNumber(B) {
                if (B > 9223372036854776000 || B < -9223372036854776000) throw new Error(`${B} is too large (or, if negative, too small) to represent as an Int64`);
                let Q = new Uint8Array(8);
                for (let Z = 7, D = Math.abs(Math.round(B)); Z > -1 && D > 0; Z--, D /= 256) Q[Z] = D;
                if (B < 0) F60(Q);
                return new A(Q)
            }
            valueOf() {
                let B = this.bytes.slice(0),
                    Q = B[0] & 128;
                if (Q) F60(B);
                return parseInt(G_.toHex(B), 16) * (Q ? -1 : 1)
            }
            toString() {
                return String(this.valueOf())
            }
        };

    function F60(A) {
        for (let B = 0; B < 8; B++) A[B] ^= 255;
        for (let B = 7; B > -1; B--)
            if (A[B]++, A[B] !== 0) break
    }
    hY(F60, "negate");
    var iA2 = hY((A, B) => {
            A = A.toLowerCase();
            for (let Q of Object.keys(B))
                if (A === Q.toLowerCase()) return !0;
            return !1
        }, "hasHeader"),
        nA2 = tJ(),
        aA2 = hY((A, B = {}) => {
            let {
                headers: Q,
                query: Z = {}
            } = nA2.HttpRequest.clone(A);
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
        I60 = hY((A) => {
            A = nA2.HttpRequest.clone(A);
            for (let B of Object.keys(A.headers))
                if (vA2.indexOf(B.toLowerCase()) > -1) delete A.headers[B];
            return A
        }, "prepareRequest"),
        PA2 = C5(),
        bY4 = nB(),
        VN1 = MA2(),
        sA2 = hY(({
            query: A = {}
        }) => {
            let B = [],
                Q = {};
            for (let Z of Object.keys(A)) {
                if (Z.toLowerCase() === bA2) continue;
                let D = VN1.escapeUri(Z);
                B.push(D);
                let G = A[Z];
                if (typeof G === "string") Q[D] = `${D}=${VN1.escapeUri(G)}`;
                else if (Array.isArray(G)) Q[D] = G.slice(0).reduce((F, I) => F.concat([`${D}=${VN1.escapeUri(I)}`]), []).sort().join("&")
            }
            return B.sort().map((Z) => Q[Z]).filter((Z) => Z).join("&")
        }, "getCanonicalQuery"),
        fY4 = hY((A) => hY4(A).toISOString().replace(/\.\d{3}Z$/, "Z"), "iso8601"),
        hY4 = hY((A) => {
            if (typeof A === "number") return new Date(A * 1000);
            if (typeof A === "string") {
                if (Number(A)) return new Date(Number(A) * 1000);
                return new Date(A)
            }
            return A
        }, "toDate"),
        rA2 = class {
            static {
                hY(this, "SignatureV4Base")
            }
            constructor({
                applyChecksum: A,
                credentials: B,
                region: Q,
                service: Z,
                sha256: D,
                uriEscapePath: G = !0
            }) {
                this.service = Z, this.sha256 = D, this.uriEscapePath = G, this.applyChecksum = typeof A === "boolean" ? A : !0, this.regionProvider = PA2.normalizeProvider(Q), this.credentialProvider = PA2.normalizeProvider(B)
            }
            createCanonicalRequest(A, B, Q) {
                let Z = Object.keys(B).sort();
                return `${A.method}
${this.getCanonicalPath(A)}
${sA2(A)}
${Z.map((D)=>`${D}:${B[D]}`).join(`
`)}

${Z.join(";")}
${Q}`
            }
            async createStringToSign(A, B, Q, Z) {
                let D = new this.sha256;
                D.update(bY4.toUint8Array(Q));
                let G = await D.digest();
                return `${Z}
${A}
${B}
${G_.toHex(G)}`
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
                    return VN1.escapeUri(Q).replace(/%2F/g, "/")
                }
                return A
            }
            validateResolvedCredentials(A) {
                if (typeof A !== "object" || typeof A.accessKeyId !== "string" || typeof A.secretAccessKey !== "string") throw new Error("Resolved credential object is not valid")
            }
            formatDate(A) {
                let B = fY4(A).replace(/[\-:]/g, "");
                return {
                    longDate: B,
                    shortDate: B.slice(0, 8)
                }
            }
            getCanonicalHeaderList(A) {
                return Object.keys(A).sort().join(";")
            }
        },
        gY4 = class extends rA2 {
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
                this.headerFormatter = new _Y4
            }
            static {
                hY(this, "SignatureV4")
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
                if (Z > lA2) return Promise.reject("Signature version 4 presigned URLs must have an expiration date less than one week in the future");
                let C = JN1(K, X, W ?? this.service),
                    H = aA2(I60(A), {
                        unhoistableHeaders: G,
                        hoistableHeaders: I
                    });
                if (J.sessionToken) H.query[J60] = J.sessionToken;
                H.query[jA2] = YN1, H.query[yA2] = `${J.accessKeyId}/${C}`, H.query[Y60] = V, H.query[_A2] = Z.toString(10);
                let z = G60(H, D, F);
                return H.query[kA2] = this.getCanonicalHeaderList(z), H.query[W60] = await this.getSignature(V, C, this.getSigningKey(J, X, K, W), this.createCanonicalRequest(H, z, await XN1(A, this.sha256))), H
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
                    W = JN1(I, F, G ?? this.service),
                    J = await XN1({
                        headers: {},
                        body: B
                    }, this.sha256),
                    X = new this.sha256;
                X.update(A);
                let V = G_.toHex(await X.digest()),
                    K = [mA2, Y, W, Z, V, J].join(`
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
                return I.update(RA2.toUint8Array(A)), G_.toHex(await I.digest())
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
                    Y = I60(A),
                    {
                        longDate: W,
                        shortDate: J
                    } = this.formatDate(B),
                    X = JN1(J, I, G ?? this.service);
                if (Y.headers[V60] = W, F.sessionToken) Y.headers[fA2] = F.sessionToken;
                let V = await XN1(Y, this.sha256);
                if (!iA2(KN1, Y.headers) && this.applyChecksum) Y.headers[KN1] = V;
                let K = G60(Y, Z, Q),
                    C = await this.getSignature(W, X, this.getSigningKey(F, I, J, G), this.createCanonicalRequest(Y, K, V));
                return Y.headers[X60] = `${YN1} Credential=${F.accessKeyId}/${X}, SignedHeaders=${this.getCanonicalHeaderList(K)}, Signature=${C}`, Y
            }
            async getSignature(A, B, Q, Z) {
                let D = await this.createStringToSign(A, B, Z, YN1),
                    G = new this.sha256(await Q);
                return G.update(RA2.toUint8Array(D)), G_.toHex(await G.digest())
            }
            getSigningKey(A, B, Q, Z) {
                return pA2(this.sha256, A, Q, B, Z || this.service)
            }
        },
        uY4 = {
            SignatureV4a: null
        }
});