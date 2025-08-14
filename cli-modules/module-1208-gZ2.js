var gZ2 = E((sE5, hZ2) => {
    var {
        defineProperty: wL1,
        getOwnPropertyDescriptor: rq4,
        getOwnPropertyNames: oq4
    } = Object, tq4 = Object.prototype.hasOwnProperty, lY = (A, B) => wL1(A, "name", {
        value: B,
        configurable: !0
    }), eq4 = (A, B) => {
        for (var Q in B) wL1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, AN4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of oq4(B))
                if (!tq4.call(A, D) && D !== Q) wL1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = rq4(B, D)) || Z.enumerable
                })
        }
        return A
    }, BN4 = (A) => AN4(wL1({}, "__esModule", {
        value: !0
    }), A), zZ2 = {};
    eq4(zZ2, {
        ALGORITHM_IDENTIFIER: () => KL1,
        ALGORITHM_IDENTIFIER_V4A: () => GN4,
        ALGORITHM_QUERY_PARAM: () => EZ2,
        ALWAYS_UNSIGNABLE_HEADERS: () => RZ2,
        AMZ_DATE_HEADER: () => X30,
        AMZ_DATE_QUERY_PARAM: () => I30,
        AUTH_HEADER: () => J30,
        CREDENTIAL_QUERY_PARAM: () => UZ2,
        DATE_HEADER: () => qZ2,
        EVENT_ALGORITHM_IDENTIFIER: () => PZ2,
        EXPIRES_QUERY_PARAM: () => $Z2,
        GENERATED_HEADERS: () => NZ2,
        HOST_HEADER: () => ZN4,
        KEY_TYPE_IDENTIFIER: () => V30,
        MAX_CACHE_SIZE: () => jZ2,
        MAX_PRESIGNED_TTL: () => yZ2,
        PROXY_HEADER_PATTERN: () => OZ2,
        REGION_SET_PARAM: () => QN4,
        SEC_HEADER_PATTERN: () => TZ2,
        SHA256_HEADER: () => UL1,
        SIGNATURE_HEADER: () => LZ2,
        SIGNATURE_QUERY_PARAM: () => Y30,
        SIGNED_HEADERS_QUERY_PARAM: () => wZ2,
        SignatureV4: () => zN4,
        SignatureV4Base: () => fZ2,
        TOKEN_HEADER: () => MZ2,
        TOKEN_QUERY_PARAM: () => W30,
        UNSIGNABLE_PATTERNS: () => DN4,
        UNSIGNED_PAYLOAD: () => SZ2,
        clearCredentialCache: () => IN4,
        createScope: () => HL1,
        getCanonicalHeaders: () => D30,
        getCanonicalQuery: () => bZ2,
        getPayloadHash: () => zL1,
        getSigningKey: () => kZ2,
        hasHeader: () => _Z2,
        moveHeadersToQuery: () => vZ2,
        prepareRequest: () => F30,
        signatureV4aContainer: () => EN4
    });
    hZ2.exports = BN4(zZ2);
    var VZ2 = nB(),
        EZ2 = "X-Amz-Algorithm",
        UZ2 = "X-Amz-Credential",
        I30 = "X-Amz-Date",
        wZ2 = "X-Amz-SignedHeaders",
        $Z2 = "X-Amz-Expires",
        Y30 = "X-Amz-Signature",
        W30 = "X-Amz-Security-Token",
        QN4 = "X-Amz-Region-Set",
        J30 = "authorization",
        X30 = I30.toLowerCase(),
        qZ2 = "date",
        NZ2 = [J30, X30, qZ2],
        LZ2 = Y30.toLowerCase(),
        UL1 = "x-amz-content-sha256",
        MZ2 = W30.toLowerCase(),
        ZN4 = "host",
        RZ2 = {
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
        OZ2 = /^proxy-/,
        TZ2 = /^sec-/,
        DN4 = [/^proxy-/i, /^sec-/i],
        KL1 = "AWS4-HMAC-SHA256",
        GN4 = "AWS4-ECDSA-P256-SHA256",
        PZ2 = "AWS4-HMAC-SHA256-PAYLOAD",
        SZ2 = "UNSIGNED-PAYLOAD",
        jZ2 = 50,
        V30 = "aws4_request",
        yZ2 = 604800,
        z_ = Ey(),
        FN4 = nB(),
        Tr = {},
        CL1 = [],
        HL1 = lY((A, B, Q) => `${A}/${B}/${Q}/${V30}`, "createScope"),
        kZ2 = lY(async (A, B, Q, Z, D) => {
            let G = await KZ2(A, B.secretAccessKey, B.accessKeyId),
                F = `${Q}:${Z}:${D}:${z_.toHex(G)}:${B.sessionToken}`;
            if (F in Tr) return Tr[F];
            CL1.push(F);
            while (CL1.length > jZ2) delete Tr[CL1.shift()];
            let I = `AWS4${B.secretAccessKey}`;
            for (let Y of [Q, Z, D, V30]) I = await KZ2(A, I, Y);
            return Tr[F] = I
        }, "getSigningKey"),
        IN4 = lY(() => {
            CL1.length = 0, Object.keys(Tr).forEach((A) => {
                delete Tr[A]
            })
        }, "clearCredentialCache"),
        KZ2 = lY((A, B, Q) => {
            let Z = new A(B);
            return Z.update(FN4.toUint8Array(Q)), Z.digest()
        }, "hmac"),
        D30 = lY(({
            headers: A
        }, B, Q) => {
            let Z = {};
            for (let D of Object.keys(A).sort()) {
                if (A[D] == null) continue;
                let G = D.toLowerCase();
                if (G in RZ2 || B?.has(G) || OZ2.test(G) || TZ2.test(G)) {
                    if (!Q || Q && !Q.has(G)) continue
                }
                Z[G] = A[D].trim().replace(/\s+/g, " ")
            }
            return Z
        }, "getCanonicalHeaders"),
        YN4 = IZ2(),
        WN4 = nB(),
        zL1 = lY(async ({
            headers: A,
            body: B
        }, Q) => {
            for (let Z of Object.keys(A))
                if (Z.toLowerCase() === UL1) return A[Z];
            if (B == null) return "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
            else if (typeof B === "string" || ArrayBuffer.isView(B) || YN4.isArrayBuffer(B)) {
                let Z = new Q;
                return Z.update(WN4.toUint8Array(B)), z_.toHex(await Z.digest())
            }
            return SZ2
        }, "getPayloadHash"),
        CZ2 = nB(),
        JN4 = class {
            static {
                lY(this, "HeaderFormatter")
            }
            format(A) {
                let B = [];
                for (let D of Object.keys(A)) {
                    let G = CZ2.fromUtf8(D);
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
                        let F = CZ2.fromUtf8(A.value),
                            I = new DataView(new ArrayBuffer(3 + F.byteLength));
                        I.setUint8(0, 7), I.setUint16(1, F.byteLength, !1);
                        let Y = new Uint8Array(I.buffer);
                        return Y.set(F, 3), Y;
                    case "timestamp":
                        let W = new Uint8Array(9);
                        return W[0] = 8, W.set(VN4.fromNumber(A.value.valueOf()).bytes, 1), W;
                    case "uuid":
                        if (!XN4.test(A.value)) throw new Error(`Invalid UUID received: ${A.value}`);
                        let J = new Uint8Array(17);
                        return J[0] = 9, J.set(z_.fromHex(A.value.replace(/\-/g, "")), 1), J
                }
            }
        },
        XN4 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        VN4 = class A {
            constructor(B) {
                if (this.bytes = B, B.byteLength !== 8) throw new Error("Int64 buffers must be exactly 8 bytes")
            }
            static {
                lY(this, "Int64")
            }
            static fromNumber(B) {
                if (B > 9223372036854776000 || B < -9223372036854776000) throw new Error(`${B} is too large (or, if negative, too small) to represent as an Int64`);
                let Q = new Uint8Array(8);
                for (let Z = 7, D = Math.abs(Math.round(B)); Z > -1 && D > 0; Z--, D /= 256) Q[Z] = D;
                if (B < 0) G30(Q);
                return new A(Q)
            }
            valueOf() {
                let B = this.bytes.slice(0),
                    Q = B[0] & 128;
                if (Q) G30(B);
                return parseInt(z_.toHex(B), 16) * (Q ? -1 : 1)
            }
            toString() {
                return String(this.valueOf())
            }
        };

    function G30(A) {
        for (let B = 0; B < 8; B++) A[B] ^= 255;
        for (let B = 7; B > -1; B--)
            if (A[B]++, A[B] !== 0) break
    }
    lY(G30, "negate");
    var _Z2 = lY((A, B) => {
            A = A.toLowerCase();
            for (let Q of Object.keys(B))
                if (A === Q.toLowerCase()) return !0;
            return !1
        }, "hasHeader"),
        xZ2 = xV(),
        vZ2 = lY((A, B = {}) => {
            let {
                headers: Q,
                query: Z = {}
            } = xZ2.HttpRequest.clone(A);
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
        F30 = lY((A) => {
            A = xZ2.HttpRequest.clone(A);
            for (let B of Object.keys(A.headers))
                if (NZ2.indexOf(B.toLowerCase()) > -1) delete A.headers[B];
            return A
        }, "prepareRequest"),
        HZ2 = C5(),
        KN4 = nB(),
        EL1 = XZ2(),
        bZ2 = lY(({
            query: A = {}
        }) => {
            let B = [],
                Q = {};
            for (let Z of Object.keys(A)) {
                if (Z.toLowerCase() === LZ2) continue;
                let D = EL1.escapeUri(Z);
                B.push(D);
                let G = A[Z];
                if (typeof G === "string") Q[D] = `${D}=${EL1.escapeUri(G)}`;
                else if (Array.isArray(G)) Q[D] = G.slice(0).reduce((F, I) => F.concat([`${D}=${EL1.escapeUri(I)}`]), []).sort().join("&")
            }
            return B.sort().map((Z) => Q[Z]).filter((Z) => Z).join("&")
        }, "getCanonicalQuery"),
        CN4 = lY((A) => HN4(A).toISOString().replace(/\.\d{3}Z$/, "Z"), "iso8601"),
        HN4 = lY((A) => {
            if (typeof A === "number") return new Date(A * 1000);
            if (typeof A === "string") {
                if (Number(A)) return new Date(Number(A) * 1000);
                return new Date(A)
            }
            return A
        }, "toDate"),
        fZ2 = class {
            static {
                lY(this, "SignatureV4Base")
            }
            constructor({
                applyChecksum: A,
                credentials: B,
                region: Q,
                service: Z,
                sha256: D,
                uriEscapePath: G = !0
            }) {
                this.service = Z, this.sha256 = D, this.uriEscapePath = G, this.applyChecksum = typeof A === "boolean" ? A : !0, this.regionProvider = HZ2.normalizeProvider(Q), this.credentialProvider = HZ2.normalizeProvider(B)
            }
            createCanonicalRequest(A, B, Q) {
                let Z = Object.keys(B).sort();
                return `${A.method}
${this.getCanonicalPath(A)}
${bZ2(A)}
${Z.map((D)=>`${D}:${B[D]}`).join(`
`)}

${Z.join(";")}
${Q}`
            }
            async createStringToSign(A, B, Q, Z) {
                let D = new this.sha256;
                D.update(KN4.toUint8Array(Q));
                let G = await D.digest();
                return `${Z}
${A}
${B}
${z_.toHex(G)}`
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
                    return EL1.escapeUri(Q).replace(/%2F/g, "/")
                }
                return A
            }
            validateResolvedCredentials(A) {
                if (typeof A !== "object" || typeof A.accessKeyId !== "string" || typeof A.secretAccessKey !== "string") throw new Error("Resolved credential object is not valid")
            }
            formatDate(A) {
                let B = CN4(A).replace(/[\-:]/g, "");
                return {
                    longDate: B,
                    shortDate: B.slice(0, 8)
                }
            }
            getCanonicalHeaderList(A) {
                return Object.keys(A).sort().join(";")
            }
        },
        zN4 = class extends fZ2 {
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
                this.headerFormatter = new JN4
            }
            static {
                lY(this, "SignatureV4")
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
                if (Z > yZ2) return Promise.reject("Signature version 4 presigned URLs must have an expiration date less than one week in the future");
                let C = HL1(K, X, W ?? this.service),
                    H = vZ2(F30(A), {
                        unhoistableHeaders: G,
                        hoistableHeaders: I
                    });
                if (J.sessionToken) H.query[W30] = J.sessionToken;
                H.query[EZ2] = KL1, H.query[UZ2] = `${J.accessKeyId}/${C}`, H.query[I30] = V, H.query[$Z2] = Z.toString(10);
                let z = D30(H, D, F);
                return H.query[wZ2] = this.getCanonicalHeaderList(z), H.query[Y30] = await this.getSignature(V, C, this.getSigningKey(J, X, K, W), this.createCanonicalRequest(H, z, await zL1(A, this.sha256))), H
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
                    W = HL1(I, F, G ?? this.service),
                    J = await zL1({
                        headers: {},
                        body: B
                    }, this.sha256),
                    X = new this.sha256;
                X.update(A);
                let V = z_.toHex(await X.digest()),
                    K = [PZ2, Y, W, Z, V, J].join(`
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
                return I.update(VZ2.toUint8Array(A)), z_.toHex(await I.digest())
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
                    Y = F30(A),
                    {
                        longDate: W,
                        shortDate: J
                    } = this.formatDate(B),
                    X = HL1(J, I, G ?? this.service);
                if (Y.headers[X30] = W, F.sessionToken) Y.headers[MZ2] = F.sessionToken;
                let V = await zL1(Y, this.sha256);
                if (!_Z2(UL1, Y.headers) && this.applyChecksum) Y.headers[UL1] = V;
                let K = D30(Y, Z, Q),
                    C = await this.getSignature(W, X, this.getSigningKey(F, I, J, G), this.createCanonicalRequest(Y, K, V));
                return Y.headers[J30] = `${KL1} Credential=${F.accessKeyId}/${X}, SignedHeaders=${this.getCanonicalHeaderList(K)}, Signature=${C}`, Y
            }
            async getSignature(A, B, Q, Z) {
                let D = await this.createStringToSign(A, B, Z, KL1),
                    G = new this.sha256(await Q);
                return G.update(VZ2.toUint8Array(D)), z_.toHex(await G.digest())
            }
            getSigningKey(A, B, Q, Z) {
                return kZ2(this.sha256, A, Q, B, Z || this.service)
            }
        },
        EN4 = {
            SignatureV4a: null
        }
});