var qIB = E((yA3, $IB) => {
    var {
        defineProperty: xk1,
        getOwnPropertyDescriptor: kh6,
        getOwnPropertyNames: _h6
    } = Object, xh6 = Object.prototype.hasOwnProperty, DF = (A, B) => xk1(A, "name", {
        value: B,
        configurable: !0
    }), vh6 = (A, B) => {
        for (var Q in B) xk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, bh6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of _h6(B))
                if (!xh6.call(A, D) && D !== Q) xk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = kh6(B, D)) || Z.enumerable
                })
        }
        return A
    }, fh6 = (A) => bh6(xk1({}, "__esModule", {
        value: !0
    }), A), FIB = {};
    vh6(FIB, {
        SignatureV4: () => Jg6,
        clearCredentialCache: () => Ag6,
        createScope: () => kk1,
        getCanonicalHeaders: () => Sz0,
        getCanonicalQuery: () => CIB,
        getPayloadHash: () => _k1,
        getSigningKey: () => KIB,
        moveHeadersToQuery: () => UIB,
        prepareRequest: () => yz0
    });
    $IB.exports = fh6(FIB);
    var QIB = xFB(),
        Oz0 = YD1(),
        hh6 = "X-Amz-Algorithm",
        gh6 = "X-Amz-Credential",
        IIB = "X-Amz-Date",
        uh6 = "X-Amz-SignedHeaders",
        mh6 = "X-Amz-Expires",
        YIB = "X-Amz-Signature",
        WIB = "X-Amz-Security-Token",
        JIB = "authorization",
        XIB = IIB.toLowerCase(),
        dh6 = "date",
        ch6 = [JIB, XIB, dh6],
        lh6 = YIB.toLowerCase(),
        Pz0 = "x-amz-content-sha256",
        ph6 = WIB.toLowerCase(),
        ih6 = {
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
        nh6 = /^proxy-/,
        ah6 = /^sec-/,
        Tz0 = "AWS4-HMAC-SHA256",
        sh6 = "AWS4-HMAC-SHA256-PAYLOAD",
        rh6 = "UNSIGNED-PAYLOAD",
        oh6 = 50,
        VIB = "aws4_request",
        th6 = 604800,
        ax = oFB(),
        eh6 = YD1(),
        de = {},
        yk1 = [],
        kk1 = DF((A, B, Q) => `${A}/${B}/${Q}/${VIB}`, "createScope"),
        KIB = DF(async (A, B, Q, Z, D) => {
            let G = await ZIB(A, B.secretAccessKey, B.accessKeyId),
                F = `${Q}:${Z}:${D}:${ax.toHex(G)}:${B.sessionToken}`;
            if (F in de) return de[F];
            yk1.push(F);
            while (yk1.length > oh6) delete de[yk1.shift()];
            let I = `AWS4${B.secretAccessKey}`;
            for (let Y of [Q, Z, D, VIB]) I = await ZIB(A, I, Y);
            return de[F] = I
        }, "getSigningKey"),
        Ag6 = DF(() => {
            yk1.length = 0, Object.keys(de).forEach((A) => {
                delete de[A]
            })
        }, "clearCredentialCache"),
        ZIB = DF((A, B, Q) => {
            let Z = new A(B);
            return Z.update(eh6.toUint8Array(Q)), Z.digest()
        }, "hmac"),
        Sz0 = DF(({
            headers: A
        }, B, Q) => {
            let Z = {};
            for (let D of Object.keys(A).sort()) {
                if (A[D] == null) continue;
                let G = D.toLowerCase();
                if (G in ih6 || (B == null ? void 0 : B.has(G)) || nh6.test(G) || ah6.test(G)) {
                    if (!Q || Q && !Q.has(G)) continue
                }
                Z[G] = A[D].trim().replace(/\s+/g, " ")
            }
            return Z
        }, "getCanonicalHeaders"),
        WD1 = BIB(),
        CIB = DF(({
            query: A = {}
        }) => {
            let B = [],
                Q = {};
            for (let Z of Object.keys(A).sort()) {
                if (Z.toLowerCase() === lh6) continue;
                B.push(Z);
                let D = A[Z];
                if (typeof D === "string") Q[Z] = `${WD1.escapeUri(Z)}=${WD1.escapeUri(D)}`;
                else if (Array.isArray(D)) Q[Z] = D.slice(0).reduce((G, F) => G.concat([`${WD1.escapeUri(Z)}=${WD1.escapeUri(F)}`]), []).sort().join("&")
            }
            return B.map((Z) => Q[Z]).filter((Z) => Z).join("&")
        }, "getCanonicalQuery"),
        Bg6 = qz0(),
        Qg6 = YD1(),
        _k1 = DF(async ({
            headers: A,
            body: B
        }, Q) => {
            for (let Z of Object.keys(A))
                if (Z.toLowerCase() === Pz0) return A[Z];
            if (B == null) return "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
            else if (typeof B === "string" || ArrayBuffer.isView(B) || Bg6.isArrayBuffer(B)) {
                let Z = new Q;
                return Z.update(Qg6.toUint8Array(B)), ax.toHex(await Z.digest())
            }
            return rh6
        }, "getPayloadHash"),
        DIB = YD1(),
        HIB = class A {
            format(B) {
                let Q = [];
                for (let G of Object.keys(B)) {
                    let F = DIB.fromUtf8(G);
                    Q.push(Uint8Array.from([F.byteLength]), F, this.formatHeaderValue(B[G]))
                }
                let Z = new Uint8Array(Q.reduce((G, F) => G + F.byteLength, 0)),
                    D = 0;
                for (let G of Q) Z.set(G, D), D += G.byteLength;
                return Z
            }
            formatHeaderValue(B) {
                switch (B.type) {
                    case "boolean":
                        return Uint8Array.from([B.value ? 0 : 1]);
                    case "byte":
                        return Uint8Array.from([2, B.value]);
                    case "short":
                        let Q = new DataView(new ArrayBuffer(3));
                        return Q.setUint8(0, 3), Q.setInt16(1, B.value, !1), new Uint8Array(Q.buffer);
                    case "integer":
                        let Z = new DataView(new ArrayBuffer(5));
                        return Z.setUint8(0, 4), Z.setInt32(1, B.value, !1), new Uint8Array(Z.buffer);
                    case "long":
                        let D = new Uint8Array(9);
                        return D[0] = 5, D.set(B.value.bytes, 1), D;
                    case "binary":
                        let G = new DataView(new ArrayBuffer(3 + B.value.byteLength));
                        G.setUint8(0, 6), G.setUint16(1, B.value.byteLength, !1);
                        let F = new Uint8Array(G.buffer);
                        return F.set(B.value, 3), F;
                    case "string":
                        let I = DIB.fromUtf8(B.value),
                            Y = new DataView(new ArrayBuffer(3 + I.byteLength));
                        Y.setUint8(0, 7), Y.setUint16(1, I.byteLength, !1);
                        let W = new Uint8Array(Y.buffer);
                        return W.set(I, 3), W;
                    case "timestamp":
                        let J = new Uint8Array(9);
                        return J[0] = 8, J.set(Gg6.fromNumber(B.value.valueOf()).bytes, 1), J;
                    case "uuid":
                        if (!Dg6.test(B.value)) throw new Error(`Invalid UUID received: ${B.value}`);
                        let X = new Uint8Array(17);
                        return X[0] = 9, X.set(ax.fromHex(B.value.replace(/\-/g, "")), 1), X
                }
            }
        };
    DF(HIB, "HeaderFormatter");
    var Zg6 = HIB,
        Dg6 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        zIB = class A {
            constructor(B) {
                if (this.bytes = B, B.byteLength !== 8) throw new Error("Int64 buffers must be exactly 8 bytes")
            }
            static fromNumber(B) {
                if (B > 9223372036854776000 || B < -9223372036854776000) throw new Error(`${B} is too large (or, if negative, too small) to represent as an Int64`);
                let Q = new Uint8Array(8);
                for (let Z = 7, D = Math.abs(Math.round(B)); Z > -1 && D > 0; Z--, D /= 256) Q[Z] = D;
                if (B < 0) jz0(Q);
                return new A(Q)
            }
            valueOf() {
                let B = this.bytes.slice(0),
                    Q = B[0] & 128;
                if (Q) jz0(B);
                return parseInt(ax.toHex(B), 16) * (Q ? -1 : 1)
            }
            toString() {
                return String(this.valueOf())
            }
        };
    DF(zIB, "Int64");
    var Gg6 = zIB;

    function jz0(A) {
        for (let B = 0; B < 8; B++) A[B] ^= 255;
        for (let B = 7; B > -1; B--)
            if (A[B]++, A[B] !== 0) break
    }
    DF(jz0, "negate");
    var Fg6 = DF((A, B) => {
            A = A.toLowerCase();
            for (let Q of Object.keys(B))
                if (A === Q.toLowerCase()) return !0;
            return !1
        }, "hasHeader"),
        EIB = DF(({
            headers: A,
            query: B,
            ...Q
        }) => ({
            ...Q,
            headers: {
                ...A
            },
            query: B ? Ig6(B) : void 0
        }), "cloneRequest"),
        Ig6 = DF((A) => Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {}), "cloneQuery"),
        UIB = DF((A, B = {}) => {
            var Q;
            let {
                headers: Z,
                query: D = {}
            } = typeof A.clone === "function" ? A.clone() : EIB(A);
            for (let G of Object.keys(Z)) {
                let F = G.toLowerCase();
                if (F.slice(0, 6) === "x-amz-" && !((Q = B.unhoistableHeaders) == null ? void 0 : Q.has(F))) D[G] = Z[G], delete Z[G]
            }
            return {
                ...A,
                headers: Z,
                query: D
            }
        }, "moveHeadersToQuery"),
        yz0 = DF((A) => {
            A = typeof A.clone === "function" ? A.clone() : EIB(A);
            for (let B of Object.keys(A.headers))
                if (ch6.indexOf(B.toLowerCase()) > -1) delete A.headers[B];
            return A
        }, "prepareRequest"),
        Yg6 = DF((A) => Wg6(A).toISOString().replace(/\.\d{3}Z$/, "Z"), "iso8601"),
        Wg6 = DF((A) => {
            if (typeof A === "number") return new Date(A * 1000);
            if (typeof A === "string") {
                if (Number(A)) return new Date(Number(A) * 1000);
                return new Date(A)
            }
            return A
        }, "toDate"),
        wIB = class A {
            constructor({
                applyChecksum: B,
                credentials: Q,
                region: Z,
                service: D,
                sha256: G,
                uriEscapePath: F = !0
            }) {
                this.headerFormatter = new Zg6, this.service = D, this.sha256 = G, this.uriEscapePath = F, this.applyChecksum = typeof B === "boolean" ? B : !0, this.regionProvider = QIB.normalizeProvider(Z), this.credentialProvider = QIB.normalizeProvider(Q)
            }
            async presign(B, Q = {}) {
                let {
                    signingDate: Z = new Date,
                    expiresIn: D = 3600,
                    unsignableHeaders: G,
                    unhoistableHeaders: F,
                    signableHeaders: I,
                    signingRegion: Y,
                    signingService: W
                } = Q, J = await this.credentialProvider();
                this.validateResolvedCredentials(J);
                let X = Y ?? await this.regionProvider(),
                    {
                        longDate: V,
                        shortDate: K
                    } = jk1(Z);
                if (D > th6) return Promise.reject("Signature version 4 presigned URLs must have an expiration date less than one week in the future");
                let C = kk1(K, X, W ?? this.service),
                    H = UIB(yz0(B), {
                        unhoistableHeaders: F
                    });
                if (J.sessionToken) H.query[WIB] = J.sessionToken;
                H.query[hh6] = Tz0, H.query[gh6] = `${J.accessKeyId}/${C}`, H.query[IIB] = V, H.query[mh6] = D.toString(10);
                let z = Sz0(H, G, I);
                return H.query[uh6] = GIB(z), H.query[YIB] = await this.getSignature(V, C, this.getSigningKey(J, X, K, W), this.createCanonicalRequest(H, z, await _k1(B, this.sha256))), H
            }
            async sign(B, Q) {
                if (typeof B === "string") return this.signString(B, Q);
                else if (B.headers && B.payload) return this.signEvent(B, Q);
                else if (B.message) return this.signMessage(B, Q);
                else return this.signRequest(B, Q)
            }
            async signEvent({
                headers: B,
                payload: Q
            }, {
                signingDate: Z = new Date,
                priorSignature: D,
                signingRegion: G,
                signingService: F
            }) {
                let I = G ?? await this.regionProvider(),
                    {
                        shortDate: Y,
                        longDate: W
                    } = jk1(Z),
                    J = kk1(Y, I, F ?? this.service),
                    X = await _k1({
                        headers: {},
                        body: Q
                    }, this.sha256),
                    V = new this.sha256;
                V.update(B);
                let K = ax.toHex(await V.digest()),
                    C = [sh6, W, J, D, K, X].join(`
`);
                return this.signString(C, {
                    signingDate: Z,
                    signingRegion: I,
                    signingService: F
                })
            }
            async signMessage(B, {
                signingDate: Q = new Date,
                signingRegion: Z,
                signingService: D
            }) {
                return this.signEvent({
                    headers: this.headerFormatter.format(B.message.headers),
                    payload: B.message.body
                }, {
                    signingDate: Q,
                    signingRegion: Z,
                    signingService: D,
                    priorSignature: B.priorSignature
                }).then((F) => {
                    return {
                        message: B.message,
                        signature: F
                    }
                })
            }
            async signString(B, {
                signingDate: Q = new Date,
                signingRegion: Z,
                signingService: D
            } = {}) {
                let G = await this.credentialProvider();
                this.validateResolvedCredentials(G);
                let F = Z ?? await this.regionProvider(),
                    {
                        shortDate: I
                    } = jk1(Q),
                    Y = new this.sha256(await this.getSigningKey(G, F, I, D));
                return Y.update(Oz0.toUint8Array(B)), ax.toHex(await Y.digest())
            }
            async signRequest(B, {
                signingDate: Q = new Date,
                signableHeaders: Z,
                unsignableHeaders: D,
                signingRegion: G,
                signingService: F
            } = {}) {
                let I = await this.credentialProvider();
                this.validateResolvedCredentials(I);
                let Y = G ?? await this.regionProvider(),
                    W = yz0(B),
                    {
                        longDate: J,
                        shortDate: X
                    } = jk1(Q),
                    V = kk1(X, Y, F ?? this.service);
                if (W.headers[XIB] = J, I.sessionToken) W.headers[ph6] = I.sessionToken;
                let K = await _k1(W, this.sha256);
                if (!Fg6(Pz0, W.headers) && this.applyChecksum) W.headers[Pz0] = K;
                let C = Sz0(W, D, Z),
                    H = await this.getSignature(J, V, this.getSigningKey(I, Y, X, F), this.createCanonicalRequest(W, C, K));
                return W.headers[JIB] = `${Tz0} Credential=${I.accessKeyId}/${V}, SignedHeaders=${GIB(C)}, Signature=${H}`, W
            }
            createCanonicalRequest(B, Q, Z) {
                let D = Object.keys(Q).sort();
                return `${B.method}
${this.getCanonicalPath(B)}
${CIB(B)}
${D.map((G)=>`${G}:${Q[G]}`).join(`
`)}

${D.join(";")}
${Z}`
            }
            async createStringToSign(B, Q, Z) {
                let D = new this.sha256;
                D.update(Oz0.toUint8Array(Z));
                let G = await D.digest();
                return `${Tz0}
${B}
${Q}
${ax.toHex(G)}`
            }
            getCanonicalPath({
                path: B
            }) {
                if (this.uriEscapePath) {
                    let Q = [];
                    for (let G of B.split("/")) {
                        if ((G == null ? void 0 : G.length) === 0) continue;
                        if (G === ".") continue;
                        if (G === "..") Q.pop();
                        else Q.push(G)
                    }
                    let Z = `${(B==null?void 0:B.startsWith("/"))?"/":""}${Q.join("/")}${Q.length>0&&(B==null?void 0:B.endsWith("/"))?"/":""}`;
                    return WD1.escapeUri(Z).replace(/%2F/g, "/")
                }
                return B
            }
            async getSignature(B, Q, Z, D) {
                let G = await this.createStringToSign(B, Q, D),
                    F = new this.sha256(await Z);
                return F.update(Oz0.toUint8Array(G)), ax.toHex(await F.digest())
            }
            getSigningKey(B, Q, Z, D) {
                return KIB(this.sha256, B, Z, Q, D || this.service)
            }
            validateResolvedCredentials(B) {
                if (typeof B !== "object" || typeof B.accessKeyId !== "string" || typeof B.secretAccessKey !== "string") throw new Error("Resolved credential object is not valid")
            }
        };
    DF(wIB, "SignatureV4");
    var Jg6 = wIB,
        jk1 = DF((A) => {
            let B = Yg6(A).replace(/[\-:]/g, "");
            return {
                longDate: B,
                shortDate: B.slice(0, 8)
            }
        }, "formatDate"),
        GIB = DF((A) => Object.keys(A).sort().join(";"), "getCanonicalHeaderList")
});