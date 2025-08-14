var ynA = E((mY5, jnA) => {
    function SnA(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function X84(A) {
        return z61("(", A, ")*")
    }

    function V84(A) {
        return z61("(", A, ")?")
    }

    function z61(...A) {
        return A.map((Q) => SnA(Q)).join("")
    }

    function K84(...A) {
        return "(" + A.map((Q) => SnA(Q)).join("|") + ")"
    }

    function C84(A) {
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
            Y = K84(Z, D, G, F),
            W = z61(V84(/\.|\.\/|\//), Y, X84(z61(I, Y))),
            J = z61("(", G, "|", F, ")(?==)"),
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

    function H84(A) {
        let B = C84(A);
        if (B.name = "HTMLbars", A.getLanguage("handlebars")) B.disableAutodetect = !0;
        return B
    }
    jnA.exports = H84
});