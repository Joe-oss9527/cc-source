var zZ0 = E((I$5, tX2) => {
    var {
        defineProperty: BM1,
        getOwnPropertyDescriptor: T_4,
        getOwnPropertyNames: dX2
    } = Object, P_4 = Object.prototype.hasOwnProperty, OC = (A, B) => BM1(A, "name", {
        value: B,
        configurable: !0
    }), S_4 = (A, B) => function Q() {
        return A && (B = A[dX2(A)[0]](A = 0)), B
    }, cX2 = (A, B) => {
        for (var Q in B) BM1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, j_4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of dX2(B))
                if (!P_4.call(A, D) && D !== Q) BM1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = T_4(B, D)) || Z.enumerable
                })
        }
        return A
    }, y_4 = (A) => j_4(BM1({}, "__esModule", {
        value: !0
    }), A), KZ0 = {};
    cX2(KZ0, {
        CognitoIdentityClient: () => AM1.CognitoIdentityClient,
        GetCredentialsForIdentityCommand: () => AM1.GetCredentialsForIdentityCommand,
        GetIdCommand: () => AM1.GetIdCommand
    });
    var AM1, lX2 = S_4({
            "src/loadCognitoIdentity.ts"() {
                AM1 = mX2()
            }
        }),
        pX2 = {};
    cX2(pX2, {
        fromCognitoIdentity: () => HZ0,
        fromCognitoIdentityPool: () => rX2
    });
    tX2.exports = y_4(pX2);
    var QM1 = Z9();

    function CZ0(A) {
        return Promise.all(Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            if (typeof Z === "string") B.push([Q, Z]);
            else B.push(Z().then((D) => [Q, D]));
            return B
        }, [])).then((B) => B.reduce((Q, [Z, D]) => {
            return Q[Z] = D, Q
        }, {}))
    }
    OC(CZ0, "resolveLogins");

    function HZ0(A) {
        return async (B) => {
            A.logger?.debug("@aws-sdk/credential-provider-cognito-identity - fromCognitoIdentity");
            let {
                GetCredentialsForIdentityCommand: Q,
                CognitoIdentityClient: Z
            } = await Promise.resolve().then(() => (lX2(), KZ0)), D = OC((W) => A.clientConfig?.[W] ?? A.parentClientConfig?.[W] ?? B?.callerClientConfig?.[W], "fromConfigs"), {
                Credentials: {
                    AccessKeyId: G = iX2(A.logger),
                    Expiration: F,
                    SecretKey: I = aX2(A.logger),
                    SessionToken: Y
                } = nX2(A.logger)
            } = await (A.client ?? new Z(Object.assign({}, A.clientConfig ?? {}, {
                region: D("region"),
                profile: D("profile")
            }))).send(new Q({
                CustomRoleArn: A.customRoleArn,
                IdentityId: A.identityId,
                Logins: A.logins ? await CZ0(A.logins) : void 0
            }));
            return {
                identityId: A.identityId,
                accessKeyId: G,
                secretAccessKey: I,
                sessionToken: Y,
                expiration: F
            }
        }
    }
    OC(HZ0, "fromCognitoIdentity");

    function iX2(A) {
        throw new QM1.CredentialsProviderError("Response from Amazon Cognito contained no access key ID", {
            logger: A
        })
    }
    OC(iX2, "throwOnMissingAccessKeyId");

    function nX2(A) {
        throw new QM1.CredentialsProviderError("Response from Amazon Cognito contained no credentials", {
            logger: A
        })
    }
    OC(nX2, "throwOnMissingCredentials");

    function aX2(A) {
        throw new QM1.CredentialsProviderError("Response from Amazon Cognito contained no secret key", {
            logger: A
        })
    }
    OC(aX2, "throwOnMissingSecretKey");
    var VZ0 = "IdentityIds",
        k_4 = class {
            constructor(A = "aws:cognito-identity-ids") {
                this.dbName = A
            }
            static {
                OC(this, "IndexedDbStorage")
            }
            getItem(A) {
                return this.withObjectStore("readonly", (B) => {
                    let Q = B.get(A);
                    return new Promise((Z) => {
                        Q.onerror = () => Z(null), Q.onsuccess = () => Z(Q.result ? Q.result.value : null)
                    })
                }).catch(() => null)
            }
            removeItem(A) {
                return this.withObjectStore("readwrite", (B) => {
                    let Q = B.delete(A);
                    return new Promise((Z, D) => {
                        Q.onerror = () => D(Q.error), Q.onsuccess = () => Z()
                    })
                })
            }
            setItem(A, B) {
                return this.withObjectStore("readwrite", (Q) => {
                    let Z = Q.put({
                        id: A,
                        value: B
                    });
                    return new Promise((D, G) => {
                        Z.onerror = () => G(Z.error), Z.onsuccess = () => D()
                    })
                })
            }
            getDb() {
                let A = self.indexedDB.open(this.dbName, 1);
                return new Promise((B, Q) => {
                    A.onsuccess = () => {
                        B(A.result)
                    }, A.onerror = () => {
                        Q(A.error)
                    }, A.onblocked = () => {
                        Q(new Error("Unable to access DB"))
                    }, A.onupgradeneeded = () => {
                        let Z = A.result;
                        Z.onerror = () => {
                            Q(new Error("Failed to create object store"))
                        }, Z.createObjectStore(VZ0, {
                            keyPath: "id"
                        })
                    }
                })
            }
            withObjectStore(A, B) {
                return this.getDb().then((Q) => {
                    let Z = Q.transaction(VZ0, A);
                    return Z.oncomplete = () => Q.close(), new Promise((D, G) => {
                        Z.onerror = () => G(Z.error), D(B(Z.objectStore(VZ0)))
                    }).catch((D) => {
                        throw Q.close(), D
                    })
                })
            }
        },
        __4 = class {
            constructor(A = {}) {
                this.store = A
            }
            static {
                OC(this, "InMemoryStorage")
            }
            getItem(A) {
                if (A in this.store) return this.store[A];
                return null
            }
            removeItem(A) {
                delete this.store[A]
            }
            setItem(A, B) {
                this.store[A] = B
            }
        },
        x_4 = new __4;

    function sX2() {
        if (typeof self === "object" && self.indexedDB) return new k_4;
        if (typeof window === "object" && window.localStorage) return window.localStorage;
        return x_4
    }
    OC(sX2, "localStorage");

    function rX2({
        accountId: A,
        cache: B = sX2(),
        client: Q,
        clientConfig: Z,
        customRoleArn: D,
        identityPoolId: G,
        logins: F,
        userIdentifier: I = !F || Object.keys(F).length === 0 ? "ANONYMOUS" : void 0,
        logger: Y,
        parentClientConfig: W
    }) {
        Y?.debug("@aws-sdk/credential-provider-cognito-identity - fromCognitoIdentity");
        let J = I ? `aws:cognito-identity-credentials:${G}:${I}` : void 0,
            X = OC(async (V) => {
                let {
                    GetIdCommand: K,
                    CognitoIdentityClient: C
                } = await Promise.resolve().then(() => (lX2(), KZ0)), H = OC((L) => Z?.[L] ?? W?.[L] ?? V?.callerClientConfig?.[L], "fromConfigs"), z = Q ?? new C(Object.assign({}, Z ?? {}, {
                    region: H("region"),
                    profile: H("profile")
                })), $ = J && await B.getItem(J);
                if (!$) {
                    let {
                        IdentityId: L = oX2(Y)
                    } = await z.send(new K({
                        AccountId: A,
                        IdentityPoolId: G,
                        Logins: F ? await CZ0(F) : void 0
                    }));
                    if ($ = L, J) Promise.resolve(B.setItem(J, $)).catch(() => {})
                }
                return X = HZ0({
                    client: z,
                    customRoleArn: D,
                    logins: F,
                    identityId: $
                }), X(V)
            }, "provider");
        return (V) => X(V).catch(async (K) => {
            if (J) Promise.resolve(B.removeItem(J)).catch(() => {});
            throw K
        })
    }
    OC(rX2, "fromCognitoIdentityPool");

    function oX2(A) {
        throw new QM1.CredentialsProviderError("Response from Amazon Cognito contained no identity ID", {
            logger: A
        })
    }
    OC(oX2, "throwOnMissingId")
});