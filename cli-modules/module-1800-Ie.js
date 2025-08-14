var Ie = E((RM, pQB) => {
    var {
        MAX_SAFE_COMPONENT_LENGTH: RK0,
        MAX_SAFE_BUILD_LENGTH: jR6,
        MAX_LENGTH: yR6
    } = d71(), kR6 = m71();
    RM = pQB.exports = {};
    var _R6 = RM.re = [],
        xR6 = RM.safeRe = [],
        HB = RM.src = [],
        vR6 = RM.safeSrc = [],
        zB = RM.t = {},
        bR6 = 0,
        OK0 = "[a-zA-Z0-9-]",
        fR6 = [
            ["\\s", 1],
            ["\\d", yR6],
            [OK0, jR6]
        ],
        hR6 = (A) => {
            for (let [B, Q] of fR6) A = A.split(`${B}*`).join(`${B}{0,${Q}}`).split(`${B}+`).join(`${B}{1,${Q}}`);
            return A
        },
        A4 = (A, B, Q) => {
            let Z = hR6(B),
                D = bR6++;
            kR6(A, D, B), zB[A] = D, HB[D] = B, vR6[D] = Z, _R6[D] = new RegExp(B, Q ? "g" : void 0), xR6[D] = new RegExp(Z, Q ? "g" : void 0)
        };
    A4("NUMERICIDENTIFIER", "0|[1-9]\\d*");
    A4("NUMERICIDENTIFIERLOOSE", "\\d+");
    A4("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${OK0}*`);
    A4("MAINVERSION", `(${HB[zB.NUMERICIDENTIFIER]})\\.(${HB[zB.NUMERICIDENTIFIER]})\\.(${HB[zB.NUMERICIDENTIFIER]})`);
    A4("MAINVERSIONLOOSE", `(${HB[zB.NUMERICIDENTIFIERLOOSE]})\\.(${HB[zB.NUMERICIDENTIFIERLOOSE]})\\.(${HB[zB.NUMERICIDENTIFIERLOOSE]})`);
    A4("PRERELEASEIDENTIFIER", `(?:${HB[zB.NUMERICIDENTIFIER]}|${HB[zB.NONNUMERICIDENTIFIER]})`);
    A4("PRERELEASEIDENTIFIERLOOSE", `(?:${HB[zB.NUMERICIDENTIFIERLOOSE]}|${HB[zB.NONNUMERICIDENTIFIER]})`);
    A4("PRERELEASE", `(?:-(${HB[zB.PRERELEASEIDENTIFIER]}(?:\\.${HB[zB.PRERELEASEIDENTIFIER]})*))`);
    A4("PRERELEASELOOSE", `(?:-?(${HB[zB.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${HB[zB.PRERELEASEIDENTIFIERLOOSE]})*))`);
    A4("BUILDIDENTIFIER", `${OK0}+`);
    A4("BUILD", `(?:\\+(${HB[zB.BUILDIDENTIFIER]}(?:\\.${HB[zB.BUILDIDENTIFIER]})*))`);
    A4("FULLPLAIN", `v?${HB[zB.MAINVERSION]}${HB[zB.PRERELEASE]}?${HB[zB.BUILD]}?`);
    A4("FULL", `^${HB[zB.FULLPLAIN]}$`);
    A4("LOOSEPLAIN", `[v=\\s]*${HB[zB.MAINVERSIONLOOSE]}${HB[zB.PRERELEASELOOSE]}?${HB[zB.BUILD]}?`);
    A4("LOOSE", `^${HB[zB.LOOSEPLAIN]}$`);
    A4("GTLT", "((?:<|>)?=?)");
    A4("XRANGEIDENTIFIERLOOSE", `${HB[zB.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
    A4("XRANGEIDENTIFIER", `${HB[zB.NUMERICIDENTIFIER]}|x|X|\\*`);
    A4("XRANGEPLAIN", `[v=\\s]*(${HB[zB.XRANGEIDENTIFIER]})(?:\\.(${HB[zB.XRANGEIDENTIFIER]})(?:\\.(${HB[zB.XRANGEIDENTIFIER]})(?:${HB[zB.PRERELEASE]})?${HB[zB.BUILD]}?)?)?`);
    A4("XRANGEPLAINLOOSE", `[v=\\s]*(${HB[zB.XRANGEIDENTIFIERLOOSE]})(?:\\.(${HB[zB.XRANGEIDENTIFIERLOOSE]})(?:\\.(${HB[zB.XRANGEIDENTIFIERLOOSE]})(?:${HB[zB.PRERELEASELOOSE]})?${HB[zB.BUILD]}?)?)?`);
    A4("XRANGE", `^${HB[zB.GTLT]}\\s*${HB[zB.XRANGEPLAIN]}$`);
    A4("XRANGELOOSE", `^${HB[zB.GTLT]}\\s*${HB[zB.XRANGEPLAINLOOSE]}$`);
    A4("COERCEPLAIN", `(^|[^\\d])(\\d{1,${RK0}})(?:\\.(\\d{1,${RK0}}))?(?:\\.(\\d{1,${RK0}}))?`);
    A4("COERCE", `${HB[zB.COERCEPLAIN]}(?:$|[^\\d])`);
    A4("COERCEFULL", HB[zB.COERCEPLAIN] + `(?:${HB[zB.PRERELEASE]})?(?:${HB[zB.BUILD]})?(?:$|[^\\d])`);
    A4("COERCERTL", HB[zB.COERCE], !0);
    A4("COERCERTLFULL", HB[zB.COERCEFULL], !0);
    A4("LONETILDE", "(?:~>?)");
    A4("TILDETRIM", `(\\s*)${HB[zB.LONETILDE]}\\s+`, !0);
    RM.tildeTrimReplace = "$1~";
    A4("TILDE", `^${HB[zB.LONETILDE]}${HB[zB.XRANGEPLAIN]}$`);
    A4("TILDELOOSE", `^${HB[zB.LONETILDE]}${HB[zB.XRANGEPLAINLOOSE]}$`);
    A4("LONECARET", "(?:\\^)");
    A4("CARETTRIM", `(\\s*)${HB[zB.LONECARET]}\\s+`, !0);
    RM.caretTrimReplace = "$1^";
    A4("CARET", `^${HB[zB.LONECARET]}${HB[zB.XRANGEPLAIN]}$`);
    A4("CARETLOOSE", `^${HB[zB.LONECARET]}${HB[zB.XRANGEPLAINLOOSE]}$`);
    A4("COMPARATORLOOSE", `^${HB[zB.GTLT]}\\s*(${HB[zB.LOOSEPLAIN]})$|^$`);
    A4("COMPARATOR", `^${HB[zB.GTLT]}\\s*(${HB[zB.FULLPLAIN]})$|^$`);
    A4("COMPARATORTRIM", `(\\s*)${HB[zB.GTLT]}\\s*(${HB[zB.LOOSEPLAIN]}|${HB[zB.XRANGEPLAIN]})`, !0);
    RM.comparatorTrimReplace = "$1$2$3";
    A4("HYPHENRANGE", `^\\s*(${HB[zB.XRANGEPLAIN]})\\s+-\\s+(${HB[zB.XRANGEPLAIN]})\\s*$`);
    A4("HYPHENRANGELOOSE", `^\\s*(${HB[zB.XRANGEPLAINLOOSE]})\\s+-\\s+(${HB[zB.XRANGEPLAINLOOSE]})\\s*$`);
    A4("STAR", "(<|>)?=?\\s*\\*");
    A4("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
    A4("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$")
});