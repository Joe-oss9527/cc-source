var boA = E((kJ5, voA) => {
    var koA = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends"],
        _oA = ["true", "false", "null", "undefined", "NaN", "Infinity"],
        J74 = ["Intl", "DataView", "Number", "Math", "Date", "String", "RegExp", "Object", "Function", "Boolean", "Error", "Symbol", "Set", "Map", "WeakSet", "WeakMap", "Proxy", "Reflect", "JSON", "Promise", "Float64Array", "Int16Array", "Int32Array", "Int8Array", "Uint16Array", "Uint32Array", "Float32Array", "Array", "Uint8Array", "Uint8ClampedArray", "ArrayBuffer", "BigInt64Array", "BigUint64Array", "BigInt"],
        X74 = ["EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
        V74 = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
        K74 = ["arguments", "this", "super", "console", "window", "document", "localStorage", "module", "global"],
        xoA = [].concat(V74, K74, J74, X74);

    function C74(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function yoA(A) {
        return bQ0("(?=", A, ")")
    }

    function bQ0(...A) {
        return A.map((Q) => C74(Q)).join("")
    }

    function H74(A) {
        let B = (R, {
                after: O
            }) => {
                let P = "</" + R[0].slice(1);
                return R.input.indexOf(P, O) !== -1
            },
            Q = "[A-Za-z$_][0-9A-Za-z$_]*",
            Z = {
                begin: "<>",
                end: "</>"
            },
            D = {
                begin: /<[A-Za-z0-9\\._:-]+/,
                end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
                isTrulyOpeningTag: (R, O) => {
                    let P = R[0].length + R.index,
                        j = R.input[P];
                    if (j === "<") {
                        O.ignoreMatch();
                        return
                    }
                    if (j === ">") {
                        if (!B(R, {
                                after: P
                            })) O.ignoreMatch()
                    }
                }
            },
            G = {
                $pattern: "[A-Za-z$_][0-9A-Za-z$_]*",
                keyword: koA,
                literal: _oA,
                built_in: xoA
            },
            F = "[0-9](_?[0-9])*",
            I = "\\.([0-9](_?[0-9])*)",
            Y = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
            W = {
                className: "number",
                variants: [{
                    begin: "(\\b(0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*)((\\.([0-9](_?[0-9])*))|\\.)?|(\\.([0-9](_?[0-9])*)))[eE][+-]?([0-9](_?[0-9])*)\\b"
                }, {
                    begin: "\\b(0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*)\\b((\\.([0-9](_?[0-9])*))\\b|\\.)?|(\\.([0-9](_?[0-9])*))\\b"
                }, {
                    begin: "\\b(0|[1-9](_?[0-9])*)n\\b"
                }, {
                    begin: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
                }, {
                    begin: "\\b0[bB][0-1](_?[0-1])*n?\\b"
                }, {
                    begin: "\\b0[oO][0-7](_?[0-7])*n?\\b"
                }, {
                    begin: "\\b0[0-7]+n?\\b"
                }],
                relevance: 0
            },
            J = {
                className: "subst",
                begin: "\\$\\{",
                end: "\\}",
                keywords: G,
                contains: []
            },
            X = {
                begin: "html`",
                end: "",
                starts: {
                    end: "`",
                    returnEnd: !1,
                    contains: [A.BACKSLASH_ESCAPE, J],
                    subLanguage: "xml"
                }
            },
            V = {
                begin: "css`",
                end: "",
                starts: {
                    end: "`",
                    returnEnd: !1,
                    contains: [A.BACKSLASH_ESCAPE, J],
                    subLanguage: "css"
                }
            },
            K = {
                className: "string",
                begin: "`",
                end: "`",
                contains: [A.BACKSLASH_ESCAPE, J]
            },
            H = {
                className: "comment",
                variants: [A.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
                    relevance: 0,
                    contains: [{
                        className: "doctag",
                        begin: "@[A-Za-z]+",
                        contains: [{
                            className: "type",
                            begin: "\\{",
                            end: "\\}",
                            relevance: 0
                        }, {
                            className: "variable",
                            begin: "[A-Za-z$_][0-9A-Za-z$_]*(?=\\s*(-)|$)",
                            endsParent: !0,
                            relevance: 0
                        }, {
                            begin: /(?=[^\n])\s/,
                            relevance: 0
                        }]
                    }]
                }), A.C_BLOCK_COMMENT_MODE, A.C_LINE_COMMENT_MODE]
            },
            z = [A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, X, V, K, W, A.REGEXP_MODE];
        J.contains = z.concat({
            begin: /\{/,
            end: /\}/,
            keywords: G,
            contains: ["self"].concat(z)
        });
        let $ = [].concat(H, J.contains),
            L = $.concat([{
                begin: /\(/,
                end: /\)/,
                keywords: G,
                contains: ["self"].concat($)
            }]),
            N = {
                className: "params",
                begin: /\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: G,
                contains: L
            };
        return {
            name: "Javascript",
            aliases: ["js", "jsx", "mjs", "cjs"],
            keywords: G,
            exports: {
                PARAMS_CONTAINS: L
            },
            illegal: /#(?![$_A-z])/,
            contains: [A.SHEBANG({
                label: "shebang",
                binary: "node",
                relevance: 5
            }), {
                label: "use_strict",
                className: "meta",
                relevance: 10,
                begin: /^\s*['"]use (strict|asm)['"]/
            }, A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, X, V, K, H, W, {
                begin: bQ0(/[{,\n]\s*/, yoA(bQ0(/(((\/\/.*$)|(\/\*(\*[^/]|[^*])*\*\/))\s*)*/, "[A-Za-z$_][0-9A-Za-z$_]*\\s*:"))),
                relevance: 0,
                contains: [{
                    className: "attr",
                    begin: "[A-Za-z$_][0-9A-Za-z$_]*" + yoA("\\s*:"),
                    relevance: 0
                }]
            }, {
                begin: "(" + A.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
                keywords: "return throw case",
                contains: [H, A.REGEXP_MODE, {
                    className: "function",
                    begin: "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + A.UNDERSCORE_IDENT_RE + ")\\s*=>",
                    returnBegin: !0,
                    end: "\\s*=>",
                    contains: [{
                        className: "params",
                        variants: [{
                            begin: A.UNDERSCORE_IDENT_RE,
                            relevance: 0
                        }, {
                            className: null,
                            begin: /\(\s*\)/,
                            skip: !0
                        }, {
                            begin: /\(/,
                            end: /\)/,
                            excludeBegin: !0,
                            excludeEnd: !0,
                            keywords: G,
                            contains: L
                        }]
                    }]
                }, {
                    begin: /,/,
                    relevance: 0
                }, {
                    className: "",
                    begin: /\s/,
                    end: /\s*/,
                    skip: !0
                }, {
                    variants: [{
                        begin: Z.begin,
                        end: Z.end
                    }, {
                        begin: D.begin,
                        "on:begin": D.isTrulyOpeningTag,
                        end: D.end
                    }],
                    subLanguage: "xml",
                    contains: [{
                        begin: D.begin,
                        end: D.end,
                        skip: !0,
                        contains: ["self"]
                    }]
                }],
                relevance: 0
            }, {
                className: "function",
                beginKeywords: "function",
                end: /[{;]/,
                excludeEnd: !0,
                keywords: G,
                contains: ["self", A.inherit(A.TITLE_MODE, {
                    begin: "[A-Za-z$_][0-9A-Za-z$_]*"
                }), N],
                illegal: /%/
            }, {
                beginKeywords: "while if switch catch for"
            }, {
                className: "function",
                begin: A.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
                returnBegin: !0,
                contains: [N, A.inherit(A.TITLE_MODE, {
                    begin: "[A-Za-z$_][0-9A-Za-z$_]*"
                })]
            }, {
                variants: [{
                    begin: "\\.[A-Za-z$_][0-9A-Za-z$_]*"
                }, {
                    begin: "\\$[A-Za-z$_][0-9A-Za-z$_]*"
                }],
                relevance: 0
            }, {
                className: "class",
                beginKeywords: "class",
                end: /[{;=]/,
                excludeEnd: !0,
                illegal: /[:"[\]]/,
                contains: [{
                    beginKeywords: "extends"
                }, A.UNDERSCORE_TITLE_MODE]
            }, {
                begin: /\b(?=constructor)/,
                end: /[{;]/,
                excludeEnd: !0,
                contains: [A.inherit(A.TITLE_MODE, {
                    begin: "[A-Za-z$_][0-9A-Za-z$_]*"
                }), "self", N]
            }, {
                begin: "(get|set)\\s+(?=[A-Za-z$_][0-9A-Za-z$_]*\\()",
                end: /\{/,
                keywords: "get set",
                contains: [A.inherit(A.TITLE_MODE, {
                    begin: "[A-Za-z$_][0-9A-Za-z$_]*"
                }), {
                    begin: /\(\)/
                }, N]
            }, {
                begin: /\$[(.]/
            }]
        }
    }

    function z74(A) {
        let Q = {
                beginKeywords: "namespace",
                end: /\{/,
                excludeEnd: !0
            },
            Z = {
                beginKeywords: "interface",
                end: /\{/,
                excludeEnd: !0,
                keywords: "interface extends"
            },
            D = {
                className: "meta",
                relevance: 10,
                begin: /^\s*['"]use strict['"]/
            },
            G = ["any", "void", "number", "boolean", "string", "object", "never", "enum"],
            F = ["type", "namespace", "typedef", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly"],
            I = {
                $pattern: "[A-Za-z$_][0-9A-Za-z$_]*",
                keyword: koA.concat(F),
                literal: _oA,
                built_in: xoA.concat(G)
            },
            Y = {
                className: "meta",
                begin: "@[A-Za-z$_][0-9A-Za-z$_]*"
            },
            W = (V, K, C) => {
                let H = V.contains.findIndex((z) => z.label === K);
                if (H === -1) throw new Error("can not find mode to replace");
                V.contains.splice(H, 1, C)
            },
            J = H74(A);
        Object.assign(J.keywords, I), J.exports.PARAMS_CONTAINS.push(Y), J.contains = J.contains.concat([Y, Q, Z]), W(J, "shebang", A.SHEBANG()), W(J, "use_strict", D);
        let X = J.contains.find((V) => V.className === "function");
        return X.relevance = 0, Object.assign(J, {
            name: "TypeScript",
            aliases: ["ts", "tsx"]
        }), J
    }
    voA.exports = z74
});