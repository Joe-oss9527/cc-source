var YC2 = E((h$5, IC2) => {
    var {
        defineProperty: SM1,
        getOwnPropertyDescriptor: jb4,
        getOwnPropertyNames: yb4
    } = Object, kb4 = Object.prototype.hasOwnProperty, nY = (A, B) => SM1(A, "name", {
        value: B,
        configurable: !0
    }), _b4 = (A, B) => {
        for (var Q in B) SM1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, xb4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of yb4(B))
                if (!kb4.call(A, D) && D !== Q) SM1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = jb4(B, D)) || Z.enumerable
                })
        }
        return A
    }, vb4 = (A) => xb4(SM1({}, "__esModule", {
        value: !0
    }), A), gK2 = {};
    _b4(gK2, {
        ALGORITHM_IDENTIFIER: () => LM1,
        ALGORITHM_IDENTIFIER_V4A: () => gb4,
        ALGORITHM_QUERY_PARAM: () => uK2,
        ALWAYS_UNSIGNABLE_HEADERS: () => aK2,
        AMZ_DATE_HEADER: () => hZ0,
        AMZ_DATE_QUERY_PARAM: () => xZ0,
        AUTH_HEADER: () => fZ0,
        CREDENTIAL_QUERY_PARAM: () => mK2,
        DATE_HEADER: () => lK2,
        EVENT_ALGORITHM_IDENTIFIER: () => oK2,
        EXPIRES_QUERY_PARAM: () => cK2,
        GENERATED_HEADERS: () => pK2,
        HOST_HEADER: () => fb4,
        KEY_TYPE_IDENTIFIER: () => gZ0,
        MAX_CACHE_SIZE: () => eK2,
        MAX_PRESIGNED_TTL: () => AC2,
        PROXY_HEADER_PATTERN: () => sK2,
        REGION_SET_PARAM: () => bb4,
        SEC_HEADER_PATTERN: () => rK2,
        SHA256_HEADER: () => PM1,
        SIGNATURE_HEADER: () => iK2,
        SIGNATURE_QUERY_PARAM: () => vZ0,
        SIGNED_HEADERS_QUERY_PARAM: () => dK2,
        SignatureV4: () => rb4,
        SignatureV4Base: () => FC2,
        TOKEN_HEADER: () => nK2,
        TOKEN_QUERY_PARAM: () => bZ0,
        UNSIGNABLE_PATTERNS: () => hb4,
        UNSIGNED_PAYLOAD: () => tK2,
        clearCredentialCache: () => mb4,
        createScope: () => RM1,
        getCanonicalHeaders: () => yZ0,
        getCanonicalQuery: () => GC2,
        getPayloadHash: () => OM1,
        getSigningKey: () => BC2,
        hasHeader: () => QC2,
        moveHeadersToQuery: () => DC2,
        prepareRequest: () => _Z0,
        signatureV4aContainer: () => ob4
    });
    IC2.exports = vb4(gK2);
    var vK2 = nB(),
        uK2 = "X-Amz-Algorithm",
        mK2 = "X-Amz-Credential",
        xZ0 = "X-Amz-Date",
        dK2 = "X-Amz-SignedHeaders",
        cK2 = "X-Amz-Expires",
        vZ0 = "X-Amz-Signature",
        bZ0 = "X-Amz-Security-Token",
        bb4 = "X-Amz-Region-Set",
        fZ0 = "authorization",
        hZ0 = xZ0.toLowerCase(),
        lK2 = "date",
        pK2 = [fZ0, hZ0, lK2],
        iK2 = vZ0.toLowerCase(),
        PM1 = "x-amz-content-sha256",
        nK2 = bZ0.toLowerCase(),
        fb4 = "host",
        aK2 = {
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
        sK2 = /^proxy-/,
        rK2 = /^sec-/,
        hb4 = [/^proxy-/i, /^sec-/i],
        LM1 = "AWS4-HMAC-SHA256",
        gb4 = "AWS4-ECDSA-P256-SHA256",
        oK2 = "AWS4-HMAC-SHA256-PAYLOAD",
        tK2 = "UNSIGNED-PAYLOAD",
        eK2 = 50,
        gZ0 = "aws4_request",
        AC2 = 604800,
        R_ = Ey(),
        ub4 = nB(),
        er = {},
        MM1 = [],
        RM1 = nY((A, B, Q) => `${A}/${B}/${Q}/${gZ0}`, "createScope"),
        BC2 = nY(async (A, B, Q, Z, D) => {
            let G = await bK2(A, B.secretAccessKey, B.accessKeyId),
                F = `${Q}:${Z}:${D}:${R_.toHex(G)}:${B.sessionToken}`;
            if (F in er) return er[F];
            MM1.push(F);
            while (MM1.length > eK2) delete er[MM1.shift()];
            let I = `AWS4${B.secretAccessKey}`;
            for (let Y of [Q, Z, D, gZ0]) I = await bK2(A, I, Y);
            return er[F] = I
        }, "getSigningKey"),
        mb4 = nY(() => {
            MM1.length = 0, Object.keys(er).forEach((A) => {
                delete er[A]
            })
        }, "clearCredentialCache"),
        bK2 = nY((A, B, Q) => {
            let Z = new A(B);
            return Z.update(ub4.toUint8Array(Q)), Z.digest()
        }, "hmac"),
        yZ0 = nY(({
            headers: A
        }, B, Q) => {
            let Z = {};
            for (let D of Object.keys(A).sort()) {
                if (A[D] == null) continue;
                let G = D.toLowerCase();
                if (G in aK2 || B?.has(G) || sK2.test(G) || rK2.test(G)) {
                    if (!Q || Q && !Q.has(G)) continue
                }
                Z[G] = A[D].trim().replace(/\s+/g, " ")
            }
            return Z
        }, "getCanonicalHeaders"),
        db4 = jK2(),
        cb4 = nB(),
        OM1 = nY(async ({
            headers: A,
            body: B
        }, Q) => {
            for (let Z of Object.keys(A))
                if (Z.toLowerCase() === PM1) return A[Z];
            if (B == null) return "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
            else if (typeof B === "string" || ArrayBuffer.isView(B) || db4.isArrayBuffer(B)) {
                let Z = new Q;
                return Z.update(cb4.toUint8Array(B)), R_.toHex(await Z.digest())
            }
            return tK2
        }, "getPayloadHash"),
        fK2 = nB(),
        lb4 = class {
            static {
                nY(this, "HeaderFormatter")
            }
            format(A) {
                let B = [];
                for (let D of Object.keys(A)) {
                    let G = fK2.fromUtf8(D);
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
                        let F = fK2.fromUtf8(A.value),
                            I = new DataView(new ArrayBuffer(3 + F.byteLength));
                        I.setUint8(0, 7), I.setUint16(1, F.byteLength, !1);
                        let Y = new Uint8Array(I.buffer);
                        return Y.set(F, 3), Y;
                    case "timestamp":
                        let W = new Uint8Array(9);
                        return W[0] = 8, W.set(ib4.fromNumber(A.value.valueOf()).bytes, 1), W;
                    case "uuid":
                        if (!pb4.test(A.value)) throw new Error(`Invalid UUID received: ${A.value}`);
                        let J = new Uint8Array(17);
                        return J[0] = 9, J.set(R_.fromHex(A.value.replace(/\-/g, "")), 1), J
                }
            }
        },
        pb4 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        ib4 = class A {
            constructor(B) {
                if (this.bytes = B, B.byteLength !== 8) throw new Error("Int64 buffers must be exactly 8 bytes")
            }
            static {
                nY(this, "Int64")
            }
            static fromNumber(B) {
                if (B > 9223372036854776000 || B < -9223372036854776000) throw new Error(`${B} is too large (or, if negative, too small) to represent as an Int64`);
                let Q = new Uint8Array(8);
                for (let Z = 7, D = Math.abs(Math.round(B)); Z > -1 && D > 0; Z--, D /= 256) Q[Z] = D;
                if (B < 0) kZ0(Q);
                return new A(Q)
            }
            valueOf() {
                let B = this.bytes.slice(0),
                    Q = B[0] & 128;
                if (Q) kZ0(B);
                return parseInt(R_.toHex(B), 16) * (Q ? -1 : 1)
            }
            toString() {
                return String(this.valueOf())
            }
        };

    function kZ0(A) {
        for (let B = 0; B < 8; B++) A[B] ^= 255;
        for (let B = 7; B > -1; B--)
            if (A[B]++, A[B] !== 0) break
    }
    nY(kZ0, "negate");
    var QC2 = nY((A, B) => {
            A = A.toLowerCase();
            for (let Q of Object.keys(B))
                if (A === Q.toLowerCase()) return !0;
            return !1
        }, "hasHeader"),
        ZC2 = TC(),
        DC2 = nY((A, B = {}) => {
            let {
                headers: Q,
                query: Z = {}
            } = ZC2.HttpRequest.clone(A);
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
        _Z0 = nY((A) => {
            A = ZC2.HttpRequest.clone(A);
            for (let B of Object.keys(A.headers))
                if (pK2.indexOf(B.toLowerCase()) > -1) delete A.headers[B];
            return A
        }, "prepareRequest"),
        hK2 = C5(),
        nb4 = nB(),
        TM1 = xK2(),
        GC2 = nY(({
            query: A = {}
        }) => {
            let B = [],
                Q = {};
            for (let Z of Object.keys(A)) {
                if (Z.toLowerCase() === iK2) continue;
                let D = TM1.escapeUri(Z);
                B.push(D);
                let G = A[Z];
                if (typeof G === "string") Q[D] = `${D}=${TM1.escapeUri(G)}`;
                else if (Array.isArray(G)) Q[D] = G.slice(0).reduce((F, I) => F.concat([`${D}=${TM1.escapeUri(I)}`]), []).sort().join("&")
            }
            return B.sort().map((Z) => Q[Z]).filter((Z) => Z).join("&")
        }, "getCanonicalQuery"),
        ab4 = nY((A) => sb4(A).toISOString().replace(/\.\d{3}Z$/, "Z"), "iso8601"),
        sb4 = nY((A) => {
            if (typeof A === "number") return new Date(A * 1000);
            if (typeof A === "string") {
                if (Number(A)) return new Date(Number(A) * 1000);
                return new Date(A)
            }
            return A
        }, "toDate"),
        FC2 = class {
            static {
                nY(this, "SignatureV4Base")
            }
            constructor({
                applyChecksum: A,
                credentials: B,
                region: Q,
                service: Z,
                sha256: D,
                uriEscapePath: G = !0
            }) {
                this.service = Z, this.sha256 = D, this.uriEscapePath = G, this.applyChecksum = typeof A === "boolean" ? A : !0, this.regionProvider = hK2.normalizeProvider(Q), this.credentialProvider = hK2.normalizeProvider(B)
            }
            createCanonicalRequest(A, B, Q) {
                let Z = Object.keys(B).sort();
                return `${A.method}
${this.getCanonicalPath(A)}
${GC2(A)}
${Z.map((D)=>`${D}:${B[D]}`).join(`
`)}

${Z.join(";")}
${Q}`
            }
            async createStringToSign(A, B, Q, Z) {
                let D = new this.sha256;
                D.update(nb4.toUint8Array(Q));
                let G = await D.digest();
                return `${Z}
${A}
${B}
${R_.toHex(G)}`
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
                    return TM1.escapeUri(Q).replace(/%2F/g, "/")
                }
                return A
            }
            validateResolvedCredentials(A) {
                if (typeof A !== "object" || typeof A.accessKeyId !== "string" || typeof A.secretAccessKey !== "string") throw new Error("Resolved credential object is not valid")
            }
            formatDate(A) {
                let B = ab4(A).replace(/[\-:]/g, "");
                return {
                    longDate: B,
                    shortDate: B.slice(0, 8)
                }
            }
            getCanonicalHeaderList(A) {
                return Object.keys(A).sort().join(";")
            }
        },
        rb4 = class extends FC2 {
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
                this.headerFormatter = new lb4
            }
            static {
                nY(this, "SignatureV4")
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
                if (Z > AC2) return Promise.reject("Signature version 4 presigned URLs must have an expiration date less than one week in the future");
                let C = RM1(K, X, W ?? this.service),
                    H = DC2(_Z0(A), {
                        unhoistableHeaders: G,
                        hoistableHeaders: I
                    });
                if (J.sessionToken) H.query[bZ0] = J.sessionToken;
                H.query[uK2] = LM1, H.query[mK2] = `${J.accessKeyId}/${C}`, H.query[xZ0] = V, H.query[cK2] = Z.toString(10);
                let z = yZ0(H, D, F);
                return H.query[dK2] = this.getCanonicalHeaderList(z), H.query[vZ0] = await this.getSignature(V, C, this.getSigningKey(J, X, K, W), this.createCanonicalRequest(H, z, await OM1(A, this.sha256))), H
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
                    W = RM1(I, F, G ?? this.service),
                    J = await OM1({
                        headers: {},
                        body: B
                    }, this.sha256),
                    X = new this.sha256;
                X.update(A);
                let V = R_.toHex(await X.digest()),
                    K = [oK2, Y, W, Z, V, J].join(`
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
                return I.update(vK2.toUint8Array(A)), R_.toHex(await I.digest())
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
                    Y = _Z0(A),
                    {
                        longDate: W,
                        shortDate: J
                    } = this.formatDate(B),
                    X = RM1(J, I, G ?? this.service);
                if (Y.headers[hZ0] = W, F.sessionToken) Y.headers[nK2] = F.sessionToken;
                let V = await OM1(Y, this.sha256);
                if (!QC2(PM1, Y.headers) && this.applyChecksum) Y.headers[PM1] = V;
                let K = yZ0(Y, Z, Q),
                    C = await this.getSignature(W, X, this.getSigningKey(F, I, J, G), this.createCanonicalRequest(Y, K, V));
                return Y.headers[fZ0] = `${LM1} Credential=${F.accessKeyId}/${X}, SignedHeaders=${this.getCanonicalHeaderList(K)}, Signature=${C}`, Y
            }
            async getSignature(A, B, Q, Z) {
                let D = await this.createStringToSign(A, B, Z, LM1),
                    G = new this.sha256(await Q);
                return G.update(vK2.toUint8Array(D)), R_.toHex(await G.digest())
            }
            getSigningKey(A, B, Q, Z) {
                return BC2(this.sha256, A, Q, B, Z || this.service)
            }
        },
        ob4 = {
            SignatureV4a: null
        }
});