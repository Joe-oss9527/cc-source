var u31 = E((Ja2) => {
    Object.defineProperty(Ja2, "__esModule", {
        value: !0
    });
    Ja2.ChannelCredentials = void 0;
    Ja2.createCertificateProviderChannelCredentials = wX6;
    var g31 = W1("tls"),
        FP1 = QP1(),
        FJ0 = QJ0(),
        ZP1 = uV(),
        Ia2 = DM(),
        EX6 = G7(),
        UX6 = b6();

    function GJ0(A, B) {
        if (A && !(A instanceof Buffer)) throw new TypeError(`${B}, if provided, must be a Buffer.`)
    }
    class wt {
        compose(A) {
            return new GP1(this, A)
        }
        static createSsl(A, B, Q, Z) {
            var D;
            if (GJ0(A, "Root certificate"), GJ0(B, "Private key"), GJ0(Q, "Certificate chain"), B && !Q) throw new Error("Private key must be given with accompanying certificate chain");
            if (!B && Q) throw new Error("Certificate chain must be given with accompanying private key");
            let G = g31.createSecureContext({
                ca: (D = A !== null && A !== void 0 ? A : FJ0.getDefaultRootsData()) !== null && D !== void 0 ? D : void 0,
                key: B !== null && B !== void 0 ? B : void 0,
                cert: Q !== null && Q !== void 0 ? Q : void 0,
                ciphers: FJ0.CIPHER_SUITES
            });
            return new DP1(G, Z !== null && Z !== void 0 ? Z : {})
        }
        static createFromSecureContext(A, B) {
            return new DP1(A, B !== null && B !== void 0 ? B : {})
        }
        static createInsecure() {
            return new IJ0
        }
    }
    Ja2.ChannelCredentials = wt;
    class IJ0 extends wt {
        constructor() {
            super()
        }
        compose(A) {
            throw new Error("Cannot compose insecure credentials")
        }
        _isSecure() {
            return !1
        }
        _equals(A) {
            return A instanceof IJ0
        }
        _createSecureConnector(A, B, Q) {
            return {
                connect(Z) {
                    return Promise.resolve({
                        socket: Z,
                        secure: !1
                    })
                },
                waitForReady: () => {
                    return Promise.resolve()
                },
                getCallCredentials: () => {
                    return Q !== null && Q !== void 0 ? Q : FP1.CallCredentials.createEmpty()
                },
                destroy() {}
            }
        }
    }

    function Ya2(A, B, Q, Z) {
        var D, G, F, I;
        let Y = {
            secureContext: A
        };
        if (B.checkServerIdentity) Y.checkServerIdentity = B.checkServerIdentity;
        if (B.rejectUnauthorized !== void 0) Y.rejectUnauthorized = B.rejectUnauthorized;
        if (Y.ALPNProtocols = ["h2"], Z["grpc.ssl_target_name_override"]) {
            let K = Z["grpc.ssl_target_name_override"],
                C = (D = Y.checkServerIdentity) !== null && D !== void 0 ? D : g31.checkServerIdentity;
            Y.checkServerIdentity = (H, z) => {
                return C(K, z)
            }, Y.servername = K
        } else if ("grpc.http_connect_target" in Z) {
            let K = Ia2.getDefaultAuthority((G = ZP1.parseUri(Z["grpc.http_connect_target"])) !== null && G !== void 0 ? G : {
                    path: "localhost"
                }),
                C = ZP1.splitHostPort(K);
            Y.servername = (F = C === null || C === void 0 ? void 0 : C.host) !== null && F !== void 0 ? F : K
        }
        if (Z["grpc-node.tls_enable_trace"]) Y.enableTrace = !0;
        let W = Q;
        if ("grpc.http_connect_target" in Z) {
            let K = ZP1.parseUri(Z["grpc.http_connect_target"]);
            if (K) W = K
        }
        let J = Ia2.getDefaultAuthority(W),
            X = ZP1.splitHostPort(J),
            V = (I = X === null || X === void 0 ? void 0 : X.host) !== null && I !== void 0 ? I : J;
        return Y.host = V, Y.servername = V, Y
    }
    class Wa2 {
        constructor(A, B) {
            this.connectionOptions = A, this.callCredentials = B
        }
        connect(A) {
            let B = Object.assign({
                socket: A
            }, this.connectionOptions);
            return new Promise((Q, Z) => {
                let D = g31.connect(B, () => {
                    var G;
                    if (((G = this.connectionOptions.rejectUnauthorized) !== null && G !== void 0 ? G : !0) && !D.authorized) {
                        Z(D.authorizationError);
                        return
                    }
                    Q({
                        socket: D,
                        secure: !0
                    })
                });
                D.on("error", (G) => {
                    Z(G)
                })
            })
        }
        waitForReady() {
            return Promise.resolve()
        }
        getCallCredentials() {
            return this.callCredentials
        }
        destroy() {}
    }
    class DP1 extends wt {
        constructor(A, B) {
            super();
            this.secureContext = A, this.verifyOptions = B
        }
        _isSecure() {
            return !0
        }
        _equals(A) {
            if (this === A) return !0;
            if (A instanceof DP1) return this.secureContext === A.secureContext && this.verifyOptions.checkServerIdentity === A.verifyOptions.checkServerIdentity;
            else return !1
        }
        _createSecureConnector(A, B, Q) {
            let Z = Ya2(this.secureContext, this.verifyOptions, A, B);
            return new Wa2(Z, Q !== null && Q !== void 0 ? Q : FP1.CallCredentials.createEmpty())
        }
    }
    class h31 extends wt {
        constructor(A, B, Q) {
            super();
            this.caCertificateProvider = A, this.identityCertificateProvider = B, this.verifyOptions = Q, this.refcount = 0, this.latestCaUpdate = void 0, this.latestIdentityUpdate = void 0, this.caCertificateUpdateListener = this.handleCaCertificateUpdate.bind(this), this.identityCertificateUpdateListener = this.handleIdentityCertitificateUpdate.bind(this), this.secureContextWatchers = []
        }
        _isSecure() {
            return !0
        }
        _equals(A) {
            var B, Q;
            if (this === A) return !0;
            if (A instanceof h31) return this.caCertificateProvider === A.caCertificateProvider && this.identityCertificateProvider === A.identityCertificateProvider && ((B = this.verifyOptions) === null || B === void 0 ? void 0 : B.checkServerIdentity) === ((Q = A.verifyOptions) === null || Q === void 0 ? void 0 : Q.checkServerIdentity);
            else return !1
        }
        ref() {
            var A;
            if (this.refcount === 0) this.caCertificateProvider.addCaCertificateListener(this.caCertificateUpdateListener), (A = this.identityCertificateProvider) === null || A === void 0 || A.addIdentityCertificateListener(this.identityCertificateUpdateListener);
            this.refcount += 1
        }
        unref() {
            var A;
            if (this.refcount -= 1, this.refcount === 0) this.caCertificateProvider.removeCaCertificateListener(this.caCertificateUpdateListener), (A = this.identityCertificateProvider) === null || A === void 0 || A.removeIdentityCertificateListener(this.identityCertificateUpdateListener)
        }
        _createSecureConnector(A, B, Q) {
            return this.ref(), new h31.SecureConnectorImpl(this, A, B, Q !== null && Q !== void 0 ? Q : FP1.CallCredentials.createEmpty())
        }
        maybeUpdateWatchers() {
            if (this.hasReceivedUpdates()) {
                for (let A of this.secureContextWatchers) A(this.getLatestSecureContext());
                this.secureContextWatchers = []
            }
        }
        handleCaCertificateUpdate(A) {
            this.latestCaUpdate = A, this.maybeUpdateWatchers()
        }
        handleIdentityCertitificateUpdate(A) {
            this.latestIdentityUpdate = A, this.maybeUpdateWatchers()
        }
        hasReceivedUpdates() {
            if (this.latestCaUpdate === void 0) return !1;
            if (this.identityCertificateProvider && this.latestIdentityUpdate === void 0) return !1;
            return !0
        }
        getSecureContext() {
            if (this.hasReceivedUpdates()) return Promise.resolve(this.getLatestSecureContext());
            else return new Promise((A) => {
                this.secureContextWatchers.push(A)
            })
        }
        getLatestSecureContext() {
            var A, B;
            if (!this.latestCaUpdate) return null;
            if (this.identityCertificateProvider !== null && !this.latestIdentityUpdate) return null;
            try {
                return g31.createSecureContext({
                    ca: this.latestCaUpdate.caCertificate,
                    key: (A = this.latestIdentityUpdate) === null || A === void 0 ? void 0 : A.privateKey,
                    cert: (B = this.latestIdentityUpdate) === null || B === void 0 ? void 0 : B.certificate,
                    ciphers: FJ0.CIPHER_SUITES
                })
            } catch (Q) {
                return EX6.log(UX6.LogVerbosity.ERROR, "Failed to createSecureContext with error " + Q.message), null
            }
        }
    }
    h31.SecureConnectorImpl = class {
        constructor(A, B, Q, Z) {
            this.parent = A, this.channelTarget = B, this.options = Q, this.callCredentials = Z
        }
        connect(A) {
            return new Promise((B, Q) => {
                let Z = this.parent.getLatestSecureContext();
                if (!Z) {
                    Q(new Error("Failed to load credentials"));
                    return
                }
                if (A.closed) Q(new Error("Socket closed while loading credentials"));
                let D = Ya2(Z, this.parent.verifyOptions, this.channelTarget, this.options),
                    G = Object.assign({
                        socket: A
                    }, D),
                    F = () => {
                        Q(new Error("Socket closed"))
                    },
                    I = (W) => {
                        Q(W)
                    },
                    Y = g31.connect(G, () => {
                        var W;
                        if (Y.removeListener("close", F), Y.removeListener("error", I), ((W = this.parent.verifyOptions.rejectUnauthorized) !== null && W !== void 0 ? W : !0) && !Y.authorized) {
                            Q(Y.authorizationError);
                            return
                        }
                        B({
                            socket: Y,
                            secure: !0
                        })
                    });
                Y.once("close", F), Y.once("error", I)
            })
        }
        async waitForReady() {
            await this.parent.getSecureContext()
        }
        getCallCredentials() {
            return this.callCredentials
        }
        destroy() {
            this.parent.unref()
        }
    };

    function wX6(A, B, Q) {
        return new h31(A, B, Q !== null && Q !== void 0 ? Q : {})
    }
    class GP1 extends wt {
        constructor(A, B) {
            super();
            if (this.channelCredentials = A, this.callCredentials = B, !A._isSecure()) throw new Error("Cannot compose insecure credentials")
        }
        compose(A) {
            let B = this.callCredentials.compose(A);
            return new GP1(this.channelCredentials, B)
        }
        _isSecure() {
            return !0
        }
        _equals(A) {
            if (this === A) return !0;
            if (A instanceof GP1) return this.channelCredentials._equals(A.channelCredentials) && this.callCredentials._equals(A.callCredentials);
            else return !1
        }
        _createSecureConnector(A, B, Q) {
            let Z = this.callCredentials.compose(Q !== null && Q !== void 0 ? Q : FP1.CallCredentials.createEmpty());
            return this.channelCredentials._createSecureConnector(A, B, Z)
        }
    }
});