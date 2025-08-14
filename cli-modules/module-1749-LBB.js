var LBB = E((YM6) => {
    var b71 = T71().NAMESPACE,
        IK0 = /[A-Z_a-z\xC0-\xD6\xD8-\xF6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/,
        zBB = new RegExp("[\\-\\.0-9" + IK0.source.slice(1, -1) + "\\u00B7\\u0300-\\u036F\\u203F-\\u2040]"),
        EBB = new RegExp("^" + IK0.source + zBB.source + "*(?::" + IK0.source + zBB.source + "*)?$"),
        _71 = 0,
        Mx = 1,
        et = 2,
        x71 = 3,
        Ae = 4,
        Be = 5,
        v71 = 6,
        vS1 = 7;

    function Qe(A, B) {
        if (this.message = A, this.locator = B, Error.captureStackTrace) Error.captureStackTrace(this, Qe)
    }
    Qe.prototype = new Error;
    Qe.prototype.name = Qe.name;

    function $BB() {}
    $BB.prototype = {
        parse: function(A, B, Q) {
            var Z = this.domBuilder;
            Z.startDocument(), qBB(B, B = {}), BM6(A, B, Q, Z, this.errorHandler), Z.endDocument()
        }
    };

    function BM6(A, B, Q, Z, D) {
        function G(z1) {
            if (z1 > 65535) {
                z1 -= 65536;
                var K1 = 55296 + (z1 >> 10),
                    y1 = 56320 + (z1 & 1023);
                return String.fromCharCode(K1, y1)
            } else return String.fromCharCode(z1)
        }

        function F(z1) {
            var K1 = z1.slice(1, -1);
            if (Object.hasOwnProperty.call(Q, K1)) return Q[K1];
            else if (K1.charAt(0) === "#") return G(parseInt(K1.substr(1).replace("x", "0x")));
            else return D.error("entity not found:" + z1), z1
        }

        function I(z1) {
            if (z1 > H) {
                var K1 = A.substring(H, z1).replace(/&#?\w+;/g, F);
                V && Y(H), Z.characters(K1, 0, z1 - H), H = z1
            }
        }

        function Y(z1, K1) {
            while (z1 >= J && (K1 = X.exec(A))) W = K1.index, J = W + K1[0].length, V.lineNumber++;
            V.columnNumber = z1 - W + 1
        }
        var W = 0,
            J = 0,
            X = /.*(?:\r\n?|\n)|.*$/g,
            V = Z.locator,
            K = [{
                currentNSMap: B
            }],
            C = {},
            H = 0;
        while (!0) {
            try {
                var z = A.indexOf("<", H);
                if (z < 0) {
                    if (!A.substr(H).match(/^\s*$/)) {
                        var $ = Z.doc,
                            L = $.createTextNode(A.substr(H));
                        $.appendChild(L), Z.currentElement = L
                    }
                    return
                }
                if (z > H) I(z);
                switch (A.charAt(z + 1)) {
                    case "/":
                        var h = A.indexOf(">", z + 3),
                            N = A.substring(z + 2, h).replace(/[ \t\n\r]+$/g, ""),
                            R = K.pop();
                        if (h < 0) N = A.substring(z + 2).replace(/[\s<].*/, ""), D.error("end tag name: " + N + " is not complete:" + R.tagName), h = z + 1 + N.length;
                        else if (N.match(/\s</)) N = N.replace(/[\s<].*/, ""), D.error("end tag name: " + N + " maybe not complete"), h = z + 1 + N.length;
                        var O = R.localNSMap,
                            P = R.tagName == N,
                            j = P || R.tagName && R.tagName.toLowerCase() == N.toLowerCase();
                        if (j) {
                            if (Z.endElement(R.uri, R.localName, N), O) {
                                for (var b in O)
                                    if (Object.prototype.hasOwnProperty.call(O, b)) Z.endPrefixMapping(b)
                            }
                            if (!P) D.fatalError("end tag name: " + N + " is not match the current start tagName:" + R.tagName)
                        } else K.push(R);
                        h++;
                        break;
                    case "?":
                        V && Y(z), h = FM6(A, z, Z);
                        break;
                    case "!":
                        V && Y(z), h = GM6(A, z, Z, D);
                        break;
                    default:
                        V && Y(z);
                        var y = new NBB,
                            c = K[K.length - 1].currentNSMap,
                            h = QM6(A, z, y, c, F, D),
                            a = y.length;
                        if (!y.closed && DM6(A, h, y.tagName, C)) {
                            if (y.closed = !0, !Q.nbsp) D.warning("unclosed xml attribute")
                        }
                        if (V && a) {
                            var n = UBB(V, {});
                            for (var k = 0; k < a; k++) {
                                var e = y[k];
                                Y(e.offset), e.locator = UBB(V, {})
                            }
                            if (Z.locator = n, wBB(y, Z, c)) K.push(y);
                            Z.locator = V
                        } else if (wBB(y, Z, c)) K.push(y);
                        if (b71.isHTML(y.uri) && !y.closed) h = ZM6(A, h, y.tagName, F, Z);
                        else h++
                }
            } catch (z1) {
                if (z1 instanceof Qe) throw z1;
                D.error("element parse error: " + z1), h = -1
            }
            if (h > H) H = h;
            else I(Math.max(z, H) + 1)
        }
    }

    function UBB(A, B) {
        return B.lineNumber = A.lineNumber, B.columnNumber = A.columnNumber, B
    }

    function QM6(A, B, Q, Z, D, G) {
        function F(K, C, H) {
            if (Q.attributeNames.hasOwnProperty(K)) G.fatalError("Attribute " + K + " redefined");
            Q.addValue(K, C.replace(/[\t\n\r]/g, " ").replace(/&#?\w+;/g, D), H)
        }
        var I, Y, W = ++B,
            J = _71;
        while (!0) {
            var X = A.charAt(W);
            switch (X) {
                case "=":
                    if (J === Mx) I = A.slice(B, W), J = x71;
                    else if (J === et) J = x71;
                    else throw new Error("attribute equal must after attrName");
                    break;
                case "'":
                case '"':
                    if (J === x71 || J === Mx) {
                        if (J === Mx) G.warning('attribute value must after "="'), I = A.slice(B, W);
                        if (B = W + 1, W = A.indexOf(X, B), W > 0) Y = A.slice(B, W), F(I, Y, B - 1), J = Be;
                        else throw new Error("attribute value no end '" + X + "' match")
                    } else if (J == Ae) Y = A.slice(B, W), F(I, Y, B), G.warning('attribute "' + I + '" missed start quot(' + X + ")!!"), B = W + 1, J = Be;
                    else throw new Error('attribute value must after "="');
                    break;
                case "/":
                    switch (J) {
                        case _71:
                            Q.setTagName(A.slice(B, W));
                        case Be:
                        case v71:
                        case vS1:
                            J = vS1, Q.closed = !0;
                        case Ae:
                        case Mx:
                            break;
                        case et:
                            Q.closed = !0;
                            break;
                        default:
                            throw new Error("attribute invalid close char('/')")
                    }
                    break;
                case "":
                    if (G.error("unexpected end of input"), J == _71) Q.setTagName(A.slice(B, W));
                    return W;
                case ">":
                    switch (J) {
                        case _71:
                            Q.setTagName(A.slice(B, W));
                        case Be:
                        case v71:
                        case vS1:
                            break;
                        case Ae:
                        case Mx:
                            if (Y = A.slice(B, W), Y.slice(-1) === "/") Q.closed = !0, Y = Y.slice(0, -1);
                        case et:
                            if (J === et) Y = I;
                            if (J == Ae) G.warning('attribute "' + Y + '" missed quot(")!'), F(I, Y, B);
                            else {
                                if (!b71.isHTML(Z[""]) || !Y.match(/^(?:disabled|checked|selected)$/i)) G.warning('attribute "' + Y + '" missed value!! "' + Y + '" instead!!');
                                F(Y, Y, B)
                            }
                            break;
                        case x71:
                            throw new Error("attribute value missed!!")
                    }
                    return W;
                case "":
                    X = " ";
                default:
                    if (X <= " ") switch (J) {
                        case _71:
                            Q.setTagName(A.slice(B, W)), J = v71;
                            break;
                        case Mx:
                            I = A.slice(B, W), J = et;
                            break;
                        case Ae:
                            var Y = A.slice(B, W);
                            G.warning('attribute "' + Y + '" missed quot(")!!'), F(I, Y, B);
                        case Be:
                            J = v71;
                            break
                    } else switch (J) {
                        case et:
                            var V = Q.tagName;
                            if (!b71.isHTML(Z[""]) || !I.match(/^(?:disabled|checked|selected)$/i)) G.warning('attribute "' + I + '" missed value!! "' + I + '" instead2!!');
                            F(I, I, B), B = W, J = Mx;
                            break;
                        case Be:
                            G.warning('attribute space is required"' + I + '"!!');
                        case v71:
                            J = Mx, B = W;
                            break;
                        case x71:
                            J = Ae, B = W;
                            break;
                        case vS1:
                            throw new Error("elements closed character '/' and '>' must be connected to")
                    }
            }
            W++
        }
    }

    function wBB(A, B, Q) {
        var Z = A.tagName,
            D = null,
            X = A.length;
        while (X--) {
            var G = A[X],
                F = G.qName,
                I = G.value,
                V = F.indexOf(":");
            if (V > 0) var Y = G.prefix = F.slice(0, V),
                W = F.slice(V + 1),
                J = Y === "xmlns" && W;
            else W = F, Y = null, J = F === "xmlns" && "";
            if (G.localName = W, J !== !1) {
                if (D == null) D = {}, qBB(Q, Q = {});
                Q[J] = D[J] = I, G.uri = b71.XMLNS, B.startPrefixMapping(J, I)
            }
        }
        var X = A.length;
        while (X--) {
            G = A[X];
            var Y = G.prefix;
            if (Y) {
                if (Y === "xml") G.uri = b71.XML;
                if (Y !== "xmlns") G.uri = Q[Y || ""]
            }
        }
        var V = Z.indexOf(":");
        if (V > 0) Y = A.prefix = Z.slice(0, V), W = A.localName = Z.slice(V + 1);
        else Y = null, W = A.localName = Z;
        var K = A.uri = Q[Y || ""];
        if (B.startElement(K, W, Z, A), A.closed) {
            if (B.endElement(K, W, Z), D) {
                for (Y in D)
                    if (Object.prototype.hasOwnProperty.call(D, Y)) B.endPrefixMapping(Y)
            }
        } else return A.currentNSMap = Q, A.localNSMap = D, !0
    }

    function ZM6(A, B, Q, Z, D) {
        if (/^(?:script|textarea)$/i.test(Q)) {
            var G = A.indexOf("</" + Q + ">", B),
                F = A.substring(B + 1, G);
            if (/[&<]/.test(F)) {
                if (/^script$/i.test(Q)) return D.characters(F, 0, F.length), G;
                return F = F.replace(/&#?\w+;/g, Z), D.characters(F, 0, F.length), G
            }
        }
        return B + 1
    }

    function DM6(A, B, Q, Z) {
        var D = Z[Q];
        if (D == null) {
            if (D = A.lastIndexOf("</" + Q + ">"), D < B) D = A.lastIndexOf("</" + Q);
            Z[Q] = D
        }
        return D < B
    }

    function qBB(A, B) {
        for (var Q in A)
            if (Object.prototype.hasOwnProperty.call(A, Q)) B[Q] = A[Q]
    }

    function GM6(A, B, Q, Z) {
        var D = A.charAt(B + 2);
        switch (D) {
            case "-":
                if (A.charAt(B + 3) === "-") {
                    var G = A.indexOf("-->", B + 4);
                    if (G > B) return Q.comment(A, B + 4, G - B - 4), G + 3;
                    else return Z.error("Unclosed comment"), -1
                } else return -1;
            default:
                if (A.substr(B + 3, 6) == "CDATA[") {
                    var G = A.indexOf("]]>", B + 9);
                    return Q.startCDATA(), Q.characters(A, B + 9, G - B - 9), Q.endCDATA(), G + 3
                }
                var F = IM6(A, B),
                    I = F.length;
                if (I > 1 && /!doctype/i.test(F[0][0])) {
                    var Y = F[1][0],
                        W = !1,
                        J = !1;
                    if (I > 3) {
                        if (/^public$/i.test(F[2][0])) W = F[3][0], J = I > 4 && F[4][0];
                        else if (/^system$/i.test(F[2][0])) J = F[3][0]
                    }
                    var X = F[I - 1];
                    return Q.startDTD(Y, W, J), Q.endDTD(), X.index + X[0].length
                }
        }
        return -1
    }

    function FM6(A, B, Q) {
        var Z = A.indexOf("?>", B);
        if (Z) {
            var D = A.substring(B, Z).match(/^<\?(\S*)\s*([\s\S]*?)\s*$/);
            if (D) {
                var G = D[0].length;
                return Q.processingInstruction(D[1], D[2]), Z + 2
            } else return -1
        }
        return -1
    }

    function NBB() {
        this.attributeNames = {}
    }
    NBB.prototype = {
        setTagName: function(A) {
            if (!EBB.test(A)) throw new Error("invalid tagName:" + A);
            this.tagName = A
        },
        addValue: function(A, B, Q) {
            if (!EBB.test(A)) throw new Error("invalid attribute:" + A);
            this.attributeNames[A] = this.length, this[this.length++] = {
                qName: A,
                value: B,
                offset: Q
            }
        },
        length: 0,
        getLocalName: function(A) {
            return this[A].localName
        },
        getLocator: function(A) {
            return this[A].locator
        },
        getQName: function(A) {
            return this[A].qName
        },
        getURI: function(A) {
            return this[A].uri
        },
        getValue: function(A) {
            return this[A].value
        }
    };

    function IM6(A, B) {
        var Q, Z = [],
            D = /'[^']+'|"[^"]+"|[^\s<>\/=]+=?|(\/?\s*>|<)/g;
        D.lastIndex = B, D.exec(A);
        while (Q = D.exec(A))
            if (Z.push(Q), Q[1]) return Z
    }
    YM6.XMLReader = $BB;
    YM6.ParseError = Qe
});