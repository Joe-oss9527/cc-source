var mN0 = E((KI8) => {
    var sF8 = wb1().FilterCSS,
        rF8 = wb1().getDefaultWhiteList,
        Nb1 = $b1();

    function QSB() {
        return {
            a: ["target", "href", "title"],
            abbr: ["title"],
            address: [],
            area: ["shape", "coords", "href", "alt"],
            article: [],
            aside: [],
            audio: ["autoplay", "controls", "crossorigin", "loop", "muted", "preload", "src"],
            b: [],
            bdi: ["dir"],
            bdo: ["dir"],
            big: [],
            blockquote: ["cite"],
            br: [],
            caption: [],
            center: [],
            cite: [],
            code: [],
            col: ["align", "valign", "span", "width"],
            colgroup: ["align", "valign", "span", "width"],
            dd: [],
            del: ["datetime"],
            details: ["open"],
            div: [],
            dl: [],
            dt: [],
            em: [],
            figcaption: [],
            figure: [],
            font: ["color", "size", "face"],
            footer: [],
            h1: [],
            h2: [],
            h3: [],
            h4: [],
            h5: [],
            h6: [],
            header: [],
            hr: [],
            i: [],
            img: ["src", "alt", "title", "width", "height", "loading"],
            ins: ["datetime"],
            kbd: [],
            li: [],
            mark: [],
            nav: [],
            ol: [],
            p: [],
            pre: [],
            s: [],
            section: [],
            small: [],
            span: [],
            sub: [],
            summary: [],
            sup: [],
            strong: [],
            strike: [],
            table: ["width", "border", "align", "valign"],
            tbody: ["align", "valign"],
            td: ["width", "rowspan", "colspan", "align", "valign"],
            tfoot: ["align", "valign"],
            th: ["width", "rowspan", "colspan", "align", "valign"],
            thead: ["align", "valign"],
            tr: ["rowspan", "align", "valign"],
            tt: [],
            u: [],
            ul: [],
            video: ["autoplay", "controls", "crossorigin", "loop", "muted", "playsinline", "poster", "preload", "src", "height", "width"]
        }
    }
    var ZSB = new sF8;

    function oF8(A, B, Q) {}

    function tF8(A, B, Q) {}

    function eF8(A, B, Q) {}

    function AI8(A, B, Q) {}

    function DSB(A) {
        return A.replace(QI8, "&lt;").replace(ZI8, "&gt;")
    }

    function BI8(A, B, Q, Z) {
        if (Q = JSB(Q), B === "href" || B === "src") {
            if (Q = Nb1.trim(Q), Q === "#") return "#";
            if (!(Q.substr(0, 7) === "http://" || Q.substr(0, 8) === "https://" || Q.substr(0, 7) === "mailto:" || Q.substr(0, 4) === "tel:" || Q.substr(0, 11) === "data:image/" || Q.substr(0, 6) === "ftp://" || Q.substr(0, 2) === "./" || Q.substr(0, 3) === "../" || Q[0] === "#" || Q[0] === "/")) return ""
        } else if (B === "background") {
            if (qb1.lastIndex = 0, qb1.test(Q)) return ""
        } else if (B === "style") {
            if (ASB.lastIndex = 0, ASB.test(Q)) return "";
            if (BSB.lastIndex = 0, BSB.test(Q)) {
                if (qb1.lastIndex = 0, qb1.test(Q)) return ""
            }
            if (Z !== !1) Z = Z || ZSB, Q = Z.process(Q)
        }
        return Q = XSB(Q), Q
    }
    var QI8 = /</g,
        ZI8 = />/g,
        DI8 = /"/g,
        GI8 = /&quot;/g,
        FI8 = /&#([a-zA-Z0-9]*);?/gim,
        II8 = /&colon;?/gim,
        YI8 = /&newline;?/gim,
        qb1 = /((j\s*a\s*v\s*a|v\s*b|l\s*i\s*v\s*e)\s*s\s*c\s*r\s*i\s*p\s*t\s*|m\s*o\s*c\s*h\s*a):/gi,
        ASB = /e\s*x\s*p\s*r\s*e\s*s\s*s\s*i\s*o\s*n\s*\(.*/gi,
        BSB = /u\s*r\s*l\s*\(.*/gi;

    function GSB(A) {
        return A.replace(DI8, "&quot;")
    }

    function FSB(A) {
        return A.replace(GI8, '"')
    }

    function ISB(A) {
        return A.replace(FI8, function B(Q, Z) {
            return Z[0] === "x" || Z[0] === "X" ? String.fromCharCode(parseInt(Z.substr(1), 16)) : String.fromCharCode(parseInt(Z, 10))
        })
    }

    function YSB(A) {
        return A.replace(II8, ":").replace(YI8, " ")
    }

    function WSB(A) {
        var B = "";
        for (var Q = 0, Z = A.length; Q < Z; Q++) B += A.charCodeAt(Q) < 32 ? " " : A.charAt(Q);
        return Nb1.trim(B)
    }

    function JSB(A) {
        return A = FSB(A), A = ISB(A), A = YSB(A), A = WSB(A), A
    }

    function XSB(A) {
        return A = GSB(A), A = DSB(A), A
    }

    function WI8() {
        return ""
    }

    function JI8(A, B) {
        if (typeof B !== "function") B = function() {};
        var Q = !Array.isArray(A);

        function Z(F) {
            if (Q) return !0;
            return Nb1.indexOf(A, F) !== -1
        }
        var D = [],
            G = !1;
        return {
            onIgnoreTag: function(F, I, Y) {
                if (Z(F))
                    if (Y.isClosing) {
                        var W = "[/removed]",
                            J = Y.position + W.length;
                        return D.push([G !== !1 ? G : Y.position, J]), G = !1, W
                    } else {
                        if (!G) G = Y.position;
                        return "[removed]"
                    }
                else return B(F, I, Y)
            },
            remove: function(F) {
                var I = "",
                    Y = 0;
                return Nb1.forEach(D, function(W) {
                    I += F.slice(Y, W[0]), Y = W[1]
                }), I += F.slice(Y), I
            }
        }
    }

    function XI8(A) {
        var B = "",
            Q = 0;
        while (Q < A.length) {
            var Z = A.indexOf("<!--", Q);
            if (Z === -1) {
                B += A.slice(Q);
                break
            }
            B += A.slice(Q, Z);
            var D = A.indexOf("-->", Z);
            if (D === -1) break;
            Q = D + 3
        }
        return B
    }

    function VI8(A) {
        var B = A.split("");
        return B = B.filter(function(Q) {
            var Z = Q.charCodeAt(0);
            if (Z === 127) return !1;
            if (Z <= 31) {
                if (Z === 10 || Z === 13) return !0;
                return !1
            }
            return !0
        }), B.join("")
    }
    KI8.whiteList = QSB();
    KI8.getDefaultWhiteList = QSB;
    KI8.onTag = oF8;
    KI8.onIgnoreTag = tF8;
    KI8.onTagAttr = eF8;
    KI8.onIgnoreTagAttr = AI8;
    KI8.safeAttrValue = BI8;
    KI8.escapeHtml = DSB;
    KI8.escapeQuote = GSB;
    KI8.unescapeQuote = FSB;
    KI8.escapeHtmlEntities = ISB;
    KI8.escapeDangerHtml5Entities = YSB;
    KI8.clearNonPrintableCharacter = WSB;
    KI8.friendlyAttrValue = JSB;
    KI8.escapeAttrValue = XSB;
    KI8.onIgnoreTagStripAll = WI8;
    KI8.StripTagBody = JI8;
    KI8.stripCommentTag = XI8;
    KI8.stripBlankChar = VI8;
    KI8.attributeWrapSign = '"';
    KI8.cssFilter = ZSB;
    KI8.getDefaultCSSWhiteList = rF8
});