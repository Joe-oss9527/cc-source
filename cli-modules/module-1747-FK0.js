var FK0 = E((lL6) => {
    var n2B = T71(),
        EM = n2B.find,
        P71 = n2B.NAMESPACE;

    function yL6(A) {
        return A !== ""
    }

    function kL6(A) {
        return A ? A.split(/[\t\n\f\r ]+/).filter(yL6) : []
    }

    function _L6(A, B) {
        if (!A.hasOwnProperty(B)) A[B] = !0;
        return A
    }

    function u2B(A) {
        if (!A) return [];
        var B = kL6(A);
        return Object.keys(B.reduce(_L6, {}))
    }

    function xL6(A) {
        return function(B) {
            return A && A.indexOf(B) !== -1
        }
    }

    function j71(A, B) {
        for (var Q in A)
            if (Object.prototype.hasOwnProperty.call(A, Q)) B[Q] = A[Q]
    }

    function pV(A, B) {
        var Q = A.prototype;
        if (!(Q instanceof B)) {
            let D = function() {};
            var Z = D;
            D.prototype = B.prototype, D = new D, j71(Q, D), A.prototype = Q = D
        }
        if (Q.constructor != A) {
            if (typeof A != "function") console.error("unknown Class:" + A);
            Q.constructor = A
        }
    }
    var iV = {},
        X$ = iV.ELEMENT_NODE = 1,
        ot = iV.ATTRIBUTE_NODE = 2,
        SS1 = iV.TEXT_NODE = 3,
        a2B = iV.CDATA_SECTION_NODE = 4,
        s2B = iV.ENTITY_REFERENCE_NODE = 5,
        vL6 = iV.ENTITY_NODE = 6,
        r2B = iV.PROCESSING_INSTRUCTION_NODE = 7,
        o2B = iV.COMMENT_NODE = 8,
        t2B = iV.DOCUMENT_NODE = 9,
        e2B = iV.DOCUMENT_TYPE_NODE = 10,
        _P = iV.DOCUMENT_FRAGMENT_NODE = 11,
        bL6 = iV.NOTATION_NODE = 12,
        IJ = {},
        MI = {},
        pp5 = IJ.INDEX_SIZE_ERR = (MI[1] = "Index size error", 1),
        ip5 = IJ.DOMSTRING_SIZE_ERR = (MI[2] = "DOMString size error", 2),
        lV = IJ.HIERARCHY_REQUEST_ERR = (MI[3] = "Hierarchy request error", 3),
        np5 = IJ.WRONG_DOCUMENT_ERR = (MI[4] = "Wrong document", 4),
        ap5 = IJ.INVALID_CHARACTER_ERR = (MI[5] = "Invalid character", 5),
        sp5 = IJ.NO_DATA_ALLOWED_ERR = (MI[6] = "No data allowed", 6),
        rp5 = IJ.NO_MODIFICATION_ALLOWED_ERR = (MI[7] = "No modification allowed", 7),
        ABB = IJ.NOT_FOUND_ERR = (MI[8] = "Not found", 8),
        op5 = IJ.NOT_SUPPORTED_ERR = (MI[9] = "Not supported", 9),
        m2B = IJ.INUSE_ATTRIBUTE_ERR = (MI[10] = "Attribute in use", 10),
        tp5 = IJ.INVALID_STATE_ERR = (MI[11] = "Invalid state", 11),
        ep5 = IJ.SYNTAX_ERR = (MI[12] = "Syntax error", 12),
        Ai5 = IJ.INVALID_MODIFICATION_ERR = (MI[13] = "Invalid modification", 13),
        Bi5 = IJ.NAMESPACE_ERR = (MI[14] = "Invalid namespace", 14),
        Qi5 = IJ.INVALID_ACCESS_ERR = (MI[15] = "Invalid access", 15);

    function zG(A, B) {
        if (B instanceof Error) var Q = B;
        else if (Q = this, Error.call(this, MI[A]), this.message = MI[A], Error.captureStackTrace) Error.captureStackTrace(this, zG);
        if (Q.code = A, B) this.message = this.message + ": " + B;
        return Q
    }
    zG.prototype = Error.prototype;
    j71(IJ, zG);

    function kP() {}
    kP.prototype = {
        length: 0,
        item: function(A) {
            return A >= 0 && A < this.length ? this[A] : null
        },
        toString: function(A, B) {
            for (var Q = [], Z = 0; Z < this.length; Z++) rt(this[Z], Q, A, B);
            return Q.join("")
        },
        filter: function(A) {
            return Array.prototype.filter.call(this, A)
        },
        indexOf: function(A) {
            return Array.prototype.indexOf.call(this, A)
        }
    };

    function tt(A, B) {
        this._node = A, this._refresh = B, tV0(this)
    }

    function tV0(A) {
        var B = A._node._inc || A._node.ownerDocument._inc;
        if (A._inc !== B) {
            var Q = A._refresh(A._node);
            if (VBB(A, "length", Q.length), !A.$$length || Q.length < A.$$length) {
                for (var Z = Q.length; Z in A; Z++)
                    if (Object.prototype.hasOwnProperty.call(A, Z)) delete A[Z]
            }
            j71(Q, A), A._inc = B
        }
    }
    tt.prototype.item = function(A) {
        return tV0(this), this[A] || null
    };
    pV(tt, kP);

    function jS1() {}

    function BBB(A, B) {
        var Q = A.length;
        while (Q--)
            if (A[Q] === B) return Q
    }

    function d2B(A, B, Q, Z) {
        if (Z) B[BBB(B, Z)] = Q;
        else B[B.length++] = Q;
        if (A) {
            Q.ownerElement = A;
            var D = A.ownerDocument;
            if (D) Z && DBB(D, A, Z), fL6(D, A, Q)
        }
    }

    function c2B(A, B, Q) {
        var Z = BBB(B, Q);
        if (Z >= 0) {
            var D = B.length - 1;
            while (Z < D) B[Z] = B[++Z];
            if (B.length = D, A) {
                var G = A.ownerDocument;
                if (G) DBB(G, A, Q), Q.ownerElement = null
            }
        } else throw new zG(ABB, new Error(A.tagName + "@" + Q))
    }
    jS1.prototype = {
        length: 0,
        item: kP.prototype.item,
        getNamedItem: function(A) {
            var B = this.length;
            while (B--) {
                var Q = this[B];
                if (Q.nodeName == A) return Q
            }
        },
        setNamedItem: function(A) {
            var B = A.ownerElement;
            if (B && B != this._ownerElement) throw new zG(m2B);
            var Q = this.getNamedItem(A.nodeName);
            return d2B(this._ownerElement, this, A, Q), Q
        },
        setNamedItemNS: function(A) {
            var B = A.ownerElement,
                Q;
            if (B && B != this._ownerElement) throw new zG(m2B);
            return Q = this.getNamedItemNS(A.namespaceURI, A.localName), d2B(this._ownerElement, this, A, Q), Q
        },
        removeNamedItem: function(A) {
            var B = this.getNamedItem(A);
            return c2B(this._ownerElement, this, B), B
        },
        removeNamedItemNS: function(A, B) {
            var Q = this.getNamedItemNS(A, B);
            return c2B(this._ownerElement, this, Q), Q
        },
        getNamedItemNS: function(A, B) {
            var Q = this.length;
            while (Q--) {
                var Z = this[Q];
                if (Z.localName == B && Z.namespaceURI == A) return Z
            }
            return null
        }
    };

    function QBB() {}
    QBB.prototype = {
        hasFeature: function(A, B) {
            return !0
        },
        createDocument: function(A, B, Q) {
            var Z = new y71;
            if (Z.implementation = this, Z.childNodes = new kP, Z.doctype = Q || null, Q) Z.appendChild(Q);
            if (B) {
                var D = Z.createElementNS(A, B);
                Z.appendChild(D)
            }
            return Z
        },
        createDocumentType: function(A, B, Q) {
            var Z = new _S1;
            return Z.name = A, Z.nodeName = A, Z.publicId = B || "", Z.systemId = Q || "", Z
        }
    };

    function s5() {}
    s5.prototype = {
        firstChild: null,
        lastChild: null,
        previousSibling: null,
        nextSibling: null,
        attributes: null,
        parentNode: null,
        childNodes: null,
        ownerDocument: null,
        nodeValue: null,
        namespaceURI: null,
        prefix: null,
        localName: null,
        insertBefore: function(A, B) {
            return yS1(this, A, B)
        },
        replaceChild: function(A, B) {
            if (yS1(this, A, B, FBB), B) this.removeChild(B)
        },
        removeChild: function(A) {
            return GBB(this, A)
        },
        appendChild: function(A) {
            return this.insertBefore(A, null)
        },
        hasChildNodes: function() {
            return this.firstChild != null
        },
        cloneNode: function(A) {
            return oV0(this.ownerDocument || this, this, A)
        },
        normalize: function() {
            var A = this.firstChild;
            while (A) {
                var B = A.nextSibling;
                if (B && B.nodeType == SS1 && A.nodeType == SS1) this.removeChild(B), A.appendData(B.data);
                else A.normalize(), A = B
            }
        },
        isSupported: function(A, B) {
            return this.ownerDocument.implementation.hasFeature(A, B)
        },
        hasAttributes: function() {
            return this.attributes.length > 0
        },
        lookupPrefix: function(A) {
            var B = this;
            while (B) {
                var Q = B._nsMap;
                if (Q) {
                    for (var Z in Q)
                        if (Object.prototype.hasOwnProperty.call(Q, Z) && Q[Z] === A) return Z
                }
                B = B.nodeType == ot ? B.ownerDocument : B.parentNode
            }
            return null
        },
        lookupNamespaceURI: function(A) {
            var B = this;
            while (B) {
                var Q = B._nsMap;
                if (Q) {
                    if (Object.prototype.hasOwnProperty.call(Q, A)) return Q[A]
                }
                B = B.nodeType == ot ? B.ownerDocument : B.parentNode
            }
            return null
        },
        isDefaultNamespace: function(A) {
            var B = this.lookupPrefix(A);
            return B == null
        }
    };

    function ZBB(A) {
        return A == "<" && "&lt;" || A == ">" && "&gt;" || A == "&" && "&amp;" || A == '"' && "&quot;" || "&#" + A.charCodeAt() + ";"
    }
    j71(iV, s5);
    j71(iV, s5.prototype);

    function S71(A, B) {
        if (B(A)) return !0;
        if (A = A.firstChild)
            do
                if (S71(A, B)) return !0; while (A = A.nextSibling)
    }

    function y71() {
        this.ownerDocument = this
    }

    function fL6(A, B, Q) {
        A && A._inc++;
        var Z = Q.namespaceURI;
        if (Z === P71.XMLNS) B._nsMap[Q.prefix ? Q.localName : ""] = Q.value
    }

    function DBB(A, B, Q, Z) {
        A && A._inc++;
        var D = Q.namespaceURI;
        if (D === P71.XMLNS) delete B._nsMap[Q.prefix ? Q.localName : ""]
    }

    function eV0(A, B, Q) {
        if (A && A._inc) {
            A._inc++;
            var Z = B.childNodes;
            if (Q) Z[Z.length++] = Q;
            else {
                var D = B.firstChild,
                    G = 0;
                while (D) Z[G++] = D, D = D.nextSibling;
                Z.length = G, delete Z[Z.length]
            }
        }
    }

    function GBB(A, B) {
        var {
            previousSibling: Q,
            nextSibling: Z
        } = B;
        if (Q) Q.nextSibling = Z;
        else A.firstChild = Z;
        if (Z) Z.previousSibling = Q;
        else A.lastChild = Q;
        return B.parentNode = null, B.previousSibling = null, B.nextSibling = null, eV0(A.ownerDocument, A), B
    }

    function hL6(A) {
        return A && (A.nodeType === s5.DOCUMENT_NODE || A.nodeType === s5.DOCUMENT_FRAGMENT_NODE || A.nodeType === s5.ELEMENT_NODE)
    }

    function gL6(A) {
        return A && (UM(A) || AK0(A) || xP(A) || A.nodeType === s5.DOCUMENT_FRAGMENT_NODE || A.nodeType === s5.COMMENT_NODE || A.nodeType === s5.PROCESSING_INSTRUCTION_NODE)
    }

    function xP(A) {
        return A && A.nodeType === s5.DOCUMENT_TYPE_NODE
    }

    function UM(A) {
        return A && A.nodeType === s5.ELEMENT_NODE
    }

    function AK0(A) {
        return A && A.nodeType === s5.TEXT_NODE
    }

    function l2B(A, B) {
        var Q = A.childNodes || [];
        if (EM(Q, UM) || xP(B)) return !1;
        var Z = EM(Q, xP);
        return !(B && Z && Q.indexOf(Z) > Q.indexOf(B))
    }

    function p2B(A, B) {
        var Q = A.childNodes || [];

        function Z(G) {
            return UM(G) && G !== B
        }
        if (EM(Q, Z)) return !1;
        var D = EM(Q, xP);
        return !(B && D && Q.indexOf(D) > Q.indexOf(B))
    }

    function uL6(A, B, Q) {
        if (!hL6(A)) throw new zG(lV, "Unexpected parent node type " + A.nodeType);
        if (Q && Q.parentNode !== A) throw new zG(ABB, "child not in parent");
        if (!gL6(B) || xP(B) && A.nodeType !== s5.DOCUMENT_NODE) throw new zG(lV, "Unexpected node type " + B.nodeType + " for parent node type " + A.nodeType)
    }

    function mL6(A, B, Q) {
        var Z = A.childNodes || [],
            D = B.childNodes || [];
        if (B.nodeType === s5.DOCUMENT_FRAGMENT_NODE) {
            var G = D.filter(UM);
            if (G.length > 1 || EM(D, AK0)) throw new zG(lV, "More than one element or text in fragment");
            if (G.length === 1 && !l2B(A, Q)) throw new zG(lV, "Element in fragment can not be inserted before doctype")
        }
        if (UM(B)) {
            if (!l2B(A, Q)) throw new zG(lV, "Only one element can be added and only after doctype")
        }
        if (xP(B)) {
            if (EM(Z, xP)) throw new zG(lV, "Only one doctype is allowed");
            var F = EM(Z, UM);
            if (Q && Z.indexOf(F) < Z.indexOf(Q)) throw new zG(lV, "Doctype can only be inserted before an element");
            if (!Q && F) throw new zG(lV, "Doctype can not be appended since element is present")
        }
    }

    function FBB(A, B, Q) {
        var Z = A.childNodes || [],
            D = B.childNodes || [];
        if (B.nodeType === s5.DOCUMENT_FRAGMENT_NODE) {
            var G = D.filter(UM);
            if (G.length > 1 || EM(D, AK0)) throw new zG(lV, "More than one element or text in fragment");
            if (G.length === 1 && !p2B(A, Q)) throw new zG(lV, "Element in fragment can not be inserted before doctype")
        }
        if (UM(B)) {
            if (!p2B(A, Q)) throw new zG(lV, "Only one element can be added and only after doctype")
        }
        if (xP(B)) {
            let Y = function(W) {
                return xP(W) && W !== Q
            };
            var I = Y;
            if (EM(Z, Y)) throw new zG(lV, "Only one doctype is allowed");
            var F = EM(Z, UM);
            if (Q && Z.indexOf(F) < Z.indexOf(Q)) throw new zG(lV, "Doctype can only be inserted before an element")
        }
    }

    function yS1(A, B, Q, Z) {
        if (uL6(A, B, Q), A.nodeType === s5.DOCUMENT_NODE)(Z || mL6)(A, B, Q);
        var D = B.parentNode;
        if (D) D.removeChild(B);
        if (B.nodeType === _P) {
            var G = B.firstChild;
            if (G == null) return B;
            var F = B.lastChild
        } else G = F = B;
        var I = Q ? Q.previousSibling : A.lastChild;
        if (G.previousSibling = I, F.nextSibling = Q, I) I.nextSibling = G;
        else A.firstChild = G;
        if (Q == null) A.lastChild = F;
        else Q.previousSibling = F;
        do G.parentNode = A; while (G !== F && (G = G.nextSibling));
        if (eV0(A.ownerDocument || A, A), B.nodeType == _P) B.firstChild = B.lastChild = null;
        return B
    }

    function dL6(A, B) {
        if (B.parentNode) B.parentNode.removeChild(B);
        if (B.parentNode = A, B.previousSibling = A.lastChild, B.nextSibling = null, B.previousSibling) B.previousSibling.nextSibling = B;
        else A.firstChild = B;
        return A.lastChild = B, eV0(A.ownerDocument, A, B), B
    }
    y71.prototype = {
        nodeName: "#document",
        nodeType: t2B,
        doctype: null,
        documentElement: null,
        _inc: 1,
        insertBefore: function(A, B) {
            if (A.nodeType == _P) {
                var Q = A.firstChild;
                while (Q) {
                    var Z = Q.nextSibling;
                    this.insertBefore(Q, B), Q = Z
                }
                return A
            }
            if (yS1(this, A, B), A.ownerDocument = this, this.documentElement === null && A.nodeType === X$) this.documentElement = A;
            return A
        },
        removeChild: function(A) {
            if (this.documentElement == A) this.documentElement = null;
            return GBB(this, A)
        },
        replaceChild: function(A, B) {
            if (yS1(this, A, B, FBB), A.ownerDocument = this, B) this.removeChild(B);
            if (UM(A)) this.documentElement = A
        },
        importNode: function(A, B) {
            return XBB(this, A, B)
        },
        getElementById: function(A) {
            var B = null;
            return S71(this.documentElement, function(Q) {
                if (Q.nodeType == X$) {
                    if (Q.getAttribute("id") == A) return B = Q, !0
                }
            }), B
        },
        getElementsByClassName: function(A) {
            var B = u2B(A);
            return new tt(this, function(Q) {
                var Z = [];
                if (B.length > 0) S71(Q.documentElement, function(D) {
                    if (D !== Q && D.nodeType === X$) {
                        var G = D.getAttribute("class");
                        if (G) {
                            var F = A === G;
                            if (!F) {
                                var I = u2B(G);
                                F = B.every(xL6(I))
                            }
                            if (F) Z.push(D)
                        }
                    }
                });
                return Z
            })
        },
        createElement: function(A) {
            var B = new Nm;
            B.ownerDocument = this, B.nodeName = A, B.tagName = A, B.localName = A, B.childNodes = new kP;
            var Q = B.attributes = new jS1;
            return Q._ownerElement = B, B
        },
        createDocumentFragment: function() {
            var A = new xS1;
            return A.ownerDocument = this, A.childNodes = new kP, A
        },
        createTextNode: function(A) {
            var B = new BK0;
            return B.ownerDocument = this, B.appendData(A), B
        },
        createComment: function(A) {
            var B = new QK0;
            return B.ownerDocument = this, B.appendData(A), B
        },
        createCDATASection: function(A) {
            var B = new ZK0;
            return B.ownerDocument = this, B.appendData(A), B
        },
        createProcessingInstruction: function(A, B) {
            var Q = new GK0;
            return Q.ownerDocument = this, Q.tagName = Q.nodeName = Q.target = A, Q.nodeValue = Q.data = B, Q
        },
        createAttribute: function(A) {
            var B = new kS1;
            return B.ownerDocument = this, B.name = A, B.nodeName = A, B.localName = A, B.specified = !0, B
        },
        createEntityReference: function(A) {
            var B = new DK0;
            return B.ownerDocument = this, B.nodeName = A, B
        },
        createElementNS: function(A, B) {
            var Q = new Nm,
                Z = B.split(":"),
                D = Q.attributes = new jS1;
            if (Q.childNodes = new kP, Q.ownerDocument = this, Q.nodeName = B, Q.tagName = B, Q.namespaceURI = A, Z.length == 2) Q.prefix = Z[0], Q.localName = Z[1];
            else Q.localName = B;
            return D._ownerElement = Q, Q
        },
        createAttributeNS: function(A, B) {
            var Q = new kS1,
                Z = B.split(":");
            if (Q.ownerDocument = this, Q.nodeName = B, Q.name = B, Q.namespaceURI = A, Q.specified = !0, Z.length == 2) Q.prefix = Z[0], Q.localName = Z[1];
            else Q.localName = B;
            return Q
        }
    };
    pV(y71, s5);

    function Nm() {
        this._nsMap = {}
    }
    Nm.prototype = {
        nodeType: X$,
        hasAttribute: function(A) {
            return this.getAttributeNode(A) != null
        },
        getAttribute: function(A) {
            var B = this.getAttributeNode(A);
            return B && B.value || ""
        },
        getAttributeNode: function(A) {
            return this.attributes.getNamedItem(A)
        },
        setAttribute: function(A, B) {
            var Q = this.ownerDocument.createAttribute(A);
            Q.value = Q.nodeValue = "" + B, this.setAttributeNode(Q)
        },
        removeAttribute: function(A) {
            var B = this.getAttributeNode(A);
            B && this.removeAttributeNode(B)
        },
        appendChild: function(A) {
            if (A.nodeType === _P) return this.insertBefore(A, null);
            else return dL6(this, A)
        },
        setAttributeNode: function(A) {
            return this.attributes.setNamedItem(A)
        },
        setAttributeNodeNS: function(A) {
            return this.attributes.setNamedItemNS(A)
        },
        removeAttributeNode: function(A) {
            return this.attributes.removeNamedItem(A.nodeName)
        },
        removeAttributeNS: function(A, B) {
            var Q = this.getAttributeNodeNS(A, B);
            Q && this.removeAttributeNode(Q)
        },
        hasAttributeNS: function(A, B) {
            return this.getAttributeNodeNS(A, B) != null
        },
        getAttributeNS: function(A, B) {
            var Q = this.getAttributeNodeNS(A, B);
            return Q && Q.value || ""
        },
        setAttributeNS: function(A, B, Q) {
            var Z = this.ownerDocument.createAttributeNS(A, B);
            Z.value = Z.nodeValue = "" + Q, this.setAttributeNode(Z)
        },
        getAttributeNodeNS: function(A, B) {
            return this.attributes.getNamedItemNS(A, B)
        },
        getElementsByTagName: function(A) {
            return new tt(this, function(B) {
                var Q = [];
                return S71(B, function(Z) {
                    if (Z !== B && Z.nodeType == X$ && (A === "*" || Z.tagName == A)) Q.push(Z)
                }), Q
            })
        },
        getElementsByTagNameNS: function(A, B) {
            return new tt(this, function(Q) {
                var Z = [];
                return S71(Q, function(D) {
                    if (D !== Q && D.nodeType === X$ && (A === "*" || D.namespaceURI === A) && (B === "*" || D.localName == B)) Z.push(D)
                }), Z
            })
        }
    };
    y71.prototype.getElementsByTagName = Nm.prototype.getElementsByTagName;
    y71.prototype.getElementsByTagNameNS = Nm.prototype.getElementsByTagNameNS;
    pV(Nm, s5);

    function kS1() {}
    kS1.prototype.nodeType = ot;
    pV(kS1, s5);

    function k71() {}
    k71.prototype = {
        data: "",
        substringData: function(A, B) {
            return this.data.substring(A, A + B)
        },
        appendData: function(A) {
            A = this.data + A, this.nodeValue = this.data = A, this.length = A.length
        },
        insertData: function(A, B) {
            this.replaceData(A, 0, B)
        },
        appendChild: function(A) {
            throw new Error(MI[lV])
        },
        deleteData: function(A, B) {
            this.replaceData(A, B, "")
        },
        replaceData: function(A, B, Q) {
            var Z = this.data.substring(0, A),
                D = this.data.substring(A + B);
            Q = Z + Q + D, this.nodeValue = this.data = Q, this.length = Q.length
        }
    };
    pV(k71, s5);

    function BK0() {}
    BK0.prototype = {
        nodeName: "#text",
        nodeType: SS1,
        splitText: function(A) {
            var B = this.data,
                Q = B.substring(A);
            B = B.substring(0, A), this.data = this.nodeValue = B, this.length = B.length;
            var Z = this.ownerDocument.createTextNode(Q);
            if (this.parentNode) this.parentNode.insertBefore(Z, this.nextSibling);
            return Z
        }
    };
    pV(BK0, k71);

    function QK0() {}
    QK0.prototype = {
        nodeName: "#comment",
        nodeType: o2B
    };
    pV(QK0, k71);

    function ZK0() {}
    ZK0.prototype = {
        nodeName: "#cdata-section",
        nodeType: a2B
    };
    pV(ZK0, k71);

    function _S1() {}
    _S1.prototype.nodeType = e2B;
    pV(_S1, s5);

    function IBB() {}
    IBB.prototype.nodeType = bL6;
    pV(IBB, s5);

    function YBB() {}
    YBB.prototype.nodeType = vL6;
    pV(YBB, s5);

    function DK0() {}
    DK0.prototype.nodeType = s2B;
    pV(DK0, s5);

    function xS1() {}
    xS1.prototype.nodeName = "#document-fragment";
    xS1.prototype.nodeType = _P;
    pV(xS1, s5);

    function GK0() {}
    GK0.prototype.nodeType = r2B;
    pV(GK0, s5);

    function WBB() {}
    WBB.prototype.serializeToString = function(A, B, Q) {
        return JBB.call(A, B, Q)
    };
    s5.prototype.toString = JBB;

    function JBB(A, B) {
        var Q = [],
            Z = this.nodeType == 9 && this.documentElement || this,
            D = Z.prefix,
            G = Z.namespaceURI;
        if (G && D == null) {
            var D = Z.lookupPrefix(G);
            if (D == null) var F = [{
                namespace: G,
                prefix: null
            }]
        }
        return rt(this, Q, A, B, F), Q.join("")
    }

    function i2B(A, B, Q) {
        var Z = A.prefix || "",
            D = A.namespaceURI;
        if (!D) return !1;
        if (Z === "xml" && D === P71.XML || D === P71.XMLNS) return !1;
        var G = Q.length;
        while (G--) {
            var F = Q[G];
            if (F.prefix === Z) return F.namespace !== D
        }
        return !0
    }

    function rV0(A, B, Q) {
        A.push(" ", B, '="', Q.replace(/[<>&"\t\n\r]/g, ZBB), '"')
    }

    function rt(A, B, Q, Z, D) {
        if (!D) D = [];
        if (Z)
            if (A = Z(A), A) {
                if (typeof A == "string") {
                    B.push(A);
                    return
                }
            } else return;
        switch (A.nodeType) {
            case X$:
                var G = A.attributes,
                    F = G.length,
                    $ = A.firstChild,
                    I = A.tagName;
                Q = P71.isHTML(A.namespaceURI) || Q;
                var Y = I;
                if (!Q && !A.prefix && A.namespaceURI) {
                    var W;
                    for (var J = 0; J < G.length; J++)
                        if (G.item(J).name === "xmlns") {
                            W = G.item(J).value;
                            break
                        } if (!W)
                        for (var X = D.length - 1; X >= 0; X--) {
                            var V = D[X];
                            if (V.prefix === "" && V.namespace === A.namespaceURI) {
                                W = V.namespace;
                                break
                            }
                        }
                    if (W !== A.namespaceURI)
                        for (var X = D.length - 1; X >= 0; X--) {
                            var V = D[X];
                            if (V.namespace === A.namespaceURI) {
                                if (V.prefix) Y = V.prefix + ":" + I;
                                break
                            }
                        }
                }
                B.push("<", Y);
                for (var K = 0; K < F; K++) {
                    var C = G.item(K);
                    if (C.prefix == "xmlns") D.push({
                        prefix: C.localName,
                        namespace: C.value
                    });
                    else if (C.nodeName == "xmlns") D.push({
                        prefix: "",
                        namespace: C.value
                    })
                }
                for (var K = 0; K < F; K++) {
                    var C = G.item(K);
                    if (i2B(C, Q, D)) {
                        var H = C.prefix || "",
                            z = C.namespaceURI;
                        rV0(B, H ? "xmlns:" + H : "xmlns", z), D.push({
                            prefix: H,
                            namespace: z
                        })
                    }
                    rt(C, B, Q, Z, D)
                }
                if (I === Y && i2B(A, Q, D)) {
                    var H = A.prefix || "",
                        z = A.namespaceURI;
                    rV0(B, H ? "xmlns:" + H : "xmlns", z), D.push({
                        prefix: H,
                        namespace: z
                    })
                }
                if ($ || Q && !/^(?:meta|link|img|br|hr|input)$/i.test(I)) {
                    if (B.push(">"), Q && /^script$/i.test(I))
                        while ($) {
                            if ($.data) B.push($.data);
                            else rt($, B, Q, Z, D.slice());
                            $ = $.nextSibling
                        } else
                            while ($) rt($, B, Q, Z, D.slice()), $ = $.nextSibling;
                    B.push("</", Y, ">")
                } else B.push("/>");
                return;
            case t2B:
            case _P:
                var $ = A.firstChild;
                while ($) rt($, B, Q, Z, D.slice()), $ = $.nextSibling;
                return;
            case ot:
                return rV0(B, A.name, A.value);
            case SS1:
                return B.push(A.data.replace(/[<&>]/g, ZBB));
            case a2B:
                return B.push("<![CDATA[", A.data, "]]>");
            case o2B:
                return B.push("<!--", A.data, "-->");
            case e2B:
                var {
                    publicId: L, systemId: N
                } = A;
                if (B.push("<!DOCTYPE ", A.name), L) {
                    if (B.push(" PUBLIC ", L), N && N != ".") B.push(" ", N);
                    B.push(">")
                } else if (N && N != ".") B.push(" SYSTEM ", N, ">");
                else {
                    var R = A.internalSubset;
                    if (R) B.push(" [", R, "]");
                    B.push(">")
                }
                return;
            case r2B:
                return B.push("<?", A.target, " ", A.data, "?>");
            case s2B:
                return B.push("&", A.nodeName, ";");
            default:
                B.push("??", A.nodeName)
        }
    }

    function XBB(A, B, Q) {
        var Z;
        switch (B.nodeType) {
            case X$:
                Z = B.cloneNode(!1), Z.ownerDocument = A;
            case _P:
                break;
            case ot:
                Q = !0;
                break
        }
        if (!Z) Z = B.cloneNode(!1);
        if (Z.ownerDocument = A, Z.parentNode = null, Q) {
            var D = B.firstChild;
            while (D) Z.appendChild(XBB(A, D, Q)), D = D.nextSibling
        }
        return Z
    }

    function oV0(A, B, Q) {
        var Z = new B.constructor;
        for (var D in B)
            if (Object.prototype.hasOwnProperty.call(B, D)) {
                var G = B[D];
                if (typeof G != "object") {
                    if (G != Z[D]) Z[D] = G
                }
            } if (B.childNodes) Z.childNodes = new kP;
        switch (Z.ownerDocument = A, Z.nodeType) {
            case X$:
                var F = B.attributes,
                    I = Z.attributes = new jS1,
                    Y = F.length;
                I._ownerElement = Z;
                for (var W = 0; W < Y; W++) Z.setAttributeNode(oV0(A, F.item(W), !0));
                break;
            case ot:
                Q = !0
        }
        if (Q) {
            var J = B.firstChild;
            while (J) Z.appendChild(oV0(A, J, Q)), J = J.nextSibling
        }
        return Z
    }

    function VBB(A, B, Q) {
        A[B] = Q
    }
    try {
        if (Object.defineProperty) {
            let A = function(B) {
                switch (B.nodeType) {
                    case X$:
                    case _P:
                        var Q = [];
                        B = B.firstChild;
                        while (B) {
                            if (B.nodeType !== 7 && B.nodeType !== 8) Q.push(A(B));
                            B = B.nextSibling
                        }
                        return Q.join("");
                    default:
                        return B.nodeValue
                }
            };
            cL6 = A, Object.defineProperty(tt.prototype, "length", {
                get: function() {
                    return tV0(this), this.$$length
                }
            }), Object.defineProperty(s5.prototype, "textContent", {
                get: function() {
                    return A(this)
                },
                set: function(B) {
                    switch (this.nodeType) {
                        case X$:
                        case _P:
                            while (this.firstChild) this.removeChild(this.firstChild);
                            if (B || String(B)) this.appendChild(this.ownerDocument.createTextNode(B));
                            break;
                        default:
                            this.data = B, this.value = B, this.nodeValue = B
                    }
                }
            }), VBB = function(B, Q, Z) {
                B["$$" + Q] = Z
            }
        }
    } catch (A) {}
    var cL6;
    lL6.DocumentType = _S1;
    lL6.DOMException = zG;
    lL6.DOMImplementation = QBB;
    lL6.Element = Nm;
    lL6.Node = s5;
    lL6.NodeList = kP;
    lL6.XMLSerializer = WBB
});