var ZJ2 = E((Sw5, QJ2) => {
    var {
        create: Ay4,
        defineProperty: n81,
        getOwnPropertyDescriptor: By4,
        getOwnPropertyNames: Qy4,
        getPrototypeOf: Zy4
    } = Object, Dy4 = Object.prototype.hasOwnProperty, rG = (A, B) => n81(A, "name", {
        value: B,
        configurable: !0
    }), Gy4 = (A, B) => {
        for (var Q in B) n81(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, eW2 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Qy4(B))
                if (!Dy4.call(A, D) && D !== Q) n81(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = By4(B, D)) || Z.enumerable
                })
        }
        return A
    }, N_ = (A, B, Q) => (Q = A != null ? Ay4(Zy4(A)) : {}, eW2(B || !A || !A.__esModule ? n81(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), Fy4 = (A) => eW2(n81({}, "__esModule", {
        value: !0
    }), A), AJ2 = {};
    Gy4(AJ2, {
        fromIni: () => Uy4
    });
    QJ2.exports = Fy4(AJ2);
    var DZ0 = G3(),
        L_ = aw(),
        i81 = Z9(),
        Iy4 = rG((A, B, Q) => {
            let Z = {
                EcsContainer: rG(async (D) => {
                    let {
                        fromHttp: G
                    } = await Promise.resolve().then(() => N_(c30())), {
                        fromContainerMetadata: F
                    } = await Promise.resolve().then(() => N_(TF()));
                    return Q?.debug("@aws-sdk/credential-provider-ini - credential_source is EcsContainer"), async () => i81.chain(G(D ?? {}), F(D))().then(ZZ0)
                }, "EcsContainer"),
                Ec2InstanceMetadata: rG(async (D) => {
                    Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Ec2InstanceMetadata");
                    let {
                        fromInstanceMetadata: G
                    } = await Promise.resolve().then(() => N_(TF()));
                    return async () => G(D)().then(ZZ0)
                }, "Ec2InstanceMetadata"),
                Environment: rG(async (D) => {
                    Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Environment");
                    let {
                        fromEnv: G
                    } = await Promise.resolve().then(() => N_(u30()));
                    return async () => G(D)().then(ZZ0)
                }, "Environment")
            };
            if (A in Z) return Z[A];
            else throw new i81.CredentialsProviderError(`Unsupported credential source in profile ${B}. Got ${A}, expected EcsContainer or Ec2InstanceMetadata or Environment.`, {
                logger: Q
            })
        }, "resolveCredentialSource"),
        ZZ0 = rG((A) => L_.setCredentialFeature(A, "CREDENTIALS_PROFILE_NAMED_PROVIDER", "p"), "setNamedProvider"),
        Yy4 = rG((A, {
            profile: B = "default",
            logger: Q
        } = {}) => {
            return Boolean(A) && typeof A === "object" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1 && ["undefined", "string"].indexOf(typeof A.external_id) > -1 && ["undefined", "string"].indexOf(typeof A.mfa_serial) > -1 && (Wy4(A, {
                profile: B,
                logger: Q
            }) || Jy4(A, {
                profile: B,
                logger: Q
            }))
        }, "isAssumeRoleProfile"),
        Wy4 = rG((A, {
            profile: B,
            logger: Q
        }) => {
            let Z = typeof A.source_profile === "string" && typeof A.credential_source === "undefined";
            if (Z) Q?.debug?.(`    ${B} isAssumeRoleWithSourceProfile source_profile=${A.source_profile}`);
            return Z
        }, "isAssumeRoleWithSourceProfile"),
        Jy4 = rG((A, {
            profile: B,
            logger: Q
        }) => {
            let Z = typeof A.credential_source === "string" && typeof A.source_profile === "undefined";
            if (Z) Q?.debug?.(`    ${B} isCredentialSourceProfile credential_source=${A.credential_source}`);
            return Z
        }, "isCredentialSourceProfile"),
        Xy4 = rG(async (A, B, Q, Z = {}) => {
            Q.logger?.debug("@aws-sdk/credential-provider-ini - resolveAssumeRoleCredentials (STS)");
            let D = B[A],
                {
                    source_profile: G,
                    region: F
                } = D;
            if (!Q.roleAssumer) {
                let {
                    getDefaultRoleAssumer: Y
                } = await Promise.resolve().then(() => N_(s70()));
                Q.roleAssumer = Y({
                    ...Q.clientConfig,
                    credentialProviderLogger: Q.logger,
                    parentClientConfig: {
                        ...Q?.parentClientConfig,
                        region: F ?? Q?.parentClientConfig?.region
                    }
                }, Q.clientPlugins)
            }
            if (G && G in Z) throw new i81.CredentialsProviderError(`Detected a cycle attempting to resolve credentials for profile ${DZ0.getProfileName(Q)}. Profiles visited: ` + Object.keys(Z).join(", "), {
                logger: Q.logger
            });
            Q.logger?.debug(`@aws-sdk/credential-provider-ini - finding credential resolver using ${G?`source_profile=[${G}]`:`profile=[${A}]`}`);
            let I = G ? BJ2(G, B, Q, {
                ...Z,
                [G]: !0
            }, rW2(B[G] ?? {})) : (await Iy4(D.credential_source, A, Q.logger)(Q))();
            if (rW2(D)) return I.then((Y) => L_.setCredentialFeature(Y, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"));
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
                    if (!Q.mfaCodeProvider) throw new i81.CredentialsProviderError(`Profile ${A} requires multi-factor authentication, but no MFA code callback was provided.`, {
                        logger: Q.logger,
                        tryNextLink: !1
                    });
                    Y.SerialNumber = W, Y.TokenCode = await Q.mfaCodeProvider(W)
                }
                let J = await I;
                return Q.roleAssumer(J, Y).then((X) => L_.setCredentialFeature(X, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"))
            }
        }, "resolveAssumeRoleCredentials"),
        rW2 = rG((A) => {
            return !A.role_arn && !!A.credential_source
        }, "isCredentialSourceWithoutRoleArn"),
        Vy4 = rG((A) => Boolean(A) && typeof A === "object" && typeof A.credential_process === "string", "isProcessProfile"),
        Ky4 = rG(async (A, B) => Promise.resolve().then(() => N_(t70())).then(({
            fromProcess: Q
        }) => Q({
            ...A,
            profile: B
        })().then((Z) => L_.setCredentialFeature(Z, "CREDENTIALS_PROFILE_PROCESS", "v"))), "resolveProcessCredentials"),
        Cy4 = rG(async (A, B, Q = {}) => {
            let {
                fromSSO: Z
            } = await Promise.resolve().then(() => N_(W70()));
            return Z({
                profile: A,
                logger: Q.logger,
                parentClientConfig: Q.parentClientConfig,
                clientConfig: Q.clientConfig
            })().then((D) => {
                if (B.sso_session) return L_.setCredentialFeature(D, "CREDENTIALS_PROFILE_SSO", "r");
                else return L_.setCredentialFeature(D, "CREDENTIALS_PROFILE_SSO_LEGACY", "t")
            })
        }, "resolveSsoCredentials"),
        Hy4 = rG((A) => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile"),
        oW2 = rG((A) => Boolean(A) && typeof A === "object" && typeof A.aws_access_key_id === "string" && typeof A.aws_secret_access_key === "string" && ["undefined", "string"].indexOf(typeof A.aws_session_token) > -1 && ["undefined", "string"].indexOf(typeof A.aws_account_id) > -1, "isStaticCredsProfile"),
        tW2 = rG(async (A, B) => {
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
            return L_.setCredentialFeature(Q, "CREDENTIALS_PROFILE", "n")
        }, "resolveStaticCredentials"),
        zy4 = rG((A) => Boolean(A) && typeof A === "object" && typeof A.web_identity_token_file === "string" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1, "isWebIdentityProfile"),
        Ey4 = rG(async (A, B) => Promise.resolve().then(() => N_(QZ0())).then(({
            fromTokenFile: Q
        }) => Q({
            webIdentityTokenFile: A.web_identity_token_file,
            roleArn: A.role_arn,
            roleSessionName: A.role_session_name,
            roleAssumerWithWebIdentity: B.roleAssumerWithWebIdentity,
            logger: B.logger,
            parentClientConfig: B.parentClientConfig
        })().then((Z) => L_.setCredentialFeature(Z, "CREDENTIALS_PROFILE_STS_WEB_ID_TOKEN", "q"))), "resolveWebIdentityCredentials"),
        BJ2 = rG(async (A, B, Q, Z = {}, D = !1) => {
            let G = B[A];
            if (Object.keys(Z).length > 0 && oW2(G)) return tW2(G, Q);
            if (D || Yy4(G, {
                    profile: A,
                    logger: Q.logger
                })) return Xy4(A, B, Q, Z);
            if (oW2(G)) return tW2(G, Q);
            if (zy4(G)) return Ey4(G, Q);
            if (Vy4(G)) return Ky4(Q, A);
            if (Hy4(G)) return await Cy4(A, G, Q);
            throw new i81.CredentialsProviderError(`Could not resolve credentials using profile: [${A}] in configuration/credentials file(s).`, {
                logger: Q.logger
            })
        }, "resolveProfileData"),
        Uy4 = rG((A = {}) => async ({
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
            let Z = await DZ0.parseKnownFiles(Q);
            return BJ2(DZ0.getProfileName({
                profile: A.profile ?? B?.profile
            }), Z, Q)
        }, "fromIni")
});