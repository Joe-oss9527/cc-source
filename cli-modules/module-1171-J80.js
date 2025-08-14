var J80 = E((az5, q42) => {
    var {
        defineProperty: hN1,
        getOwnPropertyDescriptor: tC4,
        getOwnPropertyNames: H42
    } = Object, eC4 = Object.prototype.hasOwnProperty, gN1 = (A, B) => hN1(A, "name", {
        value: B,
        configurable: !0
    }), AH4 = (A, B) => function Q() {
        return A && (B = A[H42(A)[0]](A = 0)), B
    }, z42 = (A, B) => {
        for (var Q in B) hN1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, BH4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of H42(B))
                if (!eC4.call(A, D) && D !== Q) hN1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = tC4(B, D)) || Z.enumerable
                })
        }
        return A
    }, QH4 = (A) => BH4(hN1({}, "__esModule", {
        value: !0
    }), A), E42 = {};
    z42(E42, {
        GetRoleCredentialsCommand: () => W80.GetRoleCredentialsCommand,
        SSOClient: () => W80.SSOClient
    });
    var W80, ZH4 = AH4({
            "src/loadSso.ts"() {
                W80 = o92()
            }
        }),
        U42 = {};
    z42(U42, {
        fromSSO: () => GH4,
        isSsoProfile: () => w42,
        validateSsoProfile: () => $42
    });
    q42.exports = QH4(U42);
    var w42 = gN1((A) => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile"),
        K42 = hz(),
        DH4 = V42(),
        nw = Z9(),
        fN1 = G3(),
        q81 = !1,
        C42 = gN1(async ({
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
                let b = await DH4.fromSso({
                    profile: Y
                })();
                J = {
                    accessToken: b.token,
                    expiresAt: new Date(b.expiration).toISOString()
                }
            } catch (b) {
                throw new nw.CredentialsProviderError(b.message, {
                    tryNextLink: q81,
                    logger: W
                })
            } else try {
                J = await fN1.getSSOTokenFromFile(A)
            } catch (b) {
                throw new nw.CredentialsProviderError("The SSO session associated with this profile is invalid. To refresh this SSO session run aws sso login with the corresponding profile.", {
                    tryNextLink: q81,
                    logger: W
                })
            }
            if (new Date(J.expiresAt).getTime() - Date.now() <= 0) throw new nw.CredentialsProviderError("The SSO session associated with this profile has expired. To refresh this SSO session run aws sso login with the corresponding profile.", {
                tryNextLink: q81,
                logger: W
            });
            let {
                accessToken: V
            } = J, {
                SSOClient: K,
                GetRoleCredentialsCommand: C
            } = await Promise.resolve().then(() => (ZH4(), E42)), H = G || new K(Object.assign({}, F ?? {}, {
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
                throw new nw.CredentialsProviderError(b, {
                    tryNextLink: q81,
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
            if (!$ || !L || !N || !R) throw new nw.CredentialsProviderError("SSO returns an invalid temporary credential.", {
                tryNextLink: q81,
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
            if (B) K42.setCredentialFeature(j, "CREDENTIALS_SSO", "s");
            else K42.setCredentialFeature(j, "CREDENTIALS_SSO_LEGACY", "u");
            return j
        }, "resolveSSOCredentials"),
        $42 = gN1((A, B) => {
            let {
                sso_start_url: Q,
                sso_account_id: Z,
                sso_region: D,
                sso_role_name: G
            } = A;
            if (!Q || !Z || !D || !G) throw new nw.CredentialsProviderError(`Profile is configured with invalid SSO credentials. Required parameters "sso_account_id", "sso_region", "sso_role_name", "sso_start_url". Got ${Object.keys(A).join(", ")}
Reference: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html`, {
                tryNextLink: !1,
                logger: B
            });
            return A
        }, "validateSsoProfile"),
        GH4 = gN1((A = {}) => async ({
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
            } = A, Y = fN1.getProfileName({
                profile: A.profile ?? B?.profile
            });
            if (!Q && !Z && !D && !G && !F) {
                let J = (await fN1.parseKnownFiles(A))[Y];
                if (!J) throw new nw.CredentialsProviderError(`Profile ${Y} was not found.`, {
                    logger: A.logger
                });
                if (!w42(J)) throw new nw.CredentialsProviderError(`Profile ${Y} is not configured with SSO credentials.`, {
                    logger: A.logger
                });
                if (J?.sso_session) {
                    let $ = (await fN1.loadSsoSessionData(A))[J.sso_session],
                        L = ` configurations in profile ${Y} and sso-session ${J.sso_session}`;
                    if (D && D !== $.sso_region) throw new nw.CredentialsProviderError("Conflicting SSO region" + L, {
                        tryNextLink: !1,
                        logger: A.logger
                    });
                    if (Q && Q !== $.sso_start_url) throw new nw.CredentialsProviderError("Conflicting SSO start_url" + L, {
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
                } = $42(J, A.logger);
                return C42({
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
            } else if (!Q || !Z || !D || !G) throw new nw.CredentialsProviderError('Incomplete configuration. The fromSSO() argument hash must include "ssoStartUrl", "ssoAccountId", "ssoRegion", "ssoRoleName"', {
                tryNextLink: !1,
                logger: A.logger
            });
            else return C42({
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