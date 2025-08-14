var qlA = E((CI5, $lA) => {
    function zQ0(A) {
        if (A instanceof Map) A.clear = A.delete = A.set = function() {
            throw new Error("map is read-only")
        };
        else if (A instanceof Set) A.add = A.clear = A.delete = function() {
            throw new Error("set is read-only")
        };
        return Object.freeze(A), Object.getOwnPropertyNames(A).forEach(function(B) {
            var Q = A[B];
            if (typeof Q == "object" && !Object.isFrozen(Q)) zQ0(Q)
        }), A
    }
    var XlA = zQ0,
        r94 = zQ0;
    XlA.default = r94;
    class CQ0 {
        constructor(A) {
            if (A.data === void 0) A.data = {};
            this.data = A.data, this.isMatchIgnored = !1
        }
        ignoreMatch() {
            this.isMatchIgnored = !0
        }
    }

    function ea(A) {
        return A.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function ck(A, ...B) {
        let Q = Object.create(null);
        for (let Z in A) Q[Z] = A[Z];
        return B.forEach(function(Z) {
            for (let D in Z) Q[D] = Z[D]
        }), Q
    }
    var o94 = "</span>",
        GlA = (A) => {
            return !!A.kind
        };
    class VlA {
        constructor(A, B) {
            this.buffer = "", this.classPrefix = B.classPrefix, A.walk(this)
        }
        addText(A) {
            this.buffer += ea(A)
        }
        openNode(A) {
            if (!GlA(A)) return;
            let B = A.kind;
            if (!A.sublanguage) B = `${this.classPrefix}${B}`;
            this.span(B)
        }
        closeNode(A) {
            if (!GlA(A)) return;
            this.buffer += o94
        }
        value() {
            return this.buffer
        }
        span(A) {
            this.buffer += `<span class="${A}">`
        }
    }
    class EQ0 {
        constructor() {
            this.rootNode = {
                children: []
            }, this.stack = [this.rootNode]
        }
        get top() {
            return this.stack[this.stack.length - 1]
        }
        get root() {
            return this.rootNode
        }
        add(A) {
            this.top.children.push(A)
        }
        openNode(A) {
            let B = {
                kind: A,
                children: []
            };
            this.add(B), this.stack.push(B)
        }
        closeNode() {
            if (this.stack.length > 1) return this.stack.pop();
            return
        }
        closeAllNodes() {
            while (this.closeNode());
        }
        toJSON() {
            return JSON.stringify(this.rootNode, null, 4)
        }
        walk(A) {
            return this.constructor._walk(A, this.rootNode)
        }
        static _walk(A, B) {
            if (typeof B === "string") A.addText(B);
            else if (B.children) A.openNode(B), B.children.forEach((Q) => this._walk(A, Q)), A.closeNode(B);
            return A
        }
        static _collapse(A) {
            if (typeof A === "string") return;
            if (!A.children) return;
            if (A.children.every((B) => typeof B === "string")) A.children = [A.children.join("")];
            else A.children.forEach((B) => {
                EQ0._collapse(B)
            })
        }
    }
    class KlA extends EQ0 {
        constructor(A) {
            super();
            this.options = A
        }
        addKeyword(A, B) {
            if (A === "") return;
            this.openNode(B), this.addText(A), this.closeNode()
        }
        addText(A) {
            if (A === "") return;
            this.add(A)
        }
        addSublanguage(A, B) {
            let Q = A.root;
            Q.kind = B, Q.sublanguage = !0, this.add(Q)
        }
        toHTML() {
            return new VlA(this, this.options).value()
        }
        finalize() {
            return !0
        }
    }

    function t94(A) {
        return new RegExp(A.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&"), "m")
    }

    function K61(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function e94(...A) {
        return A.map((Q) => K61(Q)).join("")
    }

    function AQ4(...A) {
        return "(" + A.map((Q) => K61(Q)).join("|") + ")"
    }

    function BQ4(A) {
        return new RegExp(A.toString() + "|").exec("").length - 1
    }

    function QQ4(A, B) {
        let Q = A && A.exec(B);
        return Q && Q.index === 0
    }
    var ZQ4 = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function DQ4(A, B = "|") {
        let Q = 0;
        return A.map((Z) => {
            Q += 1;
            let D = Q,
                G = K61(Z),
                F = "";
            while (G.length > 0) {
                let I = ZQ4.exec(G);
                if (!I) {
                    F += G;
                    break
                }
                if (F += G.substring(0, I.index), G = G.substring(I.index + I[0].length), I[0][0] === "\\" && I[1]) F += "\\" + String(Number(I[1]) + D);
                else if (F += I[0], I[0] === "(") Q++
            }
            return F
        }).map((Z) => `(${Z})`).join(B)
    }
    var GQ4 = /\b\B/,
        ClA = "[a-zA-Z]\\w*",
        UQ0 = "[a-zA-Z_]\\w*",
        wQ0 = "\\b\\d+(\\.\\d+)?",
        HlA = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
        zlA = "\\b(0b[01]+)",
        FQ4 = "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
        IQ4 = (A = {}) => {
            let B = /^#![ ]*\//;
            if (A.binary) A.begin = e94(B, /.*\b/, A.binary, /\b.*/);
            return ck({
                className: "meta",
                begin: B,
                end: /$/,
                relevance: 0,
                "on:begin": (Q, Z) => {
                    if (Q.index !== 0) Z.ignoreMatch()
                }
            }, A)
        },
        C61 = {
            begin: "\\\\[\\s\\S]",
            relevance: 0
        },
        YQ4 = {
            className: "string",
            begin: "'",
            end: "'",
            illegal: "\\n",
            contains: [C61]
        },
        WQ4 = {
            className: "string",
            begin: '"',
            end: '"',
            illegal: "\\n",
            contains: [C61]
        },
        ElA = {
            begin: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
        },
        y$1 = function(A, B, Q = {}) {
            let Z = ck({
                className: "comment",
                begin: A,
                end: B,
                contains: []
            }, Q);
            return Z.contains.push(ElA), Z.contains.push({
                className: "doctag",
                begin: "(?:TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):",
                relevance: 0
            }), Z
        },
        JQ4 = y$1("//", "$"),
        XQ4 = y$1("/\\*", "\\*/"),
        VQ4 = y$1("#", "$"),
        KQ4 = {
            className: "number",
            begin: wQ0,
            relevance: 0
        },
        CQ4 = {
            className: "number",
            begin: HlA,
            relevance: 0
        },
        HQ4 = {
            className: "number",
            begin: zlA,
            relevance: 0
        },
        zQ4 = {
            className: "number",
            begin: wQ0 + "(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?",
            relevance: 0
        },
        EQ4 = {
            begin: /(?=\/[^/\n]*\/)/,
            contains: [{
                className: "regexp",
                begin: /\//,
                end: /\/[gimuy]*/,
                illegal: /\n/,
                contains: [C61, {
                    begin: /\[/,
                    end: /\]/,
                    relevance: 0,
                    contains: [C61]
                }]
            }]
        },
        UQ4 = {
            className: "title",
            begin: ClA,
            relevance: 0
        },
        wQ4 = {
            className: "title",
            begin: UQ0,
            relevance: 0
        },
        $Q4 = {
            begin: "\\.\\s*" + UQ0,
            relevance: 0
        },
        qQ4 = function(A) {
            return Object.assign(A, {
                "on:begin": (B, Q) => {
                    Q.data._beginMatch = B[1]
                },
                "on:end": (B, Q) => {
                    if (Q.data._beginMatch !== B[1]) Q.ignoreMatch()
                }
            })
        },
        j$1 = Object.freeze({
            __proto__: null,
            MATCH_NOTHING_RE: GQ4,
            IDENT_RE: ClA,
            UNDERSCORE_IDENT_RE: UQ0,
            NUMBER_RE: wQ0,
            C_NUMBER_RE: HlA,
            BINARY_NUMBER_RE: zlA,
            RE_STARTERS_RE: FQ4,
            SHEBANG: IQ4,
            BACKSLASH_ESCAPE: C61,
            APOS_STRING_MODE: YQ4,
            QUOTE_STRING_MODE: WQ4,
            PHRASAL_WORDS_MODE: ElA,
            COMMENT: y$1,
            C_LINE_COMMENT_MODE: JQ4,
            C_BLOCK_COMMENT_MODE: XQ4,
            HASH_COMMENT_MODE: VQ4,
            NUMBER_MODE: KQ4,
            C_NUMBER_MODE: CQ4,
            BINARY_NUMBER_MODE: HQ4,
            CSS_NUMBER_MODE: zQ4,
            REGEXP_MODE: EQ4,
            TITLE_MODE: UQ4,
            UNDERSCORE_TITLE_MODE: wQ4,
            METHOD_GUARD: $Q4,
            END_SAME_AS_BEGIN: qQ4
        });

    function NQ4(A, B) {
        if (A.input[A.index - 1] === ".") B.ignoreMatch()
    }

    function LQ4(A, B) {
        if (!B) return;
        if (!A.beginKeywords) return;
        if (A.begin = "\\b(" + A.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", A.__beforeBegin = NQ4, A.keywords = A.keywords || A.beginKeywords, delete A.beginKeywords, A.relevance === void 0) A.relevance = 0
    }

    function MQ4(A, B) {
        if (!Array.isArray(A.illegal)) return;
        A.illegal = AQ4(...A.illegal)
    }

    function RQ4(A, B) {
        if (!A.match) return;
        if (A.begin || A.end) throw new Error("begin & end are not supported with match");
        A.begin = A.match, delete A.match
    }

    function OQ4(A, B) {
        if (A.relevance === void 0) A.relevance = 1
    }
    var TQ4 = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"],
        PQ4 = "keyword";

    function UlA(A, B, Q = PQ4) {
        let Z = {};
        if (typeof A === "string") D(Q, A.split(" "));
        else if (Array.isArray(A)) D(Q, A);
        else Object.keys(A).forEach(function(G) {
            Object.assign(Z, UlA(A[G], B, G))
        });
        return Z;

        function D(G, F) {
            if (B) F = F.map((I) => I.toLowerCase());
            F.forEach(function(I) {
                let Y = I.split("|");
                Z[Y[0]] = [G, SQ4(Y[0], Y[1])]
            })
        }
    }

    function SQ4(A, B) {
        if (B) return Number(B);
        return jQ4(A) ? 0 : 1
    }

    function jQ4(A) {
        return TQ4.includes(A.toLowerCase())
    }

    function yQ4(A, {
        plugins: B
    }) {
        function Q(I, Y) {
            return new RegExp(K61(I), "m" + (A.case_insensitive ? "i" : "") + (Y ? "g" : ""))
        }
        class Z {
            constructor() {
                this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
            }
            addRule(I, Y) {
                Y.position = this.position++, this.matchIndexes[this.matchAt] = Y, this.regexes.push([Y, I]), this.matchAt += BQ4(I) + 1
            }
            compile() {
                if (this.regexes.length === 0) this.exec = () => null;
                let I = this.regexes.map((Y) => Y[1]);
                this.matcherRe = Q(DQ4(I), !0), this.lastIndex = 0
            }
            exec(I) {
                this.matcherRe.lastIndex = this.lastIndex;
                let Y = this.matcherRe.exec(I);
                if (!Y) return null;
                let W = Y.findIndex((X, V) => V > 0 && X !== void 0),
                    J = this.matchIndexes[W];
                return Y.splice(0, W), Object.assign(Y, J)
            }
        }
        class D {
            constructor() {
                this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
            }
            getMatcher(I) {
                if (this.multiRegexes[I]) return this.multiRegexes[I];
                let Y = new Z;
                return this.rules.slice(I).forEach(([W, J]) => Y.addRule(W, J)), Y.compile(), this.multiRegexes[I] = Y, Y
            }
            resumingScanAtSamePosition() {
                return this.regexIndex !== 0
            }
            considerAll() {
                this.regexIndex = 0
            }
            addRule(I, Y) {
                if (this.rules.push([I, Y]), Y.type === "begin") this.count++
            }
            exec(I) {
                let Y = this.getMatcher(this.regexIndex);
                Y.lastIndex = this.lastIndex;
                let W = Y.exec(I);
                if (this.resumingScanAtSamePosition())
                    if (W && W.index === this.lastIndex);
                    else {
                        let J = this.getMatcher(0);
                        J.lastIndex = this.lastIndex + 1, W = J.exec(I)
                    } if (W) {
                    if (this.regexIndex += W.position + 1, this.regexIndex === this.count) this.considerAll()
                }
                return W
            }
        }

        function G(I) {
            let Y = new D;
            if (I.contains.forEach((W) => Y.addRule(W.begin, {
                    rule: W,
                    type: "begin"
                })), I.terminatorEnd) Y.addRule(I.terminatorEnd, {
                type: "end"
            });
            if (I.illegal) Y.addRule(I.illegal, {
                type: "illegal"
            });
            return Y
        }

        function F(I, Y) {
            let W = I;
            if (I.isCompiled) return W;
            [RQ4].forEach((X) => X(I, Y)), A.compilerExtensions.forEach((X) => X(I, Y)), I.__beforeBegin = null, [LQ4, MQ4, OQ4].forEach((X) => X(I, Y)), I.isCompiled = !0;
            let J = null;
            if (typeof I.keywords === "object") J = I.keywords.$pattern, delete I.keywords.$pattern;
            if (I.keywords) I.keywords = UlA(I.keywords, A.case_insensitive);
            if (I.lexemes && J) throw new Error("ERR: Prefer `keywords.$pattern` to `mode.lexemes`, BOTH are not allowed. (see mode reference) ");
            if (J = J || I.lexemes || /\w+/, W.keywordPatternRe = Q(J, !0), Y) {
                if (!I.begin) I.begin = /\B|\b/;
                if (W.beginRe = Q(I.begin), I.endSameAsBegin) I.end = I.begin;
                if (!I.end && !I.endsWithParent) I.end = /\B|\b/;
                if (I.end) W.endRe = Q(I.end);
                if (W.terminatorEnd = K61(I.end) || "", I.endsWithParent && Y.terminatorEnd) W.terminatorEnd += (I.end ? "|" : "") + Y.terminatorEnd
            }
            if (I.illegal) W.illegalRe = Q(I.illegal);
            if (!I.contains) I.contains = [];
            if (I.contains = [].concat(...I.contains.map(function(X) {
                    return kQ4(X === "self" ? I : X)
                })), I.contains.forEach(function(X) {
                    F(X, W)
                }), I.starts) F(I.starts, Y);
            return W.matcher = G(W), W
        }
        if (!A.compilerExtensions) A.compilerExtensions = [];
        if (A.contains && A.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
        return A.classNameAliases = ck(A.classNameAliases || {}), F(A)
    }

    function wlA(A) {
        if (!A) return !1;
        return A.endsWithParent || wlA(A.starts)
    }

    function kQ4(A) {
        if (A.variants && !A.cachedVariants) A.cachedVariants = A.variants.map(function(B) {
            return ck(A, {
                variants: null
            }, B)
        });
        if (A.cachedVariants) return A.cachedVariants;
        if (wlA(A)) return ck(A, {
            starts: A.starts ? ck(A.starts) : null
        });
        if (Object.isFrozen(A)) return ck(A);
        return A
    }
    var _Q4 = "10.7.3";

    function xQ4(A) {
        return Boolean(A || A === "")
    }

    function vQ4(A) {
        let B = {
            props: ["language", "code", "autodetect"],
            data: function() {
                return {
                    detectedLanguage: "",
                    unknownLanguage: !1
                }
            },
            computed: {
                className() {
                    if (this.unknownLanguage) return "";
                    return "hljs " + this.detectedLanguage
                },
                highlighted() {
                    if (!this.autoDetect && !A.getLanguage(this.language)) return console.warn(`The language "${this.language}" you specified could not be found.`), this.unknownLanguage = !0, ea(this.code);
                    let Z = {};
                    if (this.autoDetect) Z = A.highlightAuto(this.code), this.detectedLanguage = Z.language;
                    else Z = A.highlight(this.language, this.code, this.ignoreIllegals), this.detectedLanguage = this.language;
                    return Z.value
                },
                autoDetect() {
                    return !this.language || xQ4(this.autodetect)
                },
                ignoreIllegals() {
                    return !0
                }
            },
            render(Z) {
                return Z("pre", {}, [Z("code", {
                    class: this.className,
                    domProps: {
                        innerHTML: this.highlighted
                    }
                })])
            }
        };
        return {
            Component: B,
            VuePlugin: {
                install(Z) {
                    Z.component("highlightjs", B)
                }
            }
        }
    }
    var bQ4 = {
        "after:highlightElement": ({
            el: A,
            result: B,
            text: Q
        }) => {
            let Z = FlA(A);
            if (!Z.length) return;
            let D = document.createElement("div");
            D.innerHTML = B.value, B.value = fQ4(Z, FlA(D), Q)
        }
    };

    function HQ0(A) {
        return A.nodeName.toLowerCase()
    }

    function FlA(A) {
        let B = [];
        return function Q(Z, D) {
            for (let G = Z.firstChild; G; G = G.nextSibling)
                if (G.nodeType === 3) D += G.nodeValue.length;
                else if (G.nodeType === 1) {
                if (B.push({
                        event: "start",
                        offset: D,
                        node: G
                    }), D = Q(G, D), !HQ0(G).match(/br|hr|img|input/)) B.push({
                    event: "stop",
                    offset: D,
                    node: G
                })
            }
            return D
        }(A, 0), B
    }

    function fQ4(A, B, Q) {
        let Z = 0,
            D = "",
            G = [];

        function F() {
            if (!A.length || !B.length) return A.length ? A : B;
            if (A[0].offset !== B[0].offset) return A[0].offset < B[0].offset ? A : B;
            return B[0].event === "start" ? A : B
        }

        function I(J) {
            function X(V) {
                return " " + V.nodeName + '="' + ea(V.value) + '"'
            }
            D += "<" + HQ0(J) + [].map.call(J.attributes, X).join("") + ">"
        }

        function Y(J) {
            D += "</" + HQ0(J) + ">"
        }

        function W(J) {
            (J.event === "start" ? I : Y)(J.node)
        }
        while (A.length || B.length) {
            let J = F();
            if (D += ea(Q.substring(Z, J[0].offset)), Z = J[0].offset, J === A) {
                G.reverse().forEach(Y);
                do W(J.splice(0, 1)[0]), J = F(); while (J === A && J.length && J[0].offset === Z);
                G.reverse().forEach(I)
            } else {
                if (J[0].event === "start") G.push(J[0].node);
                else G.pop();
                W(J.splice(0, 1)[0])
            }
        }
        return D + ea(Q.substr(Z))
    }
    var IlA = {},
        VQ0 = (A) => {
            console.error(A)
        },
        YlA = (A, ...B) => {
            console.log(`WARN: ${A}`, ...B)
        },
        _z = (A, B) => {
            if (IlA[`${A}/${B}`]) return;
            console.log(`Deprecated as of ${A}. ${B}`), IlA[`${A}/${B}`] = !0
        },
        KQ0 = ea,
        WlA = ck,
        JlA = Symbol("nomatch"),
        hQ4 = function(A) {
            let B = Object.create(null),
                Q = Object.create(null),
                Z = [],
                D = !0,
                G = /(^(<[^>]+>|\t|)+|\n)/gm,
                F = "Could not find the language '{}', did you forget to load/include a language module?",
                I = {
                    disableAutodetect: !0,
                    name: "Plain text",
                    contains: []
                },
                Y = {
                    noHighlightRe: /^(no-?highlight)$/i,
                    languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
                    classPrefix: "hljs-",
                    tabReplace: null,
                    useBR: !1,
                    languages: null,
                    __emitter: KlA
                };

            function W(Z1) {
                return Y.noHighlightRe.test(Z1)
            }

            function J(Z1) {
                let q1 = Z1.className + " ";
                q1 += Z1.parentNode ? Z1.parentNode.className : "";
                let O1 = Y.languageDetectRe.exec(q1);
                if (O1) {
                    let Q0 = e(O1[1]);
                    if (!Q0) YlA(F.replace("{}", O1[1])), YlA("Falling back to no-highlight mode for this block.", Z1);
                    return Q0 ? O1[1] : "no-highlight"
                }
                return q1.split(/\s+/).find((Q0) => W(Q0) || e(Q0))
            }

            function X(Z1, q1, O1, Q0) {
                let I0 = "",
                    B0 = "";
                if (typeof q1 === "object") I0 = Z1, O1 = q1.ignoreIllegals, B0 = q1.language, Q0 = void 0;
                else _z("10.7.0", "highlight(lang, code, ...args) has been deprecated."), _z("10.7.0", `Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`), B0 = Z1, I0 = q1;
                let t = {
                    code: I0,
                    language: B0
                };
                F0("before:highlight", t);
                let B1 = t.result ? t.result : V(t.language, t.code, O1, Q0);
                return B1.code = t.code, F0("after:highlight", B1), B1
            }

            function V(Z1, q1, O1, Q0) {
                function I0(uA, I2) {
                    let V2 = K0.case_insensitive ? I2[0].toLowerCase() : I2[0];
                    return Object.prototype.hasOwnProperty.call(uA.keywords, V2) && uA.keywords[V2]
                }

                function B0() {
                    if (!y0.keywords) {
                        S2.addText($2);
                        return
                    }
                    let uA = 0;
                    y0.keywordPatternRe.lastIndex = 0;
                    let I2 = y0.keywordPatternRe.exec($2),
                        V2 = "";
                    while (I2) {
                        V2 += $2.substring(uA, I2.index);
                        let rA = I0(y0, I2);
                        if (rA) {
                            let [hA, ZB] = rA;
                            if (S2.addText(V2), V2 = "", QB += ZB, hA.startsWith("_")) V2 += I2[0];
                            else {
                                let A9 = K0.classNameAliases[hA] || hA;
                                S2.addKeyword(I2[0], A9)
                            }
                        } else V2 += I2[0];
                        uA = y0.keywordPatternRe.lastIndex, I2 = y0.keywordPatternRe.exec($2)
                    }
                    V2 += $2.substr(uA), S2.addText(V2)
                }

                function t() {
                    if ($2 === "") return;
                    let uA = null;
                    if (typeof y0.subLanguage === "string") {
                        if (!B[y0.subLanguage]) {
                            S2.addText($2);
                            return
                        }
                        uA = V(y0.subLanguage, $2, !0, LA[y0.subLanguage]), LA[y0.subLanguage] = uA.top
                    } else uA = C($2, y0.subLanguage.length ? y0.subLanguage : null);
                    if (y0.relevance > 0) QB += uA.relevance;
                    S2.addSublanguage(uA.emitter, uA.language)
                }

                function B1() {
                    if (y0.subLanguage != null) t();
                    else B0();
                    $2 = ""
                }

                function I1(uA) {
                    if (uA.className) S2.openNode(K0.classNameAliases[uA.className] || uA.className);
                    return y0 = Object.create(uA, {
                        parent: {
                            value: y0
                        }
                    }), y0
                }

                function E1(uA, I2, V2) {
                    let rA = QQ4(uA.endRe, V2);
                    if (rA) {
                        if (uA["on:end"]) {
                            let hA = new CQ0(uA);
                            if (uA["on:end"](I2, hA), hA.isMatchIgnored) rA = !1
                        }
                        if (rA) {
                            while (uA.endsParent && uA.parent) uA = uA.parent;
                            return uA
                        }
                    }
                    if (uA.endsWithParent) return E1(uA.parent, I2, V2)
                }

                function T1(uA) {
                    if (y0.matcher.regexIndex === 0) return $2 += uA[0], 1;
                    else return oQ = !0, 0
                }

                function Q1(uA) {
                    let I2 = uA[0],
                        V2 = uA.rule,
                        rA = new CQ0(V2),
                        hA = [V2.__beforeBegin, V2["on:begin"]];
                    for (let ZB of hA) {
                        if (!ZB) continue;
                        if (ZB(uA, rA), rA.isMatchIgnored) return T1(I2)
                    }
                    if (V2 && V2.endSameAsBegin) V2.endRe = t94(I2);
                    if (V2.skip) $2 += I2;
                    else {
                        if (V2.excludeBegin) $2 += I2;
                        if (B1(), !V2.returnBegin && !V2.excludeBegin) $2 = I2
                    }
                    return I1(V2), V2.returnBegin ? 0 : I2.length
                }

                function v1(uA) {
                    let I2 = uA[0],
                        V2 = q1.substr(uA.index),
                        rA = E1(y0, uA, V2);
                    if (!rA) return JlA;
                    let hA = y0;
                    if (hA.skip) $2 += I2;
                    else {
                        if (!(hA.returnEnd || hA.excludeEnd)) $2 += I2;
                        if (B1(), hA.excludeEnd) $2 = I2
                    }
                    do {
                        if (y0.className) S2.closeNode();
                        if (!y0.skip && !y0.subLanguage) QB += y0.relevance;
                        y0 = y0.parent
                    } while (y0 !== rA.parent);
                    if (rA.starts) {
                        if (rA.endSameAsBegin) rA.starts.endRe = rA.endRe;
                        I1(rA.starts)
                    }
                    return hA.returnEnd ? 0 : I2.length
                }

                function c1() {
                    let uA = [];
                    for (let I2 = y0; I2 !== K0; I2 = I2.parent)
                        if (I2.className) uA.unshift(I2.className);
                    uA.forEach((I2) => S2.openNode(I2))
                }
                let n1 = {};

                function X0(uA, I2) {
                    let V2 = I2 && I2[0];
                    if ($2 += uA, V2 == null) return B1(), 0;
                    if (n1.type === "begin" && I2.type === "end" && n1.index === I2.index && V2 === "") {
                        if ($2 += q1.slice(I2.index, I2.index + 1), !D) {
                            let rA = new Error("0 width match regex");
                            throw rA.languageName = Z1, rA.badRule = n1.rule, rA
                        }
                        return 1
                    }
                    if (n1 = I2, I2.type === "begin") return Q1(I2);
                    else if (I2.type === "illegal" && !O1) {
                        let rA = new Error('Illegal lexeme "' + V2 + '" for mode "' + (y0.className || "<unnamed>") + '"');
                        throw rA.mode = y0, rA
                    } else if (I2.type === "end") {
                        let rA = v1(I2);
                        if (rA !== JlA) return rA
                    }
                    if (I2.type === "illegal" && V2 === "") return 1;
                    if (rB > 1e5 && rB > I2.index * 3) throw new Error("potential infinite loop, way more iterations than matches");
                    return $2 += V2, V2.length
                }
                let K0 = e(Z1);
                if (!K0) throw VQ0(F.replace("{}", Z1)), new Error('Unknown language: "' + Z1 + '"');
                let M0 = yQ4(K0, {
                        plugins: Z
                    }),
                    UA = "",
                    y0 = Q0 || M0,
                    LA = {},
                    S2 = new Y.__emitter(Y);
                c1();
                let $2 = "",
                    QB = 0,
                    M2 = 0,
                    rB = 0,
                    oQ = !1;
                try {
                    y0.matcher.considerAll();
                    for (;;) {
                        if (rB++, oQ) oQ = !1;
                        else y0.matcher.considerAll();
                        y0.matcher.lastIndex = M2;
                        let uA = y0.matcher.exec(q1);
                        if (!uA) break;
                        let I2 = q1.substring(M2, uA.index),
                            V2 = X0(I2, uA);
                        M2 = uA.index + V2
                    }
                    return X0(q1.substr(M2)), S2.closeAllNodes(), S2.finalize(), UA = S2.toHTML(), {
                        relevance: Math.floor(QB),
                        value: UA,
                        language: Z1,
                        illegal: !1,
                        emitter: S2,
                        top: y0
                    }
                } catch (uA) {
                    if (uA.message && uA.message.includes("Illegal")) return {
                        illegal: !0,
                        illegalBy: {
                            msg: uA.message,
                            context: q1.slice(M2 - 100, M2 + 100),
                            mode: uA.mode
                        },
                        sofar: UA,
                        relevance: 0,
                        value: KQ0(q1),
                        emitter: S2
                    };
                    else if (D) return {
                        illegal: !1,
                        relevance: 0,
                        value: KQ0(q1),
                        emitter: S2,
                        language: Z1,
                        top: y0,
                        errorRaised: uA
                    };
                    else throw uA
                }
            }

            function K(Z1) {
                let q1 = {
                    relevance: 0,
                    emitter: new Y.__emitter(Y),
                    value: KQ0(Z1),
                    illegal: !1,
                    top: I
                };
                return q1.emitter.addText(Z1), q1
            }

            function C(Z1, q1) {
                q1 = q1 || Y.languages || Object.keys(B);
                let O1 = K(Z1),
                    Q0 = q1.filter(e).filter(K1).map((I1) => V(I1, Z1, !1));
                Q0.unshift(O1);
                let I0 = Q0.sort((I1, E1) => {
                        if (I1.relevance !== E1.relevance) return E1.relevance - I1.relevance;
                        if (I1.language && E1.language) {
                            if (e(I1.language).supersetOf === E1.language) return 1;
                            else if (e(E1.language).supersetOf === I1.language) return -1
                        }
                        return 0
                    }),
                    [B0, t] = I0,
                    B1 = B0;
                return B1.second_best = t, B1
            }

            function H(Z1) {
                if (!(Y.tabReplace || Y.useBR)) return Z1;
                return Z1.replace(G, (q1) => {
                    if (q1 === `
`) return Y.useBR ? "<br>" : q1;
                    else if (Y.tabReplace) return q1.replace(/\t/g, Y.tabReplace);
                    return q1
                })
            }

            function z(Z1, q1, O1) {
                let Q0 = q1 ? Q[q1] : O1;
                if (Z1.classList.add("hljs"), Q0) Z1.classList.add(Q0)
            }
            let $ = {
                    "before:highlightElement": ({
                        el: Z1
                    }) => {
                        if (Y.useBR) Z1.innerHTML = Z1.innerHTML.replace(/\n/g, "").replace(/<br[ /]*>/g, `
`)
                    },
                    "after:highlightElement": ({
                        result: Z1
                    }) => {
                        if (Y.useBR) Z1.value = Z1.value.replace(/\n/g, "<br>")
                    }
                },
                L = /^(<[^>]+>|\t)+/gm,
                N = {
                    "after:highlightElement": ({
                        result: Z1
                    }) => {
                        if (Y.tabReplace) Z1.value = Z1.value.replace(L, (q1) => q1.replace(/\t/g, Y.tabReplace))
                    }
                };

            function R(Z1) {
                let q1 = null,
                    O1 = J(Z1);
                if (W(O1)) return;
                F0("before:highlightElement", {
                    el: Z1,
                    language: O1
                }), q1 = Z1;
                let Q0 = q1.textContent,
                    I0 = O1 ? X(Q0, {
                        language: O1,
                        ignoreIllegals: !0
                    }) : C(Q0);
                if (F0("after:highlightElement", {
                        el: Z1,
                        result: I0,
                        text: Q0
                    }), Z1.innerHTML = I0.value, z(Z1, O1, I0.language), Z1.result = {
                        language: I0.language,
                        re: I0.relevance,
                        relavance: I0.relevance
                    }, I0.second_best) Z1.second_best = {
                    language: I0.second_best.language,
                    re: I0.second_best.relevance,
                    relavance: I0.second_best.relevance
                }
            }

            function O(Z1) {
                if (Z1.useBR) _z("10.3.0", "'useBR' will be removed entirely in v11.0"), _z("10.3.0", "Please see https://github.com/highlightjs/highlight.js/issues/2559");
                Y = WlA(Y, Z1)
            }
            let P = () => {
                if (P.called) return;
                P.called = !0, _z("10.6.0", "initHighlighting() is deprecated.  Use highlightAll() instead."), document.querySelectorAll("pre code").forEach(R)
            };

            function j() {
                _z("10.6.0", "initHighlightingOnLoad() is deprecated.  Use highlightAll() instead."), b = !0
            }
            let b = !1;

            function y() {
                if (document.readyState === "loading") {
                    b = !0;
                    return
                }
                document.querySelectorAll("pre code").forEach(R)
            }

            function c() {
                if (b) y()
            }
            if (typeof window !== "undefined" && window.addEventListener) window.addEventListener("DOMContentLoaded", c, !1);

            function h(Z1, q1) {
                let O1 = null;
                try {
                    O1 = q1(A)
                } catch (Q0) {
                    if (VQ0("Language definition for '{}' could not be registered.".replace("{}", Z1)), !D) throw Q0;
                    else VQ0(Q0);
                    O1 = I
                }
                if (!O1.name) O1.name = Z1;
                if (B[Z1] = O1, O1.rawDefinition = q1.bind(null, A), O1.aliases) z1(O1.aliases, {
                    languageName: Z1
                })
            }

            function a(Z1) {
                delete B[Z1];
                for (let q1 of Object.keys(Q))
                    if (Q[q1] === Z1) delete Q[q1]
            }

            function n() {
                return Object.keys(B)
            }

            function k(Z1) {
                _z("10.4.0", "requireLanguage will be removed entirely in v11."), _z("10.4.0", "Please see https://github.com/highlightjs/highlight.js/pull/2844");
                let q1 = e(Z1);
                if (q1) return q1;
                throw new Error("The '{}' language is required, but not loaded.".replace("{}", Z1))
            }

            function e(Z1) {
                return Z1 = (Z1 || "").toLowerCase(), B[Z1] || B[Q[Z1]]
            }

            function z1(Z1, {
                languageName: q1
            }) {
                if (typeof Z1 === "string") Z1 = [Z1];
                Z1.forEach((O1) => {
                    Q[O1.toLowerCase()] = q1
                })
            }

            function K1(Z1) {
                let q1 = e(Z1);
                return q1 && !q1.disableAutodetect
            }

            function y1(Z1) {
                if (Z1["before:highlightBlock"] && !Z1["before:highlightElement"]) Z1["before:highlightElement"] = (q1) => {
                    Z1["before:highlightBlock"](Object.assign({
                        block: q1.el
                    }, q1))
                };
                if (Z1["after:highlightBlock"] && !Z1["after:highlightElement"]) Z1["after:highlightElement"] = (q1) => {
                    Z1["after:highlightBlock"](Object.assign({
                        block: q1.el
                    }, q1))
                }
            }

            function J0(Z1) {
                y1(Z1), Z.push(Z1)
            }

            function F0(Z1, q1) {
                let O1 = Z1;
                Z.forEach(function(Q0) {
                    if (Q0[O1]) Q0[O1](q1)
                })
            }

            function d1(Z1) {
                return _z("10.2.0", "fixMarkup will be removed entirely in v11.0"), _z("10.2.0", "Please see https://github.com/highlightjs/highlight.js/issues/2534"), H(Z1)
            }

            function H1(Z1) {
                return _z("10.7.0", "highlightBlock will be removed entirely in v12.0"), _z("10.7.0", "Please use highlightElement now."), R(Z1)
            }
            Object.assign(A, {
                highlight: X,
                highlightAuto: C,
                highlightAll: y,
                fixMarkup: d1,
                highlightElement: R,
                highlightBlock: H1,
                configure: O,
                initHighlighting: P,
                initHighlightingOnLoad: j,
                registerLanguage: h,
                unregisterLanguage: a,
                listLanguages: n,
                getLanguage: e,
                registerAliases: z1,
                requireLanguage: k,
                autoDetection: K1,
                inherit: WlA,
                addPlugin: J0,
                vuePlugin: vQ4(A).VuePlugin
            }), A.debugMode = function() {
                D = !1
            }, A.safeMode = function() {
                D = !0
            }, A.versionString = _Q4;
            for (let Z1 in j$1)
                if (typeof j$1[Z1] === "object") XlA(j$1[Z1]);
            return Object.assign(A, j$1), A.addPlugin($), A.addPlugin(bQ4), A.addPlugin(N), A
        },
        gQ4 = hQ4({});
    $lA.exports = gQ4
});