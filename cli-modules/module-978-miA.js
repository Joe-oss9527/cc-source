var miA = E(($Y5, uiA) => {
    function v64(A) {
        let Q = "([a-z'][a-zA-Z0-9_']*:[a-z'][a-zA-Z0-9_']*|[a-z'][a-zA-Z0-9_']*)",
            Z = {
                keyword: "after and andalso|10 band begin bnot bor bsl bzr bxor case catch cond div end fun if let not of orelse|10 query receive rem try when xor",
                literal: "false true"
            },
            D = A.COMMENT("%", "$"),
            G = {
                className: "number",
                begin: "\\b(\\d+(_\\d+)*#[a-fA-F0-9]+(_[a-fA-F0-9]+)*|\\d+(_\\d+)*(\\.\\d+(_\\d+)*)?([eE][-+]?\\d+)?)",
                relevance: 0
            },
            F = {
                begin: "fun\\s+[a-z'][a-zA-Z0-9_']*/\\d+"
            },
            I = {
                begin: Q + "\\(",
                end: "\\)",
                returnBegin: !0,
                relevance: 0,
                contains: [{
                    begin: Q,
                    relevance: 0
                }, {
                    begin: "\\(",
                    end: "\\)",
                    endsWithParent: !0,
                    returnEnd: !0,
                    relevance: 0
                }]
            },
            Y = {
                begin: /\{/,
                end: /\}/,
                relevance: 0
            },
            W = {
                begin: "\\b_([A-Z][A-Za-z0-9_]*)?",
                relevance: 0
            },
            J = {
                begin: "[A-Z][a-zA-Z0-9_]*",
                relevance: 0
            },
            X = {
                begin: "#" + A.UNDERSCORE_IDENT_RE,
                relevance: 0,
                returnBegin: !0,
                contains: [{
                    begin: "#" + A.UNDERSCORE_IDENT_RE,
                    relevance: 0
                }, {
                    begin: /\{/,
                    end: /\}/,
                    relevance: 0
                }]
            },
            V = {
                beginKeywords: "fun receive if try case",
                end: "end",
                keywords: Z
            };
        V.contains = [D, F, A.inherit(A.APOS_STRING_MODE, {
            className: ""
        }), V, I, A.QUOTE_STRING_MODE, G, Y, W, J, X];
        let K = [D, F, V, I, A.QUOTE_STRING_MODE, G, Y, W, J, X];
        I.contains[1].contains = K, Y.contains = K, X.contains[1].contains = K;
        let C = ["-module", "-record", "-undef", "-export", "-ifdef", "-ifndef", "-author", "-copyright", "-doc", "-vsn", "-import", "-include", "-include_lib", "-compile", "-define", "-else", "-endif", "-file", "-behaviour", "-behavior", "-spec"],
            H = {
                className: "params",
                begin: "\\(",
                end: "\\)",
                contains: K
            };
        return {
            name: "Erlang",
            aliases: ["erl"],
            keywords: Z,
            illegal: "(</|\\*=|\\+=|-=|/\\*|\\*/|\\(\\*|\\*\\))",
            contains: [{
                className: "function",
                begin: "^[a-z'][a-zA-Z0-9_']*\\s*\\(",
                end: "->",
                returnBegin: !0,
                illegal: "\\(|#|//|/\\*|\\\\|:|;",
                contains: [H, A.inherit(A.TITLE_MODE, {
                    begin: "[a-z'][a-zA-Z0-9_']*"
                })],
                starts: {
                    end: ";|\\.",
                    keywords: Z,
                    contains: K
                }
            }, D, {
                begin: "^-",
                end: "\\.",
                relevance: 0,
                excludeEnd: !0,
                returnBegin: !0,
                keywords: {
                    $pattern: "-" + A.IDENT_RE,
                    keyword: C.map((z) => `${z}|1.5`).join(" ")
                },
                contains: [H]
            }, G, A.QUOTE_STRING_MODE, X, W, J, Y, {
                begin: /\.$/
            }]
        }
    }
    uiA.exports = v64
});