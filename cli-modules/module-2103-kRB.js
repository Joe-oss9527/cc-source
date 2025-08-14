var kRB = E((GG3, yRB) => {
    var Oq0 = sM(),
        SRB = UG1(),
        m88 = Rq0(),
        d88 = PRB(),
        c88 = Pv(),
        Tq0 = c88.TAG_NAMES;
    class jRB extends Oq0 {
        constructor(A) {
            super(A);
            this.parser = A, this.treeAdapter = this.parser.treeAdapter, this.posTracker = null, this.lastStartTagToken = null, this.lastFosterParentingLocation = null, this.currentToken = null
        }
        _setStartLocation(A) {
            let B = null;
            if (this.lastStartTagToken) B = Object.assign({}, this.lastStartTagToken.location), B.startTag = this.lastStartTagToken.location;
            this.treeAdapter.setNodeSourceCodeLocation(A, B)
        }
        _setEndLocation(A, B) {
            let Q = this.treeAdapter.getNodeSourceCodeLocation(A);
            if (Q) {
                if (B.location) {
                    let Z = B.location,
                        D = this.treeAdapter.getTagName(A);
                    if (B.type === SRB.END_TAG_TOKEN && D === B.tagName) Q.endTag = Object.assign({}, Z), Q.endLine = Z.endLine, Q.endCol = Z.endCol, Q.endOffset = Z.endOffset;
                    else Q.endLine = Z.startLine, Q.endCol = Z.startCol, Q.endOffset = Z.startOffset
                }
            }
        }
        _getOverriddenMethods(A, B) {
            return {
                _bootstrap(Q, Z) {
                    B._bootstrap.call(this, Q, Z), A.lastStartTagToken = null, A.lastFosterParentingLocation = null, A.currentToken = null;
                    let D = Oq0.install(this.tokenizer, m88);
                    A.posTracker = D.posTracker, Oq0.install(this.openElements, d88, {
                        onItemPop: function(G) {
                            A._setEndLocation(G, A.currentToken)
                        }
                    })
                },
                _runParsingLoop(Q) {
                    B._runParsingLoop.call(this, Q);
                    for (let Z = this.openElements.stackTop; Z >= 0; Z--) A._setEndLocation(this.openElements.items[Z], A.currentToken)
                },
                _processTokenInForeignContent(Q) {
                    A.currentToken = Q, B._processTokenInForeignContent.call(this, Q)
                },
                _processToken(Q) {
                    if (A.currentToken = Q, B._processToken.call(this, Q), Q.type === SRB.END_TAG_TOKEN && (Q.tagName === Tq0.HTML || Q.tagName === Tq0.BODY && this.openElements.hasInScope(Tq0.BODY)))
                        for (let D = this.openElements.stackTop; D >= 0; D--) {
                            let G = this.openElements.items[D];
                            if (this.treeAdapter.getTagName(G) === Q.tagName) {
                                A._setEndLocation(G, Q);
                                break
                            }
                        }
                },
                _setDocumentType(Q) {
                    B._setDocumentType.call(this, Q);
                    let Z = this.treeAdapter.getChildNodes(this.document),
                        D = Z.length;
                    for (let G = 0; G < D; G++) {
                        let F = Z[G];
                        if (this.treeAdapter.isDocumentTypeNode(F)) {
                            this.treeAdapter.setNodeSourceCodeLocation(F, Q.location);
                            break
                        }
                    }
                },
                _attachElementToTree(Q) {
                    A._setStartLocation(Q), A.lastStartTagToken = null, B._attachElementToTree.call(this, Q)
                },
                _appendElement(Q, Z) {
                    A.lastStartTagToken = Q, B._appendElement.call(this, Q, Z)
                },
                _insertElement(Q, Z) {
                    A.lastStartTagToken = Q, B._insertElement.call(this, Q, Z)
                },
                _insertTemplate(Q) {
                    A.lastStartTagToken = Q, B._insertTemplate.call(this, Q);
                    let Z = this.treeAdapter.getTemplateContent(this.openElements.current);
                    this.treeAdapter.setNodeSourceCodeLocation(Z, null)
                },
                _insertFakeRootElement() {
                    B._insertFakeRootElement.call(this), this.treeAdapter.setNodeSourceCodeLocation(this.openElements.current, null)
                },
                _appendCommentNode(Q, Z) {
                    B._appendCommentNode.call(this, Q, Z);
                    let D = this.treeAdapter.getChildNodes(Z),
                        G = D[D.length - 1];
                    this.treeAdapter.setNodeSourceCodeLocation(G, Q.location)
                },
                _findFosterParentingLocation() {
                    return A.lastFosterParentingLocation = B._findFosterParentingLocation.call(this), A.lastFosterParentingLocation
                },
                _insertCharacters(Q) {
                    B._insertCharacters.call(this, Q);
                    let Z = this._shouldFosterParentOnInsertion(),
                        D = Z && A.lastFosterParentingLocation.parent || this.openElements.currentTmplContent || this.openElements.current,
                        G = this.treeAdapter.getChildNodes(D),
                        F = Z && A.lastFosterParentingLocation.beforeElement ? G.indexOf(A.lastFosterParentingLocation.beforeElement) - 1 : G.length - 1,
                        I = G[F],
                        Y = this.treeAdapter.getNodeSourceCodeLocation(I);
                    if (Y) Y.endLine = Q.location.endLine, Y.endCol = Q.location.endCol, Y.endOffset = Q.location.endOffset;
                    else this.treeAdapter.setNodeSourceCodeLocation(I, Q.location)
                }
            }
        }
    }
    yRB.exports = jRB
});