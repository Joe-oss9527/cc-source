var JaA = E((QW5, WaA) => {
    function p84(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function i84(...A) {
        return "(" + A.map((Q) => p84(Q)).join("|") + ")"
    }

    function n84(A) {
        let B = i84(...["(?:NeedsTeXFormat|RequirePackage|GetIdInfo)", "Provides(?:Expl)?(?:Package|Class|File)", "(?:DeclareOption|ProcessOptions)", "(?:documentclass|usepackage|input|include)", "makeat(?:letter|other)", "ExplSyntax(?:On|Off)", "(?:new|renew|provide)?command", "(?:re)newenvironment", "(?:New|Renew|Provide|Declare)(?:Expandable)?DocumentCommand", "(?:New|Renew|Provide|Declare)DocumentEnvironment", "(?:(?:e|g|x)?def|let)", "(?:begin|end)", "(?:part|chapter|(?:sub){0,2}section|(?:sub)?paragraph)", "caption", "(?:label|(?:eq|page|name)?ref|(?:paren|foot|super)?cite)", "(?:alpha|beta|[Gg]amma|[Dd]elta|(?:var)?epsilon|zeta|eta|[Tt]heta|vartheta)", "(?:iota|(?:var)?kappa|[Ll]ambda|mu|nu|[Xx]i|[Pp]i|varpi|(?:var)rho)", "(?:[Ss]igma|varsigma|tau|[Uu]psilon|[Pp]hi|varphi|chi|[Pp]si|[Oo]mega)", "(?:frac|sum|prod|lim|infty|times|sqrt|leq|geq|left|right|middle|[bB]igg?)", "(?:[lr]angle|q?quad|[lcvdi]?dots|d?dot|hat|tilde|bar)"].map((y) => y + "(?![a-zA-Z@:_])")),
            Q = new RegExp(["(?:__)?[a-zA-Z]{2,}_[a-zA-Z](?:_?[a-zA-Z])+:[a-zA-Z]*", "[lgc]__?[a-zA-Z](?:_?[a-zA-Z])*_[a-zA-Z]{2,}", "[qs]__?[a-zA-Z](?:_?[a-zA-Z])+", "use(?:_i)?:[a-zA-Z]*", "(?:else|fi|or):", "(?:if|cs|exp):w", "(?:hbox|vbox):n", "::[a-zA-Z]_unbraced", "::[a-zA-Z:]"].map((y) => y + "(?![a-zA-Z:_])").join("|")),
            Z = [{
                begin: /[a-zA-Z@]+/
            }, {
                begin: /[^a-zA-Z@]?/
            }],
            D = [{
                begin: /\^{6}[0-9a-f]{6}/
            }, {
                begin: /\^{5}[0-9a-f]{5}/
            }, {
                begin: /\^{4}[0-9a-f]{4}/
            }, {
                begin: /\^{3}[0-9a-f]{3}/
            }, {
                begin: /\^{2}[0-9a-f]{2}/
            }, {
                begin: /\^{2}[\u0000-\u007f]/
            }],
            G = {
                className: "keyword",
                begin: /\\/,
                relevance: 0,
                contains: [{
                    endsParent: !0,
                    begin: B
                }, {
                    endsParent: !0,
                    begin: Q
                }, {
                    endsParent: !0,
                    variants: D
                }, {
                    endsParent: !0,
                    relevance: 0,
                    variants: Z
                }]
            },
            F = {
                className: "params",
                relevance: 0,
                begin: /#+\d?/
            },
            I = {
                variants: D
            },
            Y = {
                className: "built_in",
                relevance: 0,
                begin: /[$&^_]/
            },
            W = {
                className: "meta",
                begin: "% !TeX",
                end: "$",
                relevance: 10
            },
            J = A.COMMENT("%", "$", {
                relevance: 0
            }),
            X = [G, F, I, Y, W, J],
            V = {
                begin: /\{/,
                end: /\}/,
                relevance: 0,
                contains: ["self", ...X]
            },
            K = A.inherit(V, {
                relevance: 0,
                endsParent: !0,
                contains: [V, ...X]
            }),
            C = {
                begin: /\[/,
                end: /\]/,
                endsParent: !0,
                relevance: 0,
                contains: [V, ...X]
            },
            H = {
                begin: /\s+/,
                relevance: 0
            },
            z = [K],
            $ = [C],
            L = function(y, c) {
                return {
                    contains: [H],
                    starts: {
                        relevance: 0,
                        contains: y,
                        starts: c
                    }
                }
            },
            N = function(y, c) {
                return {
                    begin: "\\\\" + y + "(?![a-zA-Z@:_])",
                    keywords: {
                        $pattern: /\\[a-zA-Z]+/,
                        keyword: "\\" + y
                    },
                    relevance: 0,
                    contains: [H],
                    starts: c
                }
            },
            R = function(y, c) {
                return A.inherit({
                    begin: "\\\\begin(?=[ 	]*(\\r?\\n[ 	]*)?\\{" + y + "\\})",
                    keywords: {
                        $pattern: /\\[a-zA-Z]+/,
                        keyword: "\\begin"
                    },
                    relevance: 0
                }, L(z, c))
            },
            O = (y = "string") => {
                return A.END_SAME_AS_BEGIN({
                    className: y,
                    begin: /(.|\r?\n)/,
                    end: /(.|\r?\n)/,
                    excludeBegin: !0,
                    excludeEnd: !0,
                    endsParent: !0
                })
            },
            P = function(y) {
                return {
                    className: "string",
                    end: "(?=\\\\end\\{" + y + "\\})"
                }
            },
            j = (y = "string") => {
                return {
                    relevance: 0,
                    begin: /\{/,
                    starts: {
                        endsParent: !0,
                        contains: [{
                            className: y,
                            end: /(?=\})/,
                            endsParent: !0,
                            contains: [{
                                begin: /\{/,
                                end: /\}/,
                                relevance: 0,
                                contains: ["self"]
                            }]
                        }]
                    }
                }
            },
            b = [...["verb", "lstinline"].map((y) => N(y, {
                contains: [O()]
            })), N("mint", L(z, {
                contains: [O()]
            })), N("mintinline", L(z, {
                contains: [j(), O()]
            })), N("url", {
                contains: [j("link"), j("link")]
            }), N("hyperref", {
                contains: [j("link")]
            }), N("href", L($, {
                contains: [j("link")]
            })), ...[].concat(...["", "\\*"].map((y) => [R("verbatim" + y, P("verbatim" + y)), R("filecontents" + y, L(z, P("filecontents" + y))), ...["", "B", "L"].map((c) => R(c + "Verbatim" + y, L($, P(c + "Verbatim" + y))))])), R("minted", L($, L(z, P("minted"))))];
        return {
            name: "LaTeX",
            aliases: ["tex"],
            contains: [...b, ...X]
        }
    }
    WaA.exports = n84
});