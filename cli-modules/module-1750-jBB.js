var jBB = E((EM6) => {
    var XM6 = T71(),
        VM6 = FK0(),
        MBB = HBB(),
        TBB = LBB(),
        KM6 = VM6.DOMImplementation,
        RBB = XM6.NAMESPACE,
        CM6 = TBB.ParseError,
        HM6 = TBB.XMLReader;

    function PBB(A) {
        return A.replace(/\r[\n\u0085]/g, `
`).replace(/[\r\u0085\u2028]/g, `
`)
    }

    function SBB(A) {
        this.options = A || {
            locator: {}
        }
    }
    SBB.prototype.parseFromString = function(A, B) {
        var Q = this.options,
            Z = new HM6,
            D = Q.domBuilder || new f71,
            G = Q.errorHandler,
            F = Q.locator,
            I = Q.xmlns || {},
            Y = /\/x?html?$/.test(B),
            W = Y ? MBB.HTML_ENTITIES : MBB.XML_ENTITIES;
        if (F) D.setDocumentLocator(F);
        if (Z.errorHandler = zM6(G, D, F), Z.domBuilder = Q.domBuilder || D, Y) I[""] = RBB.HTML;
        I.xml = I.xml || RBB.XML;
        var J = Q.normalizeLineEndings || PBB;
        if (A && typeof A === "string") Z.parse(J(A), I, W);
        else Z.errorHandler.error("invalid doc source");
        return D.doc
    };

    function zM6(A, B, Q) {
        if (!A) {
            if (B instanceof f71) return B;
            A = B
        }
        var Z = {},
            D = A instanceof Function;
        Q = Q || {};

        function G(F) {
            var I = A[F];
            if (!I && D) I = A.length == 2 ? function(Y) {
                A(F, Y)
            } : A;
            Z[F] = I && function(Y) {
                I("[xmldom " + F + "]	" + Y + YK0(Q))
            } || function() {}
        }
        return G("warning"), G("error"), G("fatalError"), Z
    }

    function f71() {
        this.cdata = !1
    }

    function Ze(A, B) {
        B.lineNumber = A.lineNumber, B.columnNumber = A.columnNumber
    }
    f71.prototype = {
        startDocument: function() {
            if (this.doc = new KM6().createDocument(null, null, null), this.locator) this.doc.documentURI = this.locator.systemId
        },
        startElement: function(A, B, Q, Z) {
            var D = this.doc,
                G = D.createElementNS(A, Q || B),
                F = Z.length;
            bS1(this, G), this.currentElement = G, this.locator && Ze(this.locator, G);
            for (var I = 0; I < F; I++) {
                var A = Z.getURI(I),
                    Y = Z.getValue(I),
                    Q = Z.getQName(I),
                    W = D.createAttributeNS(A, Q);
                this.locator && Ze(Z.getLocator(I), W), W.value = W.nodeValue = Y, G.setAttributeNode(W)
            }
        },
        endElement: function(A, B, Q) {
            var Z = this.currentElement,
                D = Z.tagName;
            this.currentElement = Z.parentNode
        },
        startPrefixMapping: function(A, B) {},
        endPrefixMapping: function(A) {},
        processingInstruction: function(A, B) {
            var Q = this.doc.createProcessingInstruction(A, B);
            this.locator && Ze(this.locator, Q), bS1(this, Q)
        },
        ignorableWhitespace: function(A, B, Q) {},
        characters: function(A, B, Q) {
            if (A = OBB.apply(this, arguments), A) {
                if (this.cdata) var Z = this.doc.createCDATASection(A);
                else var Z = this.doc.createTextNode(A);
                if (this.currentElement) this.currentElement.appendChild(Z);
                else if (/^\s*$/.test(A)) this.doc.appendChild(Z);
                this.locator && Ze(this.locator, Z)
            }
        },
        skippedEntity: function(A) {},
        endDocument: function() {
            this.doc.normalize()
        },
        setDocumentLocator: function(A) {
            if (this.locator = A) A.lineNumber = 0
        },
        comment: function(A, B, Q) {
            A = OBB.apply(this, arguments);
            var Z = this.doc.createComment(A);
            this.locator && Ze(this.locator, Z), bS1(this, Z)
        },
        startCDATA: function() {
            this.cdata = !0
        },
        endCDATA: function() {
            this.cdata = !1
        },
        startDTD: function(A, B, Q) {
            var Z = this.doc.implementation;
            if (Z && Z.createDocumentType) {
                var D = Z.createDocumentType(A, B, Q);
                this.locator && Ze(this.locator, D), bS1(this, D), this.doc.doctype = D
            }
        },
        warning: function(A) {
            console.warn("[xmldom warning]	" + A, YK0(this.locator))
        },
        error: function(A) {
            console.error("[xmldom error]	" + A, YK0(this.locator))
        },
        fatalError: function(A) {
            throw new CM6(A, this.locator)
        }
    };

    function YK0(A) {
        if (A) return `
@` + (A.systemId || "") + "#[line:" + A.lineNumber + ",col:" + A.columnNumber + "]"
    }

    function OBB(A, B, Q) {
        if (typeof A == "string") return A.substr(B, Q);
        else {
            if (A.length >= B + Q || B) return new java.lang.String(A, B, Q) + "";
            return A
        }
    }
    "endDTD,startEntity,endEntity,attributeDecl,elementDecl,externalEntityDecl,internalEntityDecl,resolveEntity,getExternalSubset,notationDecl,unparsedEntityDecl".replace(/\w+/g, function(A) {
        f71.prototype[A] = function() {
            return null
        }
    });

    function bS1(A, B) {
        if (!A.currentElement) A.doc.appendChild(B);
        else A.currentElement.appendChild(B)
    }
    EM6.__DOMHandler = f71;
    EM6.normalizeLineEndings = PBB;
    EM6.DOMParser = SBB
});