var KrA = E((AJ5, VrA) => {
    function V34(A) {
        function B(O) {
            return O.map(function(P) {
                return P.split("").map(function(j) {
                    return "\\" + j
                }).join("")
            }).join("|")
        }
        let Q = "~?[a-z$_][0-9a-zA-Z$_]*",
            Z = "`?[A-Z$_][0-9a-zA-Z$_]*",
            D = "'?[a-z$_][0-9a-z$_]*",
            G = "\\s*:\\s*[a-z$_][0-9a-z$_]*(\\(\\s*(" + D + "\\s*(," + D + "\\s*)*)?\\))?",
            F = Q + "(" + G + "){0,2}",
            I = "(" + B(["||", "++", "**", "+.", "*", "/", "*.", "/.", "..."]) + "|\\|>|&&|==|===)",
            Y = "\\s+" + I + "\\s+",
            W = {
                keyword: "and as asr assert begin class constraint do done downto else end exception external for fun function functor if in include inherit initializer land lazy let lor lsl lsr lxor match method mod module mutable new nonrec object of open or private rec sig struct then to try type val virtual when while with",
                built_in: "array bool bytes char exn|5 float int int32 int64 list lazy_t|5 nativeint|5 ref string unit ",
                literal: "true false"
            },
            J = "\\b(0[xX][a-fA-F0-9_]+[Lln]?|0[oO][0-7_]+[Lln]?|0[bB][01_]+[Lln]?|[0-9][0-9_]*([Lln]|(\\.[0-9_]*)?([eE][-+]?[0-9_]+)?)?)",
            X = {
                className: "number",
                relevance: 0,
                variants: [{
                    begin: J
                }, {
                    begin: "\\(-" + J + "\\)"
                }]
            },
            V = {
                className: "operator",
                relevance: 0,
                begin: I
            },
            K = [{
                className: "identifier",
                relevance: 0,
                begin: Q
            }, V, X],
            C = [A.QUOTE_STRING_MODE, V, {
                className: "module",
                begin: "\\b" + Z,
                returnBegin: !0,
                end: ".",
                contains: [{
                    className: "identifier",
                    begin: Z,
                    relevance: 0
                }]
            }],
            H = [{
                className: "module",
                begin: "\\b" + Z,
                returnBegin: !0,
                end: ".",
                relevance: 0,
                contains: [{
                    className: "identifier",
                    begin: Z,
                    relevance: 0
                }]
            }],
            z = {
                begin: Q,
                end: "(,|\\n|\\))",
                relevance: 0,
                contains: [V, {
                    className: "typing",
                    begin: ":",
                    end: "(,|\\n)",
                    returnBegin: !0,
                    relevance: 0,
                    contains: H
                }]
            },
            $ = {
                className: "function",
                relevance: 0,
                keywords: W,
                variants: [{
                    begin: "\\s(\\(\\.?.*?\\)|" + Q + ")\\s*=>",
                    end: "\\s*=>",
                    returnBegin: !0,
                    relevance: 0,
                    contains: [{
                        className: "params",
                        variants: [{
                            begin: Q
                        }, {
                            begin: F
                        }, {
                            begin: /\(\s*\)/
                        }]
                    }]
                }, {
                    begin: "\\s\\(\\.?[^;\\|]*\\)\\s*=>",
                    end: "\\s=>",
                    returnBegin: !0,
                    relevance: 0,
                    contains: [{
                        className: "params",
                        relevance: 0,
                        variants: [z]
                    }]
                }, {
                    begin: "\\(\\.\\s" + Q + "\\)\\s*=>"
                }]
            };
        C.push($);
        let L = {
                className: "constructor",
                begin: Z + "\\(",
                end: "\\)",
                illegal: "\\n",
                keywords: W,
                contains: [A.QUOTE_STRING_MODE, V, {
                    className: "params",
                    begin: "\\b" + Q
                }]
            },
            N = {
                className: "pattern-match",
                begin: "\\|",
                returnBegin: !0,
                keywords: W,
                end: "=>",
                relevance: 0,
                contains: [L, V, {
                    relevance: 0,
                    className: "constructor",
                    begin: Z
                }]
            },
            R = {
                className: "module-access",
                keywords: W,
                returnBegin: !0,
                variants: [{
                    begin: "\\b(" + Z + "\\.)+" + Q
                }, {
                    begin: "\\b(" + Z + "\\.)+\\(",
                    end: "\\)",
                    returnBegin: !0,
                    contains: [$, {
                        begin: "\\(",
                        end: "\\)",
                        skip: !0
                    }].concat(C)
                }, {
                    begin: "\\b(" + Z + "\\.)+\\{",
                    end: /\}/
                }],
                contains: C
            };
        return H.push(R), {
            name: "ReasonML",
            aliases: ["re"],
            keywords: W,
            illegal: "(:-|:=|\\$\\{|\\+=)",
            contains: [A.COMMENT("/\\*", "\\*/", {
                illegal: "^(#,\\/\\/)"
            }), {
                className: "character",
                begin: "'(\\\\[^']+|[^'])'",
                illegal: "\\n",
                relevance: 0
            }, A.QUOTE_STRING_MODE, {
                className: "literal",
                begin: "\\(\\)",
                relevance: 0
            }, {
                className: "literal",
                begin: "\\[\\|",
                end: "\\|\\]",
                relevance: 0,
                contains: K
            }, {
                className: "literal",
                begin: "\\[",
                end: "\\]",
                relevance: 0,
                contains: K
            }, L, {
                className: "operator",
                begin: Y,
                illegal: "-->",
                relevance: 0
            }, X, A.C_LINE_COMMENT_MODE, N, $, {
                className: "module-def",
                begin: "\\bmodule\\s+" + Q + "\\s+" + Z + "\\s+=\\s+\\{",
                end: /\}/,
                returnBegin: !0,
                keywords: W,
                relevance: 0,
                contains: [{
                    className: "module",
                    relevance: 0,
                    begin: Z
                }, {
                    begin: /\{/,
                    end: /\}/,
                    skip: !0
                }].concat(C)
            }, R]
        }
    }
    VrA.exports = V34
});