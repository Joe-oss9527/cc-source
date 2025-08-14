var Of1 = E((kM3, ExB) => {
    ExB.exports = uF1;
    var UJ = YW(),
        pK8 = Od(),
        KxB = Jf1(),
        Ab = P01(),
        iK8 = IM0(),
        nK8 = WM0(),
        gF1 = q01(),
        aK8 = XM0(),
        sK8 = KM0(),
        rK8 = mF1(),
        oK8 = j_B(),
        tK8 = b_B(),
        YxB = bF1(),
        WxB = qf1(),
        JxB = Hf1(),
        eK8 = NM0(),
        Rf1 = Xf1(),
        SM0 = Mf1(),
        AC8 = PM0(),
        Q5 = RD(),
        y01 = IxB(),
        _01 = Q5.NAMESPACE,
        jM0 = If1().isApiWritable;

    function uF1(A, B) {
        KxB.call(this), this.nodeType = UJ.DOCUMENT_NODE, this.isHTML = A, this._address = B || "about:blank", this.readyState = "loading", this.implementation = new rK8(this), this.ownerDocument = null, this._contentType = A ? "text/html" : "application/xml", this.doctype = null, this.documentElement = null, this._templateDocCache = null, this._nodeIterators = null, this._nid = 1, this._nextnid = 2, this._nodes = [null, this], this.byId = Object.create(null), this.modclock = 0
    }
    var BC8 = {
            event: "Event",
            customevent: "CustomEvent",
            uievent: "UIEvent",
            mouseevent: "MouseEvent"
        },
        QC8 = {
            events: "event",
            htmlevents: "event",
            mouseevents: "mouseevent",
            mutationevents: "mutationevent",
            uievents: "uievent"
        },
        k01 = function(A, B, Q) {
            return {
                get: function() {
                    var Z = A.call(this);
                    if (Z) return Z[B];
                    return Q
                },
                set: function(Z) {
                    var D = A.call(this);
                    if (D) D[B] = Z
                }
            }
        };

    function XxB(A, B) {
        var Q, Z, D;
        if (A === "") A = null;
        if (!Rf1.isValidQName(B)) Q5.InvalidCharacterError();
        if (Q = null, Z = B, D = B.indexOf(":"), D >= 0) Q = B.substring(0, D), Z = B.substring(D + 1);
        if (Q !== null && A === null) Q5.NamespaceError();
        if (Q === "xml" && A !== _01.XML) Q5.NamespaceError();
        if ((Q === "xmlns" || B === "xmlns") && A !== _01.XMLNS) Q5.NamespaceError();
        if (A === _01.XMLNS && !(Q === "xmlns" || B === "xmlns")) Q5.NamespaceError();
        return {
            namespace: A,
            prefix: Q,
            localName: Z
        }
    }
    uF1.prototype = Object.create(KxB.prototype, {
        _setMutationHandler: {
            value: function(A) {
                this.mutationHandler = A
            }
        },
        _dispatchRendererEvent: {
            value: function(A, B, Q) {
                var Z = this._nodes[A];
                if (!Z) return;
                Z._dispatchEvent(new gF1(B, Q), !0)
            }
        },
        nodeName: {
            value: "#document"
        },
        nodeValue: {
            get: function() {
                return null
            },
            set: function() {}
        },
        documentURI: {
            get: function() {
                return this._address
            },
            set: Q5.nyi
        },
        compatMode: {
            get: function() {
                return this._quirks ? "BackCompat" : "CSS1Compat"
            }
        },
        createTextNode: {
            value: function(A) {
                return new iK8(this, String(A))
            }
        },
        createComment: {
            value: function(A) {
                return new nK8(this, A)
            }
        },
        createDocumentFragment: {
            value: function() {
                return new aK8(this)
            }
        },
        createProcessingInstruction: {
            value: function(A, B) {
                if (!Rf1.isValidName(A) || B.indexOf("?>") !== -1) Q5.InvalidCharacterError();
                return new sK8(this, A, B)
            }
        },
        createAttribute: {
            value: function(A) {
                if (A = String(A), !Rf1.isValidName(A)) Q5.InvalidCharacterError();
                if (this.isHTML) A = Q5.toASCIILowerCase(A);
                return new Ab._Attr(null, A, null, null, "")
            }
        },
        createAttributeNS: {
            value: function(A, B) {
                A = A === null || A === void 0 || A === "" ? null : String(A), B = String(B);
                var Q = XxB(A, B);
                return new Ab._Attr(null, Q.localName, Q.prefix, Q.namespace, "")
            }
        },
        createElement: {
            value: function(A) {
                if (A = String(A), !Rf1.isValidName(A)) Q5.InvalidCharacterError();
                if (this.isHTML) {
                    if (/[A-Z]/.test(A)) A = Q5.toASCIILowerCase(A);
                    return SM0.createElement(this, A, null)
                } else if (this.contentType === "application/xhtml+xml") return SM0.createElement(this, A, null);
                else return new Ab(this, A, null, null)
            },
            writable: jM0
        },
        createElementNS: {
            value: function(A, B) {
                A = A === null || A === void 0 || A === "" ? null : String(A), B = String(B);
                var Q = XxB(A, B);
                return this._createElementNS(Q.localName, Q.namespace, Q.prefix)
            },
            writable: jM0
        },
        _createElementNS: {
            value: function(A, B, Q) {
                if (B === _01.HTML) return SM0.createElement(this, A, Q);
                else if (B === _01.SVG) return AC8.createElement(this, A, Q);
                return new Ab(this, A, B, Q)
            }
        },
        createEvent: {
            value: function A(B) {
                B = B.toLowerCase();
                var Q = QC8[B] || B,
                    Z = eK8[BC8[Q]];
                if (Z) {
                    var D = new Z;
                    return D._initialized = !1, D
                } else Q5.NotSupportedError()
            }
        },
        createTreeWalker: {
            value: function(A, B, Q) {
                if (!A) throw new TypeError("root argument is required");
                if (!(A instanceof UJ)) throw new TypeError("root not a node");
                return B = B === void 0 ? YxB.SHOW_ALL : +B, Q = Q === void 0 ? null : Q, new oK8(A, B, Q)
            }
        },
        createNodeIterator: {
            value: function(A, B, Q) {
                if (!A) throw new TypeError("root argument is required");
                if (!(A instanceof UJ)) throw new TypeError("root not a node");
                return B = B === void 0 ? YxB.SHOW_ALL : +B, Q = Q === void 0 ? null : Q, new tK8(A, B, Q)
            }
        },
        _attachNodeIterator: {
            value: function(A) {
                if (!this._nodeIterators) this._nodeIterators = [];
                this._nodeIterators.push(A)
            }
        },
        _detachNodeIterator: {
            value: function(A) {
                var B = this._nodeIterators.indexOf(A);
                this._nodeIterators.splice(B, 1)
            }
        },
        _preremoveNodeIterators: {
            value: function(A) {
                if (this._nodeIterators) this._nodeIterators.forEach(function(B) {
                    B._preremove(A)
                })
            }
        },
        _updateDocTypeElement: {
            value: function A() {
                this.doctype = this.documentElement = null;
                for (var B = this.firstChild; B !== null; B = B.nextSibling)
                    if (B.nodeType === UJ.DOCUMENT_TYPE_NODE) this.doctype = B;
                    else if (B.nodeType === UJ.ELEMENT_NODE) this.documentElement = B
            }
        },
        insertBefore: {
            value: function A(B, Q) {
                return UJ.prototype.insertBefore.call(this, B, Q), this._updateDocTypeElement(), B
            }
        },
        replaceChild: {
            value: function A(B, Q) {
                return UJ.prototype.replaceChild.call(this, B, Q), this._updateDocTypeElement(), Q
            }
        },
        removeChild: {
            value: function A(B) {
                return UJ.prototype.removeChild.call(this, B), this._updateDocTypeElement(), B
            }
        },
        getElementById: {
            value: function(A) {
                var B = this.byId[A];
                if (!B) return null;
                if (B instanceof yS) return B.getFirst();
                return B
            }
        },
        _hasMultipleElementsWithId: {
            value: function(A) {
                return this.byId[A] instanceof yS
            }
        },
        getElementsByName: {
            value: Ab.prototype.getElementsByName
        },
        getElementsByTagName: {
            value: Ab.prototype.getElementsByTagName
        },
        getElementsByTagNameNS: {
            value: Ab.prototype.getElementsByTagNameNS
        },
        getElementsByClassName: {
            value: Ab.prototype.getElementsByClassName
        },
        adoptNode: {
            value: function A(B) {
                if (B.nodeType === UJ.DOCUMENT_NODE) Q5.NotSupportedError();
                if (B.nodeType === UJ.ATTRIBUTE_NODE) return B;
                if (B.parentNode) B.parentNode.removeChild(B);
                if (B.ownerDocument !== this) zxB(B, this);
                return B
            }
        },
        importNode: {
            value: function A(B, Q) {
                return this.adoptNode(B.cloneNode(Q))
            },
            writable: jM0
        },
        origin: {
            get: function A() {
                return null
            }
        },
        characterSet: {
            get: function A() {
                return "UTF-8"
            }
        },
        contentType: {
            get: function A() {
                return this._contentType
            }
        },
        URL: {
            get: function A() {
                return this._address
            }
        },
        domain: {
            get: Q5.nyi,
            set: Q5.nyi
        },
        referrer: {
            get: Q5.nyi
        },
        cookie: {
            get: Q5.nyi,
            set: Q5.nyi
        },
        lastModified: {
            get: Q5.nyi
        },
        location: {
            get: function() {
                return this.defaultView ? this.defaultView.location : null
            },
            set: Q5.nyi
        },
        _titleElement: {
            get: function() {
                return this.getElementsByTagName("title").item(0) || null
            }
        },
        title: {
            get: function() {
                var A = this._titleElement,
                    B = A ? A.textContent : "";
                return B.replace(/[ \t\n\r\f]+/g, " ").replace(/(^ )|( $)/g, "")
            },
            set: function(A) {
                var B = this._titleElement,
                    Q = this.head;
                if (!B && !Q) return;
                if (!B) B = this.createElement("title"), Q.appendChild(B);
                B.textContent = A
            }
        },
        dir: k01(function() {
            var A = this.documentElement;
            if (A && A.tagName === "HTML") return A
        }, "dir", ""),
        fgColor: k01(function() {
            return this.body
        }, "text", ""),
        linkColor: k01(function() {
            return this.body
        }, "link", ""),
        vlinkColor: k01(function() {
            return this.body
        }, "vLink", ""),
        alinkColor: k01(function() {
            return this.body
        }, "aLink", ""),
        bgColor: k01(function() {
            return this.body
        }, "bgColor", ""),
        charset: {
            get: function() {
                return this.characterSet
            }
        },
        inputEncoding: {
            get: function() {
                return this.characterSet
            }
        },
        scrollingElement: {
            get: function() {
                return this._quirks ? this.body : this.documentElement
            }
        },
        body: {
            get: function() {
                return VxB(this.documentElement, "body")
            },
            set: Q5.nyi
        },
        head: {
            get: function() {
                return VxB(this.documentElement, "head")
            }
        },
        images: {
            get: Q5.nyi
        },
        embeds: {
            get: Q5.nyi
        },
        plugins: {
            get: Q5.nyi
        },
        links: {
            get: Q5.nyi
        },
        forms: {
            get: Q5.nyi
        },
        scripts: {
            get: Q5.nyi
        },
        applets: {
            get: function() {
                return []
            }
        },
        activeElement: {
            get: function() {
                return null
            }
        },
        innerHTML: {
            get: function() {
                return this.serialize()
            },
            set: Q5.nyi
        },
        outerHTML: {
            get: function() {
                return this.serialize()
            },
            set: Q5.nyi
        },
        write: {
            value: function(A) {
                if (!this.isHTML) Q5.InvalidStateError();
                if (!this._parser) return;
                if (!this._parser);
                var B = arguments.join("");
                this._parser.parse(B)
            }
        },
        writeln: {
            value: function A(B) {
                this.write(Array.prototype.join.call(arguments, "") + `
`)
            }
        },
        open: {
            value: function() {
                this.documentElement = null
            }
        },
        close: {
            value: function() {
                if (this.readyState = "interactive", this._dispatchEvent(new gF1("readystatechange"), !0), this._dispatchEvent(new gF1("DOMContentLoaded"), !0), this.readyState = "complete", this._dispatchEvent(new gF1("readystatechange"), !0), this.defaultView) this.defaultView._dispatchEvent(new gF1("load"), !0)
            }
        },
        clone: {
            value: function A() {
                var B = new uF1(this.isHTML, this._address);
                return B._quirks = this._quirks, B._contentType = this._contentType, B
            }
        },
        cloneNode: {
            value: function A(B) {
                var Q = UJ.prototype.cloneNode.call(this, !1);
                if (B)
                    for (var Z = this.firstChild; Z !== null; Z = Z.nextSibling) Q._appendChild(Q.importNode(Z, !0));
                return Q._updateDocTypeElement(), Q
            }
        },
        isEqual: {
            value: function A(B) {
                return !0
            }
        },
        mutateValue: {
            value: function(A) {
                if (this.mutationHandler) this.mutationHandler({
                    type: y01.VALUE,
                    target: A,
                    data: A.data
                })
            }
        },
        mutateAttr: {
            value: function(A, B) {
                if (this.mutationHandler) this.mutationHandler({
                    type: y01.ATTR,
                    target: A.ownerElement,
                    attr: A
                })
            }
        },
        mutateRemoveAttr: {
            value: function(A) {
                if (this.mutationHandler) this.mutationHandler({
                    type: y01.REMOVE_ATTR,
                    target: A.ownerElement,
                    attr: A
                })
            }
        },
        mutateRemove: {
            value: function(A) {
                if (this.mutationHandler) this.mutationHandler({
                    type: y01.REMOVE,
                    target: A.parentNode,
                    node: A
                });
                HxB(A)
            }
        },
        mutateInsert: {
            value: function(A) {
                if (CxB(A), this.mutationHandler) this.mutationHandler({
                    type: y01.INSERT,
                    target: A.parentNode,
                    node: A
                })
            }
        },
        mutateMove: {
            value: function(A) {
                if (this.mutationHandler) this.mutationHandler({
                    type: y01.MOVE,
                    target: A
                })
            }
        },
        addId: {
            value: function A(B, Q) {
                var Z = this.byId[B];
                if (!Z) this.byId[B] = Q;
                else {
                    if (!(Z instanceof yS)) Z = new yS(Z), this.byId[B] = Z;
                    Z.add(Q)
                }
            }
        },
        delId: {
            value: function A(B, Q) {
                var Z = this.byId[B];
                if (Q5.assert(Z), Z instanceof yS) {
                    if (Z.del(Q), Z.length === 1) this.byId[B] = Z.downgrade()
                } else this.byId[B] = void 0
            }
        },
        _resolve: {
            value: function(A) {
                return new WxB(this._documentBaseURL).resolve(A)
            }
        },
        _documentBaseURL: {
            get: function() {
                var A = this._address;
                if (A === "about:blank") A = "/";
                var B = this.querySelector("base[href]");
                if (B) return new WxB(A).resolve(B.getAttribute("href"));
                return A
            }
        },
        _templateDoc: {
            get: function() {
                if (!this._templateDocCache) {
                    var A = new uF1(this.isHTML, this._address);
                    this._templateDocCache = A._templateDocCache = A
                }
                return this._templateDocCache
            }
        },
        querySelector: {
            value: function(A) {
                return JxB(A, this)[0]
            }
        },
        querySelectorAll: {
            value: function(A) {
                var B = JxB(A, this);
                return B.item ? B : new pK8(B)
            }
        }
    });
    var ZC8 = ["abort", "canplay", "canplaythrough", "change", "click", "contextmenu", "cuechange", "dblclick", "drag", "dragend", "dragenter", "dragleave", "dragover", "dragstart", "drop", "durationchange", "emptied", "ended", "input", "invalid", "keydown", "keypress", "keyup", "loadeddata", "loadedmetadata", "loadstart", "mousedown", "mousemove", "mouseout", "mouseover", "mouseup", "mousewheel", "pause", "play", "playing", "progress", "ratechange", "readystatechange", "reset", "seeked", "seeking", "select", "show", "stalled", "submit", "suspend", "timeupdate", "volumechange", "waiting", "blur", "error", "focus", "load", "scroll"];
    ZC8.forEach(function(A) {
        Object.defineProperty(uF1.prototype, "on" + A, {
            get: function() {
                return this._getEventHandler(A)
            },
            set: function(B) {
                this._setEventHandler(A, B)
            }
        })
    });

    function VxB(A, B) {
        if (A && A.isHTML) {
            for (var Q = A.firstChild; Q !== null; Q = Q.nextSibling)
                if (Q.nodeType === UJ.ELEMENT_NODE && Q.localName === B && Q.namespaceURI === _01.HTML) return Q
        }
        return null
    }

    function DC8(A) {
        if (A._nid = A.ownerDocument._nextnid++, A.ownerDocument._nodes[A._nid] = A, A.nodeType === UJ.ELEMENT_NODE) {
            var B = A.getAttribute("id");
            if (B) A.ownerDocument.addId(B, A);
            if (A._roothook) A._roothook()
        }
    }

    function GC8(A) {
        if (A.nodeType === UJ.ELEMENT_NODE) {
            var B = A.getAttribute("id");
            if (B) A.ownerDocument.delId(B, A)
        }
        A.ownerDocument._nodes[A._nid] = void 0, A._nid = void 0
    }

    function CxB(A) {
        if (DC8(A), A.nodeType === UJ.ELEMENT_NODE)
            for (var B = A.firstChild; B !== null; B = B.nextSibling) CxB(B)
    }

    function HxB(A) {
        GC8(A);
        for (var B = A.firstChild; B !== null; B = B.nextSibling) HxB(B)
    }

    function zxB(A, B) {
        if (A.ownerDocument = B, A._lastModTime = void 0, Object.prototype.hasOwnProperty.call(A, "_tagName")) A._tagName = void 0;
        for (var Q = A.firstChild; Q !== null; Q = Q.nextSibling) zxB(Q, B)
    }

    function yS(A) {
        this.nodes = Object.create(null), this.nodes[A._nid] = A, this.length = 1, this.firstNode = void 0
    }
    yS.prototype.add = function(A) {
        if (!this.nodes[A._nid]) this.nodes[A._nid] = A, this.length++, this.firstNode = void 0
    };
    yS.prototype.del = function(A) {
        if (this.nodes[A._nid]) delete this.nodes[A._nid], this.length--, this.firstNode = void 0
    };
    yS.prototype.getFirst = function() {
        if (!this.firstNode) {
            var A;
            for (A in this.nodes)
                if (this.firstNode === void 0 || this.firstNode.compareDocumentPosition(this.nodes[A]) & UJ.DOCUMENT_POSITION_PRECEDING) this.firstNode = this.nodes[A]
        }
        return this.firstNode
    };
    yS.prototype.downgrade = function() {
        if (this.length === 1) {
            var A;
            for (A in this.nodes) return this.nodes[A]
        }
        return this
    }
});