var hCA = E((dB5, fCA) => {
    var {
        defineProperty: yz1,
        getOwnPropertyDescriptor: TJQ,
        getOwnPropertyNames: PJQ
    } = Object, SJQ = Object.prototype.hasOwnProperty, wY = (A, B) => yz1(A, "name", {
        value: B,
        configurable: !0
    }), jJQ = (A, B) => {
        for (var Q in B) yz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, yJQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of PJQ(B))
                if (!SJQ.call(A, D) && D !== Q) yz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = TJQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, kJQ = (A) => yJQ(yz1({}, "__esModule", {
        value: !0
    }), A), HCA = {};
    jJQ(HCA, {
        ALGORITHM_IDENTIFIER: () => Rz1,
        ALGORITHM_IDENTIFIER_V4A: () => bJQ,
        ALGORITHM_QUERY_PARAM: () => zCA,
        ALWAYS_UNSIGNABLE_HEADERS: () => MCA,
        AMZ_DATE_HEADER: () => $t1,
        AMZ_DATE_QUERY_PARAM: () => zt1,
        AUTH_HEADER: () => wt1,
        CREDENTIAL_QUERY_PARAM: () => ECA,
        DATE_HEADER: () => $CA,
        EVENT_ALGORITHM_IDENTIFIER: () => TCA,
        EXPIRES_QUERY_PARAM: () => wCA,
        GENERATED_HEADERS: () => qCA,
        HOST_HEADER: () => xJQ,
        KEY_TYPE_IDENTIFIER: () => qt1,
        MAX_CACHE_SIZE: () => SCA,
        MAX_PRESIGNED_TTL: () => jCA,
        PROXY_HEADER_PATTERN: () => RCA,
        REGION_SET_PARAM: () => _JQ,
        SEC_HEADER_PATTERN: () => OCA,
        SHA256_HEADER: () => jz1,
        SIGNATURE_HEADER: () => NCA,
        SIGNATURE_QUERY_PARAM: () => Et1,
        SIGNED_HEADERS_QUERY_PARAM: () => UCA,
        SignatureV4: () => nJQ,
        SignatureV4Base: () => bCA,
        TOKEN_HEADER: () => LCA,
        TOKEN_QUERY_PARAM: () => Ut1,
        UNSIGNABLE_PATTERNS: () => vJQ,
        UNSIGNED_PAYLOAD: () => PCA,
        clearCredentialCache: () => hJQ,
        createScope: () => Tz1,
        getCanonicalHeaders: () => Kt1,
        getCanonicalQuery: () => vCA,
        getPayloadHash: () => Pz1,
        getSigningKey: () => yCA,
        hasHeader: () => kCA,
        moveHeadersToQuery: () => xCA,
        prepareRequest: () => Ht1,
        signatureV4aContainer: () => aJQ
    });
    fCA.exports = kJQ(HCA);
    var XCA = nB(),
        zCA = "X-Amz-Algorithm",
        ECA = "X-Amz-Credential",
        zt1 = "X-Amz-Date",
        UCA = "X-Amz-SignedHeaders",
        wCA = "X-Amz-Expires",
        Et1 = "X-Amz-Signature",
        Ut1 = "X-Amz-Security-Token",
        _JQ = "X-Amz-Region-Set",
        wt1 = "authorization",
        $t1 = zt1.toLowerCase(),
        $CA = "date",
        qCA = [wt1, $t1, $CA],
        NCA = Et1.toLowerCase(),
        jz1 = "x-amz-content-sha256",
        LCA = Ut1.toLowerCase(),
        xJQ = "host",
        MCA = {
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
        RCA = /^proxy-/,
        OCA = /^sec-/,
        vJQ = [/^proxy-/i, /^sec-/i],
        Rz1 = "AWS4-HMAC-SHA256",
        bJQ = "AWS4-ECDSA-P256-SHA256",
        TCA = "AWS4-HMAC-SHA256-PAYLOAD",
        PCA = "UNSIGNED-PAYLOAD",
        SCA = 50,
        qt1 = "aws4_request",
        jCA = 604800,
        gy = Ey(),
        fJQ = nB(),
        Ti = {},
        Oz1 = [],
        Tz1 = wY((A, B, Q) => `${A}/${B}/${Q}/${qt1}`, "createScope"),
        yCA = wY(async (A, B, Q, Z, D) => {
            let G = await VCA(A, B.secretAccessKey, B.accessKeyId),
                F = `${Q}:${Z}:${D}:${gy.toHex(G)}:${B.sessionToken}`;
            if (F in Ti) return Ti[F];
            Oz1.push(F);
            while (Oz1.length > SCA) delete Ti[Oz1.shift()];
            let I = `AWS4${B.secretAccessKey}`;
            for (let Y of [Q, Z, D, qt1]) I = await VCA(A, I, Y);
            return Ti[F] = I
        }, "getSigningKey"),
        hJQ = wY(() => {
            Oz1.length = 0, Object.keys(Ti).forEach((A) => {
                delete Ti[A]
            })
        }, "clearCredentialCache"),
        VCA = wY((A, B, Q) => {
            let Z = new A(B);
            return Z.update(fJQ.toUint8Array(Q)), Z.digest()
        }, "hmac"),
        Kt1 = wY(({
            headers: A
        }, B, Q) => {
            let Z = {};
            for (let D of Object.keys(A).sort()) {
                if (A[D] == null) continue;
                let G = D.toLowerCase();
                if (G in MCA || B?.has(G) || RCA.test(G) || OCA.test(G)) {
                    if (!Q || Q && !Q.has(G)) continue
                }
                Z[G] = A[D].trim().replace(/\s+/g, " ")
            }
            return Z
        }, "getCanonicalHeaders"),
        gJQ = FCA(),
        uJQ = nB(),
        Pz1 = wY(async ({
            headers: A,
            body: B
        }, Q) => {
            for (let Z of Object.keys(A))
                if (Z.toLowerCase() === jz1) return A[Z];
            if (B == null) return "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
            else if (typeof B === "string" || ArrayBuffer.isView(B) || gJQ.isArrayBuffer(B)) {
                let Z = new Q;
                return Z.update(uJQ.toUint8Array(B)), gy.toHex(await Z.digest())
            }
            return PCA
        }, "getPayloadHash"),
        KCA = nB(),
        mJQ = class {
            static {
                wY(this, "HeaderFormatter")
            }
            format(A) {
                let B = [];
                for (let D of Object.keys(A)) {
                    let G = KCA.fromUtf8(D);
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
                        let F = KCA.fromUtf8(A.value),
                            I = new DataView(new ArrayBuffer(3 + F.byteLength));
                        I.setUint8(0, 7), I.setUint16(1, F.byteLength, !1);
                        let Y = new Uint8Array(I.buffer);
                        return Y.set(F, 3), Y;
                    case "timestamp":
                        let W = new Uint8Array(9);
                        return W[0] = 8, W.set(cJQ.fromNumber(A.value.valueOf()).bytes, 1), W;
                    case "uuid":
                        if (!dJQ.test(A.value)) throw new Error(`Invalid UUID received: ${A.value}`);
                        let J = new Uint8Array(17);
                        return J[0] = 9, J.set(gy.fromHex(A.value.replace(/\-/g, "")), 1), J
                }
            }
        },
        dJQ = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        cJQ = class A {
            constructor(B) {
                if (this.bytes = B, B.byteLength !== 8) throw new Error("Int64 buffers must be exactly 8 bytes")
            }
            static {
                wY(this, "Int64")
            }
            static fromNumber(B) {
                if (B > 9223372036854776000 || B < -9223372036854776000) throw new Error(`${B} is too large (or, if negative, too small) to represent as an Int64`);
                let Q = new Uint8Array(8);
                for (let Z = 7, D = Math.abs(Math.round(B)); Z > -1 && D > 0; Z--, D /= 256) Q[Z] = D;
                if (B < 0) Ct1(Q);
                return new A(Q)
            }
            valueOf() {
                let B = this.bytes.slice(0),
                    Q = B[0] & 128;
                if (Q) Ct1(B);
                return parseInt(gy.toHex(B), 16) * (Q ? -1 : 1)
            }
            toString() {
                return String(this.valueOf())
            }
        };

    function Ct1(A) {
        for (let B = 0; B < 8; B++) A[B] ^= 255;
        for (let B = 7; B > -1; B--)
            if (A[B]++, A[B] !== 0) break
    }
    wY(Ct1, "negate");
    var kCA = wY((A, B) => {
            A = A.toLowerCase();
            for (let Q of Object.keys(B))
                if (A === Q.toLowerCase()) return !0;
            return !1
        }, "hasHeader"),
        _CA = e91(),
        xCA = wY((A, B = {}) => {
            let {
                headers: Q,
                query: Z = {}
            } = _CA.HttpRequest.clone(A);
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
        Ht1 = wY((A) => {
            A = _CA.HttpRequest.clone(A);
            for (let B of Object.keys(A.headers))
                if (qCA.indexOf(B.toLowerCase()) > -1) delete A.headers[B];
            return A
        }, "prepareRequest"),
        CCA = C5(),
        lJQ = nB(),
        Sz1 = JCA(),
        vCA = wY(({
            query: A = {}
        }) => {
            let B = [],
                Q = {};
            for (let Z of Object.keys(A)) {
                if (Z.toLowerCase() === NCA) continue;
                let D = Sz1.escapeUri(Z);
                B.push(D);
                let G = A[Z];
                if (typeof G === "string") Q[D] = `${D}=${Sz1.escapeUri(G)}`;
                else if (Array.isArray(G)) Q[D] = G.slice(0).reduce((F, I) => F.concat([`${D}=${Sz1.escapeUri(I)}`]), []).sort().join("&")
            }
            return B.sort().map((Z) => Q[Z]).filter((Z) => Z).join("&")
        }, "getCanonicalQuery"),
        pJQ = wY((A) => iJQ(A).toISOString().replace(/\.\d{3}Z$/, "Z"), "iso8601"),
        iJQ = wY((A) => {
            if (typeof A === "number") return new Date(A * 1000);
            if (typeof A === "string") {
                if (Number(A)) return new Date(Number(A) * 1000);
                return new Date(A)
            }
            return A
        }, "toDate"),
        bCA = class {
            static {
                wY(this, "SignatureV4Base")
            }
            constructor({
                applyChecksum: A,
                credentials: B,
                region: Q,
                service: Z,
                sha256: D,
                uriEscapePath: G = !0
            }) {
                this.service = Z, this.sha256 = D, this.uriEscapePath = G, this.applyChecksum = typeof A === "boolean" ? A : !0, this.regionProvider = CCA.normalizeProvider(Q), this.credentialProvider = CCA.normalizeProvider(B)
            }
            createCanonicalRequest(A, B, Q) {
                let Z = Object.keys(B).sort();
                return `${A.method}
${this.getCanonicalPath(A)}
${vCA(A)}
${Z.map((D)=>`${D}:${B[D]}`).join(`
`)}

${Z.join(";")}
${Q}`
            }
            async createStringToSign(A, B, Q, Z) {
                let D = new this.sha256;
                D.update(lJQ.toUint8Array(Q));
                let G = await D.digest();
                return `${Z}
${A}
${B}
${gy.toHex(G)}`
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
                    return Sz1.escapeUri(Q).replace(/%2F/g, "/")
                }
                return A
            }
            validateResolvedCredentials(A) {
                if (typeof A !== "object" || typeof A.accessKeyId !== "string" || typeof A.secretAccessKey !== "string") throw new Error("Resolved credential object is not valid")
            }
            formatDate(A) {
                let B = pJQ(A).replace(/[\-:]/g, "");
                return {
                    longDate: B,
                    shortDate: B.slice(0, 8)
                }
            }
            getCanonicalHeaderList(A) {
                return Object.keys(A).sort().join(";")
            }
        },
        nJQ = class extends bCA {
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
                this.headerFormatter = new mJQ
            }
            static {
                wY(this, "SignatureV4")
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
                if (Z > jCA) return Promise.reject("Signature version 4 presigned URLs must have an expiration date less than one week in the future");
                let C = Tz1(K, X, W ?? this.service),
                    H = xCA(Ht1(A), {
                        unhoistableHeaders: G,
                        hoistableHeaders: I
                    });
                if (J.sessionToken) H.query[Ut1] = J.sessionToken;
                H.query[zCA] = Rz1, H.query[ECA] = `${J.accessKeyId}/${C}`, H.query[zt1] = V, H.query[wCA] = Z.toString(10);
                let z = Kt1(H, D, F);
                return H.query[UCA] = this.getCanonicalHeaderList(z), H.query[Et1] = await this.getSignature(V, C, this.getSigningKey(J, X, K, W), this.createCanonicalRequest(H, z, await Pz1(A, this.sha256))), H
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
                    W = Tz1(I, F, G ?? this.service),
                    J = await Pz1({
                        headers: {},
                        body: B
                    }, this.sha256),
                    X = new this.sha256;
                X.update(A);
                let V = gy.toHex(await X.digest()),
                    K = [TCA, Y, W, Z, V, J].join(`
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
                return I.update(XCA.toUint8Array(A)), gy.toHex(await I.digest())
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
                    Y = Ht1(A),
                    {
                        longDate: W,
                        shortDate: J
                    } = this.formatDate(B),
                    X = Tz1(J, I, G ?? this.service);
                if (Y.headers[$t1] = W, F.sessionToken) Y.headers[LCA] = F.sessionToken;
                let V = await Pz1(Y, this.sha256);
                if (!kCA(jz1, Y.headers) && this.applyChecksum) Y.headers[jz1] = V;
                let K = Kt1(Y, Z, Q),
                    C = await this.getSignature(W, X, this.getSigningKey(F, I, J, G), this.createCanonicalRequest(Y, K, V));
                return Y.headers[wt1] = `${Rz1} Credential=${F.accessKeyId}/${X}, SignedHeaders=${this.getCanonicalHeaderList(K)}, Signature=${C}`, Y
            }
            async getSignature(A, B, Q, Z) {
                let D = await this.createStringToSign(A, B, Z, Rz1),
                    G = new this.sha256(await Q);
                return G.update(XCA.toUint8Array(D)), gy.toHex(await G.digest())
            }
            getSigningKey(A, B, Q, Z) {
                return yCA(this.sha256, A, Q, B, Z || this.service)
            }
        },
        aJQ = {
            SignatureV4a: null
        }
});