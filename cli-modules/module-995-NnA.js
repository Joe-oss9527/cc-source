var NnA = E((fY5, qnA) => {
    function $nA(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function D84(A) {
        return H61("(", A, ")*")
    }

    function G84(A) {
        return H61("(", A, ")?")
    }

    function H61(...A) {
        return A.map((Q) => $nA(Q)).join("")
    }

    function F84(...A) {
        return "(" + A.map((Q) => $nA(Q)).join("|") + ")"
    }

    function I84(A) {
        let B = {
                "builtin-name": ["action", "bindattr", "collection", "component", "concat", "debugger", "each", "each-in", "get", "hash", "if", "in", "input", "link-to", "loc", "log", "lookup", "mut", "outlet", "partial", "query-params", "render", "template", "textarea", "unbound", "unless", "view", "with", "yield"]
            },
            Q = {
                literal: ["true", "false", "undefined", "null"]
            },
            Z = /""|"[^"]+"/,
            D = /''|'[^']+'/,
            G = /\[\]|\[[^\]]+\]/,
            F = /[^\s!"#%&'()*+,.\/;<=>@\[\\\]^`{|}~]+/,
            I = /(\.|\/)/,
            Y = F84(Z, D, G, F),
            W = H61(G84(/\.|\.\/|\//), Y, D84(H61(I, Y))),
            J = H61("(", G, "|", F, ")(?==)"),
            X = {
                begin: W,
                lexemes: /[\w.\/]+/
            },
            V = A.inherit(X, {
                keywords: Q
            }),
            K = {
                begin: /\(/,
                end: /\)/
            },
            C = {
                className: "attr",
                begin: J,
                relevance: 0,
                starts: {
                    begin: /=/,
                    end: /=/,
                    starts: {
                        contains: [A.NUMBER_MODE, A.QUOTE_STRING_MODE, A.APOS_STRING_MODE, V, K]
                    }
                }
            },
            H = {
                begin: /as\s+\|/,
                keywords: {
                    keyword: "as"
                },
                end: /\|/,
                contains: [{
                    begin: /\w+/
                }]
            },
            z = {
                contains: [A.NUMBER_MODE, A.QUOTE_STRING_MODE, A.APOS_STRING_MODE, H, C, V, K],
                returnEnd: !0
            },
            $ = A.inherit(X, {
                className: "name",
                keywords: B,
                starts: A.inherit(z, {
                    end: /\)/
                })
            });
        K.contains = [$];
        let L = A.inherit(X, {
                keywords: B,
                className: "name",
                starts: A.inherit(z, {
                    end: /\}\}/
                })
            }),
            N = A.inherit(X, {
                keywords: B,
                className: "name"
            }),
            R = A.inherit(X, {
                className: "name",
                keywords: B,
                starts: A.inherit(z, {
                    end: /\}\}/
                })
            });
        return {
            name: "Handlebars",
            aliases: ["hbs", "html.hbs", "html.handlebars", "htmlbars"],
            case_insensitive: !0,
            subLanguage: "xml",
            contains: [{
                begin: /\\\{\{/,
                skip: !0
            }, {
                begin: /\\\\(?=\{\{)/,
                skip: !0
            }, A.COMMENT(/\{\{!--/, /--\}\}/), A.COMMENT(/\{\{!/, /\}\}/), {
                className: "template-tag",
                begin: /\{\{\{\{(?!\/)/,
                end: /\}\}\}\}/,
                contains: [L],
                starts: {
                    end: /\{\{\{\{\//,
                    returnEnd: !0,
                    subLanguage: "xml"
                }
            }, {
                className: "template-tag",
                begin: /\{\{\{\{\//,
                end: /\}\}\}\}/,
                contains: [N]
            }, {
                className: "template-tag",
                begin: /\{\{#/,
                end: /\}\}/,
                contains: [L]
            }, {
                className: "template-tag",
                begin: /\{\{(?=else\}\})/,
                end: /\}\}/,
                keywords: "else"
            }, {
                className: "template-tag",
                begin: /\{\{(?=else if)/,
                end: /\}\}/,
                keywords: "else if"
            }, {
                className: "template-tag",
                begin: /\{\{\//,
                end: /\}\}/,
                contains: [N]
            }, {
                className: "template-variable",
                begin: /\{\{\{/,
                end: /\}\}\}/,
                contains: [R]
            }, {
                className: "template-variable",
                begin: /\{\{/,
                end: /\}\}/,
                contains: [R]
            }]
        }
    }
    qnA.exports = I84
});