var moA = E((xJ5, uoA) => {
    function goA(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function c$1(...A) {
        return A.map((Q) => goA(Q)).join("")
    }

    function fQ0(...A) {
        return "(" + A.map((Q) => goA(Q)).join("|") + ")"
    }

    function U74(A) {
        let B = {
                className: "string",
                begin: /"(""|[^/n])"C\b/
            },
            Q = {
                className: "string",
                begin: /"/,
                end: /"/,
                illegal: /\n/,
                contains: [{
                    begin: /""/
                }]
            },
            Z = /\d{1,2}\/\d{1,2}\/\d{4}/,
            D = /\d{4}-\d{1,2}-\d{1,2}/,
            G = /(\d|1[012])(:\d+){0,2} *(AM|PM)/,
            F = /\d{1,2}(:\d{1,2}){1,2}/,
            I = {
                className: "literal",
                variants: [{
                    begin: c$1(/# */, fQ0(D, Z), / *#/)
                }, {
                    begin: c$1(/# */, F, / *#/)
                }, {
                    begin: c$1(/# */, G, / *#/)
                }, {
                    begin: c$1(/# */, fQ0(D, Z), / +/, fQ0(G, F), / *#/)
                }]
            },
            Y = {
                className: "number",
                relevance: 0,
                variants: [{
                    begin: /\b\d[\d_]*((\.[\d_]+(E[+-]?[\d_]+)?)|(E[+-]?[\d_]+))[RFD@!#]?/
                }, {
                    begin: /\b\d[\d_]*((U?[SIL])|[%&])?/
                }, {
                    begin: /&H[\dA-F_]+((U?[SIL])|[%&])?/
                }, {
                    begin: /&O[0-7_]+((U?[SIL])|[%&])?/
                }, {
                    begin: /&B[01_]+((U?[SIL])|[%&])?/
                }]
            },
            W = {
                className: "label",
                begin: /^\w+:/
            },
            J = A.COMMENT(/'''/, /$/, {
                contains: [{
                    className: "doctag",
                    begin: /<\/?/,
                    end: />/
                }]
            }),
            X = A.COMMENT(null, /$/, {
                variants: [{
                    begin: /'/
                }, {
                    begin: /([\t ]|^)REM(?=\s)/
                }]
            });
        return {
            name: "Visual Basic .NET",
            aliases: ["vb"],
            case_insensitive: !0,
            classNameAliases: {
                label: "symbol"
            },
            keywords: {
                keyword: "addhandler alias aggregate ansi as async assembly auto binary by byref byval call case catch class compare const continue custom declare default delegate dim distinct do each equals else elseif end enum erase error event exit explicit finally for friend from function get global goto group handles if implements imports in inherits interface into iterator join key let lib loop me mid module mustinherit mustoverride mybase myclass namespace narrowing new next notinheritable notoverridable of off on operator option optional order overloads overridable overrides paramarray partial preserve private property protected public raiseevent readonly redim removehandler resume return select set shadows shared skip static step stop structure strict sub synclock take text then throw to try unicode until using when where while widening with withevents writeonly yield",
                built_in: "addressof and andalso await directcast gettype getxmlnamespace is isfalse isnot istrue like mod nameof new not or orelse trycast typeof xor cbool cbyte cchar cdate cdbl cdec cint clng cobj csbyte cshort csng cstr cuint culng cushort",
                type: "boolean byte char date decimal double integer long object sbyte short single string uinteger ulong ushort",
                literal: "true false nothing"
            },
            illegal: "//|\\{|\\}|endif|gosub|variant|wend|^\\$ ",
            contains: [B, Q, I, Y, W, J, X, {
                className: "meta",
                begin: /[\t ]*#(const|disable|else|elseif|enable|end|externalsource|if|region)\b/,
                end: /$/,
                keywords: {
                    "meta-keyword": "const disable else elseif enable end externalsource if region then"
                },
                contains: [X]
            }]
        }
    }
    uoA.exports = U74
});