var $82 = E((KE5, w82) => {
    var {
        create: TE4,
        defineProperty: R81,
        getOwnPropertyDescriptor: PE4,
        getOwnPropertyNames: SE4,
        getPrototypeOf: jE4
    } = Object, yE4 = Object.prototype.hasOwnProperty, sG = (A, B) => R81(A, "name", {
        value: B,
        configurable: !0
    }), kE4 = (A, B) => {
        for (var Q in B) R81(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, z82 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of SE4(B))
                if (!yE4.call(A, D) && D !== Q) R81(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = PE4(B, D)) || Z.enumerable
                })
        }
        return A
    }, X_ = (A, B, Q) => (Q = A != null ? TE4(jE4(A)) : {}, z82(B || !A || !A.__esModule ? R81(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), _E4 = (A) => z82(R81({}, "__esModule", {
        value: !0
    }), A), E82 = {};
    kE4(E82, {
        fromIni: () => pE4
    });
    w82.exports = _E4(E82);
    var G50 = G3(),
        V_ = hz(),
        M81 = Z9(),
        xE4 = sG((A, B, Q) => {
            let Z = {
                EcsContainer: sG(async (D) => {
                    let {
                        fromHttp: G
                    } = await Promise.resolve().then(() => X_(l60())), {
                        fromContainerMetadata: F
                    } = await Promise.resolve().then(() => X_(TF()));
                    return Q?.debug("@aws-sdk/credential-provider-ini - credential_source is EcsContainer"), async () => M81.chain(G(D ?? {}), F(D))().then(D50)
                }, "EcsContainer"),
                Ec2InstanceMetadata: sG(async (D) => {
                    Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Ec2InstanceMetadata");
                    let {
                        fromInstanceMetadata: G
                    } = await Promise.resolve().then(() => X_(TF()));
                    return async () => G(D)().then(D50)
                }, "Ec2InstanceMetadata"),
                Environment: sG(async (D) => {
                    Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Environment");
                    let {
                        fromEnv: G
                    } = await Promise.resolve().then(() => X_(m60()));
                    return async () => G(D)().then(D50)
                }, "Environment")
            };
            if (A in Z) return Z[A];
            else throw new M81.CredentialsProviderError(`Unsupported credential source in profile ${B}. Got ${A}, expected EcsContainer or Ec2InstanceMetadata or Environment.`, {
                logger: Q
            })
        }, "resolveCredentialSource"),
        D50 = sG((A) => V_.setCredentialFeature(A, "CREDENTIALS_PROFILE_NAMED_PROVIDER", "p"), "setNamedProvider"),
        vE4 = sG((A, {
            profile: B = "default",
            logger: Q
        } = {}) => {
            return Boolean(A) && typeof A === "object" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1 && ["undefined", "string"].indexOf(typeof A.external_id) > -1 && ["undefined", "string"].indexOf(typeof A.mfa_serial) > -1 && (bE4(A, {
                profile: B,
                logger: Q
            }) || fE4(A, {
                profile: B,
                logger: Q
            }))
        }, "isAssumeRoleProfile"),
        bE4 = sG((A, {
            profile: B,
            logger: Q
        }) => {
            let Z = typeof A.source_profile === "string" && typeof A.credential_source === "undefined";
            if (Z) Q?.debug?.(`    ${B} isAssumeRoleWithSourceProfile source_profile=${A.source_profile}`);
            return Z
        }, "isAssumeRoleWithSourceProfile"),
        fE4 = sG((A, {
            profile: B,
            logger: Q
        }) => {
            let Z = typeof A.credential_source === "string" && typeof A.source_profile === "undefined";
            if (Z) Q?.debug?.(`    ${B} isCredentialSourceProfile credential_source=${A.credential_source}`);
            return Z
        }, "isCredentialSourceProfile"),
        hE4 = sG(async (A, B, Q, Z = {}) => {
            Q.logger?.debug("@aws-sdk/credential-provider-ini - resolveAssumeRoleCredentials (STS)");
            let D = B[A],
                {
                    source_profile: G,
                    region: F
                } = D;
            if (!Q.roleAssumer) {
                let {
                    getDefaultRoleAssumer: Y
                } = await Promise.resolve().then(() => X_(r80()));
                Q.roleAssumer = Y({
                    ...Q.clientConfig,
                    credentialProviderLogger: Q.logger,
                    parentClientConfig: {
                        ...Q?.parentClientConfig,
                        region: F ?? Q?.parentClientConfig?.region
                    }
                }, Q.clientPlugins)
            }
            if (G && G in Z) throw new M81.CredentialsProviderError(`Detected a cycle attempting to resolve credentials for profile ${G50.getProfileName(Q)}. Profiles visited: ` + Object.keys(Z).join(", "), {
                logger: Q.logger
            });
            Q.logger?.debug(`@aws-sdk/credential-provider-ini - finding credential resolver using ${G?`source_profile=[${G}]`:`profile=[${A}]`}`);
            let I = G ? U82(G, B, Q, {
                ...Z,
                [G]: !0
            }, K82(B[G] ?? {})) : (await xE4(D.credential_source, A, Q.logger)(Q))();
            if (K82(D)) return I.then((Y) => V_.setCredentialFeature(Y, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"));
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
                    if (!Q.mfaCodeProvider) throw new M81.CredentialsProviderError(`Profile ${A} requires multi-factor authentication, but no MFA code callback was provided.`, {
                        logger: Q.logger,
                        tryNextLink: !1
                    });
                    Y.SerialNumber = W, Y.TokenCode = await Q.mfaCodeProvider(W)
                }
                let J = await I;
                return Q.roleAssumer(J, Y).then((X) => V_.setCredentialFeature(X, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"))
            }
        }, "resolveAssumeRoleCredentials"),
        K82 = sG((A) => {
            return !A.role_arn && !!A.credential_source
        }, "isCredentialSourceWithoutRoleArn"),
        gE4 = sG((A) => Boolean(A) && typeof A === "object" && typeof A.credential_process === "string", "isProcessProfile"),
        uE4 = sG(async (A, B) => Promise.resolve().then(() => X_(e80())).then(({
            fromProcess: Q
        }) => Q({
            ...A,
            profile: B
        })().then((Z) => V_.setCredentialFeature(Z, "CREDENTIALS_PROFILE_PROCESS", "v"))), "resolveProcessCredentials"),
        mE4 = sG(async (A, B, Q = {}) => {
            let {
                fromSSO: Z
            } = await Promise.resolve().then(() => X_(J80()));
            return Z({
                profile: A,
                logger: Q.logger,
                parentClientConfig: Q.parentClientConfig,
                clientConfig: Q.clientConfig
            })().then((D) => {
                if (B.sso_session) return V_.setCredentialFeature(D, "CREDENTIALS_PROFILE_SSO", "r");
                else return V_.setCredentialFeature(D, "CREDENTIALS_PROFILE_SSO_LEGACY", "t")
            })
        }, "resolveSsoCredentials"),
        dE4 = sG((A) => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile"),
        C82 = sG((A) => Boolean(A) && typeof A === "object" && typeof A.aws_access_key_id === "string" && typeof A.aws_secret_access_key === "string" && ["undefined", "string"].indexOf(typeof A.aws_session_token) > -1 && ["undefined", "string"].indexOf(typeof A.aws_account_id) > -1, "isStaticCredsProfile"),
        H82 = sG(async (A, B) => {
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
            return V_.setCredentialFeature(Q, "CREDENTIALS_PROFILE", "n")
        }, "resolveStaticCredentials"),
        cE4 = sG((A) => Boolean(A) && typeof A === "object" && typeof A.web_identity_token_file === "string" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1, "isWebIdentityProfile"),
        lE4 = sG(async (A, B) => Promise.resolve().then(() => X_(Z50())).then(({
            fromTokenFile: Q
        }) => Q({
            webIdentityTokenFile: A.web_identity_token_file,
            roleArn: A.role_arn,
            roleSessionName: A.role_session_name,
            roleAssumerWithWebIdentity: B.roleAssumerWithWebIdentity,
            logger: B.logger,
            parentClientConfig: B.parentClientConfig
        })().then((Z) => V_.setCredentialFeature(Z, "CREDENTIALS_PROFILE_STS_WEB_ID_TOKEN", "q"))), "resolveWebIdentityCredentials"),
        U82 = sG(async (A, B, Q, Z = {}, D = !1) => {
            let G = B[A];
            if (Object.keys(Z).length > 0 && C82(G)) return H82(G, Q);
            if (D || vE4(G, {
                    profile: A,
                    logger: Q.logger
                })) return hE4(A, B, Q, Z);
            if (C82(G)) return H82(G, Q);
            if (cE4(G)) return lE4(G, Q);
            if (gE4(G)) return uE4(Q, A);
            if (dE4(G)) return await mE4(A, G, Q);
            throw new M81.CredentialsProviderError(`Could not resolve credentials using profile: [${A}] in configuration/credentials file(s).`, {
                logger: Q.logger
            })
        }, "resolveProfileData"),
        pE4 = sG((A = {}) => async ({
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
            let Z = await G50.parseKnownFiles(Q);
            return U82(G50.getProfileName({
                profile: A.profile ?? B?.profile
            }), Z, Q)
        }, "fromIni")
});