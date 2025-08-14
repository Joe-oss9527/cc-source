var ERB = E((eD3, zRB) => {
    var CRB = Pv(),
        X2 = CRB.TAG_NAMES,
        U3 = CRB.NAMESPACES;

    function KRB(A) {
        switch (A.length) {
            case 1:
                return A === X2.P;
            case 2:
                return A === X2.RB || A === X2.RP || A === X2.RT || A === X2.DD || A === X2.DT || A === X2.LI;
            case 3:
                return A === X2.RTC;
            case 6:
                return A === X2.OPTION;
            case 8:
                return A === X2.OPTGROUP
        }
        return !1
    }

    function f88(A) {
        switch (A.length) {
            case 1:
                return A === X2.P;
            case 2:
                return A === X2.RB || A === X2.RP || A === X2.RT || A === X2.DD || A === X2.DT || A === X2.LI || A === X2.TD || A === X2.TH || A === X2.TR;
            case 3:
                return A === X2.RTC;
            case 5:
                return A === X2.TBODY || A === X2.TFOOT || A === X2.THEAD;
            case 6:
                return A === X2.OPTION;
            case 7:
                return A === X2.CAPTION;
            case 8:
                return A === X2.OPTGROUP || A === X2.COLGROUP
        }
        return !1
    }

    function kv1(A, B) {
        switch (A.length) {
            case 2:
                if (A === X2.TD || A === X2.TH) return B === U3.HTML;
                else if (A === X2.MI || A === X2.MO || A === X2.MN || A === X2.MS) return B === U3.MATHML;
                break;
            case 4:
                if (A === X2.HTML) return B === U3.HTML;
                else if (A === X2.DESC) return B === U3.SVG;
                break;
            case 5:
                if (A === X2.TABLE) return B === U3.HTML;
                else if (A === X2.MTEXT) return B === U3.MATHML;
                else if (A === X2.TITLE) return B === U3.SVG;
                break;
            case 6:
                return (A === X2.APPLET || A === X2.OBJECT) && B === U3.HTML;
            case 7:
                return (A === X2.CAPTION || A === X2.MARQUEE) && B === U3.HTML;
            case 8:
                return A === X2.TEMPLATE && B === U3.HTML;
            case 13:
                return A === X2.FOREIGN_OBJECT && B === U3.SVG;
            case 14:
                return A === X2.ANNOTATION_XML && B === U3.MATHML
        }
        return !1
    }
    class HRB {
        constructor(A, B) {
            this.stackTop = -1, this.items = [], this.current = A, this.currentTagName = null, this.currentTmplContent = null, this.tmplCount = 0, this.treeAdapter = B
        }
        _indexOf(A) {
            let B = -1;
            for (let Q = this.stackTop; Q >= 0; Q--)
                if (this.items[Q] === A) {
                    B = Q;
                    break
                } return B
        }
        _isInTemplate() {
            return this.currentTagName === X2.TEMPLATE && this.treeAdapter.getNamespaceURI(this.current) === U3.HTML
        }
        _updateCurrentElement() {
            this.current = this.items[this.stackTop], this.currentTagName = this.current && this.treeAdapter.getTagName(this.current), this.currentTmplContent = this._isInTemplate() ? this.treeAdapter.getTemplateContent(this.current) : null
        }
        push(A) {
            if (this.items[++this.stackTop] = A, this._updateCurrentElement(), this._isInTemplate()) this.tmplCount++
        }
        pop() {
            if (this.stackTop--, this.tmplCount > 0 && this._isInTemplate()) this.tmplCount--;
            this._updateCurrentElement()
        }
        replace(A, B) {
            let Q = this._indexOf(A);
            if (this.items[Q] = B, Q === this.stackTop) this._updateCurrentElement()
        }
        insertAfter(A, B) {
            let Q = this._indexOf(A) + 1;
            if (this.items.splice(Q, 0, B), Q === ++this.stackTop) this._updateCurrentElement()
        }
        popUntilTagNamePopped(A) {
            while (this.stackTop > -1) {
                let B = this.currentTagName,
                    Q = this.treeAdapter.getNamespaceURI(this.current);
                if (this.pop(), B === A && Q === U3.HTML) break
            }
        }
        popUntilElementPopped(A) {
            while (this.stackTop > -1) {
                let B = this.current;
                if (this.pop(), B === A) break
            }
        }
        popUntilNumberedHeaderPopped() {
            while (this.stackTop > -1) {
                let A = this.currentTagName,
                    B = this.treeAdapter.getNamespaceURI(this.current);
                if (this.pop(), A === X2.H1 || A === X2.H2 || A === X2.H3 || A === X2.H4 || A === X2.H5 || A === X2.H6 && B === U3.HTML) break
            }
        }
        popUntilTableCellPopped() {
            while (this.stackTop > -1) {
                let A = this.currentTagName,
                    B = this.treeAdapter.getNamespaceURI(this.current);
                if (this.pop(), A === X2.TD || A === X2.TH && B === U3.HTML) break
            }
        }
        popAllUpToHtmlElement() {
            this.stackTop = 0, this._updateCurrentElement()
        }
        clearBackToTableContext() {
            while (this.currentTagName !== X2.TABLE && this.currentTagName !== X2.TEMPLATE && this.currentTagName !== X2.HTML || this.treeAdapter.getNamespaceURI(this.current) !== U3.HTML) this.pop()
        }
        clearBackToTableBodyContext() {
            while (this.currentTagName !== X2.TBODY && this.currentTagName !== X2.TFOOT && this.currentTagName !== X2.THEAD && this.currentTagName !== X2.TEMPLATE && this.currentTagName !== X2.HTML || this.treeAdapter.getNamespaceURI(this.current) !== U3.HTML) this.pop()
        }
        clearBackToTableRowContext() {
            while (this.currentTagName !== X2.TR && this.currentTagName !== X2.TEMPLATE && this.currentTagName !== X2.HTML || this.treeAdapter.getNamespaceURI(this.current) !== U3.HTML) this.pop()
        }
        remove(A) {
            for (let B = this.stackTop; B >= 0; B--)
                if (this.items[B] === A) {
                    this.items.splice(B, 1), this.stackTop--, this._updateCurrentElement();
                    break
                }
        }
        tryPeekProperlyNestedBodyElement() {
            let A = this.items[1];
            return A && this.treeAdapter.getTagName(A) === X2.BODY ? A : null
        }
        contains(A) {
            return this._indexOf(A) > -1
        }
        getCommonAncestor(A) {
            let B = this._indexOf(A);
            return --B >= 0 ? this.items[B] : null
        }
        isRootHtmlElementCurrent() {
            return this.stackTop === 0 && this.currentTagName === X2.HTML
        }
        hasInScope(A) {
            for (let B = this.stackTop; B >= 0; B--) {
                let Q = this.treeAdapter.getTagName(this.items[B]),
                    Z = this.treeAdapter.getNamespaceURI(this.items[B]);
                if (Q === A && Z === U3.HTML) return !0;
                if (kv1(Q, Z)) return !1
            }
            return !0
        }
        hasNumberedHeaderInScope() {
            for (let A = this.stackTop; A >= 0; A--) {
                let B = this.treeAdapter.getTagName(this.items[A]),
                    Q = this.treeAdapter.getNamespaceURI(this.items[A]);
                if ((B === X2.H1 || B === X2.H2 || B === X2.H3 || B === X2.H4 || B === X2.H5 || B === X2.H6) && Q === U3.HTML) return !0;
                if (kv1(B, Q)) return !1
            }
            return !0
        }
        hasInListItemScope(A) {
            for (let B = this.stackTop; B >= 0; B--) {
                let Q = this.treeAdapter.getTagName(this.items[B]),
                    Z = this.treeAdapter.getNamespaceURI(this.items[B]);
                if (Q === A && Z === U3.HTML) return !0;
                if ((Q === X2.UL || Q === X2.OL) && Z === U3.HTML || kv1(Q, Z)) return !1
            }
            return !0
        }
        hasInButtonScope(A) {
            for (let B = this.stackTop; B >= 0; B--) {
                let Q = this.treeAdapter.getTagName(this.items[B]),
                    Z = this.treeAdapter.getNamespaceURI(this.items[B]);
                if (Q === A && Z === U3.HTML) return !0;
                if (Q === X2.BUTTON && Z === U3.HTML || kv1(Q, Z)) return !1
            }
            return !0
        }
        hasInTableScope(A) {
            for (let B = this.stackTop; B >= 0; B--) {
                let Q = this.treeAdapter.getTagName(this.items[B]);
                if (this.treeAdapter.getNamespaceURI(this.items[B]) !== U3.HTML) continue;
                if (Q === A) return !0;
                if (Q === X2.TABLE || Q === X2.TEMPLATE || Q === X2.HTML) return !1
            }
            return !0
        }
        hasTableBodyContextInTableScope() {
            for (let A = this.stackTop; A >= 0; A--) {
                let B = this.treeAdapter.getTagName(this.items[A]);
                if (this.treeAdapter.getNamespaceURI(this.items[A]) !== U3.HTML) continue;
                if (B === X2.TBODY || B === X2.THEAD || B === X2.TFOOT) return !0;
                if (B === X2.TABLE || B === X2.HTML) return !1
            }
            return !0
        }
        hasInSelectScope(A) {
            for (let B = this.stackTop; B >= 0; B--) {
                let Q = this.treeAdapter.getTagName(this.items[B]);
                if (this.treeAdapter.getNamespaceURI(this.items[B]) !== U3.HTML) continue;
                if (Q === A) return !0;
                if (Q !== X2.OPTION && Q !== X2.OPTGROUP) return !1
            }
            return !0
        }
        generateImpliedEndTags() {
            while (KRB(this.currentTagName)) this.pop()
        }
        generateImpliedEndTagsThoroughly() {
            while (f88(this.currentTagName)) this.pop()
        }
        generateImpliedEndTagsWithExclusion(A) {
            while (KRB(this.currentTagName) && this.currentTagName !== A) this.pop()
        }
    }
    zRB.exports = HRB
});