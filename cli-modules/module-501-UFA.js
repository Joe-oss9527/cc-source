var UFA = E((SA5, EFA) => {
    var {
        create: N6Q,
        defineProperty: d91,
        getOwnPropertyDescriptor: L6Q,
        getOwnPropertyNames: M6Q,
        getPrototypeOf: R6Q
    } = Object, O6Q = Object.prototype.hasOwnProperty, lG = (A, B) => d91(A, "name", {
        value: B,
        configurable: !0
    }), T6Q = (A, B) => {
        for (var Q in B) d91(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, CFA = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of M6Q(B))
                if (!O6Q.call(A, D) && D !== Q) d91(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = L6Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, ky = (A, B, Q) => (Q = A != null ? N6Q(R6Q(A)) : {}, CFA(B || !A || !A.__esModule ? d91(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), P6Q = (A) => CFA(d91({}, "__esModule", {
        value: !0
    }), A), HFA = {};
    T6Q(HFA, {
        fromIni: () => u6Q
    });
    EFA.exports = P6Q(HFA);
    var er1 = G3(),
        _y = Ww(),
        m91 = Z9(),
        S6Q = lG((A, B, Q) => {
            let Z = {
                EcsContainer: lG(async (D) => {
                    let {
                        fromHttp: G
                    } = await Promise.resolve().then(() => ky(xs1())), {
                        fromContainerMetadata: F
                    } = await Promise.resolve().then(() => ky(TF()));
                    return Q?.debug("@aws-sdk/credential-provider-ini - credential_source is EcsContainer"), async () => m91.chain(G(D ?? {}), F(D))().then(tr1)
                }, "EcsContainer"),
                Ec2InstanceMetadata: lG(async (D) => {
                    Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Ec2InstanceMetadata");
                    let {
                        fromInstanceMetadata: G
                    } = await Promise.resolve().then(() => ky(TF()));
                    return async () => G(D)().then(tr1)
                }, "Ec2InstanceMetadata"),
                Environment: lG(async (D) => {
                    Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Environment");
                    let {
                        fromEnv: G
                    } = await Promise.resolve().then(() => ky(Os1()));
                    return async () => G(D)().then(tr1)
                }, "Environment")
            };
            if (A in Z) return Z[A];
            else throw new m91.CredentialsProviderError(`Unsupported credential source in profile ${B}. Got ${A}, expected EcsContainer or Ec2InstanceMetadata or Environment.`, {
                logger: Q
            })
        }, "resolveCredentialSource"),
        tr1 = lG((A) => _y.setCredentialFeature(A, "CREDENTIALS_PROFILE_NAMED_PROVIDER", "p"), "setNamedProvider"),
        j6Q = lG((A, {
            profile: B = "default",
            logger: Q
        } = {}) => {
            return Boolean(A) && typeof A === "object" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1 && ["undefined", "string"].indexOf(typeof A.external_id) > -1 && ["undefined", "string"].indexOf(typeof A.mfa_serial) > -1 && (y6Q(A, {
                profile: B,
                logger: Q
            }) || k6Q(A, {
                profile: B,
                logger: Q
            }))
        }, "isAssumeRoleProfile"),
        y6Q = lG((A, {
            profile: B,
            logger: Q
        }) => {
            let Z = typeof A.source_profile === "string" && typeof A.credential_source === "undefined";
            if (Z) Q?.debug?.(`    ${B} isAssumeRoleWithSourceProfile source_profile=${A.source_profile}`);
            return Z
        }, "isAssumeRoleWithSourceProfile"),
        k6Q = lG((A, {
            profile: B,
            logger: Q
        }) => {
            let Z = typeof A.credential_source === "string" && typeof A.source_profile === "undefined";
            if (Z) Q?.debug?.(`    ${B} isCredentialSourceProfile credential_source=${A.credential_source}`);
            return Z
        }, "isCredentialSourceProfile"),
        _6Q = lG(async (A, B, Q, Z = {}) => {
            Q.logger?.debug("@aws-sdk/credential-provider-ini - resolveAssumeRoleCredentials (STS)");
            let D = B[A],
                {
                    source_profile: G,
                    region: F
                } = D;
            if (!Q.roleAssumer) {
                let {
                    getDefaultRoleAssumer: Y
                } = await Promise.resolve().then(() => ky(lr1()));
                Q.roleAssumer = Y({
                    ...Q.clientConfig,
                    credentialProviderLogger: Q.logger,
                    parentClientConfig: {
                        ...Q?.parentClientConfig,
                        region: F ?? Q?.parentClientConfig?.region
                    }
                }, Q.clientPlugins)
            }
            if (G && G in Z) throw new m91.CredentialsProviderError(`Detected a cycle attempting to resolve credentials for profile ${er1.getProfileName(Q)}. Profiles visited: ` + Object.keys(Z).join(", "), {
                logger: Q.logger
            });
            Q.logger?.debug(`@aws-sdk/credential-provider-ini - finding credential resolver using ${G?`source_profile=[${G}]`:`profile=[${A}]`}`);
            let I = G ? zFA(G, B, Q, {
                ...Z,
                [G]: !0
            }, XFA(B[G] ?? {})) : (await S6Q(D.credential_source, A, Q.logger)(Q))();
            if (XFA(D)) return I.then((Y) => _y.setCredentialFeature(Y, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"));
            else {
                let Y = {
                        RoleArn: D.role_arn,
                        RoleSessionName: D.role_session_name || `aws-sdk-js-${Date.now()}`,
                        ExternalId: D.external_id,
                        DurationSeconds: parseInt(D.duration_seconds || "3600", 10)
                    },
                    {
                        mfa_serial: W
                    } = D;
                if (W) {
                    if (!Q.mfaCodeProvider) throw new m91.CredentialsProviderError(`Profile ${A} requires multi-factor authentication, but no MFA code callback was provided.`, {
                        logger: Q.logger,
                        tryNextLink: !1
                    });
                    Y.SerialNumber = W, Y.TokenCode = await Q.mfaCodeProvider(W)
                }
                let J = await I;
                return Q.roleAssumer(J, Y).then((X) => _y.setCredentialFeature(X, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"))
            }
        }, "resolveAssumeRoleCredentials"),
        XFA = lG((A) => {
            return !A.role_arn && !!A.credential_source
        }, "isCredentialSourceWithoutRoleArn"),
        x6Q = lG((A) => Boolean(A) && typeof A === "object" && typeof A.credential_process === "string", "isProcessProfile"),
        v6Q = lG(async (A, B) => Promise.resolve().then(() => ky(nr1())).then(({
            fromProcess: Q
        }) => Q({
            ...A,
            profile: B
        })().then((Z) => _y.setCredentialFeature(Z, "CREDENTIALS_PROFILE_PROCESS", "v"))), "resolveProcessCredentials"),
        b6Q = lG(async (A, B, Q = {}) => {
            let {
                fromSSO: Z
            } = await Promise.resolve().then(() => ky(Dr1()));
            return Z({
                profile: A,
                logger: Q.logger,
                parentClientConfig: Q.parentClientConfig,
                clientConfig: Q.clientConfig
            })().then((D) => {
                if (B.sso_session) return _y.setCredentialFeature(D, "CREDENTIALS_PROFILE_SSO", "r");
                else return _y.setCredentialFeature(D, "CREDENTIALS_PROFILE_SSO_LEGACY", "t")
            })
        }, "resolveSsoCredentials"),
        f6Q = lG((A) => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile"),
        VFA = lG((A) => Boolean(A) && typeof A === "object" && typeof A.aws_access_key_id === "string" && typeof A.aws_secret_access_key === "string" && ["undefined", "string"].indexOf(typeof A.aws_session_token) > -1 && ["undefined", "string"].indexOf(typeof A.aws_account_id) > -1, "isStaticCredsProfile"),
        KFA = lG(async (A, B) => {
            B?.logger?.debug("@aws-sdk/credential-provider-ini - resolveStaticCredentials");
            let Q = {
                accessKeyId: A.aws_access_key_id,
                secretAccessKey: A.aws_secret_access_key,
                sessionToken: A.aws_session_token,
                ...A.aws_credential_scope && {
                    credentialScope: A.aws_credential_scope
                },
                ...A.aws_account_id && {
                    accountId: A.aws_account_id
                }
            };
            return _y.setCredentialFeature(Q, "CREDENTIALS_PROFILE", "n")
        }, "resolveStaticCredentials"),
        h6Q = lG((A) => Boolean(A) && typeof A === "object" && typeof A.web_identity_token_file === "string" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1, "isWebIdentityProfile"),
        g6Q = lG(async (A, B) => Promise.resolve().then(() => ky(or1())).then(({
            fromTokenFile: Q
        }) => Q({
            webIdentityTokenFile: A.web_identity_token_file,
            roleArn: A.role_arn,
            roleSessionName: A.role_session_name,
            roleAssumerWithWebIdentity: B.roleAssumerWithWebIdentity,
            logger: B.logger,
            parentClientConfig: B.parentClientConfig
        })().then((Z) => _y.setCredentialFeature(Z, "CREDENTIALS_PROFILE_STS_WEB_ID_TOKEN", "q"))), "resolveWebIdentityCredentials"),
        zFA = lG(async (A, B, Q, Z = {}, D = !1) => {
            let G = B[A];
            if (Object.keys(Z).length > 0 && VFA(G)) return KFA(G, Q);
            if (D || j6Q(G, {
                    profile: A,
                    logger: Q.logger
                })) return _6Q(A, B, Q, Z);
            if (VFA(G)) return KFA(G, Q);
            if (h6Q(G)) return g6Q(G, Q);
            if (x6Q(G)) return v6Q(Q, A);
            if (f6Q(G)) return await b6Q(A, G, Q);
            throw new m91.CredentialsProviderError(`Could not resolve credentials using profile: [${A}] in configuration/credentials file(s).`, {
                logger: Q.logger
            })
        }, "resolveProfileData"),
        u6Q = lG((A = {}) => async ({
            callerClientConfig: B
        } = {}) => {
            let Q = {
                ...A,
                parentClientConfig: {
                    ...B,
                    ...A.parentClientConfig
                }
            };
            Q.logger?.debug("@aws-sdk/credential-provider-ini - fromIni");
            let Z = await er1.parseKnownFiles(Q);
            return zFA(er1.getProfileName({
                profile: A.profile ?? B?.profile
            }), Z, Q)
        }, "fromIni")
});