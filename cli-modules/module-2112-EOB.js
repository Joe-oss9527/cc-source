var EOB = E((EG3, zOB) => {
    var U0 = UG1(),
        e58 = ERB(),
        AOB = wRB(),
        A38 = kRB(),
        B38 = lRB(),
        BOB = sM(),
        Q38 = Pq0(),
        Z38 = Sq0(),
        QOB = jq0(),
        rM = eRB(),
        ZW = jv1(),
        D38 = Sv1(),
        Yd = Pv(),
        A1 = Yd.TAG_NAMES,
        uB = Yd.NAMESPACES,
        XOB = Yd.ATTRS,
        G38 = {
            scriptingEnabled: !0,
            sourceCodeLocationInfo: !1,
            onParseError: null,
            treeAdapter: Q38
        },
        F38 = {
            [A1.TR]: "IN_ROW_MODE",
            [A1.TBODY]: "IN_TABLE_BODY_MODE",
            [A1.THEAD]: "IN_TABLE_BODY_MODE",
            [A1.TFOOT]: "IN_TABLE_BODY_MODE",
            [A1.CAPTION]: "IN_CAPTION_MODE",
            [A1.COLGROUP]: "IN_COLUMN_GROUP_MODE",
            [A1.TABLE]: "IN_TABLE_MODE",
            [A1.BODY]: "IN_BODY_MODE",
            [A1.FRAMESET]: "IN_FRAMESET_MODE"
        },
        I38 = {
            [A1.CAPTION]: "IN_TABLE_MODE",
            [A1.COLGROUP]: "IN_TABLE_MODE",
            [A1.TBODY]: "IN_TABLE_MODE",
            [A1.TFOOT]: "IN_TABLE_MODE",
            [A1.THEAD]: "IN_TABLE_MODE",
            [A1.COL]: "IN_COLUMN_GROUP_MODE",
            [A1.TR]: "IN_TABLE_BODY_MODE",
            [A1.TD]: "IN_ROW_MODE",
            [A1.TH]: "IN_ROW_MODE"
        },
        _q0 = {
            ["INITIAL_MODE"]: {
                [U0.CHARACTER_TOKEN]: $G1,
                [U0.NULL_CHARACTER_TOKEN]: $G1,
                [U0.WHITESPACE_CHARACTER_TOKEN]: h6,
                [U0.COMMENT_TOKEN]: gF,
                [U0.DOCTYPE_TOKEN]: H38,
                [U0.START_TAG_TOKEN]: $G1,
                [U0.END_TAG_TOKEN]: $G1,
                [U0.EOF_TOKEN]: $G1
            },
            ["BEFORE_HTML_MODE"]: {
                [U0.CHARACTER_TOKEN]: NG1,
                [U0.NULL_CHARACTER_TOKEN]: NG1,
                [U0.WHITESPACE_CHARACTER_TOKEN]: h6,
                [U0.COMMENT_TOKEN]: gF,
                [U0.DOCTYPE_TOKEN]: h6,
                [U0.START_TAG_TOKEN]: z38,
                [U0.END_TAG_TOKEN]: E38,
                [U0.EOF_TOKEN]: NG1
            },
            ["BEFORE_HEAD_MODE"]: {
                [U0.CHARACTER_TOKEN]: LG1,
                [U0.NULL_CHARACTER_TOKEN]: LG1,
                [U0.WHITESPACE_CHARACTER_TOKEN]: h6,
                [U0.COMMENT_TOKEN]: gF,
                [U0.DOCTYPE_TOKEN]: vv1,
                [U0.START_TAG_TOKEN]: U38,
                [U0.END_TAG_TOKEN]: w38,
                [U0.EOF_TOKEN]: LG1
            },
            ["IN_HEAD_MODE"]: {
                [U0.CHARACTER_TOKEN]: MG1,
                [U0.NULL_CHARACTER_TOKEN]: MG1,
                [U0.WHITESPACE_CHARACTER_TOKEN]: ZK,
                [U0.COMMENT_TOKEN]: gF,
                [U0.DOCTYPE_TOKEN]: vv1,
                [U0.START_TAG_TOKEN]: yI,
                [U0.END_TAG_TOKEN]: Wd,
                [U0.EOF_TOKEN]: MG1
            },
            ["IN_HEAD_NO_SCRIPT_MODE"]: {
                [U0.CHARACTER_TOKEN]: RG1,
                [U0.NULL_CHARACTER_TOKEN]: RG1,
                [U0.WHITESPACE_CHARACTER_TOKEN]: ZK,
                [U0.COMMENT_TOKEN]: gF,
                [U0.DOCTYPE_TOKEN]: vv1,
                [U0.START_TAG_TOKEN]: $38,
                [U0.END_TAG_TOKEN]: q38,
                [U0.EOF_TOKEN]: RG1
            },
            ["AFTER_HEAD_MODE"]: {
                [U0.CHARACTER_TOKEN]: OG1,
                [U0.NULL_CHARACTER_TOKEN]: OG1,
                [U0.WHITESPACE_CHARACTER_TOKEN]: ZK,
                [U0.COMMENT_TOKEN]: gF,
                [U0.DOCTYPE_TOKEN]: vv1,
                [U0.START_TAG_TOKEN]: N38,
                [U0.END_TAG_TOKEN]: L38,
                [U0.EOF_TOKEN]: OG1
            },
            ["IN_BODY_MODE"]: {
                [U0.CHARACTER_TOKEN]: bv1,
                [U0.NULL_CHARACTER_TOKEN]: h6,
                [U0.WHITESPACE_CHARACTER_TOKEN]: Id,
                [U0.COMMENT_TOKEN]: gF,
                [U0.DOCTYPE_TOKEN]: h6,
                [U0.START_TAG_TOKEN]: DK,
                [U0.END_TAG_TOKEN]: xq0,
                [U0.EOF_TOKEN]: zS
            },
            ["TEXT_MODE"]: {
                [U0.CHARACTER_TOKEN]: ZK,
                [U0.NULL_CHARACTER_TOKEN]: ZK,
                [U0.WHITESPACE_CHARACTER_TOKEN]: ZK,
                [U0.COMMENT_TOKEN]: h6,
                [U0.DOCTYPE_TOKEN]: h6,
                [U0.START_TAG_TOKEN]: h6,
                [U0.END_TAG_TOKEN]: A78,
                [U0.EOF_TOKEN]: B78
            },
            ["IN_TABLE_MODE"]: {
                [U0.CHARACTER_TOKEN]: ES,
                [U0.NULL_CHARACTER_TOKEN]: ES,
                [U0.WHITESPACE_CHARACTER_TOKEN]: ES,
                [U0.COMMENT_TOKEN]: gF,
                [U0.DOCTYPE_TOKEN]: h6,
                [U0.START_TAG_TOKEN]: vq0,
                [U0.END_TAG_TOKEN]: bq0,
                [U0.EOF_TOKEN]: zS
            },
            ["IN_TABLE_TEXT_MODE"]: {
                [U0.CHARACTER_TOKEN]: X78,
                [U0.NULL_CHARACTER_TOKEN]: h6,
                [U0.WHITESPACE_CHARACTER_TOKEN]: J78,
                [U0.COMMENT_TOKEN]: qG1,
                [U0.DOCTYPE_TOKEN]: qG1,
                [U0.START_TAG_TOKEN]: qG1,
                [U0.END_TAG_TOKEN]: qG1,
                [U0.EOF_TOKEN]: qG1
            },
            ["IN_CAPTION_MODE"]: {
                [U0.CHARACTER_TOKEN]: bv1,
                [U0.NULL_CHARACTER_TOKEN]: h6,
                [U0.WHITESPACE_CHARACTER_TOKEN]: Id,
                [U0.COMMENT_TOKEN]: gF,
                [U0.DOCTYPE_TOKEN]: h6,
                [U0.START_TAG_TOKEN]: V78,
                [U0.END_TAG_TOKEN]: K78,
                [U0.EOF_TOKEN]: zS
            },
            ["IN_COLUMN_GROUP_MODE"]: {
                [U0.CHARACTER_TOKEN]: hv1,
                [U0.NULL_CHARACTER_TOKEN]: hv1,
                [U0.WHITESPACE_CHARACTER_TOKEN]: ZK,
                [U0.COMMENT_TOKEN]: gF,
                [U0.DOCTYPE_TOKEN]: h6,
                [U0.START_TAG_TOKEN]: C78,
                [U0.END_TAG_TOKEN]: H78,
                [U0.EOF_TOKEN]: zS
            },
            ["IN_TABLE_BODY_MODE"]: {
                [U0.CHARACTER_TOKEN]: ES,
                [U0.NULL_CHARACTER_TOKEN]: ES,
                [U0.WHITESPACE_CHARACTER_TOKEN]: ES,
                [U0.COMMENT_TOKEN]: gF,
                [U0.DOCTYPE_TOKEN]: h6,
                [U0.START_TAG_TOKEN]: z78,
                [U0.END_TAG_TOKEN]: E78,
                [U0.EOF_TOKEN]: zS
            },
            ["IN_ROW_MODE"]: {
                [U0.CHARACTER_TOKEN]: ES,
                [U0.NULL_CHARACTER_TOKEN]: ES,
                [U0.WHITESPACE_CHARACTER_TOKEN]: ES,
                [U0.COMMENT_TOKEN]: gF,
                [U0.DOCTYPE_TOKEN]: h6,
                [U0.START_TAG_TOKEN]: U78,
                [U0.END_TAG_TOKEN]: w78,
                [U0.EOF_TOKEN]: zS
            },
            ["IN_CELL_MODE"]: {
                [U0.CHARACTER_TOKEN]: bv1,
                [U0.NULL_CHARACTER_TOKEN]: h6,
                [U0.WHITESPACE_CHARACTER_TOKEN]: Id,
                [U0.COMMENT_TOKEN]: gF,
                [U0.DOCTYPE_TOKEN]: h6,
                [U0.START_TAG_TOKEN]: $78,
                [U0.END_TAG_TOKEN]: q78,
                [U0.EOF_TOKEN]: zS
            },
            ["IN_SELECT_MODE"]: {
                [U0.CHARACTER_TOKEN]: ZK,
                [U0.NULL_CHARACTER_TOKEN]: h6,
                [U0.WHITESPACE_CHARACTER_TOKEN]: ZK,
                [U0.COMMENT_TOKEN]: gF,
                [U0.DOCTYPE_TOKEN]: h6,
                [U0.START_TAG_TOKEN]: KOB,
                [U0.END_TAG_TOKEN]: COB,
                [U0.EOF_TOKEN]: zS
            },
            ["IN_SELECT_IN_TABLE_MODE"]: {
                [U0.CHARACTER_TOKEN]: ZK,
                [U0.NULL_CHARACTER_TOKEN]: h6,
                [U0.WHITESPACE_CHARACTER_TOKEN]: ZK,
                [U0.COMMENT_TOKEN]: gF,
                [U0.DOCTYPE_TOKEN]: h6,
                [U0.START_TAG_TOKEN]: N78,
                [U0.END_TAG_TOKEN]: L78,
                [U0.EOF_TOKEN]: zS
            },
            ["IN_TEMPLATE_MODE"]: {
                [U0.CHARACTER_TOKEN]: bv1,
                [U0.NULL_CHARACTER_TOKEN]: h6,
                [U0.WHITESPACE_CHARACTER_TOKEN]: Id,
                [U0.COMMENT_TOKEN]: gF,
                [U0.DOCTYPE_TOKEN]: h6,
                [U0.START_TAG_TOKEN]: M78,
                [U0.END_TAG_TOKEN]: R78,
                [U0.EOF_TOKEN]: HOB
            },
            ["AFTER_BODY_MODE"]: {
                [U0.CHARACTER_TOKEN]: gv1,
                [U0.NULL_CHARACTER_TOKEN]: gv1,
                [U0.WHITESPACE_CHARACTER_TOKEN]: Id,
                [U0.COMMENT_TOKEN]: C38,
                [U0.DOCTYPE_TOKEN]: h6,
                [U0.START_TAG_TOKEN]: O78,
                [U0.END_TAG_TOKEN]: T78,
                [U0.EOF_TOKEN]: wG1
            },
            ["IN_FRAMESET_MODE"]: {
                [U0.CHARACTER_TOKEN]: h6,
                [U0.NULL_CHARACTER_TOKEN]: h6,
                [U0.WHITESPACE_CHARACTER_TOKEN]: ZK,
                [U0.COMMENT_TOKEN]: gF,
                [U0.DOCTYPE_TOKEN]: h6,
                [U0.START_TAG_TOKEN]: P78,
                [U0.END_TAG_TOKEN]: S78,
                [U0.EOF_TOKEN]: wG1
            },
            ["AFTER_FRAMESET_MODE"]: {
                [U0.CHARACTER_TOKEN]: h6,
                [U0.NULL_CHARACTER_TOKEN]: h6,
                [U0.WHITESPACE_CHARACTER_TOKEN]: ZK,
                [U0.COMMENT_TOKEN]: gF,
                [U0.DOCTYPE_TOKEN]: h6,
                [U0.START_TAG_TOKEN]: j78,
                [U0.END_TAG_TOKEN]: y78,
                [U0.EOF_TOKEN]: wG1
            },
            ["AFTER_AFTER_BODY_MODE"]: {
                [U0.CHARACTER_TOKEN]: fv1,
                [U0.NULL_CHARACTER_TOKEN]: fv1,
                [U0.WHITESPACE_CHARACTER_TOKEN]: Id,
                [U0.COMMENT_TOKEN]: ZOB,
                [U0.DOCTYPE_TOKEN]: h6,
                [U0.START_TAG_TOKEN]: k78,
                [U0.END_TAG_TOKEN]: fv1,
                [U0.EOF_TOKEN]: wG1
            },
            ["AFTER_AFTER_FRAMESET_MODE"]: {
                [U0.CHARACTER_TOKEN]: h6,
                [U0.NULL_CHARACTER_TOKEN]: h6,
                [U0.WHITESPACE_CHARACTER_TOKEN]: Id,
                [U0.COMMENT_TOKEN]: ZOB,
                [U0.DOCTYPE_TOKEN]: h6,
                [U0.START_TAG_TOKEN]: _78,
                [U0.END_TAG_TOKEN]: h6,
                [U0.EOF_TOKEN]: wG1
            }
        };
    class VOB {
        constructor(A) {
            if (this.options = Z38(G38, A), this.treeAdapter = this.options.treeAdapter, this.pendingScript = null, this.options.sourceCodeLocationInfo) BOB.install(this, A38);
            if (this.options.onParseError) BOB.install(this, B38, {
                onParseError: this.options.onParseError
            })
        }
        parse(A) {
            let B = this.treeAdapter.createDocument();
            return this._bootstrap(B, null), this.tokenizer.write(A, !0), this._runParsingLoop(null), B
        }
        parseFragment(A, B) {
            if (!B) B = this.treeAdapter.createElement(A1.TEMPLATE, uB.HTML, []);
            let Q = this.treeAdapter.createElement("documentmock", uB.HTML, []);
            if (this._bootstrap(Q, B), this.treeAdapter.getTagName(B) === A1.TEMPLATE) this._pushTmplInsertionMode("IN_TEMPLATE_MODE");
            this._initTokenizerForFragmentParsing(), this._insertFakeRootElement(), this._resetInsertionMode(), this._findFormInFragmentContext(), this.tokenizer.write(A, !0), this._runParsingLoop(null);
            let Z = this.treeAdapter.getFirstChild(Q),
                D = this.treeAdapter.createDocumentFragment();
            return this._adoptNodes(Z, D), D
        }
        _bootstrap(A, B) {
            this.tokenizer = new U0(this.options), this.stopped = !1, this.insertionMode = "INITIAL_MODE", this.originalInsertionMode = "", this.document = A, this.fragmentContext = B, this.headElement = null, this.formElement = null, this.openElements = new e58(this.document, this.treeAdapter), this.activeFormattingElements = new AOB(this.treeAdapter), this.tmplInsertionModeStack = [], this.tmplInsertionModeStackTop = -1, this.currentTmplInsertionMode = null, this.pendingCharacterTokens = [], this.hasNonWhitespacePendingCharacterToken = !1, this.framesetOk = !0, this.skipNextNewLine = !1, this.fosterParentingEnabled = !1
        }
        _err() {}
        _runParsingLoop(A) {
            while (!this.stopped) {
                this._setupTokenizerCDATAMode();
                let B = this.tokenizer.getNextToken();
                if (B.type === U0.HIBERNATION_TOKEN) break;
                if (this.skipNextNewLine) {
                    if (this.skipNextNewLine = !1, B.type === U0.WHITESPACE_CHARACTER_TOKEN && B.chars[0] === `
`) {
                        if (B.chars.length === 1) continue;
                        B.chars = B.chars.substr(1)
                    }
                }
                if (this._processInputToken(B), A && this.pendingScript) break
            }
        }
        runParsingLoopForCurrentChunk(A, B) {
            if (this._runParsingLoop(B), B && this.pendingScript) {
                let Q = this.pendingScript;
                this.pendingScript = null, B(Q);
                return
            }
            if (A) A()
        }
        _setupTokenizerCDATAMode() {
            let A = this._getAdjustedCurrentElement();
            this.tokenizer.allowCDATA = A && A !== this.document && this.treeAdapter.getNamespaceURI(A) !== uB.HTML && !this._isIntegrationPoint(A)
        }
        _switchToTextParsing(A, B) {
            this._insertElement(A, uB.HTML), this.tokenizer.state = B, this.originalInsertionMode = this.insertionMode, this.insertionMode = "TEXT_MODE"
        }
        switchToPlaintextParsing() {
            this.insertionMode = "TEXT_MODE", this.originalInsertionMode = "IN_BODY_MODE", this.tokenizer.state = U0.MODE.PLAINTEXT
        }
        _getAdjustedCurrentElement() {
            return this.openElements.stackTop === 0 && this.fragmentContext ? this.fragmentContext : this.openElements.current
        }
        _findFormInFragmentContext() {
            let A = this.fragmentContext;
            do {
                if (this.treeAdapter.getTagName(A) === A1.FORM) {
                    this.formElement = A;
                    break
                }
                A = this.treeAdapter.getParentNode(A)
            } while (A)
        }
        _initTokenizerForFragmentParsing() {
            if (this.treeAdapter.getNamespaceURI(this.fragmentContext) === uB.HTML) {
                let A = this.treeAdapter.getTagName(this.fragmentContext);
                if (A === A1.TITLE || A === A1.TEXTAREA) this.tokenizer.state = U0.MODE.RCDATA;
                else if (A === A1.STYLE || A === A1.XMP || A === A1.IFRAME || A === A1.NOEMBED || A === A1.NOFRAMES || A === A1.NOSCRIPT) this.tokenizer.state = U0.MODE.RAWTEXT;
                else if (A === A1.SCRIPT) this.tokenizer.state = U0.MODE.SCRIPT_DATA;
                else if (A === A1.PLAINTEXT) this.tokenizer.state = U0.MODE.PLAINTEXT
            }
        }
        _setDocumentType(A) {
            let B = A.name || "",
                Q = A.publicId || "",
                Z = A.systemId || "";
            this.treeAdapter.setDocumentType(this.document, B, Q, Z)
        }
        _attachElementToTree(A) {
            if (this._shouldFosterParentOnInsertion()) this._fosterParentElement(A);
            else {
                let B = this.openElements.currentTmplContent || this.openElements.current;
                this.treeAdapter.appendChild(B, A)
            }
        }
        _appendElement(A, B) {
            let Q = this.treeAdapter.createElement(A.tagName, B, A.attrs);
            this._attachElementToTree(Q)
        }
        _insertElement(A, B) {
            let Q = this.treeAdapter.createElement(A.tagName, B, A.attrs);
            this._attachElementToTree(Q), this.openElements.push(Q)
        }
        _insertFakeElement(A) {
            let B = this.treeAdapter.createElement(A, uB.HTML, []);
            this._attachElementToTree(B), this.openElements.push(B)
        }
        _insertTemplate(A) {
            let B = this.treeAdapter.createElement(A.tagName, uB.HTML, A.attrs),
                Q = this.treeAdapter.createDocumentFragment();
            this.treeAdapter.setTemplateContent(B, Q), this._attachElementToTree(B), this.openElements.push(B)
        }
        _insertFakeRootElement() {
            let A = this.treeAdapter.createElement(A1.HTML, uB.HTML, []);
            this.treeAdapter.appendChild(this.openElements.current, A), this.openElements.push(A)
        }
        _appendCommentNode(A, B) {
            let Q = this.treeAdapter.createCommentNode(A.data);
            this.treeAdapter.appendChild(B, Q)
        }
        _insertCharacters(A) {
            if (this._shouldFosterParentOnInsertion()) this._fosterParentText(A.chars);
            else {
                let B = this.openElements.currentTmplContent || this.openElements.current;
                this.treeAdapter.insertText(B, A.chars)
            }
        }
        _adoptNodes(A, B) {
            for (let Q = this.treeAdapter.getFirstChild(A); Q; Q = this.treeAdapter.getFirstChild(A)) this.treeAdapter.detachNode(Q), this.treeAdapter.appendChild(B, Q)
        }
        _shouldProcessTokenInForeignContent(A) {
            let B = this._getAdjustedCurrentElement();
            if (!B || B === this.document) return !1;
            let Q = this.treeAdapter.getNamespaceURI(B);
            if (Q === uB.HTML) return !1;
            if (this.treeAdapter.getTagName(B) === A1.ANNOTATION_XML && Q === uB.MATHML && A.type === U0.START_TAG_TOKEN && A.tagName === A1.SVG) return !1;
            let Z = A.type === U0.CHARACTER_TOKEN || A.type === U0.NULL_CHARACTER_TOKEN || A.type === U0.WHITESPACE_CHARACTER_TOKEN;
            if ((A.type === U0.START_TAG_TOKEN && A.tagName !== A1.MGLYPH && A.tagName !== A1.MALIGNMARK || Z) && this._isIntegrationPoint(B, uB.MATHML)) return !1;
            if ((A.type === U0.START_TAG_TOKEN || Z) && this._isIntegrationPoint(B, uB.HTML)) return !1;
            return A.type !== U0.EOF_TOKEN
        }
        _processToken(A) {
            _q0[this.insertionMode][A.type](this, A)
        }
        _processTokenInBodyMode(A) {
            _q0.IN_BODY_MODE[A.type](this, A)
        }
        _processTokenInForeignContent(A) {
            if (A.type === U0.CHARACTER_TOKEN) v78(this, A);
            else if (A.type === U0.NULL_CHARACTER_TOKEN) x78(this, A);
            else if (A.type === U0.WHITESPACE_CHARACTER_TOKEN) ZK(this, A);
            else if (A.type === U0.COMMENT_TOKEN) gF(this, A);
            else if (A.type === U0.START_TAG_TOKEN) b78(this, A);
            else if (A.type === U0.END_TAG_TOKEN) f78(this, A)
        }
        _processInputToken(A) {
            if (this._shouldProcessTokenInForeignContent(A)) this._processTokenInForeignContent(A);
            else this._processToken(A);
            if (A.type === U0.START_TAG_TOKEN && A.selfClosing && !A.ackSelfClosing) this._err(ZW.nonVoidHtmlElementStartTagWithTrailingSolidus)
        }
        _isIntegrationPoint(A, B) {
            let Q = this.treeAdapter.getTagName(A),
                Z = this.treeAdapter.getNamespaceURI(A),
                D = this.treeAdapter.getAttrList(A);
            return rM.isIntegrationPoint(Q, Z, D, B)
        }
        _reconstructActiveFormattingElements() {
            let A = this.activeFormattingElements.length;
            if (A) {
                let B = A,
                    Q = null;
                do
                    if (B--, Q = this.activeFormattingElements.entries[B], Q.type === AOB.MARKER_ENTRY || this.openElements.contains(Q.element)) {
                        B++;
                        break
                    } while (B > 0);
                for (let Z = B; Z < A; Z++) Q = this.activeFormattingElements.entries[Z], this._insertElement(Q.token, this.treeAdapter.getNamespaceURI(Q.element)), Q.element = this.openElements.current
            }
        }
        _closeTableCell() {
            this.openElements.generateImpliedEndTags(), this.openElements.popUntilTableCellPopped(), this.activeFormattingElements.clearToLastMarker(), this.insertionMode = "IN_ROW_MODE"
        }
        _closePElement() {
            this.openElements.generateImpliedEndTagsWithExclusion(A1.P), this.openElements.popUntilTagNamePopped(A1.P)
        }
        _resetInsertionMode() {
            for (let A = this.openElements.stackTop, B = !1; A >= 0; A--) {
                let Q = this.openElements.items[A];
                if (A === 0) {
                    if (B = !0, this.fragmentContext) Q = this.fragmentContext
                }
                let Z = this.treeAdapter.getTagName(Q),
                    D = F38[Z];
                if (D) {
                    this.insertionMode = D;
                    break
                } else if (!B && (Z === A1.TD || Z === A1.TH)) {
                    this.insertionMode = "IN_CELL_MODE";
                    break
                } else if (!B && Z === A1.HEAD) {
                    this.insertionMode = "IN_HEAD_MODE";
                    break
                } else if (Z === A1.SELECT) {
                    this._resetInsertionModeForSelect(A);
                    break
                } else if (Z === A1.TEMPLATE) {
                    this.insertionMode = this.currentTmplInsertionMode;
                    break
                } else if (Z === A1.HTML) {
                    this.insertionMode = this.headElement ? "AFTER_HEAD_MODE" : "BEFORE_HEAD_MODE";
                    break
                } else if (B) {
                    this.insertionMode = "IN_BODY_MODE";
                    break
                }
            }
        }
        _resetInsertionModeForSelect(A) {
            if (A > 0)
                for (let B = A - 1; B > 0; B--) {
                    let Q = this.openElements.items[B],
                        Z = this.treeAdapter.getTagName(Q);
                    if (Z === A1.TEMPLATE) break;
                    else if (Z === A1.TABLE) {
                        this.insertionMode = "IN_SELECT_IN_TABLE_MODE";
                        return
                    }
                }
            this.insertionMode = "IN_SELECT_MODE"
        }
        _pushTmplInsertionMode(A) {
            this.tmplInsertionModeStack.push(A), this.tmplInsertionModeStackTop++, this.currentTmplInsertionMode = A
        }
        _popTmplInsertionMode() {
            this.tmplInsertionModeStack.pop(), this.tmplInsertionModeStackTop--, this.currentTmplInsertionMode = this.tmplInsertionModeStack[this.tmplInsertionModeStackTop]
        }
        _isElementCausesFosterParenting(A) {
            let B = this.treeAdapter.getTagName(A);
            return B === A1.TABLE || B === A1.TBODY || B === A1.TFOOT || B === A1.THEAD || B === A1.TR
        }
        _shouldFosterParentOnInsertion() {
            return this.fosterParentingEnabled && this._isElementCausesFosterParenting(this.openElements.current)
        }
        _findFosterParentingLocation() {
            let A = {
                parent: null,
                beforeElement: null
            };
            for (let B = this.openElements.stackTop; B >= 0; B--) {
                let Q = this.openElements.items[B],
                    Z = this.treeAdapter.getTagName(Q),
                    D = this.treeAdapter.getNamespaceURI(Q);
                if (Z === A1.TEMPLATE && D === uB.HTML) {
                    A.parent = this.treeAdapter.getTemplateContent(Q);
                    break
                } else if (Z === A1.TABLE) {
                    if (A.parent = this.treeAdapter.getParentNode(Q), A.parent) A.beforeElement = Q;
                    else A.parent = this.openElements.items[B - 1];
                    break
                }
            }
            if (!A.parent) A.parent = this.openElements.items[0];
            return A
        }
        _fosterParentElement(A) {
            let B = this._findFosterParentingLocation();
            if (B.beforeElement) this.treeAdapter.insertBefore(B.parent, A, B.beforeElement);
            else this.treeAdapter.appendChild(B.parent, A)
        }
        _fosterParentText(A) {
            let B = this._findFosterParentingLocation();
            if (B.beforeElement) this.treeAdapter.insertTextBefore(B.parent, A, B.beforeElement);
            else this.treeAdapter.insertText(B.parent, A)
        }
        _isSpecialElement(A) {
            let B = this.treeAdapter.getTagName(A),
                Q = this.treeAdapter.getNamespaceURI(A);
            return Yd.SPECIAL_ELEMENTS[Q][B]
        }
    }
    zOB.exports = VOB;

    function Y38(A, B) {
        let Q = A.activeFormattingElements.getElementEntryInScopeWithTagName(B.tagName);
        if (Q) {
            if (!A.openElements.contains(Q.element)) A.activeFormattingElements.removeEntry(Q), Q = null;
            else if (!A.openElements.hasInScope(B.tagName)) Q = null
        } else f$(A, B);
        return Q
    }

    function W38(A, B) {
        let Q = null;
        for (let Z = A.openElements.stackTop; Z >= 0; Z--) {
            let D = A.openElements.items[Z];
            if (D === B.element) break;
            if (A._isSpecialElement(D)) Q = D
        }
        if (!Q) A.openElements.popUntilElementPopped(B.element), A.activeFormattingElements.removeEntry(B);
        return Q
    }

    function J38(A, B, Q) {
        let Z = B,
            D = A.openElements.getCommonAncestor(B);
        for (let G = 0, F = D; F !== Q; G++, F = D) {
            D = A.openElements.getCommonAncestor(F);
            let I = A.activeFormattingElements.getElementEntry(F),
                Y = I && G >= 3;
            if (!I || Y) {
                if (Y) A.activeFormattingElements.removeEntry(I);
                A.openElements.remove(F)
            } else {
                if (F = X38(A, I), Z === B) A.activeFormattingElements.bookmark = I;
                A.treeAdapter.detachNode(Z), A.treeAdapter.appendChild(F, Z), Z = F
            }
        }
        return Z
    }

    function X38(A, B) {
        let Q = A.treeAdapter.getNamespaceURI(B.element),
            Z = A.treeAdapter.createElement(B.token.tagName, Q, B.token.attrs);
        return A.openElements.replace(B.element, Z), B.element = Z, Z
    }

    function V38(A, B, Q) {
        if (A._isElementCausesFosterParenting(B)) A._fosterParentElement(Q);
        else {
            let Z = A.treeAdapter.getTagName(B),
                D = A.treeAdapter.getNamespaceURI(B);
            if (Z === A1.TEMPLATE && D === uB.HTML) B = A.treeAdapter.getTemplateContent(B);
            A.treeAdapter.appendChild(B, Q)
        }
    }

    function K38(A, B, Q) {
        let Z = A.treeAdapter.getNamespaceURI(Q.element),
            D = Q.token,
            G = A.treeAdapter.createElement(D.tagName, Z, D.attrs);
        A._adoptNodes(B, G), A.treeAdapter.appendChild(B, G), A.activeFormattingElements.insertElementAfterBookmark(G, Q.token), A.activeFormattingElements.removeEntry(Q), A.openElements.remove(Q.element), A.openElements.insertAfter(B, G)
    }

    function jv(A, B) {
        let Q;
        for (let Z = 0; Z < 8; Z++) {
            if (Q = Y38(A, B, Q), !Q) break;
            let D = W38(A, Q);
            if (!D) break;
            A.activeFormattingElements.bookmark = Q;
            let G = J38(A, D, Q.element),
                F = A.openElements.getCommonAncestor(Q.element);
            A.treeAdapter.detachNode(G), V38(A, F, G), K38(A, D, Q)
        }
    }

    function h6() {}

    function vv1(A) {
        A._err(ZW.misplacedDoctype)
    }

    function gF(A, B) {
        A._appendCommentNode(B, A.openElements.currentTmplContent || A.openElements.current)
    }

    function C38(A, B) {
        A._appendCommentNode(B, A.openElements.items[0])
    }

    function ZOB(A, B) {
        A._appendCommentNode(B, A.document)
    }

    function ZK(A, B) {
        A._insertCharacters(B)
    }

    function wG1(A) {
        A.stopped = !0
    }

    function H38(A, B) {
        A._setDocumentType(B);
        let Q = B.forceQuirks ? Yd.DOCUMENT_MODE.QUIRKS : QOB.getDocumentMode(B);
        if (!QOB.isConforming(B)) A._err(ZW.nonConformingDoctype);
        A.treeAdapter.setDocumentMode(A.document, Q), A.insertionMode = "BEFORE_HTML_MODE"
    }

    function $G1(A, B) {
        A._err(ZW.missingDoctype, {
            beforeToken: !0
        }), A.treeAdapter.setDocumentMode(A.document, Yd.DOCUMENT_MODE.QUIRKS), A.insertionMode = "BEFORE_HTML_MODE", A._processToken(B)
    }

    function z38(A, B) {
        if (B.tagName === A1.HTML) A._insertElement(B, uB.HTML), A.insertionMode = "BEFORE_HEAD_MODE";
        else NG1(A, B)
    }

    function E38(A, B) {
        let Q = B.tagName;
        if (Q === A1.HTML || Q === A1.HEAD || Q === A1.BODY || Q === A1.BR) NG1(A, B)
    }

    function NG1(A, B) {
        A._insertFakeRootElement(), A.insertionMode = "BEFORE_HEAD_MODE", A._processToken(B)
    }

    function U38(A, B) {
        let Q = B.tagName;
        if (Q === A1.HTML) DK(A, B);
        else if (Q === A1.HEAD) A._insertElement(B, uB.HTML), A.headElement = A.openElements.current, A.insertionMode = "IN_HEAD_MODE";
        else LG1(A, B)
    }

    function w38(A, B) {
        let Q = B.tagName;
        if (Q === A1.HEAD || Q === A1.BODY || Q === A1.HTML || Q === A1.BR) LG1(A, B);
        else A._err(ZW.endTagWithoutMatchingOpenElement)
    }

    function LG1(A, B) {
        A._insertFakeElement(A1.HEAD), A.headElement = A.openElements.current, A.insertionMode = "IN_HEAD_MODE", A._processToken(B)
    }

    function yI(A, B) {
        let Q = B.tagName;
        if (Q === A1.HTML) DK(A, B);
        else if (Q === A1.BASE || Q === A1.BASEFONT || Q === A1.BGSOUND || Q === A1.LINK || Q === A1.META) A._appendElement(B, uB.HTML), B.ackSelfClosing = !0;
        else if (Q === A1.TITLE) A._switchToTextParsing(B, U0.MODE.RCDATA);
        else if (Q === A1.NOSCRIPT)
            if (A.options.scriptingEnabled) A._switchToTextParsing(B, U0.MODE.RAWTEXT);
            else A._insertElement(B, uB.HTML), A.insertionMode = "IN_HEAD_NO_SCRIPT_MODE";
        else if (Q === A1.NOFRAMES || Q === A1.STYLE) A._switchToTextParsing(B, U0.MODE.RAWTEXT);
        else if (Q === A1.SCRIPT) A._switchToTextParsing(B, U0.MODE.SCRIPT_DATA);
        else if (Q === A1.TEMPLATE) A._insertTemplate(B, uB.HTML), A.activeFormattingElements.insertMarker(), A.framesetOk = !1, A.insertionMode = "IN_TEMPLATE_MODE", A._pushTmplInsertionMode("IN_TEMPLATE_MODE");
        else if (Q === A1.HEAD) A._err(ZW.misplacedStartTagForHeadElement);
        else MG1(A, B)
    }

    function Wd(A, B) {
        let Q = B.tagName;
        if (Q === A1.HEAD) A.openElements.pop(), A.insertionMode = "AFTER_HEAD_MODE";
        else if (Q === A1.BODY || Q === A1.BR || Q === A1.HTML) MG1(A, B);
        else if (Q === A1.TEMPLATE)
            if (A.openElements.tmplCount > 0) {
                if (A.openElements.generateImpliedEndTagsThoroughly(), A.openElements.currentTagName !== A1.TEMPLATE) A._err(ZW.closingOfElementWithOpenChildElements);
                A.openElements.popUntilTagNamePopped(A1.TEMPLATE), A.activeFormattingElements.clearToLastMarker(), A._popTmplInsertionMode(), A._resetInsertionMode()
            } else A._err(ZW.endTagWithoutMatchingOpenElement);
        else A._err(ZW.endTagWithoutMatchingOpenElement)
    }

    function MG1(A, B) {
        A.openElements.pop(), A.insertionMode = "AFTER_HEAD_MODE", A._processToken(B)
    }

    function $38(A, B) {
        let Q = B.tagName;
        if (Q === A1.HTML) DK(A, B);
        else if (Q === A1.BASEFONT || Q === A1.BGSOUND || Q === A1.HEAD || Q === A1.LINK || Q === A1.META || Q === A1.NOFRAMES || Q === A1.STYLE) yI(A, B);
        else if (Q === A1.NOSCRIPT) A._err(ZW.nestedNoscriptInHead);
        else RG1(A, B)
    }

    function q38(A, B) {
        let Q = B.tagName;
        if (Q === A1.NOSCRIPT) A.openElements.pop(), A.insertionMode = "IN_HEAD_MODE";
        else if (Q === A1.BR) RG1(A, B);
        else A._err(ZW.endTagWithoutMatchingOpenElement)
    }

    function RG1(A, B) {
        let Q = B.type === U0.EOF_TOKEN ? ZW.openElementsLeftAfterEof : ZW.disallowedContentInNoscriptInHead;
        A._err(Q), A.openElements.pop(), A.insertionMode = "IN_HEAD_MODE", A._processToken(B)
    }

    function N38(A, B) {
        let Q = B.tagName;
        if (Q === A1.HTML) DK(A, B);
        else if (Q === A1.BODY) A._insertElement(B, uB.HTML), A.framesetOk = !1, A.insertionMode = "IN_BODY_MODE";
        else if (Q === A1.FRAMESET) A._insertElement(B, uB.HTML), A.insertionMode = "IN_FRAMESET_MODE";
        else if (Q === A1.BASE || Q === A1.BASEFONT || Q === A1.BGSOUND || Q === A1.LINK || Q === A1.META || Q === A1.NOFRAMES || Q === A1.SCRIPT || Q === A1.STYLE || Q === A1.TEMPLATE || Q === A1.TITLE) A._err(ZW.abandonedHeadElementChild), A.openElements.push(A.headElement), yI(A, B), A.openElements.remove(A.headElement);
        else if (Q === A1.HEAD) A._err(ZW.misplacedStartTagForHeadElement);
        else OG1(A, B)
    }

    function L38(A, B) {
        let Q = B.tagName;
        if (Q === A1.BODY || Q === A1.HTML || Q === A1.BR) OG1(A, B);
        else if (Q === A1.TEMPLATE) Wd(A, B);
        else A._err(ZW.endTagWithoutMatchingOpenElement)
    }

    function OG1(A, B) {
        A._insertFakeElement(A1.BODY), A.insertionMode = "IN_BODY_MODE", A._processToken(B)
    }

    function Id(A, B) {
        A._reconstructActiveFormattingElements(), A._insertCharacters(B)
    }

    function bv1(A, B) {
        A._reconstructActiveFormattingElements(), A._insertCharacters(B), A.framesetOk = !1
    }

    function M38(A, B) {
        if (A.openElements.tmplCount === 0) A.treeAdapter.adoptAttributes(A.openElements.items[0], B.attrs)
    }

    function R38(A, B) {
        let Q = A.openElements.tryPeekProperlyNestedBodyElement();
        if (Q && A.openElements.tmplCount === 0) A.framesetOk = !1, A.treeAdapter.adoptAttributes(Q, B.attrs)
    }

    function O38(A, B) {
        let Q = A.openElements.tryPeekProperlyNestedBodyElement();
        if (A.framesetOk && Q) A.treeAdapter.detachNode(Q), A.openElements.popAllUpToHtmlElement(), A._insertElement(B, uB.HTML), A.insertionMode = "IN_FRAMESET_MODE"
    }

    function HS(A, B) {
        if (A.openElements.hasInButtonScope(A1.P)) A._closePElement();
        A._insertElement(B, uB.HTML)
    }

    function T38(A, B) {
        if (A.openElements.hasInButtonScope(A1.P)) A._closePElement();
        let Q = A.openElements.currentTagName;
        if (Q === A1.H1 || Q === A1.H2 || Q === A1.H3 || Q === A1.H4 || Q === A1.H5 || Q === A1.H6) A.openElements.pop();
        A._insertElement(B, uB.HTML)
    }

    function DOB(A, B) {
        if (A.openElements.hasInButtonScope(A1.P)) A._closePElement();
        A._insertElement(B, uB.HTML), A.skipNextNewLine = !0, A.framesetOk = !1
    }

    function P38(A, B) {
        let Q = A.openElements.tmplCount > 0;
        if (!A.formElement || Q) {
            if (A.openElements.hasInButtonScope(A1.P)) A._closePElement();
            if (A._insertElement(B, uB.HTML), !Q) A.formElement = A.openElements.current
        }
    }

    function S38(A, B) {
        A.framesetOk = !1;
        let Q = B.tagName;
        for (let Z = A.openElements.stackTop; Z >= 0; Z--) {
            let D = A.openElements.items[Z],
                G = A.treeAdapter.getTagName(D),
                F = null;
            if (Q === A1.LI && G === A1.LI) F = A1.LI;
            else if ((Q === A1.DD || Q === A1.DT) && (G === A1.DD || G === A1.DT)) F = G;
            if (F) {
                A.openElements.generateImpliedEndTagsWithExclusion(F), A.openElements.popUntilTagNamePopped(F);
                break
            }
            if (G !== A1.ADDRESS && G !== A1.DIV && G !== A1.P && A._isSpecialElement(D)) break
        }
        if (A.openElements.hasInButtonScope(A1.P)) A._closePElement();
        A._insertElement(B, uB.HTML)
    }

    function j38(A, B) {
        if (A.openElements.hasInButtonScope(A1.P)) A._closePElement();
        A._insertElement(B, uB.HTML), A.tokenizer.state = U0.MODE.PLAINTEXT
    }

    function y38(A, B) {
        if (A.openElements.hasInScope(A1.BUTTON)) A.openElements.generateImpliedEndTags(), A.openElements.popUntilTagNamePopped(A1.BUTTON);
        A._reconstructActiveFormattingElements(), A._insertElement(B, uB.HTML), A.framesetOk = !1
    }

    function k38(A, B) {
        let Q = A.activeFormattingElements.getElementEntryInScopeWithTagName(A1.A);
        if (Q) jv(A, B), A.openElements.remove(Q.element), A.activeFormattingElements.removeEntry(Q);
        A._reconstructActiveFormattingElements(), A._insertElement(B, uB.HTML), A.activeFormattingElements.pushElement(A.openElements.current, B)
    }

    function n11(A, B) {
        A._reconstructActiveFormattingElements(), A._insertElement(B, uB.HTML), A.activeFormattingElements.pushElement(A.openElements.current, B)
    }

    function _38(A, B) {
        if (A._reconstructActiveFormattingElements(), A.openElements.hasInScope(A1.NOBR)) jv(A, B), A._reconstructActiveFormattingElements();
        A._insertElement(B, uB.HTML), A.activeFormattingElements.pushElement(A.openElements.current, B)
    }

    function GOB(A, B) {
        A._reconstructActiveFormattingElements(), A._insertElement(B, uB.HTML), A.activeFormattingElements.insertMarker(), A.framesetOk = !1
    }

    function x38(A, B) {
        if (A.treeAdapter.getDocumentMode(A.document) !== Yd.DOCUMENT_MODE.QUIRKS && A.openElements.hasInButtonScope(A1.P)) A._closePElement();
        A._insertElement(B, uB.HTML), A.framesetOk = !1, A.insertionMode = "IN_TABLE_MODE"
    }

    function a11(A, B) {
        A._reconstructActiveFormattingElements(), A._appendElement(B, uB.HTML), A.framesetOk = !1, B.ackSelfClosing = !0
    }

    function v38(A, B) {
        A._reconstructActiveFormattingElements(), A._appendElement(B, uB.HTML);
        let Q = U0.getTokenAttr(B, XOB.TYPE);
        if (!Q || Q.toLowerCase() !== "hidden") A.framesetOk = !1;
        B.ackSelfClosing = !0
    }

    function FOB(A, B) {
        A._appendElement(B, uB.HTML), B.ackSelfClosing = !0
    }

    function b38(A, B) {
        if (A.openElements.hasInButtonScope(A1.P)) A._closePElement();
        A._appendElement(B, uB.HTML), A.framesetOk = !1, A.ackSelfClosing = !0
    }

    function f38(A, B) {
        B.tagName = A1.IMG, a11(A, B)
    }

    function h38(A, B) {
        A._insertElement(B, uB.HTML), A.skipNextNewLine = !0, A.tokenizer.state = U0.MODE.RCDATA, A.originalInsertionMode = A.insertionMode, A.framesetOk = !1, A.insertionMode = "TEXT_MODE"
    }

    function g38(A, B) {
        if (A.openElements.hasInButtonScope(A1.P)) A._closePElement();
        A._reconstructActiveFormattingElements(), A.framesetOk = !1, A._switchToTextParsing(B, U0.MODE.RAWTEXT)
    }

    function u38(A, B) {
        A.framesetOk = !1, A._switchToTextParsing(B, U0.MODE.RAWTEXT)
    }

    function IOB(A, B) {
        A._switchToTextParsing(B, U0.MODE.RAWTEXT)
    }

    function m38(A, B) {
        if (A._reconstructActiveFormattingElements(), A._insertElement(B, uB.HTML), A.framesetOk = !1, A.insertionMode === "IN_TABLE_MODE" || A.insertionMode === "IN_CAPTION_MODE" || A.insertionMode === "IN_TABLE_BODY_MODE" || A.insertionMode === "IN_ROW_MODE" || A.insertionMode === "IN_CELL_MODE") A.insertionMode = "IN_SELECT_IN_TABLE_MODE";
        else A.insertionMode = "IN_SELECT_MODE"
    }

    function YOB(A, B) {
        if (A.openElements.currentTagName === A1.OPTION) A.openElements.pop();
        A._reconstructActiveFormattingElements(), A._insertElement(B, uB.HTML)
    }

    function WOB(A, B) {
        if (A.openElements.hasInScope(A1.RUBY)) A.openElements.generateImpliedEndTags();
        A._insertElement(B, uB.HTML)
    }

    function d38(A, B) {
        if (A.openElements.hasInScope(A1.RUBY)) A.openElements.generateImpliedEndTagsWithExclusion(A1.RTC);
        A._insertElement(B, uB.HTML)
    }

    function c38(A, B) {
        if (A.openElements.hasInButtonScope(A1.P)) A._closePElement();
        A._insertElement(B, uB.HTML)
    }

    function l38(A, B) {
        if (A._reconstructActiveFormattingElements(), rM.adjustTokenMathMLAttrs(B), rM.adjustTokenXMLAttrs(B), B.selfClosing) A._appendElement(B, uB.MATHML);
        else A._insertElement(B, uB.MATHML);
        B.ackSelfClosing = !0
    }

    function p38(A, B) {
        if (A._reconstructActiveFormattingElements(), rM.adjustTokenSVGAttrs(B), rM.adjustTokenXMLAttrs(B), B.selfClosing) A._appendElement(B, uB.SVG);
        else A._insertElement(B, uB.SVG);
        B.ackSelfClosing = !0
    }

    function rE(A, B) {
        A._reconstructActiveFormattingElements(), A._insertElement(B, uB.HTML)
    }

    function DK(A, B) {
        let Q = B.tagName;
        switch (Q.length) {
            case 1:
                if (Q === A1.I || Q === A1.S || Q === A1.B || Q === A1.U) n11(A, B);
                else if (Q === A1.P) HS(A, B);
                else if (Q === A1.A) k38(A, B);
                else rE(A, B);
                break;
            case 2:
                if (Q === A1.DL || Q === A1.OL || Q === A1.UL) HS(A, B);
                else if (Q === A1.H1 || Q === A1.H2 || Q === A1.H3 || Q === A1.H4 || Q === A1.H5 || Q === A1.H6) T38(A, B);
                else if (Q === A1.LI || Q === A1.DD || Q === A1.DT) S38(A, B);
                else if (Q === A1.EM || Q === A1.TT) n11(A, B);
                else if (Q === A1.BR) a11(A, B);
                else if (Q === A1.HR) b38(A, B);
                else if (Q === A1.RB) WOB(A, B);
                else if (Q === A1.RT || Q === A1.RP) d38(A, B);
                else if (Q !== A1.TH && Q !== A1.TD && Q !== A1.TR) rE(A, B);
                break;
            case 3:
                if (Q === A1.DIV || Q === A1.DIR || Q === A1.NAV) HS(A, B);
                else if (Q === A1.PRE) DOB(A, B);
                else if (Q === A1.BIG) n11(A, B);
                else if (Q === A1.IMG || Q === A1.WBR) a11(A, B);
                else if (Q === A1.XMP) g38(A, B);
                else if (Q === A1.SVG) p38(A, B);
                else if (Q === A1.RTC) WOB(A, B);
                else if (Q !== A1.COL) rE(A, B);
                break;
            case 4:
                if (Q === A1.HTML) M38(A, B);
                else if (Q === A1.BASE || Q === A1.LINK || Q === A1.META) yI(A, B);
                else if (Q === A1.BODY) R38(A, B);
                else if (Q === A1.MAIN || Q === A1.MENU) HS(A, B);
                else if (Q === A1.FORM) P38(A, B);
                else if (Q === A1.CODE || Q === A1.FONT) n11(A, B);
                else if (Q === A1.NOBR) _38(A, B);
                else if (Q === A1.AREA) a11(A, B);
                else if (Q === A1.MATH) l38(A, B);
                else if (Q === A1.MENU) c38(A, B);
                else if (Q !== A1.HEAD) rE(A, B);
                break;
            case 5:
                if (Q === A1.STYLE || Q === A1.TITLE) yI(A, B);
                else if (Q === A1.ASIDE) HS(A, B);
                else if (Q === A1.SMALL) n11(A, B);
                else if (Q === A1.TABLE) x38(A, B);
                else if (Q === A1.EMBED) a11(A, B);
                else if (Q === A1.INPUT) v38(A, B);
                else if (Q === A1.PARAM || Q === A1.TRACK) FOB(A, B);
                else if (Q === A1.IMAGE) f38(A, B);
                else if (Q !== A1.FRAME && Q !== A1.TBODY && Q !== A1.TFOOT && Q !== A1.THEAD) rE(A, B);
                break;
            case 6:
                if (Q === A1.SCRIPT) yI(A, B);
                else if (Q === A1.CENTER || Q === A1.FIGURE || Q === A1.FOOTER || Q === A1.HEADER || Q === A1.HGROUP || Q === A1.DIALOG) HS(A, B);
                else if (Q === A1.BUTTON) y38(A, B);
                else if (Q === A1.STRIKE || Q === A1.STRONG) n11(A, B);
                else if (Q === A1.APPLET || Q === A1.OBJECT) GOB(A, B);
                else if (Q === A1.KEYGEN) a11(A, B);
                else if (Q === A1.SOURCE) FOB(A, B);
                else if (Q === A1.IFRAME) u38(A, B);
                else if (Q === A1.SELECT) m38(A, B);
                else if (Q === A1.OPTION) YOB(A, B);
                else rE(A, B);
                break;
            case 7:
                if (Q === A1.BGSOUND) yI(A, B);
                else if (Q === A1.DETAILS || Q === A1.ADDRESS || Q === A1.ARTICLE || Q === A1.SECTION || Q === A1.SUMMARY) HS(A, B);
                else if (Q === A1.LISTING) DOB(A, B);
                else if (Q === A1.MARQUEE) GOB(A, B);
                else if (Q === A1.NOEMBED) IOB(A, B);
                else if (Q !== A1.CAPTION) rE(A, B);
                break;
            case 8:
                if (Q === A1.BASEFONT) yI(A, B);
                else if (Q === A1.FRAMESET) O38(A, B);
                else if (Q === A1.FIELDSET) HS(A, B);
                else if (Q === A1.TEXTAREA) h38(A, B);
                else if (Q === A1.TEMPLATE) yI(A, B);
                else if (Q === A1.NOSCRIPT)
                    if (A.options.scriptingEnabled) IOB(A, B);
                    else rE(A, B);
                else if (Q === A1.OPTGROUP) YOB(A, B);
                else if (Q !== A1.COLGROUP) rE(A, B);
                break;
            case 9:
                if (Q === A1.PLAINTEXT) j38(A, B);
                else rE(A, B);
                break;
            case 10:
                if (Q === A1.BLOCKQUOTE || Q === A1.FIGCAPTION) HS(A, B);
                else rE(A, B);
                break;
            default:
                rE(A, B)
        }
    }

    function i38(A) {
        if (A.openElements.hasInScope(A1.BODY)) A.insertionMode = "AFTER_BODY_MODE"
    }

    function n38(A, B) {
        if (A.openElements.hasInScope(A1.BODY)) A.insertionMode = "AFTER_BODY_MODE", A._processToken(B)
    }

    function Sv(A, B) {
        let Q = B.tagName;
        if (A.openElements.hasInScope(Q)) A.openElements.generateImpliedEndTags(), A.openElements.popUntilTagNamePopped(Q)
    }

    function a38(A) {
        let B = A.openElements.tmplCount > 0,
            Q = A.formElement;
        if (!B) A.formElement = null;
        if ((Q || B) && A.openElements.hasInScope(A1.FORM))
            if (A.openElements.generateImpliedEndTags(), B) A.openElements.popUntilTagNamePopped(A1.FORM);
            else A.openElements.remove(Q)
    }

    function s38(A) {
        if (!A.openElements.hasInButtonScope(A1.P)) A._insertFakeElement(A1.P);
        A._closePElement()
    }

    function r38(A) {
        if (A.openElements.hasInListItemScope(A1.LI)) A.openElements.generateImpliedEndTagsWithExclusion(A1.LI), A.openElements.popUntilTagNamePopped(A1.LI)
    }

    function o38(A, B) {
        let Q = B.tagName;
        if (A.openElements.hasInScope(Q)) A.openElements.generateImpliedEndTagsWithExclusion(Q), A.openElements.popUntilTagNamePopped(Q)
    }

    function t38(A) {
        if (A.openElements.hasNumberedHeaderInScope()) A.openElements.generateImpliedEndTags(), A.openElements.popUntilNumberedHeaderPopped()
    }

    function JOB(A, B) {
        let Q = B.tagName;
        if (A.openElements.hasInScope(Q)) A.openElements.generateImpliedEndTags(), A.openElements.popUntilTagNamePopped(Q), A.activeFormattingElements.clearToLastMarker()
    }

    function e38(A) {
        A._reconstructActiveFormattingElements(), A._insertFakeElement(A1.BR), A.openElements.pop(), A.framesetOk = !1
    }

    function f$(A, B) {
        let Q = B.tagName;
        for (let Z = A.openElements.stackTop; Z > 0; Z--) {
            let D = A.openElements.items[Z];
            if (A.treeAdapter.getTagName(D) === Q) {
                A.openElements.generateImpliedEndTagsWithExclusion(Q), A.openElements.popUntilElementPopped(D);
                break
            }
            if (A._isSpecialElement(D)) break
        }
    }

    function xq0(A, B) {
        let Q = B.tagName;
        switch (Q.length) {
            case 1:
                if (Q === A1.A || Q === A1.B || Q === A1.I || Q === A1.S || Q === A1.U) jv(A, B);
                else if (Q === A1.P) s38(A, B);
                else f$(A, B);
                break;
            case 2:
                if (Q === A1.DL || Q === A1.UL || Q === A1.OL) Sv(A, B);
                else if (Q === A1.LI) r38(A, B);
                else if (Q === A1.DD || Q === A1.DT) o38(A, B);
                else if (Q === A1.H1 || Q === A1.H2 || Q === A1.H3 || Q === A1.H4 || Q === A1.H5 || Q === A1.H6) t38(A, B);
                else if (Q === A1.BR) e38(A, B);
                else if (Q === A1.EM || Q === A1.TT) jv(A, B);
                else f$(A, B);
                break;
            case 3:
                if (Q === A1.BIG) jv(A, B);
                else if (Q === A1.DIR || Q === A1.DIV || Q === A1.NAV || Q === A1.PRE) Sv(A, B);
                else f$(A, B);
                break;
            case 4:
                if (Q === A1.BODY) i38(A, B);
                else if (Q === A1.HTML) n38(A, B);
                else if (Q === A1.FORM) a38(A, B);
                else if (Q === A1.CODE || Q === A1.FONT || Q === A1.NOBR) jv(A, B);
                else if (Q === A1.MAIN || Q === A1.MENU) Sv(A, B);
                else f$(A, B);
                break;
            case 5:
                if (Q === A1.ASIDE) Sv(A, B);
                else if (Q === A1.SMALL) jv(A, B);
                else f$(A, B);
                break;
            case 6:
                if (Q === A1.CENTER || Q === A1.FIGURE || Q === A1.FOOTER || Q === A1.HEADER || Q === A1.HGROUP || Q === A1.DIALOG) Sv(A, B);
                else if (Q === A1.APPLET || Q === A1.OBJECT) JOB(A, B);
                else if (Q === A1.STRIKE || Q === A1.STRONG) jv(A, B);
                else f$(A, B);
                break;
            case 7:
                if (Q === A1.ADDRESS || Q === A1.ARTICLE || Q === A1.DETAILS || Q === A1.SECTION || Q === A1.SUMMARY || Q === A1.LISTING) Sv(A, B);
                else if (Q === A1.MARQUEE) JOB(A, B);
                else f$(A, B);
                break;
            case 8:
                if (Q === A1.FIELDSET) Sv(A, B);
                else if (Q === A1.TEMPLATE) Wd(A, B);
                else f$(A, B);
                break;
            case 10:
                if (Q === A1.BLOCKQUOTE || Q === A1.FIGCAPTION) Sv(A, B);
                else f$(A, B);
                break;
            default:
                f$(A, B)
        }
    }

    function zS(A, B) {
        if (A.tmplInsertionModeStackTop > -1) HOB(A, B);
        else A.stopped = !0
    }

    function A78(A, B) {
        if (B.tagName === A1.SCRIPT) A.pendingScript = A.openElements.current;
        A.openElements.pop(), A.insertionMode = A.originalInsertionMode
    }

    function B78(A, B) {
        A._err(ZW.eofInElementThatCanContainOnlyText), A.openElements.pop(), A.insertionMode = A.originalInsertionMode, A._processToken(B)
    }

    function ES(A, B) {
        let Q = A.openElements.currentTagName;
        if (Q === A1.TABLE || Q === A1.TBODY || Q === A1.TFOOT || Q === A1.THEAD || Q === A1.TR) A.pendingCharacterTokens = [], A.hasNonWhitespacePendingCharacterToken = !1, A.originalInsertionMode = A.insertionMode, A.insertionMode = "IN_TABLE_TEXT_MODE", A._processToken(B);
        else oE(A, B)
    }

    function Q78(A, B) {
        A.openElements.clearBackToTableContext(), A.activeFormattingElements.insertMarker(), A._insertElement(B, uB.HTML), A.insertionMode = "IN_CAPTION_MODE"
    }

    function Z78(A, B) {
        A.openElements.clearBackToTableContext(), A._insertElement(B, uB.HTML), A.insertionMode = "IN_COLUMN_GROUP_MODE"
    }

    function D78(A, B) {
        A.openElements.clearBackToTableContext(), A._insertFakeElement(A1.COLGROUP), A.insertionMode = "IN_COLUMN_GROUP_MODE", A._processToken(B)
    }

    function G78(A, B) {
        A.openElements.clearBackToTableContext(), A._insertElement(B, uB.HTML), A.insertionMode = "IN_TABLE_BODY_MODE"
    }

    function F78(A, B) {
        A.openElements.clearBackToTableContext(), A._insertFakeElement(A1.TBODY), A.insertionMode = "IN_TABLE_BODY_MODE", A._processToken(B)
    }

    function I78(A, B) {
        if (A.openElements.hasInTableScope(A1.TABLE)) A.openElements.popUntilTagNamePopped(A1.TABLE), A._resetInsertionMode(), A._processToken(B)
    }

    function Y78(A, B) {
        let Q = U0.getTokenAttr(B, XOB.TYPE);
        if (Q && Q.toLowerCase() === "hidden") A._appendElement(B, uB.HTML);
        else oE(A, B);
        B.ackSelfClosing = !0
    }

    function W78(A, B) {
        if (!A.formElement && A.openElements.tmplCount === 0) A._insertElement(B, uB.HTML), A.formElement = A.openElements.current, A.openElements.pop()
    }

    function vq0(A, B) {
        let Q = B.tagName;
        switch (Q.length) {
            case 2:
                if (Q === A1.TD || Q === A1.TH || Q === A1.TR) F78(A, B);
                else oE(A, B);
                break;
            case 3:
                if (Q === A1.COL) D78(A, B);
                else oE(A, B);
                break;
            case 4:
                if (Q === A1.FORM) W78(A, B);
                else oE(A, B);
                break;
            case 5:
                if (Q === A1.TABLE) I78(A, B);
                else if (Q === A1.STYLE) yI(A, B);
                else if (Q === A1.TBODY || Q === A1.TFOOT || Q === A1.THEAD) G78(A, B);
                else if (Q === A1.INPUT) Y78(A, B);
                else oE(A, B);
                break;
            case 6:
                if (Q === A1.SCRIPT) yI(A, B);
                else oE(A, B);
                break;
            case 7:
                if (Q === A1.CAPTION) Q78(A, B);
                else oE(A, B);
                break;
            case 8:
                if (Q === A1.COLGROUP) Z78(A, B);
                else if (Q === A1.TEMPLATE) yI(A, B);
                else oE(A, B);
                break;
            default:
                oE(A, B)
        }
    }

    function bq0(A, B) {
        let Q = B.tagName;
        if (Q === A1.TABLE) {
            if (A.openElements.hasInTableScope(A1.TABLE)) A.openElements.popUntilTagNamePopped(A1.TABLE), A._resetInsertionMode()
        } else if (Q === A1.TEMPLATE) Wd(A, B);
        else if (Q !== A1.BODY && Q !== A1.CAPTION && Q !== A1.COL && Q !== A1.COLGROUP && Q !== A1.HTML && Q !== A1.TBODY && Q !== A1.TD && Q !== A1.TFOOT && Q !== A1.TH && Q !== A1.THEAD && Q !== A1.TR) oE(A, B)
    }

    function oE(A, B) {
        let Q = A.fosterParentingEnabled;
        A.fosterParentingEnabled = !0, A._processTokenInBodyMode(B), A.fosterParentingEnabled = Q
    }

    function J78(A, B) {
        A.pendingCharacterTokens.push(B)
    }

    function X78(A, B) {
        A.pendingCharacterTokens.push(B), A.hasNonWhitespacePendingCharacterToken = !0
    }

    function qG1(A, B) {
        let Q = 0;
        if (A.hasNonWhitespacePendingCharacterToken)
            for (; Q < A.pendingCharacterTokens.length; Q++) oE(A, A.pendingCharacterTokens[Q]);
        else
            for (; Q < A.pendingCharacterTokens.length; Q++) A._insertCharacters(A.pendingCharacterTokens[Q]);
        A.insertionMode = A.originalInsertionMode, A._processToken(B)
    }

    function V78(A, B) {
        let Q = B.tagName;
        if (Q === A1.CAPTION || Q === A1.COL || Q === A1.COLGROUP || Q === A1.TBODY || Q === A1.TD || Q === A1.TFOOT || Q === A1.TH || Q === A1.THEAD || Q === A1.TR) {
            if (A.openElements.hasInTableScope(A1.CAPTION)) A.openElements.generateImpliedEndTags(), A.openElements.popUntilTagNamePopped(A1.CAPTION), A.activeFormattingElements.clearToLastMarker(), A.insertionMode = "IN_TABLE_MODE", A._processToken(B)
        } else DK(A, B)
    }

    function K78(A, B) {
        let Q = B.tagName;
        if (Q === A1.CAPTION || Q === A1.TABLE) {
            if (A.openElements.hasInTableScope(A1.CAPTION)) {
                if (A.openElements.generateImpliedEndTags(), A.openElements.popUntilTagNamePopped(A1.CAPTION), A.activeFormattingElements.clearToLastMarker(), A.insertionMode = "IN_TABLE_MODE", Q === A1.TABLE) A._processToken(B)
            }
        } else if (Q !== A1.BODY && Q !== A1.COL && Q !== A1.COLGROUP && Q !== A1.HTML && Q !== A1.TBODY && Q !== A1.TD && Q !== A1.TFOOT && Q !== A1.TH && Q !== A1.THEAD && Q !== A1.TR) xq0(A, B)
    }

    function C78(A, B) {
        let Q = B.tagName;
        if (Q === A1.HTML) DK(A, B);
        else if (Q === A1.COL) A._appendElement(B, uB.HTML), B.ackSelfClosing = !0;
        else if (Q === A1.TEMPLATE) yI(A, B);
        else hv1(A, B)
    }

    function H78(A, B) {
        let Q = B.tagName;
        if (Q === A1.COLGROUP) {
            if (A.openElements.currentTagName === A1.COLGROUP) A.openElements.pop(), A.insertionMode = "IN_TABLE_MODE"
        } else if (Q === A1.TEMPLATE) Wd(A, B);
        else if (Q !== A1.COL) hv1(A, B)
    }

    function hv1(A, B) {
        if (A.openElements.currentTagName === A1.COLGROUP) A.openElements.pop(), A.insertionMode = "IN_TABLE_MODE", A._processToken(B)
    }

    function z78(A, B) {
        let Q = B.tagName;
        if (Q === A1.TR) A.openElements.clearBackToTableBodyContext(), A._insertElement(B, uB.HTML), A.insertionMode = "IN_ROW_MODE";
        else if (Q === A1.TH || Q === A1.TD) A.openElements.clearBackToTableBodyContext(), A._insertFakeElement(A1.TR), A.insertionMode = "IN_ROW_MODE", A._processToken(B);
        else if (Q === A1.CAPTION || Q === A1.COL || Q === A1.COLGROUP || Q === A1.TBODY || Q === A1.TFOOT || Q === A1.THEAD) {
            if (A.openElements.hasTableBodyContextInTableScope()) A.openElements.clearBackToTableBodyContext(), A.openElements.pop(), A.insertionMode = "IN_TABLE_MODE", A._processToken(B)
        } else vq0(A, B)
    }

    function E78(A, B) {
        let Q = B.tagName;
        if (Q === A1.TBODY || Q === A1.TFOOT || Q === A1.THEAD) {
            if (A.openElements.hasInTableScope(Q)) A.openElements.clearBackToTableBodyContext(), A.openElements.pop(), A.insertionMode = "IN_TABLE_MODE"
        } else if (Q === A1.TABLE) {
            if (A.openElements.hasTableBodyContextInTableScope()) A.openElements.clearBackToTableBodyContext(), A.openElements.pop(), A.insertionMode = "IN_TABLE_MODE", A._processToken(B)
        } else if (Q !== A1.BODY && Q !== A1.CAPTION && Q !== A1.COL && Q !== A1.COLGROUP || Q !== A1.HTML && Q !== A1.TD && Q !== A1.TH && Q !== A1.TR) bq0(A, B)
    }

    function U78(A, B) {
        let Q = B.tagName;
        if (Q === A1.TH || Q === A1.TD) A.openElements.clearBackToTableRowContext(), A._insertElement(B, uB.HTML), A.insertionMode = "IN_CELL_MODE", A.activeFormattingElements.insertMarker();
        else if (Q === A1.CAPTION || Q === A1.COL || Q === A1.COLGROUP || Q === A1.TBODY || Q === A1.TFOOT || Q === A1.THEAD || Q === A1.TR) {
            if (A.openElements.hasInTableScope(A1.TR)) A.openElements.clearBackToTableRowContext(), A.openElements.pop(), A.insertionMode = "IN_TABLE_BODY_MODE", A._processToken(B)
        } else vq0(A, B)
    }

    function w78(A, B) {
        let Q = B.tagName;
        if (Q === A1.TR) {
            if (A.openElements.hasInTableScope(A1.TR)) A.openElements.clearBackToTableRowContext(), A.openElements.pop(), A.insertionMode = "IN_TABLE_BODY_MODE"
        } else if (Q === A1.TABLE) {
            if (A.openElements.hasInTableScope(A1.TR)) A.openElements.clearBackToTableRowContext(), A.openElements.pop(), A.insertionMode = "IN_TABLE_BODY_MODE", A._processToken(B)
        } else if (Q === A1.TBODY || Q === A1.TFOOT || Q === A1.THEAD) {
            if (A.openElements.hasInTableScope(Q) || A.openElements.hasInTableScope(A1.TR)) A.openElements.clearBackToTableRowContext(), A.openElements.pop(), A.insertionMode = "IN_TABLE_BODY_MODE", A._processToken(B)
        } else if (Q !== A1.BODY && Q !== A1.CAPTION && Q !== A1.COL && Q !== A1.COLGROUP || Q !== A1.HTML && Q !== A1.TD && Q !== A1.TH) bq0(A, B)
    }

    function $78(A, B) {
        let Q = B.tagName;
        if (Q === A1.CAPTION || Q === A1.COL || Q === A1.COLGROUP || Q === A1.TBODY || Q === A1.TD || Q === A1.TFOOT || Q === A1.TH || Q === A1.THEAD || Q === A1.TR) {
            if (A.openElements.hasInTableScope(A1.TD) || A.openElements.hasInTableScope(A1.TH)) A._closeTableCell(), A._processToken(B)
        } else DK(A, B)
    }

    function q78(A, B) {
        let Q = B.tagName;
        if (Q === A1.TD || Q === A1.TH) {
            if (A.openElements.hasInTableScope(Q)) A.openElements.generateImpliedEndTags(), A.openElements.popUntilTagNamePopped(Q), A.activeFormattingElements.clearToLastMarker(), A.insertionMode = "IN_ROW_MODE"
        } else if (Q === A1.TABLE || Q === A1.TBODY || Q === A1.TFOOT || Q === A1.THEAD || Q === A1.TR) {
            if (A.openElements.hasInTableScope(Q)) A._closeTableCell(), A._processToken(B)
        } else if (Q !== A1.BODY && Q !== A1.CAPTION && Q !== A1.COL && Q !== A1.COLGROUP && Q !== A1.HTML) xq0(A, B)
    }

    function KOB(A, B) {
        let Q = B.tagName;
        if (Q === A1.HTML) DK(A, B);
        else if (Q === A1.OPTION) {
            if (A.openElements.currentTagName === A1.OPTION) A.openElements.pop();
            A._insertElement(B, uB.HTML)
        } else if (Q === A1.OPTGROUP) {
            if (A.openElements.currentTagName === A1.OPTION) A.openElements.pop();
            if (A.openElements.currentTagName === A1.OPTGROUP) A.openElements.pop();
            A._insertElement(B, uB.HTML)
        } else if (Q === A1.INPUT || Q === A1.KEYGEN || Q === A1.TEXTAREA || Q === A1.SELECT) {
            if (A.openElements.hasInSelectScope(A1.SELECT)) {
                if (A.openElements.popUntilTagNamePopped(A1.SELECT), A._resetInsertionMode(), Q !== A1.SELECT) A._processToken(B)
            }
        } else if (Q === A1.SCRIPT || Q === A1.TEMPLATE) yI(A, B)
    }

    function COB(A, B) {
        let Q = B.tagName;
        if (Q === A1.OPTGROUP) {
            let Z = A.openElements.items[A.openElements.stackTop - 1],
                D = Z && A.treeAdapter.getTagName(Z);
            if (A.openElements.currentTagName === A1.OPTION && D === A1.OPTGROUP) A.openElements.pop();
            if (A.openElements.currentTagName === A1.OPTGROUP) A.openElements.pop()
        } else if (Q === A1.OPTION) {
            if (A.openElements.currentTagName === A1.OPTION) A.openElements.pop()
        } else if (Q === A1.SELECT && A.openElements.hasInSelectScope(A1.SELECT)) A.openElements.popUntilTagNamePopped(A1.SELECT), A._resetInsertionMode();
        else if (Q === A1.TEMPLATE) Wd(A, B)
    }

    function N78(A, B) {
        let Q = B.tagName;
        if (Q === A1.CAPTION || Q === A1.TABLE || Q === A1.TBODY || Q === A1.TFOOT || Q === A1.THEAD || Q === A1.TR || Q === A1.TD || Q === A1.TH) A.openElements.popUntilTagNamePopped(A1.SELECT), A._resetInsertionMode(), A._processToken(B);
        else KOB(A, B)
    }

    function L78(A, B) {
        let Q = B.tagName;
        if (Q === A1.CAPTION || Q === A1.TABLE || Q === A1.TBODY || Q === A1.TFOOT || Q === A1.THEAD || Q === A1.TR || Q === A1.TD || Q === A1.TH) {
            if (A.openElements.hasInTableScope(Q)) A.openElements.popUntilTagNamePopped(A1.SELECT), A._resetInsertionMode(), A._processToken(B)
        } else COB(A, B)
    }

    function M78(A, B) {
        let Q = B.tagName;
        if (Q === A1.BASE || Q === A1.BASEFONT || Q === A1.BGSOUND || Q === A1.LINK || Q === A1.META || Q === A1.NOFRAMES || Q === A1.SCRIPT || Q === A1.STYLE || Q === A1.TEMPLATE || Q === A1.TITLE) yI(A, B);
        else {
            let Z = I38[Q] || "IN_BODY_MODE";
            A._popTmplInsertionMode(), A._pushTmplInsertionMode(Z), A.insertionMode = Z, A._processToken(B)
        }
    }

    function R78(A, B) {
        if (B.tagName === A1.TEMPLATE) Wd(A, B)
    }

    function HOB(A, B) {
        if (A.openElements.tmplCount > 0) A.openElements.popUntilTagNamePopped(A1.TEMPLATE), A.activeFormattingElements.clearToLastMarker(), A._popTmplInsertionMode(), A._resetInsertionMode(), A._processToken(B);
        else A.stopped = !0
    }

    function O78(A, B) {
        if (B.tagName === A1.HTML) DK(A, B);
        else gv1(A, B)
    }

    function T78(A, B) {
        if (B.tagName === A1.HTML) {
            if (!A.fragmentContext) A.insertionMode = "AFTER_AFTER_BODY_MODE"
        } else gv1(A, B)
    }

    function gv1(A, B) {
        A.insertionMode = "IN_BODY_MODE", A._processToken(B)
    }

    function P78(A, B) {
        let Q = B.tagName;
        if (Q === A1.HTML) DK(A, B);
        else if (Q === A1.FRAMESET) A._insertElement(B, uB.HTML);
        else if (Q === A1.FRAME) A._appendElement(B, uB.HTML), B.ackSelfClosing = !0;
        else if (Q === A1.NOFRAMES) yI(A, B)
    }

    function S78(A, B) {
        if (B.tagName === A1.FRAMESET && !A.openElements.isRootHtmlElementCurrent()) {
            if (A.openElements.pop(), !A.fragmentContext && A.openElements.currentTagName !== A1.FRAMESET) A.insertionMode = "AFTER_FRAMESET_MODE"
        }
    }

    function j78(A, B) {
        let Q = B.tagName;
        if (Q === A1.HTML) DK(A, B);
        else if (Q === A1.NOFRAMES) yI(A, B)
    }

    function y78(A, B) {
        if (B.tagName === A1.HTML) A.insertionMode = "AFTER_AFTER_FRAMESET_MODE"
    }

    function k78(A, B) {
        if (B.tagName === A1.HTML) DK(A, B);
        else fv1(A, B)
    }

    function fv1(A, B) {
        A.insertionMode = "IN_BODY_MODE", A._processToken(B)
    }

    function _78(A, B) {
        let Q = B.tagName;
        if (Q === A1.HTML) DK(A, B);
        else if (Q === A1.NOFRAMES) yI(A, B)
    }

    function x78(A, B) {
        B.chars = D38.REPLACEMENT_CHARACTER, A._insertCharacters(B)
    }

    function v78(A, B) {
        A._insertCharacters(B), A.framesetOk = !1
    }

    function b78(A, B) {
        if (rM.causesExit(B) && !A.fragmentContext) {
            while (A.treeAdapter.getNamespaceURI(A.openElements.current) !== uB.HTML && !A._isIntegrationPoint(A.openElements.current)) A.openElements.pop();
            A._processToken(B)
        } else {
            let Q = A._getAdjustedCurrentElement(),
                Z = A.treeAdapter.getNamespaceURI(Q);
            if (Z === uB.MATHML) rM.adjustTokenMathMLAttrs(B);
            else if (Z === uB.SVG) rM.adjustTokenSVGTagName(B), rM.adjustTokenSVGAttrs(B);
            if (rM.adjustTokenXMLAttrs(B), B.selfClosing) A._appendElement(B, Z);
            else A._insertElement(B, Z);
            B.ackSelfClosing = !0
        }
    }

    function f78(A, B) {
        for (let Q = A.openElements.stackTop; Q > 0; Q--) {
            let Z = A.openElements.items[Q];
            if (A.treeAdapter.getNamespaceURI(Z) === uB.HTML) {
                A._processToken(B);
                break
            }
            if (A.treeAdapter.getTagName(Z).toLowerCase() === B.tagName) {
                A.openElements.popUntilElementPopped(Z);
                break
            }
        }
    }
});