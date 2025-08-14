var Dr1 = E((JA5, wDA) => {
    var {
        defineProperty: OH1,
        getOwnPropertyDescriptor: n9Q,
        getOwnPropertyNames: KDA
    } = Object, a9Q = Object.prototype.hasOwnProperty, TH1 = (A, B) => OH1(A, "name", {
        value: B,
        configurable: !0
    }), s9Q = (A, B) => function Q() {
        return A && (B = A[KDA(A)[0]](A = 0)), B
    }, CDA = (A, B) => {
        for (var Q in B) OH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, r9Q = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of KDA(B))
                if (!a9Q.call(A, D) && D !== Q) OH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = n9Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, o9Q = (A) => r9Q(OH1({}, "__esModule", {
        value: !0
    }), A), HDA = {};
    CDA(HDA, {
        GetRoleCredentialsCommand: () => Zr1.GetRoleCredentialsCommand,
        SSOClient: () => Zr1.SSOClient
    });
    var Zr1, t9Q = s9Q({
            "src/loadSso.ts"() {
                Zr1 = r7A()
            }
        }),
        zDA = {};
    CDA(zDA, {
        fromSSO: () => AQQ,
        isSsoProfile: () => EDA,
        validateSsoProfile: () => UDA
    });
    wDA.exports = o9Q(zDA);
    var EDA = TH1((A) => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile"),
        XDA = Ww(),
        e9Q = Qr1(),
        Cw = Z9(),
        RH1 = G3(),
        h91 = !1,
        VDA = TH1(async ({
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
                let b = await e9Q.fromSso({
                    profile: Y
                })();
                J = {
                    accessToken: b.token,
                    expiresAt: new Date(b.expiration).toISOString()
                }
            } catch (b) {
                throw new Cw.CredentialsProviderError(b.message, {
                    tryNextLink: h91,
                    logger: W
                })
            } else try {
                J = await RH1.getSSOTokenFromFile(A)
            } catch (b) {
                throw new Cw.CredentialsProviderError("The SSO session associated with this profile is invalid. To refresh this SSO session run aws sso login with the corresponding profile.", {
                    tryNextLink: h91,
                    logger: W
                })
            }
            if (new Date(J.expiresAt).getTime() - Date.now() <= 0) throw new Cw.CredentialsProviderError("The SSO session associated with this profile has expired. To refresh this SSO session run aws sso login with the corresponding profile.", {
                tryNextLink: h91,
                logger: W
            });
            let {
                accessToken: V
            } = J, {
                SSOClient: K,
                GetRoleCredentialsCommand: C
            } = await Promise.resolve().then(() => (t9Q(), HDA)), H = G || new K(Object.assign({}, F ?? {}, {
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
                throw new Cw.CredentialsProviderError(b, {
                    tryNextLink: h91,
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
            if (!$ || !L || !N || !R) throw new Cw.CredentialsProviderError("SSO returns an invalid temporary credential.", {
                tryNextLink: h91,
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
            if (B) XDA.setCredentialFeature(j, "CREDENTIALS_SSO", "s");
            else XDA.setCredentialFeature(j, "CREDENTIALS_SSO_LEGACY", "u");
            return j
        }, "resolveSSOCredentials"),
        UDA = TH1((A, B) => {
            let {
                sso_start_url: Q,
                sso_account_id: Z,
                sso_region: D,
                sso_role_name: G
            } = A;
            if (!Q || !Z || !D || !G) throw new Cw.CredentialsProviderError(`Profile is configured with invalid SSO credentials. Required parameters "sso_account_id", "sso_region", "sso_role_name", "sso_start_url". Got ${Object.keys(A).join(", ")}
Reference: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html`, {
                tryNextLink: !1,
                logger: B
            });
            return A
        }, "validateSsoProfile"),
        AQQ = TH1((A = {}) => async ({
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
            } = A, Y = RH1.getProfileName({
                profile: A.profile ?? B?.profile
            });
            if (!Q && !Z && !D && !G && !F) {
                let J = (await RH1.parseKnownFiles(A))[Y];
                if (!J) throw new Cw.CredentialsProviderError(`Profile ${Y} was not found.`, {
                    logger: A.logger
                });
                if (!EDA(J)) throw new Cw.CredentialsProviderError(`Profile ${Y} is not configured with SSO credentials.`, {
                    logger: A.logger
                });
                if (J?.sso_session) {
                    let $ = (await RH1.loadSsoSessionData(A))[J.sso_session],
                        L = ` configurations in profile ${Y} and sso-session ${J.sso_session}`;
                    if (D && D !== $.sso_region) throw new Cw.CredentialsProviderError("Conflicting SSO region" + L, {
                        tryNextLink: !1,
                        logger: A.logger
                    });
                    if (Q && Q !== $.sso_start_url) throw new Cw.CredentialsProviderError("Conflicting SSO start_url" + L, {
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
                } = UDA(J, A.logger);
                return VDA({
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
            } else if (!Q || !Z || !D || !G) throw new Cw.CredentialsProviderError('Incomplete configuration. The fromSSO() argument hash must include "ssoStartUrl", "ssoAccountId", "ssoRegion", "ssoRoleName"', {
                tryNextLink: !1,
                logger: A.logger
            });
            else return VDA({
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