var HG0 = E((DN5, nw2) => {
    var {
        create: Vl4,
        defineProperty: z51,
        getOwnPropertyDescriptor: Kl4,
        getOwnPropertyNames: Cl4,
        getPrototypeOf: Hl4
    } = Object, zl4 = Object.prototype.hasOwnProperty, tG = (A, B) => z51(A, "name", {
        value: B,
        configurable: !0
    }), El4 = (A, B) => {
        for (var Q in B) z51(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, lw2 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Cl4(B))
                if (!zl4.call(A, D) && D !== Q) z51(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Kl4(B, D)) || Z.enumerable
                })
        }
        return A
    }, j_ = (A, B, Q) => (Q = A != null ? Vl4(Hl4(A)) : {}, lw2(B || !A || !A.__esModule ? z51(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), Ul4 = (A) => lw2(z51({}, "__esModule", {
        value: !0
    }), A), pw2 = {};
    El4(pw2, {
        fromIni: () => jl4
    });
    nw2.exports = Ul4(pw2);
    var CG0 = G3(),
        y_ = ZE(),
        H51 = Z9(),
        wl4 = tG((A, B, Q) => {
            let Z = {
                EcsContainer: tG(async (D) => {
                    let {
                        fromHttp: G
                    } = await Promise.resolve().then(() => j_(WM1())), {
                        fromContainerMetadata: F
                    } = await Promise.resolve().then(() => j_(TF()));
                    return Q?.debug("@aws-sdk/credential-provider-ini - credential_source is EcsContainer"), async () => H51.chain(G(D ?? {}), F(D))().then(KG0)
                }, "EcsContainer"),
                Ec2InstanceMetadata: tG(async (D) => {
                    Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Ec2InstanceMetadata");
                    let {
                        fromInstanceMetadata: G
                    } = await Promise.resolve().then(() => j_(TF()));
                    return async () => G(D)().then(KG0)
                }, "Ec2InstanceMetadata"),
                Environment: tG(async (D) => {
                    Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Environment");
                    let {
                        fromEnv: G
                    } = await Promise.resolve().then(() => j_(XM1()));
                    return async () => G(D)().then(KG0)
                }, "Environment")
            };
            if (A in Z) return Z[A];
            else throw new H51.CredentialsProviderError(`Unsupported credential source in profile ${B}. Got ${A}, expected EcsContainer or Ec2InstanceMetadata or Environment.`, {
                logger: Q
            })
        }, "resolveCredentialSource"),
        KG0 = tG((A) => y_.setCredentialFeature(A, "CREDENTIALS_PROFILE_NAMED_PROVIDER", "p"), "setNamedProvider"),
        $l4 = tG((A, {
            profile: B = "default",
            logger: Q
        } = {}) => {
            return Boolean(A) && typeof A === "object" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1 && ["undefined", "string"].indexOf(typeof A.external_id) > -1 && ["undefined", "string"].indexOf(typeof A.mfa_serial) > -1 && (ql4(A, {
                profile: B,
                logger: Q
            }) || Nl4(A, {
                profile: B,
                logger: Q
            }))
        }, "isAssumeRoleProfile"),
        ql4 = tG((A, {
            profile: B,
            logger: Q
        }) => {
            let Z = typeof A.source_profile === "string" && typeof A.credential_source === "undefined";
            if (Z) Q?.debug?.(`    ${B} isAssumeRoleWithSourceProfile source_profile=${A.source_profile}`);
            return Z
        }, "isAssumeRoleWithSourceProfile"),
        Nl4 = tG((A, {
            profile: B,
            logger: Q
        }) => {
            let Z = typeof A.credential_source === "string" && typeof A.source_profile === "undefined";
            if (Z) Q?.debug?.(`    ${B} isCredentialSourceProfile credential_source=${A.credential_source}`);
            return Z
        }, "isCredentialSourceProfile"),
        Ll4 = tG(async (A, B, Q, Z = {}) => {
            Q.logger?.debug("@aws-sdk/credential-provider-ini - resolveAssumeRoleCredentials (STS)");
            let D = B[A],
                {
                    source_profile: G,
                    region: F
                } = D;
            if (!Q.roleAssumer) {
                let {
                    getDefaultRoleAssumer: Y
                } = await Promise.resolve().then(() => j_(cM1()));
                Q.roleAssumer = Y({
                    ...Q.clientConfig,
                    credentialProviderLogger: Q.logger,
                    parentClientConfig: {
                        ...Q?.parentClientConfig,
                        region: F ?? Q?.parentClientConfig?.region
                    }
                }, Q.clientPlugins)
            }
            if (G && G in Z) throw new H51.CredentialsProviderError(`Detected a cycle attempting to resolve credentials for profile ${CG0.getProfileName(Q)}. Profiles visited: ` + Object.keys(Z).join(", "), {
                logger: Q.logger
            });
            Q.logger?.debug(`@aws-sdk/credential-provider-ini - finding credential resolver using ${G?`source_profile=[${G}]`:`profile=[${A}]`}`);
            let I = G ? iw2(G, B, Q, {
                ...Z,
                [G]: !0
            }, mw2(B[G] ?? {})) : (await wl4(D.credential_source, A, Q.logger)(Q))();
            if (mw2(D)) return I.then((Y) => y_.setCredentialFeature(Y, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"));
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
                    if (!Q.mfaCodeProvider) throw new H51.CredentialsProviderError(`Profile ${A} requires multi-factor authentication, but no MFA code callback was provided.`, {
                        logger: Q.logger,
                        tryNextLink: !1
                    });
                    Y.SerialNumber = W, Y.TokenCode = await Q.mfaCodeProvider(W)
                }
                let J = await I;
                return Q.roleAssumer(J, Y).then((X) => y_.setCredentialFeature(X, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"))
            }
        }, "resolveAssumeRoleCredentials"),
        mw2 = tG((A) => {
            return !A.role_arn && !!A.credential_source
        }, "isCredentialSourceWithoutRoleArn"),
        Ml4 = tG((A) => Boolean(A) && typeof A === "object" && typeof A.credential_process === "string", "isProcessProfile"),
        Rl4 = tG(async (A, B) => Promise.resolve().then(() => j_(pM1())).then(({
            fromProcess: Q
        }) => Q({
            ...A,
            profile: B
        })().then((Z) => y_.setCredentialFeature(Z, "CREDENTIALS_PROFILE_PROCESS", "v"))), "resolveProcessCredentials"),
        Ol4 = tG(async (A, B, Q = {}) => {
            let {
                fromSSO: Z
            } = await Promise.resolve().then(() => j_(FR1()));
            return Z({
                profile: A,
                logger: Q.logger,
                parentClientConfig: Q.parentClientConfig,
                clientConfig: Q.clientConfig
            })().then((D) => {
                if (B.sso_session) return y_.setCredentialFeature(D, "CREDENTIALS_PROFILE_SSO", "r");
                else return y_.setCredentialFeature(D, "CREDENTIALS_PROFILE_SSO_LEGACY", "t")
            })
        }, "resolveSsoCredentials"),
        Tl4 = tG((A) => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile"),
        dw2 = tG((A) => Boolean(A) && typeof A === "object" && typeof A.aws_access_key_id === "string" && typeof A.aws_secret_access_key === "string" && ["undefined", "string"].indexOf(typeof A.aws_session_token) > -1 && ["undefined", "string"].indexOf(typeof A.aws_account_id) > -1, "isStaticCredsProfile"),
        cw2 = tG(async (A, B) => {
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
            return y_.setCredentialFeature(Q, "CREDENTIALS_PROFILE", "n")
        }, "resolveStaticCredentials"),
        Pl4 = tG((A) => Boolean(A) && typeof A === "object" && typeof A.web_identity_token_file === "string" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1, "isWebIdentityProfile"),
        Sl4 = tG(async (A, B) => Promise.resolve().then(() => j_(C51())).then(({
            fromTokenFile: Q
        }) => Q({
            webIdentityTokenFile: A.web_identity_token_file,
            roleArn: A.role_arn,
            roleSessionName: A.role_session_name,
            roleAssumerWithWebIdentity: B.roleAssumerWithWebIdentity,
            logger: B.logger,
            parentClientConfig: B.parentClientConfig
        })().then((Z) => y_.setCredentialFeature(Z, "CREDENTIALS_PROFILE_STS_WEB_ID_TOKEN", "q"))), "resolveWebIdentityCredentials"),
        iw2 = tG(async (A, B, Q, Z = {}, D = !1) => {
            let G = B[A];
            if (Object.keys(Z).length > 0 && dw2(G)) return cw2(G, Q);
            if (D || $l4(G, {
                    profile: A,
                    logger: Q.logger
                })) return Ll4(A, B, Q, Z);
            if (dw2(G)) return cw2(G, Q);
            if (Pl4(G)) return Sl4(G, Q);
            if (Ml4(G)) return Rl4(Q, A);
            if (Tl4(G)) return await Ol4(A, G, Q);
            throw new H51.CredentialsProviderError(`Could not resolve credentials using profile: [${A}] in configuration/credentials file(s).`, {
                logger: Q.logger
            })
        }, "resolveProfileData"),
        jl4 = tG((A = {}) => async ({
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
            let Z = await CG0.parseKnownFiles(Q);
            return iw2(CG0.getProfileName({
                profile: A.profile ?? B?.profile
            }), Z, Q)
        }, "fromIni")
});