var nr1 = E((RA5, DFA) => {
    var {
        defineProperty: jH1,
        getOwnPropertyDescriptor: s4Q,
        getOwnPropertyNames: r4Q
    } = Object, o4Q = Object.prototype.hasOwnProperty, ir1 = (A, B) => jH1(A, "name", {
        value: B,
        configurable: !0
    }), t4Q = (A, B) => {
        for (var Q in B) jH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, e4Q = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of r4Q(B))
                if (!o4Q.call(A, D) && D !== Q) jH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = s4Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, A6Q = (A) => e4Q(jH1({}, "__esModule", {
        value: !0
    }), A), ZFA = {};
    t4Q(ZFA, {
        fromProcess: () => F6Q
    });
    DFA.exports = A6Q(ZFA);
    var QFA = G3(),
        pr1 = Z9(),
        B6Q = W1("child_process"),
        Q6Q = W1("util"),
        Z6Q = Ww(),
        D6Q = ir1((A, B, Q) => {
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
            return Z6Q.setCredentialFeature(D, "CREDENTIALS_PROCESS", "w"), D
        }, "getValidatedProcessCredentials"),
        G6Q = ir1(async (A, B, Q) => {
            let Z = B[A];
            if (B[A]) {
                let D = Z.credential_process;
                if (D !== void 0) {
                    let G = Q6Q.promisify(B6Q.exec);
                    try {
                        let {
                            stdout: F
                        } = await G(D), I;
                        try {
                            I = JSON.parse(F.trim())
                        } catch {
                            throw Error(`Profile ${A} credential_process returned invalid JSON.`)
                        }
                        return D6Q(A, I, B)
                    } catch (F) {
                        throw new pr1.CredentialsProviderError(F.message, {
                            logger: Q
                        })
                    }
                } else throw new pr1.CredentialsProviderError(`Profile ${A} did not contain credential_process.`, {
                    logger: Q
                })
            } else throw new pr1.CredentialsProviderError(`Profile ${A} could not be found in shared credentials file.`, {
                logger: Q
            })
        }, "resolveProcessCredentials"),
        F6Q = ir1((A = {}) => async ({
            callerClientConfig: B
        } = {}) => {
            A.logger?.debug("@aws-sdk/credential-provider-process - fromProcess");
            let Q = await QFA.parseKnownFiles(A);
            return G6Q(QFA.getProfileName({
                profile: A.profile ?? B?.profile
            }), Q, A.logger)
        }, "fromProcess")
});