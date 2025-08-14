var oNA = E((RQ5, rNA) => {
    var {
        create: wNQ,
        defineProperty: TQ1,
        getOwnPropertyDescriptor: $NQ,
        getOwnPropertyNames: qNQ,
        getPrototypeOf: NNQ
    } = Object, LNQ = Object.prototype.hasOwnProperty, pG = (A, B) => TQ1(A, "name", {
        value: B,
        configurable: !0
    }), MNQ = (A, B) => {
        for (var Q in B) TQ1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, nNA = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of qNQ(B))
                if (!LNQ.call(A, D) && D !== Q) TQ1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = $NQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, iy = (A, B, Q) => (Q = A != null ? wNQ(NNQ(A)) : {}, nNA(B || !A || !A.__esModule ? TQ1(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), RNQ = (A) => nNA(TQ1({}, "__esModule", {
        value: !0
    }), A), aNA = {};
    MNQ(aNA, {
        fromIni: () => fNQ
    });
    rNA.exports = RNQ(aNA);
    var _10 = G3(),
        ny = jN(),
        OQ1 = Z9(),
        ONQ = pG((A, B, Q) => {
            let Z = {
                EcsContainer: pG(async (D) => {
                    let {
                        fromHttp: G
                    } = await Promise.resolve().then(() => iy(It1())), {
                        fromContainerMetadata: F
                    } = await Promise.resolve().then(() => iy(TF()));
                    return Q?.debug("@aws-sdk/credential-provider-ini - credential_source is EcsContainer"), async () => OQ1.chain(G(D ?? {}), F(D))().then(k10)
                }, "EcsContainer"),
                Ec2InstanceMetadata: pG(async (D) => {
                    Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Ec2InstanceMetadata");
                    let {
                        fromInstanceMetadata: G
                    } = await Promise.resolve().then(() => iy(TF()));
                    return async () => G(D)().then(k10)
                }, "Ec2InstanceMetadata"),
                Environment: pG(async (D) => {
                    Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Environment");
                    let {
                        fromEnv: G
                    } = await Promise.resolve().then(() => iy(lo1()));
                    return async () => G(D)().then(k10)
                }, "Environment")
            };
            if (A in Z) return Z[A];
            else throw new OQ1.CredentialsProviderError(`Unsupported credential source in profile ${B}. Got ${A}, expected EcsContainer or Ec2InstanceMetadata or Environment.`, {
                logger: Q
            })
        }, "resolveCredentialSource"),
        k10 = pG((A) => ny.setCredentialFeature(A, "CREDENTIALS_PROFILE_NAMED_PROVIDER", "p"), "setNamedProvider"),
        TNQ = pG((A, {
            profile: B = "default",
            logger: Q
        } = {}) => {
            return Boolean(A) && typeof A === "object" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1 && ["undefined", "string"].indexOf(typeof A.external_id) > -1 && ["undefined", "string"].indexOf(typeof A.mfa_serial) > -1 && (PNQ(A, {
                profile: B,
                logger: Q
            }) || SNQ(A, {
                profile: B,
                logger: Q
            }))
        }, "isAssumeRoleProfile"),
        PNQ = pG((A, {
            profile: B,
            logger: Q
        }) => {
            let Z = typeof A.source_profile === "string" && typeof A.credential_source === "undefined";
            if (Z) Q?.debug?.(`    ${B} isAssumeRoleWithSourceProfile source_profile=${A.source_profile}`);
            return Z
        }, "isAssumeRoleWithSourceProfile"),
        SNQ = pG((A, {
            profile: B,
            logger: Q
        }) => {
            let Z = typeof A.credential_source === "string" && typeof A.source_profile === "undefined";
            if (Z) Q?.debug?.(`    ${B} isCredentialSourceProfile credential_source=${A.credential_source}`);
            return Z
        }, "isCredentialSourceProfile"),
        jNQ = pG(async (A, B, Q, Z = {}) => {
            Q.logger?.debug("@aws-sdk/credential-provider-ini - resolveAssumeRoleCredentials (STS)");
            let D = B[A],
                {
                    source_profile: G,
                    region: F
                } = D;
            if (!Q.roleAssumer) {
                let {
                    getDefaultRoleAssumer: Y
                } = await Promise.resolve().then(() => iy(M10()));
                Q.roleAssumer = Y({
                    ...Q.clientConfig,
                    credentialProviderLogger: Q.logger,
                    parentClientConfig: {
                        ...Q?.parentClientConfig,
                        region: F ?? Q?.parentClientConfig?.region
                    }
                }, Q.clientPlugins)
            }
            if (G && G in Z) throw new OQ1.CredentialsProviderError(`Detected a cycle attempting to resolve credentials for profile ${_10.getProfileName(Q)}. Profiles visited: ` + Object.keys(Z).join(", "), {
                logger: Q.logger
            });
            Q.logger?.debug(`@aws-sdk/credential-provider-ini - finding credential resolver using ${G?`source_profile=[${G}]`:`profile=[${A}]`}`);
            let I = G ? sNA(G, B, Q, {
                ...Z,
                [G]: !0
            }, lNA(B[G] ?? {})) : (await ONQ(D.credential_source, A, Q.logger)(Q))();
            if (lNA(D)) return I.then((Y) => ny.setCredentialFeature(Y, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"));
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
                    if (!Q.mfaCodeProvider) throw new OQ1.CredentialsProviderError(`Profile ${A} requires multi-factor authentication, but no MFA code callback was provided.`, {
                        logger: Q.logger,
                        tryNextLink: !1
                    });
                    Y.SerialNumber = W, Y.TokenCode = await Q.mfaCodeProvider(W)
                }
                let J = await I;
                return Q.roleAssumer(J, Y).then((X) => ny.setCredentialFeature(X, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"))
            }
        }, "resolveAssumeRoleCredentials"),
        lNA = pG((A) => {
            return !A.role_arn && !!A.credential_source
        }, "isCredentialSourceWithoutRoleArn"),
        yNQ = pG((A) => Boolean(A) && typeof A === "object" && typeof A.credential_process === "string", "isProcessProfile"),
        kNQ = pG(async (A, B) => Promise.resolve().then(() => iy(T10())).then(({
            fromProcess: Q
        }) => Q({
            ...A,
            profile: B
        })().then((Z) => ny.setCredentialFeature(Z, "CREDENTIALS_PROFILE_PROCESS", "v"))), "resolveProcessCredentials"),
        _NQ = pG(async (A, B, Q = {}) => {
            let {
                fromSSO: Z
            } = await Promise.resolve().then(() => iy(ge1()));
            return Z({
                profile: A,
                logger: Q.logger,
                parentClientConfig: Q.parentClientConfig,
                clientConfig: Q.clientConfig
            })().then((D) => {
                if (B.sso_session) return ny.setCredentialFeature(D, "CREDENTIALS_PROFILE_SSO", "r");
                else return ny.setCredentialFeature(D, "CREDENTIALS_PROFILE_SSO_LEGACY", "t")
            })
        }, "resolveSsoCredentials"),
        xNQ = pG((A) => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile"),
        pNA = pG((A) => Boolean(A) && typeof A === "object" && typeof A.aws_access_key_id === "string" && typeof A.aws_secret_access_key === "string" && ["undefined", "string"].indexOf(typeof A.aws_session_token) > -1 && ["undefined", "string"].indexOf(typeof A.aws_account_id) > -1, "isStaticCredsProfile"),
        iNA = pG(async (A, B) => {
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
            return ny.setCredentialFeature(Q, "CREDENTIALS_PROFILE", "n")
        }, "resolveStaticCredentials"),
        vNQ = pG((A) => Boolean(A) && typeof A === "object" && typeof A.web_identity_token_file === "string" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1, "isWebIdentityProfile"),
        bNQ = pG(async (A, B) => Promise.resolve().then(() => iy(y10())).then(({
            fromTokenFile: Q
        }) => Q({
            webIdentityTokenFile: A.web_identity_token_file,
            roleArn: A.role_arn,
            roleSessionName: A.role_session_name,
            roleAssumerWithWebIdentity: B.roleAssumerWithWebIdentity,
            logger: B.logger,
            parentClientConfig: B.parentClientConfig
        })().then((Z) => ny.setCredentialFeature(Z, "CREDENTIALS_PROFILE_STS_WEB_ID_TOKEN", "q"))), "resolveWebIdentityCredentials"),
        sNA = pG(async (A, B, Q, Z = {}, D = !1) => {
            let G = B[A];
            if (Object.keys(Z).length > 0 && pNA(G)) return iNA(G, Q);
            if (D || TNQ(G, {
                    profile: A,
                    logger: Q.logger
                })) return jNQ(A, B, Q, Z);
            if (pNA(G)) return iNA(G, Q);
            if (vNQ(G)) return bNQ(G, Q);
            if (yNQ(G)) return kNQ(Q, A);
            if (xNQ(G)) return await _NQ(A, G, Q);
            throw new OQ1.CredentialsProviderError(`Could not resolve credentials using profile: [${A}] in configuration/credentials file(s).`, {
                logger: Q.logger
            })
        }, "resolveProfileData"),
        fNQ = pG((A = {}) => async ({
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
            let Z = await _10.parseKnownFiles(Q);
            return sNA(_10.getProfileName({
                profile: A.profile ?? B?.profile
            }), Z, Q)
        }, "fromIni")
});