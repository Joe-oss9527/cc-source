var hC = E((x9B, v9B) => {
    (function() {
        var A, B, Q, Z, D, G, F, I, Y, W, J, X, V, K, C, H, z, $, L = {}.hasOwnProperty,
            N = [].splice;
        ({
            isObject: $,
            isFunction: z,
            isEmpty: H,
            getValue: C
        } = $M()), I = null, Q = null, Z = null, D = null, G = null, V = null, K = null, X = null, F = null, B = null, J = null, Y = null, A = null, v9B.exports = W = function() {
            class R {
                constructor(O) {
                    if (this.parent = O, this.parent) this.options = this.parent.options, this.stringify = this.parent.stringify;
                    if (this.value = null, this.children = [], this.baseURI = null, !I) I = gS1(), Q = uS1(), Z = mS1(), D = dS1(), G = nS1(), V = aS1(), K = sS1(), X = rS1(), F = HK0(), B = EG(), J = j9B(), Y = hS1(), A = _9B()
                }
                setParent(O) {
                    var P, j, b, y, c;
                    if (this.parent = O, O) this.options = O.options, this.stringify = O.stringify;
                    y = this.children, c = [];
                    for (j = 0, b = y.length; j < b; j++) P = y[j], c.push(P.setParent(this));
                    return c
                }
                element(O, P, j) {
                    var b, y, c, h, a, n, k, e, z1;
                    if (n = null, P === null && j == null)[P, j] = [{}, null];
                    if (P == null) P = {};
                    if (P = C(P), !$(P))[j, P] = [P, j];
                    if (O != null) O = C(O);
                    if (Array.isArray(O))
                        for (c = 0, k = O.length; c < k; c++) y = O[c], n = this.element(y);
                    else if (z(O)) n = this.element(O.apply());
                    else if ($(O))
                        for (a in O) {
                            if (!L.call(O, a)) continue;
                            if (z1 = O[a], z(z1)) z1 = z1.apply();
                            if (!this.options.ignoreDecorators && this.stringify.convertAttKey && a.indexOf(this.stringify.convertAttKey) === 0) n = this.attribute(a.substr(this.stringify.convertAttKey.length), z1);
                            else if (!this.options.separateArrayItems && Array.isArray(z1) && H(z1)) n = this.dummy();
                            else if ($(z1) && H(z1)) n = this.element(a);
                            else if (!this.options.keepNullNodes && z1 == null) n = this.dummy();
                            else if (!this.options.separateArrayItems && Array.isArray(z1))
                                for (h = 0, e = z1.length; h < e; h++) y = z1[h], b = {}, b[a] = y, n = this.element(b);
                            else if ($(z1))
                                if (!this.options.ignoreDecorators && this.stringify.convertTextKey && a.indexOf(this.stringify.convertTextKey) === 0) n = this.element(z1);
                                else n = this.element(a), n.element(z1);
                            else n = this.element(a, z1)
                        } else if (!this.options.keepNullNodes && j === null) n = this.dummy();
                        else if (!this.options.ignoreDecorators && this.stringify.convertTextKey && O.indexOf(this.stringify.convertTextKey) === 0) n = this.text(j);
                    else if (!this.options.ignoreDecorators && this.stringify.convertCDataKey && O.indexOf(this.stringify.convertCDataKey) === 0) n = this.cdata(j);
                    else if (!this.options.ignoreDecorators && this.stringify.convertCommentKey && O.indexOf(this.stringify.convertCommentKey) === 0) n = this.comment(j);
                    else if (!this.options.ignoreDecorators && this.stringify.convertRawKey && O.indexOf(this.stringify.convertRawKey) === 0) n = this.raw(j);
                    else if (!this.options.ignoreDecorators && this.stringify.convertPIKey && O.indexOf(this.stringify.convertPIKey) === 0) n = this.instruction(O.substr(this.stringify.convertPIKey.length), j);
                    else n = this.node(O, P, j);
                    if (n == null) throw new Error("Could not create any elements with: " + O + ". " + this.debugInfo());
                    return n
                }
                insertBefore(O, P, j) {
                    var b, y, c, h, a;
                    if (O != null ? O.type : void 0) {
                        if (c = O, h = P, c.setParent(this), h) y = children.indexOf(h), a = children.splice(y), children.push(c), Array.prototype.push.apply(children, a);
                        else children.push(c);
                        return c
                    } else {
                        if (this.isRoot) throw new Error("Cannot insert elements at root level. " + this.debugInfo(O));
                        return y = this.parent.children.indexOf(this), a = this.parent.children.splice(y), b = this.parent.element(O, P, j), Array.prototype.push.apply(this.parent.children, a), b
                    }
                }
                insertAfter(O, P, j) {
                    var b, y, c;
                    if (this.isRoot) throw new Error("Cannot insert elements at root level. " + this.debugInfo(O));
                    return y = this.parent.children.indexOf(this), c = this.parent.children.splice(y + 1), b = this.parent.element(O, P, j), Array.prototype.push.apply(this.parent.children, c), b
                }
                remove() {
                    var O, P;
                    if (this.isRoot) throw new Error("Cannot remove the root element. " + this.debugInfo());
                    return O = this.parent.children.indexOf(this), N.apply(this.parent.children, [O, O - O + 1].concat(P = [])), this.parent
                }
                node(O, P, j) {
                    var b;
                    if (O != null) O = C(O);
                    if (P || (P = {}), P = C(P), !$(P))[j, P] = [P, j];
                    if (b = new I(this, O, P), j != null) b.text(j);
                    return this.children.push(b), b
                }
                text(O) {
                    var P;
                    if ($(O)) this.element(O);
                    return P = new K(this, O), this.children.push(P), this
                }
                cdata(O) {
                    var P = new Q(this, O);
                    return this.children.push(P), this
                }
                comment(O) {
                    var P = new Z(this, O);
                    return this.children.push(P), this
                }
                commentBefore(O) {
                    var P, j, b;
                    return j = this.parent.children.indexOf(this), b = this.parent.children.splice(j), P = this.parent.comment(O), Array.prototype.push.apply(this.parent.children, b), this
                }
                commentAfter(O) {
                    var P, j, b;
                    return j = this.parent.children.indexOf(this), b = this.parent.children.splice(j + 1), P = this.parent.comment(O), Array.prototype.push.apply(this.parent.children, b), this
                }
                raw(O) {
                    var P = new V(this, O);
                    return this.children.push(P), this
                }
                dummy() {
                    var O = new F(this);
                    return O
                }
                instruction(O, P) {
                    var j, b, y, c, h;
                    if (O != null) O = C(O);
                    if (P != null) P = C(P);
                    if (Array.isArray(O))
                        for (c = 0, h = O.length; c < h; c++) j = O[c], this.instruction(j);
                    else if ($(O))
                        for (j in O) {
                            if (!L.call(O, j)) continue;
                            b = O[j], this.instruction(j, b)
                        } else {
                            if (z(P)) P = P.apply();
                            y = new X(this, O, P), this.children.push(y)
                        }
                    return this
                }
                instructionBefore(O, P) {
                    var j, b, y;
                    return b = this.parent.children.indexOf(this), y = this.parent.children.splice(b), j = this.parent.instruction(O, P), Array.prototype.push.apply(this.parent.children, y), this
                }
                instructionAfter(O, P) {
                    var j, b, y;
                    return b = this.parent.children.indexOf(this), y = this.parent.children.splice(b + 1), j = this.parent.instruction(O, P), Array.prototype.push.apply(this.parent.children, y), this
                }
                declaration(O, P, j) {
                    var b, y;
                    if (b = this.document(), y = new D(b, O, P, j), b.children.length === 0) b.children.unshift(y);
                    else if (b.children[0].type === B.Declaration) b.children[0] = y;
                    else b.children.unshift(y);
                    return b.root() || b
                }
                dtd(O, P) {
                    var j, b, y, c, h, a, n, k, e, z1;
                    b = this.document(), y = new G(b, O, P), e = b.children;
                    for (c = h = 0, n = e.length; h < n; c = ++h)
                        if (j = e[c], j.type === B.DocType) return b.children[c] = y, y;
                    z1 = b.children;
                    for (c = a = 0, k = z1.length; a < k; c = ++a)
                        if (j = z1[c], j.isRoot) return b.children.splice(c, 0, y), y;
                    return b.children.push(y), y
                }
                up() {
                    if (this.isRoot) throw new Error("The root node has no parent. Use doc() if you need to get the document object.");
                    return this.parent
                }
                root() {
                    var O = this;
                    while (O)
                        if (O.type === B.Document) return O.rootObject;
                        else if (O.isRoot) return O;
                    else O = O.parent
                }
                document() {
                    var O = this;
                    while (O)
                        if (O.type === B.Document) return O;
                        else O = O.parent
                }
                end(O) {
                    return this.document().end(O)
                }
                prev() {
                    var O = this.parent.children.indexOf(this);
                    if (O < 1) throw new Error("Already at the first node. " + this.debugInfo());
                    return this.parent.children[O - 1]
                }
                next() {
                    var O = this.parent.children.indexOf(this);
                    if (O === -1 || O === this.parent.children.length - 1) throw new Error("Already at the last node. " + this.debugInfo());
                    return this.parent.children[O + 1]
                }
                importDocument(O) {
                    var P, j, b, y, c;
                    if (j = O.root().clone(), j.parent = this, j.isRoot = !1, this.children.push(j), this.type === B.Document) {
                        if (j.isRoot = !0, j.documentObject = this, this.rootObject = j, this.children) {
                            c = this.children;
                            for (b = 0, y = c.length; b < y; b++)
                                if (P = c[b], P.type === B.DocType) {
                                    P.name = j.name;
                                    break
                                }
                        }
                    }
                    return this
                }
                debugInfo(O) {
                    var P, j;
                    if (O = O || this.name, O == null && !((P = this.parent) != null ? P.name : void 0)) return "";
                    else if (O == null) return "parent: <" + this.parent.name + ">";
                    else if (!((j = this.parent) != null ? j.name : void 0)) return "node: <" + O + ">";
                    else return "node: <" + O + ">, parent: <" + this.parent.name + ">"
                }
                ele(O, P, j) {
                    return this.element(O, P, j)
                }
                nod(O, P, j) {
                    return this.node(O, P, j)
                }
                txt(O) {
                    return this.text(O)
                }
                dat(O) {
                    return this.cdata(O)
                }
                com(O) {
                    return this.comment(O)
                }
                ins(O, P) {
                    return this.instruction(O, P)
                }
                doc() {
                    return this.document()
                }
                dec(O, P, j) {
                    return this.declaration(O, P, j)
                }
                e(O, P, j) {
                    return this.element(O, P, j)
                }
                n(O, P, j) {
                    return this.node(O, P, j)
                }
                t(O) {
                    return this.text(O)
                }
                d(O) {
                    return this.cdata(O)
                }
                c(O) {
                    return this.comment(O)
                }
                r(O) {
                    return this.raw(O)
                }
                i(O, P) {
                    return this.instruction(O, P)
                }
                u() {
                    return this.up()
                }
                importXMLBuilder(O) {
                    return this.importDocument(O)
                }
                attribute(O, P) {
                    throw new Error("attribute() applies to element nodes only.")
                }
                att(O, P) {
                    return this.attribute(O, P)
                }
                a(O, P) {
                    return this.attribute(O, P)
                }
                removeAttribute(O) {
                    throw new Error("attribute() applies to element nodes only.")
                }
                replaceChild(O, P) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                removeChild(O) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                appendChild(O) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                hasChildNodes() {
                    return this.children.length !== 0
                }
                cloneNode(O) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                normalize() {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                isSupported(O, P) {
                    return !0
                }
                hasAttributes() {
                    return this.attribs.length !== 0
                }
                compareDocumentPosition(O) {
                    var P, j;
                    if (P = this, P === O) return 0;
                    else if (this.document() !== O.document()) {
                        if (j = A.Disconnected | A.ImplementationSpecific, Math.random() < 0.5) j |= A.Preceding;
                        else j |= A.Following;
                        return j
                    } else if (P.isAncestor(O)) return A.Contains | A.Preceding;
                    else if (P.isDescendant(O)) return A.Contains | A.Following;
                    else if (P.isPreceding(O)) return A.Preceding;
                    else return A.Following
                }
                isSameNode(O) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                lookupPrefix(O) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                isDefaultNamespace(O) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                lookupNamespaceURI(O) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                isEqualNode(O) {
                    var P, j, b;
                    if (O.nodeType !== this.nodeType) return !1;
                    if (O.children.length !== this.children.length) return !1;
                    for (P = j = 0, b = this.children.length - 1; 0 <= b ? j <= b : j >= b; P = 0 <= b ? ++j : --j)
                        if (!this.children[P].isEqualNode(O.children[P])) return !1;
                    return !0
                }
                getFeature(O, P) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                setUserData(O, P, j) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                getUserData(O) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                contains(O) {
                    if (!O) return !1;
                    return O === this || this.isDescendant(O)
                }
                isDescendant(O) {
                    var P, j, b, y, c;
                    c = this.children;
                    for (b = 0, y = c.length; b < y; b++) {
                        if (P = c[b], O === P) return !0;
                        if (j = P.isDescendant(O), j) return !0
                    }
                    return !1
                }
                isAncestor(O) {
                    return O.isDescendant(this)
                }
                isPreceding(O) {
                    var P, j;
                    if (P = this.treePosition(O), j = this.treePosition(this), P === -1 || j === -1) return !1;
                    else return P < j
                }
                isFollowing(O) {
                    var P, j;
                    if (P = this.treePosition(O), j = this.treePosition(this), P === -1 || j === -1) return !1;
                    else return P > j
                }
                treePosition(O) {
                    var P, j;
                    if (j = 0, P = !1, this.foreachTreeNode(this.document(), function(b) {
                            if (j++, !P && b === O) return P = !0
                        }), P) return j;
                    else return -1
                }
                foreachTreeNode(O, P) {
                    var j, b, y, c, h;
                    O || (O = this.document()), c = O.children;
                    for (b = 0, y = c.length; b < y; b++)
                        if (j = c[b], h = P(j)) return h;
                        else if (h = this.foreachTreeNode(j, P), h) return h
                }
            }
            return Object.defineProperty(R.prototype, "nodeName", {
                get: function() {
                    return this.name
                }
            }), Object.defineProperty(R.prototype, "nodeType", {
                get: function() {
                    return this.type
                }
            }), Object.defineProperty(R.prototype, "nodeValue", {
                get: function() {
                    return this.value
                }
            }), Object.defineProperty(R.prototype, "parentNode", {
                get: function() {
                    return this.parent
                }
            }), Object.defineProperty(R.prototype, "childNodes", {
                get: function() {
                    if (!this.childNodeList || !this.childNodeList.nodes) this.childNodeList = new J(this.children);
                    return this.childNodeList
                }
            }), Object.defineProperty(R.prototype, "firstChild", {
                get: function() {
                    return this.children[0] || null
                }
            }), Object.defineProperty(R.prototype, "lastChild", {
                get: function() {
                    return this.children[this.children.length - 1] || null
                }
            }), Object.defineProperty(R.prototype, "previousSibling", {
                get: function() {
                    var O = this.parent.children.indexOf(this);
                    return this.parent.children[O - 1] || null
                }
            }), Object.defineProperty(R.prototype, "nextSibling", {
                get: function() {
                    var O = this.parent.children.indexOf(this);
                    return this.parent.children[O + 1] || null
                }
            }), Object.defineProperty(R.prototype, "ownerDocument", {
                get: function() {
                    return this.document() || null
                }
            }), Object.defineProperty(R.prototype, "textContent", {
                get: function() {
                    var O, P, j, b, y;
                    if (this.nodeType === B.Element || this.nodeType === B.DocumentFragment) {
                        y = "", b = this.children;
                        for (P = 0, j = b.length; P < j; P++)
                            if (O = b[P], O.textContent) y += O.textContent;
                        return y
                    } else return null
                },
                set: function(O) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
            }), R
        }.call(this)
    }).call(x9B)
});