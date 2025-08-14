var e80 = E((WE5, F82) => {
    var {
        defineProperty: dN1,
        getOwnPropertyDescriptor: AE4,
        getOwnPropertyNames: BE4
    } = Object, QE4 = Object.prototype.hasOwnProperty, t80 = (A, B) => dN1(A, "name", {
        value: B,
        configurable: !0
    }), ZE4 = (A, B) => {
        for (var Q in B) dN1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, DE4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of BE4(B))
                if (!QE4.call(A, D) && D !== Q) dN1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = AE4(B, D)) || Z.enumerable
                })
        }
        return A
    }, GE4 = (A) => DE4(dN1({}, "__esModule", {
        value: !0
    }), A), G82 = {};
    ZE4(G82, {
        fromProcess: () => XE4
    });
    F82.exports = GE4(G82);
    var D82 = G3(),
        o80 = Z9(),
        FE4 = W1("child_process"),
        IE4 = W1("util"),
        YE4 = hz(),
        WE4 = t80((A, B, Q) => {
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
            return YE4.setCredentialFeature(D, "CREDENTIALS_PROCESS", "w"), D
        }, "getValidatedProcessCredentials"),
        JE4 = t80(async (A, B, Q) => {
            let Z = B[A];
            if (B[A]) {
                let D = Z.credential_process;
                if (D !== void 0) {
                    let G = IE4.promisify(FE4.exec);
                    try {
                        let {
                            stdout: F
                        } = await G(D), I;
                        try {
                            I = JSON.parse(F.trim())
                        } catch {
                            throw Error(`Profile ${A} credential_process returned invalid JSON.`)
                        }
                        return WE4(A, I, B)
                    } catch (F) {
                        throw new o80.CredentialsProviderError(F.message, {
                            logger: Q
                        })
                    }
                } else throw new o80.CredentialsProviderError(`Profile ${A} did not contain credential_process.`, {
                    logger: Q
                })
            } else throw new o80.CredentialsProviderError(`Profile ${A} could not be found in shared credentials file.`, {
                logger: Q
            })
        }, "resolveProcessCredentials"),
        XE4 = t80((A = {}) => async ({
            callerClientConfig: B
        } = {}) => {
            A.logger?.debug("@aws-sdk/credential-provider-process - fromProcess");
            let Q = await D82.parseKnownFiles(A);
            return JE4(D82.getProfileName({
                profile: A.profile ?? B?.profile
            }), Q, A.logger)
        }, "fromProcess")
});