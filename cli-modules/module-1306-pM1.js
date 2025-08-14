var pM1 = E((jq5, BE2) => {
    var {
        defineProperty: lM1,
        getOwnPropertyDescriptor: lu4,
        getOwnPropertyNames: pu4
    } = Object, iu4 = Object.prototype.hasOwnProperty, iD0 = (A, B) => lM1(A, "name", {
        value: B,
        configurable: !0
    }), nu4 = (A, B) => {
        for (var Q in B) lM1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, au4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of pu4(B))
                if (!iu4.call(A, D) && D !== Q) lM1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = lu4(B, D)) || Z.enumerable
                })
        }
        return A
    }, su4 = (A) => au4(lM1({}, "__esModule", {
        value: !0
    }), A), AE2 = {};
    nu4(AE2, {
        fromProcess: () => Bm4
    });
    BE2.exports = su4(AE2);
    var ez2 = G3(),
        pD0 = Z9(),
        ru4 = W1("child_process"),
        ou4 = W1("util"),
        tu4 = ZE(),
        eu4 = iD0((A, B, Q) => {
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
            return tu4.setCredentialFeature(D, "CREDENTIALS_PROCESS", "w"), D
        }, "getValidatedProcessCredentials"),
        Am4 = iD0(async (A, B, Q) => {
            let Z = B[A];
            if (B[A]) {
                let D = Z.credential_process;
                if (D !== void 0) {
                    let G = ou4.promisify(ru4.exec);
                    try {
                        let {
                            stdout: F
                        } = await G(D), I;
                        try {
                            I = JSON.parse(F.trim())
                        } catch {
                            throw Error(`Profile ${A} credential_process returned invalid JSON.`)
                        }
                        return eu4(A, I, B)
                    } catch (F) {
                        throw new pD0.CredentialsProviderError(F.message, {
                            logger: Q
                        })
                    }
                } else throw new pD0.CredentialsProviderError(`Profile ${A} did not contain credential_process.`, {
                    logger: Q
                })
            } else throw new pD0.CredentialsProviderError(`Profile ${A} could not be found in shared credentials file.`, {
                logger: Q
            })
        }, "resolveProcessCredentials"),
        Bm4 = iD0((A = {}) => async ({
            callerClientConfig: B
        } = {}) => {
            A.logger?.debug("@aws-sdk/credential-provider-process - fromProcess");
            let Q = await ez2.parseKnownFiles(A);
            return Am4(ez2.getProfileName({
                profile: A.profile ?? B?.profile
            }), Q, A.logger)
        }, "fromProcess")
});