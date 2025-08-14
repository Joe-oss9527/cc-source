var W70 = E((Jw5, DY2) => {
    var {
        defineProperty: lL1,
        getOwnPropertyDescriptor: RP4,
        getOwnPropertyNames: tI2
    } = Object, OP4 = Object.prototype.hasOwnProperty, pL1 = (A, B) => lL1(A, "name", {
        value: B,
        configurable: !0
    }), TP4 = (A, B) => function Q() {
        return A && (B = A[tI2(A)[0]](A = 0)), B
    }, eI2 = (A, B) => {
        for (var Q in B) lL1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, PP4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of tI2(B))
                if (!OP4.call(A, D) && D !== Q) lL1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = RP4(B, D)) || Z.enumerable
                })
        }
        return A
    }, SP4 = (A) => PP4(lL1({}, "__esModule", {
        value: !0
    }), A), AY2 = {};
    eI2(AY2, {
        GetRoleCredentialsCommand: () => Y70.GetRoleCredentialsCommand,
        SSOClient: () => Y70.SSOClient
    });
    var Y70, jP4 = TP4({
            "src/loadSso.ts"() {
                Y70 = xF2()
            }
        }),
        BY2 = {};
    eI2(BY2, {
        fromSSO: () => kP4,
        isSsoProfile: () => QY2,
        validateSsoProfile: () => ZY2
    });
    DY2.exports = SP4(BY2);
    var QY2 = pL1((A) => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile"),
        rI2 = aw(),
        yP4 = sI2(),
        sw = Z9(),
        cL1 = G3(),
        c81 = !1,
        oI2 = pL1(async ({
            ssoStartUrl: A,
            ssoSession: B,
            ssoAccountId: Q,
            ssoRegion: Z,
            ssoRoleName: D,
            ssoClient: G,
            clientConfig: F,
            parentClientConfig: I,
            profile: Y,
            logger: W
        }) => {
            let J, X = "To refresh this SSO session run aws sso login with the corresponding profile.";
            if (B) try {
                let b = await yP4.fromSso({
                    profile: Y
                })();
                J = {
                    accessToken: b.token,
                    expiresAt: new Date(b.expiration).toISOString()
                }
            } catch (b) {
                throw new sw.CredentialsProviderError(b.message, {
                    tryNextLink: c81,
                    logger: W
                })
            } else try {
                J = await cL1.getSSOTokenFromFile(A)
            } catch (b) {
                throw new sw.CredentialsProviderError("The SSO session associated with this profile is invalid. To refresh this SSO session run aws sso login with the corresponding profile.", {
                    tryNextLink: c81,
                    logger: W
                })
            }
            if (new Date(J.expiresAt).getTime() - Date.now() <= 0) throw new sw.CredentialsProviderError("The SSO session associated with this profile has expired. To refresh this SSO session run aws sso login with the corresponding profile.", {
                tryNextLink: c81,
                logger: W
            });
            let {
                accessToken: V
            } = J, {
                SSOClient: K,
                GetRoleCredentialsCommand: C
            } = await Promise.resolve().then(() => (jP4(), AY2)), H = G || new K(Object.assign({}, F ?? {}, {
                logger: F?.logger ?? I?.logger,
                region: F?.region ?? Z
            })), z;
            try {
                z = await H.send(new C({
                    accountId: Q,
                    roleName: D,
                    accessToken: V
                }))
            } catch (b) {
                throw new sw.CredentialsProviderError(b, {
                    tryNextLink: c81,
                    logger: W
                })
            }
            let {
                roleCredentials: {
                    accessKeyId: $,
                    secretAccessKey: L,
                    sessionToken: N,
                    expiration: R,
                    credentialScope: O,
                    accountId: P
                } = {}
            } = z;
            if (!$ || !L || !N || !R) throw new sw.CredentialsProviderError("SSO returns an invalid temporary credential.", {
                tryNextLink: c81,
                logger: W
            });
            let j = {
                accessKeyId: $,
                secretAccessKey: L,
                sessionToken: N,
                expiration: new Date(R),
                ...O && {
                    credentialScope: O
                },
                ...P && {
                    accountId: P
                }
            };
            if (B) rI2.setCredentialFeature(j, "CREDENTIALS_SSO", "s");
            else rI2.setCredentialFeature(j, "CREDENTIALS_SSO_LEGACY", "u");
            return j
        }, "resolveSSOCredentials"),
        ZY2 = pL1((A, B) => {
            let {
                sso_start_url: Q,
                sso_account_id: Z,
                sso_region: D,
                sso_role_name: G
            } = A;
            if (!Q || !Z || !D || !G) throw new sw.CredentialsProviderError(`Profile is configured with invalid SSO credentials. Required parameters "sso_account_id", "sso_region", "sso_role_name", "sso_start_url". Got ${Object.keys(A).join(", ")}
Reference: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html`, {
                tryNextLink: !1,
                logger: B
            });
            return A
        }, "validateSsoProfile"),
        kP4 = pL1((A = {}) => async ({
            callerClientConfig: B
        } = {}) => {
            A.logger?.debug("@aws-sdk/credential-provider-sso - fromSSO");
            let {
                ssoStartUrl: Q,
                ssoAccountId: Z,
                ssoRegion: D,
                ssoRoleName: G,
                ssoSession: F
            } = A, {
                ssoClient: I
            } = A, Y = cL1.getProfileName({
                profile: A.profile ?? B?.profile
            });
            if (!Q && !Z && !D && !G && !F) {
                let J = (await cL1.parseKnownFiles(A))[Y];
                if (!J) throw new sw.CredentialsProviderError(`Profile ${Y} was not found.`, {
                    logger: A.logger
                });
                if (!QY2(J)) throw new sw.CredentialsProviderError(`Profile ${Y} is not configured with SSO credentials.`, {
                    logger: A.logger
                });
                if (J?.sso_session) {
                    let $ = (await cL1.loadSsoSessionData(A))[J.sso_session],
                        L = ` configurations in profile ${Y} and sso-session ${J.sso_session}`;
                    if (D && D !== $.sso_region) throw new sw.CredentialsProviderError("Conflicting SSO region" + L, {
                        tryNextLink: !1,
                        logger: A.logger
                    });
                    if (Q && Q !== $.sso_start_url) throw new sw.CredentialsProviderError("Conflicting SSO start_url" + L, {
                        tryNextLink: !1,
                        logger: A.logger
                    });
                    J.sso_region = $.sso_region, J.sso_start_url = $.sso_start_url
                }
                let {
                    sso_start_url: X,
                    sso_account_id: V,
                    sso_region: K,
                    sso_role_name: C,
                    sso_session: H
                } = ZY2(J, A.logger);
                return oI2({
                    ssoStartUrl: X,
                    ssoSession: H,
                    ssoAccountId: V,
                    ssoRegion: K,
                    ssoRoleName: C,
                    ssoClient: I,
                    clientConfig: A.clientConfig,
                    parentClientConfig: A.parentClientConfig,
                    profile: Y
                })
            } else if (!Q || !Z || !D || !G) throw new sw.CredentialsProviderError('Incomplete configuration. The fromSSO() argument hash must include "ssoStartUrl", "ssoAccountId", "ssoRegion", "ssoRoleName"', {
                tryNextLink: !1,
                logger: A.logger
            });
            else return oI2({
                ssoStartUrl: Q,
                ssoSession: F,
                ssoAccountId: Z,
                ssoRegion: D,
                ssoRoleName: G,
                ssoClient: I,
                clientConfig: A.clientConfig,
                parentClientConfig: A.parentClientConfig,
                profile: Y
            })
        }, "fromSSO")
});