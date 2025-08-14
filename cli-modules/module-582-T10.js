var T10 = E((qQ5, fNA) => {
    var {
        defineProperty: OE1,
        getOwnPropertyDescriptor: iqQ,
        getOwnPropertyNames: nqQ
    } = Object, aqQ = Object.prototype.hasOwnProperty, O10 = (A, B) => OE1(A, "name", {
        value: B,
        configurable: !0
    }), sqQ = (A, B) => {
        for (var Q in B) OE1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, rqQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of nqQ(B))
                if (!aqQ.call(A, D) && D !== Q) OE1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = iqQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, oqQ = (A) => rqQ(OE1({}, "__esModule", {
        value: !0
    }), A), bNA = {};
    sqQ(bNA, {
        fromProcess: () => ZNQ
    });
    fNA.exports = oqQ(bNA);
    var vNA = G3(),
        R10 = Z9(),
        tqQ = W1("child_process"),
        eqQ = W1("util"),
        ANQ = jN(),
        BNQ = O10((A, B, Q) => {
            if (B.Version !== 1) throw Error(`Profile ${A} credential_process did not return Version 1.`);
            if (B.AccessKeyId === void 0 || B.SecretAccessKey === void 0) throw Error(`Profile ${A} credential_process returned invalid credentials.`);
            if (B.Expiration) {
                let G = new Date;
                if (new Date(B.Expiration) < G) throw Error(`Profile ${A} credential_process returned expired credentials.`)
            }
            let Z = B.AccountId;
            if (!Z && Q?.[A]?.aws_account_id) Z = Q[A].aws_account_id;
            let D = {
                accessKeyId: B.AccessKeyId,
                secretAccessKey: B.SecretAccessKey,
                ...B.SessionToken && {
                    sessionToken: B.SessionToken
                },
                ...B.Expiration && {
                    expiration: new Date(B.Expiration)
                },
                ...B.CredentialScope && {
                    credentialScope: B.CredentialScope
                },
                ...Z && {
                    accountId: Z
                }
            };
            return ANQ.setCredentialFeature(D, "CREDENTIALS_PROCESS", "w"), D
        }, "getValidatedProcessCredentials"),
        QNQ = O10(async (A, B, Q) => {
            let Z = B[A];
            if (B[A]) {
                let D = Z.credential_process;
                if (D !== void 0) {
                    let G = eqQ.promisify(tqQ.exec);
                    try {
                        let {
                            stdout: F
                        } = await G(D), I;
                        try {
                            I = JSON.parse(F.trim())
                        } catch {
                            throw Error(`Profile ${A} credential_process returned invalid JSON.`)
                        }
                        return BNQ(A, I, B)
                    } catch (F) {
                        throw new R10.CredentialsProviderError(F.message, {
                            logger: Q
                        })
                    }
                } else throw new R10.CredentialsProviderError(`Profile ${A} did not contain credential_process.`, {
                    logger: Q
                })
            } else throw new R10.CredentialsProviderError(`Profile ${A} could not be found in shared credentials file.`, {
                logger: Q
            })
        }, "resolveProcessCredentials"),
        ZNQ = O10((A = {}) => async ({
            callerClientConfig: B
        } = {}) => {
            A.logger?.debug("@aws-sdk/credential-provider-process - fromProcess");
            let Q = await vNA.parseKnownFiles(A);
            return QNQ(vNA.getProfileName({
                profile: A.profile ?? B?.profile
            }), Q, A.logger)
        }, "fromProcess")
});