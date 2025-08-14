var d$B = E((Wv) => {
    var O$ = Wv && Wv.__classPrivateFieldGet || function(A, B, Q, Z) {
            if (Q === "a" && !Z) throw new TypeError("Private accessor was defined without a getter");
            if (typeof B === "function" ? A !== B || !Z : !B.has(A)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
            return Q === "m" ? Z : Q === "a" ? Z.call(A) : Z ? Z.value : B.get(A)
        },
        x$B = Wv && Wv.__classPrivateFieldSet || function(A, B, Q, Z, D) {
            if (Z === "m") throw new TypeError("Private method is not writable");
            if (Z === "a" && !D) throw new TypeError("Private accessor was defined without a setter");
            if (typeof B === "function" ? A !== B || !D : !B.has(A)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
            return Z === "a" ? D.call(A, Q) : D ? D.value = Q : B.set(A, Q), Q
        },
        T$, M11, Sw0, v$B, b$B, jw0, yw0, f$B;
    Object.defineProperty(Wv, "__esModule", {
        value: !0
    });
    Wv.GoogleToken = void 0;
    var h$B = W1("fs"),
        OB8 = N$(),
        TB8 = Pw0(),
        PB8 = W1("path"),
        SB8 = W1("util"),
        g$B = h$B.readFile ? SB8.promisify(h$B.readFile) : async () => {
            throw new R11("use key rather than keyFile.", "MISSING_CREDENTIALS")
        }, u$B = "https://www.googleapis.com/oauth2/v4/token", jB8 = "https://accounts.google.com/o/oauth2/revoke?token=";
    class R11 extends Error {
        constructor(A, B) {
            super(A);
            this.code = B
        }
    }
    class m$B {
        get accessToken() {
            return this.rawToken ? this.rawToken.access_token : void 0
        }
        get idToken() {
            return this.rawToken ? this.rawToken.id_token : void 0
        }
        get tokenType() {
            return this.rawToken ? this.rawToken.token_type : void 0
        }
        get refreshToken() {
            return this.rawToken ? this.rawToken.refresh_token : void 0
        }
        constructor(A) {
            T$.add(this), this.transporter = {
                request: (B) => OB8.request(B)
            }, M11.set(this, void 0), O$(this, T$, "m", yw0).call(this, A)
        }
        hasExpired() {
            let A = new Date().getTime();
            if (this.rawToken && this.expiresAt) return A >= this.expiresAt;
            else return !0
        }
        isTokenExpiring() {
            var A;
            let B = new Date().getTime(),
                Q = (A = this.eagerRefreshThresholdMillis) !== null && A !== void 0 ? A : 0;
            if (this.rawToken && this.expiresAt) return this.expiresAt <= B + Q;
            else return !0
        }
        getToken(A, B = {}) {
            if (typeof A === "object") B = A, A = void 0;
            if (B = Object.assign({
                    forceRefresh: !1
                }, B), A) {
                let Q = A;
                O$(this, T$, "m", Sw0).call(this, B).then((Z) => Q(null, Z), A);
                return
            }
            return O$(this, T$, "m", Sw0).call(this, B)
        }
        async getCredentials(A) {
            switch (PB8.extname(A)) {
                case ".json": {
                    let Q = await g$B(A, "utf8"),
                        Z = JSON.parse(Q),
                        D = Z.private_key,
                        G = Z.client_email;
                    if (!D || !G) throw new R11("private_key and client_email are required.", "MISSING_CREDENTIALS");
                    return {
                        privateKey: D,
                        clientEmail: G
                    }
                }
                case ".der":
                case ".crt":
                case ".pem":
                    return {
                        privateKey: await g$B(A, "utf8")
                    };
                case ".p12":
                case ".pfx":
                    throw new R11("*.p12 certificates are not supported after v6.1.2. Consider utilizing *.json format or converting *.p12 to *.pem using the OpenSSL CLI.", "UNKNOWN_CERTIFICATE_TYPE");
                default:
                    throw new R11("Unknown certificate type. Type is determined based on file extension. Current supported extensions are *.json, and *.pem.", "UNKNOWN_CERTIFICATE_TYPE")
            }
        }
        revokeToken(A) {
            if (A) {
                O$(this, T$, "m", jw0).call(this).then(() => A(), A);
                return
            }
            return O$(this, T$, "m", jw0).call(this)
        }
    }
    Wv.GoogleToken = m$B;
    M11 = new WeakMap, T$ = new WeakSet, Sw0 = async function A(B) {
        if (O$(this, M11, "f") && !B.forceRefresh) return O$(this, M11, "f");
        try {
            return await x$B(this, M11, O$(this, T$, "m", v$B).call(this, B), "f")
        } finally {
            x$B(this, M11, void 0, "f")
        }
    }, v$B = async function A(B) {
        if (this.isTokenExpiring() === !1 && B.forceRefresh === !1) return Promise.resolve(this.rawToken);
        if (!this.key && !this.keyFile) throw new Error("No key or keyFile set.");
        if (!this.key && this.keyFile) {
            let Q = await this.getCredentials(this.keyFile);
            if (this.key = Q.privateKey, this.iss = Q.clientEmail || this.iss, !Q.clientEmail) O$(this, T$, "m", b$B).call(this)
        }
        return O$(this, T$, "m", f$B).call(this)
    }, b$B = function A() {
        if (!this.iss) throw new R11("email is required.", "MISSING_CREDENTIALS")
    }, jw0 = async function A() {
        if (!this.accessToken) throw new Error("No token to revoke.");
        let B = jB8 + this.accessToken;
        await this.transporter.request({
            url: B,
            retry: !0
        }), O$(this, T$, "m", yw0).call(this, {
            email: this.iss,
            sub: this.sub,
            key: this.key,
            keyFile: this.keyFile,
            scope: this.scope,
            additionalClaims: this.additionalClaims
        })
    }, yw0 = function A(B = {}) {
        if (this.keyFile = B.keyFile, this.key = B.key, this.rawToken = void 0, this.iss = B.email || B.iss, this.sub = B.sub, this.additionalClaims = B.additionalClaims, typeof B.scope === "object") this.scope = B.scope.join(" ");
        else this.scope = B.scope;
        if (this.eagerRefreshThresholdMillis = B.eagerRefreshThresholdMillis, B.transporter) this.transporter = B.transporter
    }, f$B = async function A() {
        var B, Q;
        let Z = Math.floor(new Date().getTime() / 1000),
            D = this.additionalClaims || {},
            G = Object.assign({
                iss: this.iss,
                scope: this.scope,
                aud: u$B,
                exp: Z + 3600,
                iat: Z,
                sub: this.sub
            }, D),
            F = TB8.sign({
                header: {
                    alg: "RS256"
                },
                payload: G,
                secret: this.key
            });
        try {
            let I = await this.transporter.request({
                method: "POST",
                url: u$B,
                data: {
                    grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
                    assertion: F
                },
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                responseType: "json",
                retryConfig: {
                    httpMethodsToRetry: ["POST"]
                }
            });
            return this.rawToken = I.data, this.expiresAt = I.data.expires_in === null || I.data.expires_in === void 0 ? void 0 : (Z + I.data.expires_in) * 1000, this.rawToken
        } catch (I) {
            this.rawToken = void 0, this.tokenExpires = void 0;
            let Y = I.response && ((B = I.response) === null || B === void 0 ? void 0 : B.data) ? (Q = I.response) === null || Q === void 0 ? void 0 : Q.data : {};
            if (Y.error) {
                let W = Y.error_description ? `: ${Y.error_description}` : "";
                I.message = `${Y.error}${W}`
            }
            throw I
        }
    }
});