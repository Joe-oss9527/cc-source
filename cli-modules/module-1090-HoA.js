var HoA = E((MJ5, CoA) => {
    function JoA(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function Zs(A) {
        return v3("(?=", A, ")")
    }

    function v3(...A) {
        return A.map((Q) => JoA(Q)).join("")
    }

    function aJ(...A) {
        return "(" + A.map((Q) => JoA(Q)).join("|") + ")"
    }
    var vQ0 = (A) => v3(/\b/, A, /\w$/.test(A) ? /\b/ : /\B/),
        IoA = ["Protocol", "Type"].map(vQ0),
        yQ0 = ["init", "self"].map(vQ0),
        s34 = ["Any", "Self"],
        kQ0 = ["associatedtype", "async", "await", /as\?/, /as!/, "as", "break", "case", "catch", "class", "continue", "convenience", "default", "defer", "deinit", "didSet", "do", "dynamic", "else", "enum", "extension", "fallthrough", /fileprivate\(set\)/, "fileprivate", "final", "for", "func", "get", "guard", "if", "import", "indirect", "infix", /init\?/, /init!/, "inout", /internal\(set\)/, "internal", "in", "is", "lazy", "let", "mutating", "nonmutating", /open\(set\)/, "open", "operator", "optional", "override", "postfix", "precedencegroup", "prefix", /private\(set\)/, "private", "protocol", /public\(set\)/, "public", "repeat", "required", "rethrows", "return", "set", "some", "static", "struct", "subscript", "super", "switch", "throws", "throw", /try\?/, /try!/, "try", "typealias", /unowned\(safe\)/, /unowned\(unsafe\)/, "unowned", "var", "weak", "where", "while", "willSet"],
        YoA = ["false", "nil", "true"],
        r34 = ["assignment", "associativity", "higherThan", "left", "lowerThan", "none", "right"],
        o34 = ["#colorLiteral", "#column", "#dsohandle", "#else", "#elseif", "#endif", "#error", "#file", "#fileID", "#fileLiteral", "#filePath", "#function", "#if", "#imageLiteral", "#keyPath", "#line", "#selector", "#sourceLocation", "#warn_unqualified_access", "#warning"],
        WoA = ["abs", "all", "any", "assert", "assertionFailure", "debugPrint", "dump", "fatalError", "getVaList", "isKnownUniquelyReferenced", "max", "min", "numericCast", "pointwiseMax", "pointwiseMin", "precondition", "preconditionFailure", "print", "readLine", "repeatElement", "sequence", "stride", "swap", "swift_unboxFromSwiftValueWithType", "transcode", "type", "unsafeBitCast", "unsafeDowncast", "withExtendedLifetime", "withUnsafeMutablePointer", "withUnsafePointer", "withVaList", "withoutActuallyEscaping", "zip"],
        XoA = aJ(/[/=\-+!*%<>&|^~?]/, /[\u00A1-\u00A7]/, /[\u00A9\u00AB]/, /[\u00AC\u00AE]/, /[\u00B0\u00B1]/, /[\u00B6\u00BB\u00BF\u00D7\u00F7]/, /[\u2016-\u2017]/, /[\u2020-\u2027]/, /[\u2030-\u203E]/, /[\u2041-\u2053]/, /[\u2055-\u205E]/, /[\u2190-\u23FF]/, /[\u2500-\u2775]/, /[\u2794-\u2BFF]/, /[\u2E00-\u2E7F]/, /[\u3001-\u3003]/, /[\u3008-\u3020]/, /[\u3030]/),
        VoA = aJ(XoA, /[\u0300-\u036F]/, /[\u1DC0-\u1DFF]/, /[\u20D0-\u20FF]/, /[\uFE00-\uFE0F]/, /[\uFE20-\uFE2F]/),
        _Q0 = v3(XoA, VoA, "*"),
        KoA = aJ(/[a-zA-Z_]/, /[\u00A8\u00AA\u00AD\u00AF\u00B2-\u00B5\u00B7-\u00BA]/, /[\u00BC-\u00BE\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF]/, /[\u0100-\u02FF\u0370-\u167F\u1681-\u180D\u180F-\u1DBF]/, /[\u1E00-\u1FFF]/, /[\u200B-\u200D\u202A-\u202E\u203F-\u2040\u2054\u2060-\u206F]/, /[\u2070-\u20CF\u2100-\u218F\u2460-\u24FF\u2776-\u2793]/, /[\u2C00-\u2DFF\u2E80-\u2FFF]/, /[\u3004-\u3007\u3021-\u302F\u3031-\u303F\u3040-\uD7FF]/, /[\uF900-\uFD3D\uFD40-\uFDCF\uFDF0-\uFE1F\uFE30-\uFE44]/, /[\uFE47-\uFEFE\uFF00-\uFFFD]/),
        d$1 = aJ(KoA, /\d/, /[\u0300-\u036F\u1DC0-\u1DFF\u20D0-\u20FF\uFE20-\uFE2F]/),
        ET = v3(KoA, d$1, "*"),
        xQ0 = v3(/[A-Z]/, d$1, "*"),
        t34 = ["autoclosure", v3(/convention\(/, aJ("swift", "block", "c"), /\)/), "discardableResult", "dynamicCallable", "dynamicMemberLookup", "escaping", "frozen", "GKInspectable", "IBAction", "IBDesignable", "IBInspectable", "IBOutlet", "IBSegueAction", "inlinable", "main", "nonobjc", "NSApplicationMain", "NSCopying", "NSManaged", v3(/objc\(/, ET, /\)/), "objc", "objcMembers", "propertyWrapper", "requires_stored_property_inits", "testable", "UIApplicationMain", "unknown", "usableFromInline"],
        e34 = ["iOS", "iOSApplicationExtension", "macOS", "macOSApplicationExtension", "macCatalyst", "macCatalystApplicationExtension", "watchOS", "watchOSApplicationExtension", "tvOS", "tvOSApplicationExtension", "swift"];

    function A74(A) {
        let B = {
                match: /\s+/,
                relevance: 0
            },
            Q = A.COMMENT("/\\*", "\\*/", {
                contains: ["self"]
            }),
            Z = [A.C_LINE_COMMENT_MODE, Q],
            D = {
                className: "keyword",
                begin: v3(/\./, Zs(aJ(...IoA, ...yQ0))),
                end: aJ(...IoA, ...yQ0),
                excludeBegin: !0
            },
            G = {
                match: v3(/\./, aJ(...kQ0)),
                relevance: 0
            },
            F = kQ0.filter((B1) => typeof B1 === "string").concat(["_|0"]),
            I = kQ0.filter((B1) => typeof B1 !== "string").concat(s34).map(vQ0),
            Y = {
                variants: [{
                    className: "keyword",
                    match: aJ(...I, ...yQ0)
                }]
            },
            W = {
                $pattern: aJ(/\b\w+/, /#\w+/),
                keyword: F.concat(o34),
                literal: YoA
            },
            J = [D, G, Y],
            X = {
                match: v3(/\./, aJ(...WoA)),
                relevance: 0
            },
            V = {
                className: "built_in",
                match: v3(/\b/, aJ(...WoA), /(?=\()/)
            },
            K = [X, V],
            C = {
                match: /->/,
                relevance: 0
            },
            H = {
                className: "operator",
                relevance: 0,
                variants: [{
                    match: _Q0
                }, {
                    match: `\\.(\\.|${VoA})+`
                }]
            },
            z = [C, H],
            $ = "([0-9]_*)+",
            L = "([0-9a-fA-F]_*)+",
            N = {
                className: "number",
                relevance: 0,
                variants: [{
                    match: "\\b(([0-9]_*)+)(\\.(([0-9]_*)+))?([eE][+-]?(([0-9]_*)+))?\\b"
                }, {
                    match: "\\b0x(([0-9a-fA-F]_*)+)(\\.(([0-9a-fA-F]_*)+))?([pP][+-]?(([0-9]_*)+))?\\b"
                }, {
                    match: /\b0o([0-7]_*)+\b/
                }, {
                    match: /\b0b([01]_*)+\b/
                }]
            },
            R = (B1 = "") => ({
                className: "subst",
                variants: [{
                    match: v3(/\\/, B1, /[0\\tnr"']/)
                }, {
                    match: v3(/\\/, B1, /u\{[0-9a-fA-F]{1,8}\}/)
                }]
            }),
            O = (B1 = "") => ({
                className: "subst",
                match: v3(/\\/, B1, /[\t ]*(?:[\r\n]|\r\n)/)
            }),
            P = (B1 = "") => ({
                className: "subst",
                label: "interpol",
                begin: v3(/\\/, B1, /\(/),
                end: /\)/
            }),
            j = (B1 = "") => ({
                begin: v3(B1, /"""/),
                end: v3(/"""/, B1),
                contains: [R(B1), O(B1), P(B1)]
            }),
            b = (B1 = "") => ({
                begin: v3(B1, /"/),
                end: v3(/"/, B1),
                contains: [R(B1), P(B1)]
            }),
            y = {
                className: "string",
                variants: [j(), j("#"), j("##"), j("###"), b(), b("#"), b("##"), b("###")]
            },
            c = {
                match: v3(/`/, ET, /`/)
            },
            h = {
                className: "variable",
                match: /\$\d+/
            },
            a = {
                className: "variable",
                match: `\\$${d$1}+`
            },
            n = [c, h, a],
            k = {
                match: /(@|#)available/,
                className: "keyword",
                starts: {
                    contains: [{
                        begin: /\(/,
                        end: /\)/,
                        keywords: e34,
                        contains: [...z, N, y]
                    }]
                }
            },
            e = {
                className: "keyword",
                match: v3(/@/, aJ(...t34))
            },
            z1 = {
                className: "meta",
                match: v3(/@/, ET)
            },
            K1 = [k, e, z1],
            y1 = {
                match: Zs(/\b[A-Z]/),
                relevance: 0,
                contains: [{
                    className: "type",
                    match: v3(/(AV|CA|CF|CG|CI|CL|CM|CN|CT|MK|MP|MTK|MTL|NS|SCN|SK|UI|WK|XC)/, d$1, "+")
                }, {
                    className: "type",
                    match: xQ0,
                    relevance: 0
                }, {
                    match: /[?!]+/,
                    relevance: 0
                }, {
                    match: /\.\.\./,
                    relevance: 0
                }, {
                    match: v3(/\s+&\s+/, Zs(xQ0)),
                    relevance: 0
                }]
            },
            J0 = {
                begin: /</,
                end: />/,
                keywords: W,
                contains: [...Z, ...J, ...K1, C, y1]
            };
        y1.contains.push(J0);
        let F0 = {
                match: v3(ET, /\s*:/),
                keywords: "_|0",
                relevance: 0
            },
            d1 = {
                begin: /\(/,
                end: /\)/,
                relevance: 0,
                keywords: W,
                contains: ["self", F0, ...Z, ...J, ...K, ...z, N, y, ...n, ...K1, y1]
            },
            H1 = {
                beginKeywords: "func",
                contains: [{
                    className: "title",
                    match: aJ(c.match, ET, _Q0),
                    endsParent: !0,
                    relevance: 0
                }, B]
            },
            Z1 = {
                begin: /</,
                end: />/,
                contains: [...Z, y1]
            },
            q1 = {
                begin: aJ(Zs(v3(ET, /\s*:/)), Zs(v3(ET, /\s+/, ET, /\s*:/))),
                end: /:/,
                relevance: 0,
                contains: [{
                    className: "keyword",
                    match: /\b_\b/
                }, {
                    className: "params",
                    match: ET
                }]
            },
            O1 = {
                begin: /\(/,
                end: /\)/,
                keywords: W,
                contains: [q1, ...Z, ...J, ...z, N, y, ...K1, y1, d1],
                endsParent: !0,
                illegal: /["']/
            },
            Q0 = {
                className: "function",
                match: Zs(/\bfunc\b/),
                contains: [H1, Z1, O1, B],
                illegal: [/\[/, /%/]
            },
            I0 = {
                className: "function",
                match: /\b(subscript|init[?!]?)\s*(?=[<(])/,
                keywords: {
                    keyword: "subscript init init? init!",
                    $pattern: /\w+[?!]?/
                },
                contains: [Z1, O1, B],
                illegal: /\[|%/
            },
            B0 = {
                beginKeywords: "operator",
                end: A.MATCH_NOTHING_RE,
                contains: [{
                    className: "title",
                    match: _Q0,
                    endsParent: !0,
                    relevance: 0
                }]
            },
            t = {
                beginKeywords: "precedencegroup",
                end: A.MATCH_NOTHING_RE,
                contains: [{
                    className: "title",
                    match: xQ0,
                    relevance: 0
                }, {
                    begin: /{/,
                    end: /}/,
                    relevance: 0,
                    endsParent: !0,
                    keywords: [...r34, ...YoA],
                    contains: [y1]
                }]
            };
        for (let B1 of y.variants) {
            let I1 = B1.contains.find((T1) => T1.label === "interpol");
            I1.keywords = W;
            let E1 = [...J, ...K, ...z, N, y, ...n];
            I1.contains = [...E1, {
                begin: /\(/,
                end: /\)/,
                contains: ["self", ...E1]
            }]
        }
        return {
            name: "Swift",
            keywords: W,
            contains: [...Z, Q0, I0, {
                className: "class",
                beginKeywords: "struct protocol class extension enum",
                end: "\\{",
                excludeEnd: !0,
                keywords: W,
                contains: [A.inherit(A.TITLE_MODE, {
                    begin: /[A-Za-z$_][\u00C0-\u02B80-9A-Za-z$_]*/
                }), ...J]
            }, B0, t, {
                beginKeywords: "import",
                end: /$/,
                contains: [...Z],
                relevance: 0
            }, ...J, ...K, ...z, N, y, ...n, ...K1, y1, d1]
        }
    }
    CoA.exports = A74
});