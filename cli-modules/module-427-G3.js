var G3 = E((b15, L91) => {
    var {
        defineProperty: lC1,
        getOwnPropertyDescriptor: Br9,
        getOwnPropertyNames: Qr9
    } = Object, Zr9 = Object.prototype.hasOwnProperty, Az = (A, B) => lC1(A, "name", {
        value: B,
        configurable: !0
    }), Dr9 = (A, B) => {
        for (var Q in B) lC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, sa1 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Qr9(B))
                if (!Zr9.call(A, D) && D !== Q) lC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Br9(B, D)) || Z.enumerable
                })
        }
        return A
    }, oa1 = (A, B, Q) => (sa1(A, B, "default"), Q && sa1(Q, B, "default")), Gr9 = (A) => sa1(lC1({}, "__esModule", {
        value: !0
    }), A), N91 = {};
    Dr9(N91, {
        CONFIG_PREFIX_SEPARATOR: () => Mh,
        DEFAULT_PROFILE: () => X6A,
        ENV_PROFILE: () => J6A,
        getProfileName: () => Fr9,
        loadSharedConfigFiles: () => K6A,
        loadSsoSessionData: () => wr9,
        parseKnownFiles: () => qr9
    });
    L91.exports = Gr9(N91);
    oa1(N91, rp(), L91.exports);
    var J6A = "AWS_PROFILE",
        X6A = "default",
        Fr9 = Az((A) => A.profile || process.env[J6A] || X6A, "getProfileName");
    oa1(N91, ia1(), L91.exports);
    oa1(N91, s4A(), L91.exports);
    var dC1 = G6A(),
        Ir9 = Az((A) => Object.entries(A).filter(([B]) => {
            let Q = B.indexOf(Mh);
            if (Q === -1) return !1;
            return Object.values(dC1.IniSectionType).includes(B.substring(0, Q))
        }).reduce((B, [Q, Z]) => {
            let D = Q.indexOf(Mh),
                G = Q.substring(0, D) === dC1.IniSectionType.PROFILE ? Q.substring(D + 1) : Q;
            return B[G] = Z, B
        }, {
            ...A.default && {
                default: A.default
            }
        }), "getConfigData"),
        cC1 = W1("path"),
        Yr9 = rp(),
        Wr9 = "AWS_CONFIG_FILE",
        V6A = Az(() => process.env[Wr9] || cC1.join(Yr9.getHomeDir(), ".aws", "config"), "getConfigFilepath"),
        Jr9 = rp(),
        Xr9 = "AWS_SHARED_CREDENTIALS_FILE",
        Vr9 = Az(() => process.env[Xr9] || cC1.join(Jr9.getHomeDir(), ".aws", "credentials"), "getCredentialsFilepath"),
        Kr9 = rp(),
        Cr9 = /^([\w-]+)\s(["'])?([\w-@\+\.%:/]+)\2$/,
        Hr9 = ["__proto__", "profile __proto__"],
        ra1 = Az((A) => {
            let B = {},
                Q, Z;
            for (let D of A.split(/\r?\n/)) {
                let G = D.split(/(^|\s)[;#]/)[0].trim();
                if (G[0] === "[" && G[G.length - 1] === "]") {
                    Q = void 0, Z = void 0;
                    let I = G.substring(1, G.length - 1),
                        Y = Cr9.exec(I);
                    if (Y) {
                        let [, W, , J] = Y;
                        if (Object.values(dC1.IniSectionType).includes(W)) Q = [W, J].join(Mh)
                    } else Q = I;
                    if (Hr9.includes(I)) throw new Error(`Found invalid profile name "${I}"`)
                } else if (Q) {
                    let I = G.indexOf("=");
                    if (![0, -1].includes(I)) {
                        let [Y, W] = [G.substring(0, I).trim(), G.substring(I + 1).trim()];
                        if (W === "") Z = Y;
                        else {
                            if (Z && D.trimStart() === D) Z = void 0;
                            B[Q] = B[Q] || {};
                            let J = Z ? [Z, Y].join(Mh) : Y;
                            B[Q][J] = W
                        }
                    }
                }
            }
            return B
        }, "parseIni"),
        Y6A = aa1(),
        W6A = Az(() => ({}), "swallowError"),
        Mh = ".",
        K6A = Az(async (A = {}) => {
            let {
                filepath: B = Vr9(),
                configFilepath: Q = V6A()
            } = A, Z = Kr9.getHomeDir(), D = "~/", G = B;
            if (B.startsWith("~/")) G = cC1.join(Z, B.slice(2));
            let F = Q;
            if (Q.startsWith("~/")) F = cC1.join(Z, Q.slice(2));
            let I = await Promise.all([Y6A.slurpFile(F, {
                ignoreCache: A.ignoreCache
            }).then(ra1).then(Ir9).catch(W6A), Y6A.slurpFile(G, {
                ignoreCache: A.ignoreCache
            }).then(ra1).catch(W6A)]);
            return {
                configFile: I[0],
                credentialsFile: I[1]
            }
        }, "loadSharedConfigFiles"),
        zr9 = Az((A) => Object.entries(A).filter(([B]) => B.startsWith(dC1.IniSectionType.SSO_SESSION + Mh)).reduce((B, [Q, Z]) => ({
            ...B,
            [Q.substring(Q.indexOf(Mh) + 1)]: Z
        }), {}), "getSsoSessionData"),
        Er9 = aa1(),
        Ur9 = Az(() => ({}), "swallowError"),
        wr9 = Az(async (A = {}) => Er9.slurpFile(A.configFilepath ?? V6A()).then(ra1).then(zr9).catch(Ur9), "loadSsoSessionData"),
        $r9 = Az((...A) => {
            let B = {};
            for (let Q of A)
                for (let [Z, D] of Object.entries(Q))
                    if (B[Z] !== void 0) Object.assign(B[Z], D);
                    else B[Z] = D;
            return B
        }, "mergeConfigFiles"),
        qr9 = Az(async (A) => {
            let B = await K6A(A);
            return $r9(B.configFile, B.credentialsFile)
        }, "parseKnownFiles")
});