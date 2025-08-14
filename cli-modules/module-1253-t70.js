var t70 = E((Rw5, cW2) => {
    var {
        defineProperty: aL1,
        getOwnPropertyDescriptor: Tj4,
        getOwnPropertyNames: Pj4
    } = Object, Sj4 = Object.prototype.hasOwnProperty, o70 = (A, B) => aL1(A, "name", {
        value: B,
        configurable: !0
    }), jj4 = (A, B) => {
        for (var Q in B) aL1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, yj4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Pj4(B))
                if (!Sj4.call(A, D) && D !== Q) aL1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Tj4(B, D)) || Z.enumerable
                })
        }
        return A
    }, kj4 = (A) => yj4(aL1({}, "__esModule", {
        value: !0
    }), A), dW2 = {};
    jj4(dW2, {
        fromProcess: () => hj4
    });
    cW2.exports = kj4(dW2);
    var mW2 = G3(),
        r70 = Z9(),
        _j4 = W1("child_process"),
        xj4 = W1("util"),
        vj4 = aw(),
        bj4 = o70((A, B, Q) => {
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
            return vj4.setCredentialFeature(D, "CREDENTIALS_PROCESS", "w"), D
        }, "getValidatedProcessCredentials"),
        fj4 = o70(async (A, B, Q) => {
            let Z = B[A];
            if (B[A]) {
                let D = Z.credential_process;
                if (D !== void 0) {
                    let G = xj4.promisify(_j4.exec);
                    try {
                        let {
                            stdout: F
                        } = await G(D), I;
                        try {
                            I = JSON.parse(F.trim())
                        } catch {
                            throw Error(`Profile ${A} credential_process returned invalid JSON.`)
                        }
                        return bj4(A, I, B)
                    } catch (F) {
                        throw new r70.CredentialsProviderError(F.message, {
                            logger: Q
                        })
                    }
                } else throw new r70.CredentialsProviderError(`Profile ${A} did not contain credential_process.`, {
                    logger: Q
                })
            } else throw new r70.CredentialsProviderError(`Profile ${A} could not be found in shared credentials file.`, {
                logger: Q
            })
        }, "resolveProcessCredentials"),
        hj4 = o70((A = {}) => async ({
            callerClientConfig: B
        } = {}) => {
            A.logger?.debug("@aws-sdk/credential-provider-process - fromProcess");
            let Q = await mW2.parseKnownFiles(A);
            return fj4(mW2.getProfileName({
                profile: A.profile ?? B?.profile
            }), Q, A.logger)
        }, "fromProcess")
});