var ge1 = E((FQ5, o$A) => {
    var {
        defineProperty: NE1,
        getOwnPropertyDescriptor: lwQ,
        getOwnPropertyNames: p$A
    } = Object, pwQ = Object.prototype.hasOwnProperty, LE1 = (A, B) => NE1(A, "name", {
        value: B,
        configurable: !0
    }), iwQ = (A, B) => function Q() {
        return A && (B = A[p$A(A)[0]](A = 0)), B
    }, i$A = (A, B) => {
        for (var Q in B) NE1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, nwQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of p$A(B))
                if (!pwQ.call(A, D) && D !== Q) NE1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = lwQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, awQ = (A) => nwQ(NE1({}, "__esModule", {
        value: !0
    }), A), n$A = {};
    i$A(n$A, {
        GetRoleCredentialsCommand: () => he1.GetRoleCredentialsCommand,
        SSOClient: () => he1.SSOClient
    });
    var he1, swQ = iwQ({
            "src/loadSso.ts"() {
                he1 = CUA()
            }
        }),
        a$A = {};
    i$A(a$A, {
        fromSSO: () => owQ,
        isSsoProfile: () => s$A,
        validateSsoProfile: () => r$A
    });
    o$A.exports = awQ(a$A);
    var s$A = LE1((A) => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile"),
        c$A = jN(),
        rwQ = d$A(),
        ww = Z9(),
        qE1 = G3(),
        LQ1 = !1,
        l$A = LE1(async ({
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
                let b = await rwQ.fromSso({
                    profile: Y
                })();
                J = {
                    accessToken: b.token,
                    expiresAt: new Date(b.expiration).toISOString()
                }
            } catch (b) {
                throw new ww.CredentialsProviderError(b.message, {
                    tryNextLink: LQ1,
                    logger: W
                })
            } else try {
                J = await qE1.getSSOTokenFromFile(A)
            } catch (b) {
                throw new ww.CredentialsProviderError("The SSO session associated with this profile is invalid. To refresh this SSO session run aws sso login with the corresponding profile.", {
                    tryNextLink: LQ1,
                    logger: W
                })
            }
            if (new Date(J.expiresAt).getTime() - Date.now() <= 0) throw new ww.CredentialsProviderError("The SSO session associated with this profile has expired. To refresh this SSO session run aws sso login with the corresponding profile.", {
                tryNextLink: LQ1,
                logger: W
            });
            let {
                accessToken: V
            } = J, {
                SSOClient: K,
                GetRoleCredentialsCommand: C
            } = await Promise.resolve().then(() => (swQ(), n$A)), H = G || new K(Object.assign({}, F ?? {}, {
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
                throw new ww.CredentialsProviderError(b, {
                    tryNextLink: LQ1,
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
            if (!$ || !L || !N || !R) throw new ww.CredentialsProviderError("SSO returns an invalid temporary credential.", {
                tryNextLink: LQ1,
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
            if (B) c$A.setCredentialFeature(j, "CREDENTIALS_SSO", "s");
            else c$A.setCredentialFeature(j, "CREDENTIALS_SSO_LEGACY", "u");
            return j
        }, "resolveSSOCredentials"),
        r$A = LE1((A, B) => {
            let {
                sso_start_url: Q,
                sso_account_id: Z,
                sso_region: D,
                sso_role_name: G
            } = A;
            if (!Q || !Z || !D || !G) throw new ww.CredentialsProviderError(`Profile is configured with invalid SSO credentials. Required parameters "sso_account_id", "sso_region", "sso_role_name", "sso_start_url". Got ${Object.keys(A).join(", ")}
Reference: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html`, {
                tryNextLink: !1,
                logger: B
            });
            return A
        }, "validateSsoProfile"),
        owQ = LE1((A = {}) => async ({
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
            } = A, Y = qE1.getProfileName({
                profile: A.profile ?? B?.profile
            });
            if (!Q && !Z && !D && !G && !F) {
                let J = (await qE1.parseKnownFiles(A))[Y];
                if (!J) throw new ww.CredentialsProviderError(`Profile ${Y} was not found.`, {
                    logger: A.logger
                });
                if (!s$A(J)) throw new ww.CredentialsProviderError(`Profile ${Y} is not configured with SSO credentials.`, {
                    logger: A.logger
                });
                if (J?.sso_session) {
                    let $ = (await qE1.loadSsoSessionData(A))[J.sso_session],
                        L = ` configurations in profile ${Y} and sso-session ${J.sso_session}`;
                    if (D && D !== $.sso_region) throw new ww.CredentialsProviderError("Conflicting SSO region" + L, {
                        tryNextLink: !1,
                        logger: A.logger
                    });
                    if (Q && Q !== $.sso_start_url) throw new ww.CredentialsProviderError("Conflicting SSO start_url" + L, {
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
                } = r$A(J, A.logger);
                return l$A({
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
            } else if (!Q || !Z || !D || !G) throw new ww.CredentialsProviderError('Incomplete configuration. The fromSSO() argument hash must include "ssoStartUrl", "ssoAccountId", "ssoRegion", "ssoRoleName"', {
                tryNextLink: !1,
                logger: A.logger
            });
            else return l$A({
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