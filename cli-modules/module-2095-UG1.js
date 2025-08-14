var UG1 = E((sD3, VRB) => {
    var j88 = FRB(),
        E3 = Sv1(),
        Fd = YRB(),
        qA = jv1(),
        C0 = E3.CODE_POINTS,
        Dd = E3.CODE_POINT_SEQUENCES,
        y88 = {
            128: 8364,
            130: 8218,
            131: 402,
            132: 8222,
            133: 8230,
            134: 8224,
            135: 8225,
            136: 710,
            137: 8240,
            138: 352,
            139: 8249,
            140: 338,
            142: 381,
            145: 8216,
            146: 8217,
            147: 8220,
            148: 8221,
            149: 8226,
            150: 8211,
            151: 8212,
            152: 732,
            153: 8482,
            154: 353,
            155: 8250,
            156: 339,
            158: 382,
            159: 376
        };

    function _7(A) {
        return A === C0.SPACE || A === C0.LINE_FEED || A === C0.TABULATION || A === C0.FORM_FEED
    }

    function EG1(A) {
        return A >= C0.DIGIT_0 && A <= C0.DIGIT_9
    }

    function v$(A) {
        return A >= C0.LATIN_CAPITAL_A && A <= C0.LATIN_CAPITAL_Z
    }

    function Gd(A) {
        return A >= C0.LATIN_SMALL_A && A <= C0.LATIN_SMALL_Z
    }

    function Tv(A) {
        return Gd(A) || v$(A)
    }

    function $q0(A) {
        return Tv(A) || EG1(A)
    }

    function JRB(A) {
        return A >= C0.LATIN_CAPITAL_A && A <= C0.LATIN_CAPITAL_F
    }

    function XRB(A) {
        return A >= C0.LATIN_SMALL_A && A <= C0.LATIN_SMALL_F
    }

    function k88(A) {
        return EG1(A) || JRB(A) || XRB(A)
    }

    function yv1(A) {
        return A + 32
    }

    function qD(A) {
        if (A <= 65535) return String.fromCharCode(A);
        return A -= 65536, String.fromCharCode(A >>> 10 & 1023 | 55296) + String.fromCharCode(56320 | A & 1023)
    }

    function Ov(A) {
        return String.fromCharCode(yv1(A))
    }

    function WRB(A, B) {
        let Q = Fd[++A],
            Z = ++A,
            D = Z + Q - 1;
        while (Z <= D) {
            let G = Z + D >>> 1,
                F = Fd[G];
            if (F < B) Z = G + 1;
            else if (F > B) D = G - 1;
            else return Fd[G + Q]
        }
        return -1
    }
    class W7 {
        constructor() {
            this.preprocessor = new j88, this.tokenQueue = [], this.allowCDATA = !1, this.state = "DATA_STATE", this.returnState = "", this.charRefCode = -1, this.tempBuff = [], this.lastStartTagName = "", this.consumedAfterSnapshot = -1, this.active = !1, this.currentCharacterToken = null, this.currentToken = null, this.currentAttr = null
        }
        _err() {}
        _errOnNextCodePoint(A) {
            this._consume(), this._err(A), this._unconsume()
        }
        getNextToken() {
            while (!this.tokenQueue.length && this.active) {
                this.consumedAfterSnapshot = 0;
                let A = this._consume();
                if (!this._ensureHibernation()) this[this.state](A)
            }
            return this.tokenQueue.shift()
        }
        write(A, B) {
            this.active = !0, this.preprocessor.write(A, B)
        }
        insertHtmlAtCurrentPos(A) {
            this.active = !0, this.preprocessor.insertHtmlAtCurrentPos(A)
        }
        _ensureHibernation() {
            if (this.preprocessor.endOfChunkHit) {
                for (; this.consumedAfterSnapshot > 0; this.consumedAfterSnapshot--) this.preprocessor.retreat();
                return this.active = !1, this.tokenQueue.push({
                    type: W7.HIBERNATION_TOKEN
                }), !0
            }
            return !1
        }
        _consume() {
            return this.consumedAfterSnapshot++, this.preprocessor.advance()
        }
        _unconsume() {
            this.consumedAfterSnapshot--, this.preprocessor.retreat()
        }
        _reconsumeInState(A) {
            this.state = A, this._unconsume()
        }
        _consumeSequenceIfMatch(A, B, Q) {
            let Z = 0,
                D = !0,
                G = A.length,
                F = 0,
                I = B,
                Y = void 0;
            for (; F < G; F++) {
                if (F > 0) I = this._consume(), Z++;
                if (I === C0.EOF) {
                    D = !1;
                    break
                }
                if (Y = A[F], I !== Y && (Q || I !== yv1(Y))) {
                    D = !1;
                    break
                }
            }
            if (!D)
                while (Z--) this._unconsume();
            return D
        }
        _isTempBufferEqualToScriptString() {
            if (this.tempBuff.length !== Dd.SCRIPT_STRING.length) return !1;
            for (let A = 0; A < this.tempBuff.length; A++)
                if (this.tempBuff[A] !== Dd.SCRIPT_STRING[A]) return !1;
            return !0
        }
        _createStartTagToken() {
            this.currentToken = {
                type: W7.START_TAG_TOKEN,
                tagName: "",
                selfClosing: !1,
                ackSelfClosing: !1,
                attrs: []
            }
        }
        _createEndTagToken() {
            this.currentToken = {
                type: W7.END_TAG_TOKEN,
                tagName: "",
                selfClosing: !1,
                attrs: []
            }
        }
        _createCommentToken() {
            this.currentToken = {
                type: W7.COMMENT_TOKEN,
                data: ""
            }
        }
        _createDoctypeToken(A) {
            this.currentToken = {
                type: W7.DOCTYPE_TOKEN,
                name: A,
                forceQuirks: !1,
                publicId: null,
                systemId: null
            }
        }
        _createCharacterToken(A, B) {
            this.currentCharacterToken = {
                type: A,
                chars: B
            }
        }
        _createEOFToken() {
            this.currentToken = {
                type: W7.EOF_TOKEN
            }
        }
        _createAttr(A) {
            this.currentAttr = {
                name: A,
                value: ""
            }
        }
        _leaveAttrName(A) {
            if (W7.getTokenAttr(this.currentToken, this.currentAttr.name) === null) this.currentToken.attrs.push(this.currentAttr);
            else this._err(qA.duplicateAttribute);
            this.state = A
        }
        _leaveAttrValue(A) {
            this.state = A
        }
        _emitCurrentToken() {
            this._emitCurrentCharacterToken();
            let A = this.currentToken;
            if (this.currentToken = null, A.type === W7.START_TAG_TOKEN) this.lastStartTagName = A.tagName;
            else if (A.type === W7.END_TAG_TOKEN) {
                if (A.attrs.length > 0) this._err(qA.endTagWithAttributes);
                if (A.selfClosing) this._err(qA.endTagWithTrailingSolidus)
            }
            this.tokenQueue.push(A)
        }
        _emitCurrentCharacterToken() {
            if (this.currentCharacterToken) this.tokenQueue.push(this.currentCharacterToken), this.currentCharacterToken = null
        }
        _emitEOFToken() {
            this._createEOFToken(), this._emitCurrentToken()
        }
        _appendCharToCurrentCharacterToken(A, B) {
            if (this.currentCharacterToken && this.currentCharacterToken.type !== A) this._emitCurrentCharacterToken();
            if (this.currentCharacterToken) this.currentCharacterToken.chars += B;
            else this._createCharacterToken(A, B)
        }
        _emitCodePoint(A) {
            let B = W7.CHARACTER_TOKEN;
            if (_7(A)) B = W7.WHITESPACE_CHARACTER_TOKEN;
            else if (A === C0.NULL) B = W7.NULL_CHARACTER_TOKEN;
            this._appendCharToCurrentCharacterToken(B, qD(A))
        }
        _emitSeveralCodePoints(A) {
            for (let B = 0; B < A.length; B++) this._emitCodePoint(A[B])
        }
        _emitChars(A) {
            this._appendCharToCurrentCharacterToken(W7.CHARACTER_TOKEN, A)
        }
        _matchNamedCharacterReference(A) {
            let B = null,
                Q = 1,
                Z = WRB(0, A);
            this.tempBuff.push(A);
            while (Z > -1) {
                let D = Fd[Z],
                    G = D < 7;
                if (G && D & 1) B = D & 2 ? [Fd[++Z], Fd[++Z]] : [Fd[++Z]], Q = 0;
                let I = this._consume();
                if (this.tempBuff.push(I), Q++, I === C0.EOF) break;
                if (G) Z = D & 4 ? WRB(Z, I) : -1;
                else Z = I === D ? ++Z : -1
            }
            while (Q--) this.tempBuff.pop(), this._unconsume();
            return B
        }
        _isCharacterReferenceInAttribute() {
            return this.returnState === "ATTRIBUTE_VALUE_DOUBLE_QUOTED_STATE" || this.returnState === "ATTRIBUTE_VALUE_SINGLE_QUOTED_STATE" || this.returnState === "ATTRIBUTE_VALUE_UNQUOTED_STATE"
        }
        _isCharacterReferenceAttributeQuirk(A) {
            if (!A && this._isCharacterReferenceInAttribute()) {
                let B = this._consume();
                return this._unconsume(), B === C0.EQUALS_SIGN || $q0(B)
            }
            return !1
        }
        _flushCodePointsConsumedAsCharacterReference() {
            if (this._isCharacterReferenceInAttribute())
                for (let A = 0; A < this.tempBuff.length; A++) this.currentAttr.value += qD(this.tempBuff[A]);
            else this._emitSeveralCodePoints(this.tempBuff);
            this.tempBuff = []
        } ["DATA_STATE"](A) {
            if (this.preprocessor.dropParsedChunk(), A === C0.LESS_THAN_SIGN) this.state = "TAG_OPEN_STATE";
            else if (A === C0.AMPERSAND) this.returnState = "DATA_STATE", this.state = "CHARACTER_REFERENCE_STATE";
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this._emitCodePoint(A);
            else if (A === C0.EOF) this._emitEOFToken();
            else this._emitCodePoint(A)
        } ["RCDATA_STATE"](A) {
            if (this.preprocessor.dropParsedChunk(), A === C0.AMPERSAND) this.returnState = "RCDATA_STATE", this.state = "CHARACTER_REFERENCE_STATE";
            else if (A === C0.LESS_THAN_SIGN) this.state = "RCDATA_LESS_THAN_SIGN_STATE";
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this._emitChars(E3.REPLACEMENT_CHARACTER);
            else if (A === C0.EOF) this._emitEOFToken();
            else this._emitCodePoint(A)
        } ["RAWTEXT_STATE"](A) {
            if (this.preprocessor.dropParsedChunk(), A === C0.LESS_THAN_SIGN) this.state = "RAWTEXT_LESS_THAN_SIGN_STATE";
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this._emitChars(E3.REPLACEMENT_CHARACTER);
            else if (A === C0.EOF) this._emitEOFToken();
            else this._emitCodePoint(A)
        } ["SCRIPT_DATA_STATE"](A) {
            if (this.preprocessor.dropParsedChunk(), A === C0.LESS_THAN_SIGN) this.state = "SCRIPT_DATA_LESS_THAN_SIGN_STATE";
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this._emitChars(E3.REPLACEMENT_CHARACTER);
            else if (A === C0.EOF) this._emitEOFToken();
            else this._emitCodePoint(A)
        } ["PLAINTEXT_STATE"](A) {
            if (this.preprocessor.dropParsedChunk(), A === C0.NULL) this._err(qA.unexpectedNullCharacter), this._emitChars(E3.REPLACEMENT_CHARACTER);
            else if (A === C0.EOF) this._emitEOFToken();
            else this._emitCodePoint(A)
        } ["TAG_OPEN_STATE"](A) {
            if (A === C0.EXCLAMATION_MARK) this.state = "MARKUP_DECLARATION_OPEN_STATE";
            else if (A === C0.SOLIDUS) this.state = "END_TAG_OPEN_STATE";
            else if (Tv(A)) this._createStartTagToken(), this._reconsumeInState("TAG_NAME_STATE");
            else if (A === C0.QUESTION_MARK) this._err(qA.unexpectedQuestionMarkInsteadOfTagName), this._createCommentToken(), this._reconsumeInState("BOGUS_COMMENT_STATE");
            else if (A === C0.EOF) this._err(qA.eofBeforeTagName), this._emitChars("<"), this._emitEOFToken();
            else this._err(qA.invalidFirstCharacterOfTagName), this._emitChars("<"), this._reconsumeInState("DATA_STATE")
        } ["END_TAG_OPEN_STATE"](A) {
            if (Tv(A)) this._createEndTagToken(), this._reconsumeInState("TAG_NAME_STATE");
            else if (A === C0.GREATER_THAN_SIGN) this._err(qA.missingEndTagName), this.state = "DATA_STATE";
            else if (A === C0.EOF) this._err(qA.eofBeforeTagName), this._emitChars("</"), this._emitEOFToken();
            else this._err(qA.invalidFirstCharacterOfTagName), this._createCommentToken(), this._reconsumeInState("BOGUS_COMMENT_STATE")
        } ["TAG_NAME_STATE"](A) {
            if (_7(A)) this.state = "BEFORE_ATTRIBUTE_NAME_STATE";
            else if (A === C0.SOLIDUS) this.state = "SELF_CLOSING_START_TAG_STATE";
            else if (A === C0.GREATER_THAN_SIGN) this.state = "DATA_STATE", this._emitCurrentToken();
            else if (v$(A)) this.currentToken.tagName += Ov(A);
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this.currentToken.tagName += E3.REPLACEMENT_CHARACTER;
            else if (A === C0.EOF) this._err(qA.eofInTag), this._emitEOFToken();
            else this.currentToken.tagName += qD(A)
        } ["RCDATA_LESS_THAN_SIGN_STATE"](A) {
            if (A === C0.SOLIDUS) this.tempBuff = [], this.state = "RCDATA_END_TAG_OPEN_STATE";
            else this._emitChars("<"), this._reconsumeInState("RCDATA_STATE")
        } ["RCDATA_END_TAG_OPEN_STATE"](A) {
            if (Tv(A)) this._createEndTagToken(), this._reconsumeInState("RCDATA_END_TAG_NAME_STATE");
            else this._emitChars("</"), this._reconsumeInState("RCDATA_STATE")
        } ["RCDATA_END_TAG_NAME_STATE"](A) {
            if (v$(A)) this.currentToken.tagName += Ov(A), this.tempBuff.push(A);
            else if (Gd(A)) this.currentToken.tagName += qD(A), this.tempBuff.push(A);
            else {
                if (this.lastStartTagName === this.currentToken.tagName) {
                    if (_7(A)) {
                        this.state = "BEFORE_ATTRIBUTE_NAME_STATE";
                        return
                    }
                    if (A === C0.SOLIDUS) {
                        this.state = "SELF_CLOSING_START_TAG_STATE";
                        return
                    }
                    if (A === C0.GREATER_THAN_SIGN) {
                        this.state = "DATA_STATE", this._emitCurrentToken();
                        return
                    }
                }
                this._emitChars("</"), this._emitSeveralCodePoints(this.tempBuff), this._reconsumeInState("RCDATA_STATE")
            }
        } ["RAWTEXT_LESS_THAN_SIGN_STATE"](A) {
            if (A === C0.SOLIDUS) this.tempBuff = [], this.state = "RAWTEXT_END_TAG_OPEN_STATE";
            else this._emitChars("<"), this._reconsumeInState("RAWTEXT_STATE")
        } ["RAWTEXT_END_TAG_OPEN_STATE"](A) {
            if (Tv(A)) this._createEndTagToken(), this._reconsumeInState("RAWTEXT_END_TAG_NAME_STATE");
            else this._emitChars("</"), this._reconsumeInState("RAWTEXT_STATE")
        } ["RAWTEXT_END_TAG_NAME_STATE"](A) {
            if (v$(A)) this.currentToken.tagName += Ov(A), this.tempBuff.push(A);
            else if (Gd(A)) this.currentToken.tagName += qD(A), this.tempBuff.push(A);
            else {
                if (this.lastStartTagName === this.currentToken.tagName) {
                    if (_7(A)) {
                        this.state = "BEFORE_ATTRIBUTE_NAME_STATE";
                        return
                    }
                    if (A === C0.SOLIDUS) {
                        this.state = "SELF_CLOSING_START_TAG_STATE";
                        return
                    }
                    if (A === C0.GREATER_THAN_SIGN) {
                        this._emitCurrentToken(), this.state = "DATA_STATE";
                        return
                    }
                }
                this._emitChars("</"), this._emitSeveralCodePoints(this.tempBuff), this._reconsumeInState("RAWTEXT_STATE")
            }
        } ["SCRIPT_DATA_LESS_THAN_SIGN_STATE"](A) {
            if (A === C0.SOLIDUS) this.tempBuff = [], this.state = "SCRIPT_DATA_END_TAG_OPEN_STATE";
            else if (A === C0.EXCLAMATION_MARK) this.state = "SCRIPT_DATA_ESCAPE_START_STATE", this._emitChars("<!");
            else this._emitChars("<"), this._reconsumeInState("SCRIPT_DATA_STATE")
        } ["SCRIPT_DATA_END_TAG_OPEN_STATE"](A) {
            if (Tv(A)) this._createEndTagToken(), this._reconsumeInState("SCRIPT_DATA_END_TAG_NAME_STATE");
            else this._emitChars("</"), this._reconsumeInState("SCRIPT_DATA_STATE")
        } ["SCRIPT_DATA_END_TAG_NAME_STATE"](A) {
            if (v$(A)) this.currentToken.tagName += Ov(A), this.tempBuff.push(A);
            else if (Gd(A)) this.currentToken.tagName += qD(A), this.tempBuff.push(A);
            else {
                if (this.lastStartTagName === this.currentToken.tagName) {
                    if (_7(A)) {
                        this.state = "BEFORE_ATTRIBUTE_NAME_STATE";
                        return
                    } else if (A === C0.SOLIDUS) {
                        this.state = "SELF_CLOSING_START_TAG_STATE";
                        return
                    } else if (A === C0.GREATER_THAN_SIGN) {
                        this._emitCurrentToken(), this.state = "DATA_STATE";
                        return
                    }
                }
                this._emitChars("</"), this._emitSeveralCodePoints(this.tempBuff), this._reconsumeInState("SCRIPT_DATA_STATE")
            }
        } ["SCRIPT_DATA_ESCAPE_START_STATE"](A) {
            if (A === C0.HYPHEN_MINUS) this.state = "SCRIPT_DATA_ESCAPE_START_DASH_STATE", this._emitChars("-");
            else this._reconsumeInState("SCRIPT_DATA_STATE")
        } ["SCRIPT_DATA_ESCAPE_START_DASH_STATE"](A) {
            if (A === C0.HYPHEN_MINUS) this.state = "SCRIPT_DATA_ESCAPED_DASH_DASH_STATE", this._emitChars("-");
            else this._reconsumeInState("SCRIPT_DATA_STATE")
        } ["SCRIPT_DATA_ESCAPED_STATE"](A) {
            if (A === C0.HYPHEN_MINUS) this.state = "SCRIPT_DATA_ESCAPED_DASH_STATE", this._emitChars("-");
            else if (A === C0.LESS_THAN_SIGN) this.state = "SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN_STATE";
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this._emitChars(E3.REPLACEMENT_CHARACTER);
            else if (A === C0.EOF) this._err(qA.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
            else this._emitCodePoint(A)
        } ["SCRIPT_DATA_ESCAPED_DASH_STATE"](A) {
            if (A === C0.HYPHEN_MINUS) this.state = "SCRIPT_DATA_ESCAPED_DASH_DASH_STATE", this._emitChars("-");
            else if (A === C0.LESS_THAN_SIGN) this.state = "SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN_STATE";
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this.state = "SCRIPT_DATA_ESCAPED_STATE", this._emitChars(E3.REPLACEMENT_CHARACTER);
            else if (A === C0.EOF) this._err(qA.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
            else this.state = "SCRIPT_DATA_ESCAPED_STATE", this._emitCodePoint(A)
        } ["SCRIPT_DATA_ESCAPED_DASH_DASH_STATE"](A) {
            if (A === C0.HYPHEN_MINUS) this._emitChars("-");
            else if (A === C0.LESS_THAN_SIGN) this.state = "SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN_STATE";
            else if (A === C0.GREATER_THAN_SIGN) this.state = "SCRIPT_DATA_STATE", this._emitChars(">");
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this.state = "SCRIPT_DATA_ESCAPED_STATE", this._emitChars(E3.REPLACEMENT_CHARACTER);
            else if (A === C0.EOF) this._err(qA.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
            else this.state = "SCRIPT_DATA_ESCAPED_STATE", this._emitCodePoint(A)
        } ["SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN_STATE"](A) {
            if (A === C0.SOLIDUS) this.tempBuff = [], this.state = "SCRIPT_DATA_ESCAPED_END_TAG_OPEN_STATE";
            else if (Tv(A)) this.tempBuff = [], this._emitChars("<"), this._reconsumeInState("SCRIPT_DATA_DOUBLE_ESCAPE_START_STATE");
            else this._emitChars("<"), this._reconsumeInState("SCRIPT_DATA_ESCAPED_STATE")
        } ["SCRIPT_DATA_ESCAPED_END_TAG_OPEN_STATE"](A) {
            if (Tv(A)) this._createEndTagToken(), this._reconsumeInState("SCRIPT_DATA_ESCAPED_END_TAG_NAME_STATE");
            else this._emitChars("</"), this._reconsumeInState("SCRIPT_DATA_ESCAPED_STATE")
        } ["SCRIPT_DATA_ESCAPED_END_TAG_NAME_STATE"](A) {
            if (v$(A)) this.currentToken.tagName += Ov(A), this.tempBuff.push(A);
            else if (Gd(A)) this.currentToken.tagName += qD(A), this.tempBuff.push(A);
            else {
                if (this.lastStartTagName === this.currentToken.tagName) {
                    if (_7(A)) {
                        this.state = "BEFORE_ATTRIBUTE_NAME_STATE";
                        return
                    }
                    if (A === C0.SOLIDUS) {
                        this.state = "SELF_CLOSING_START_TAG_STATE";
                        return
                    }
                    if (A === C0.GREATER_THAN_SIGN) {
                        this._emitCurrentToken(), this.state = "DATA_STATE";
                        return
                    }
                }
                this._emitChars("</"), this._emitSeveralCodePoints(this.tempBuff), this._reconsumeInState("SCRIPT_DATA_ESCAPED_STATE")
            }
        } ["SCRIPT_DATA_DOUBLE_ESCAPE_START_STATE"](A) {
            if (_7(A) || A === C0.SOLIDUS || A === C0.GREATER_THAN_SIGN) this.state = this._isTempBufferEqualToScriptString() ? "SCRIPT_DATA_DOUBLE_ESCAPED_STATE" : "SCRIPT_DATA_ESCAPED_STATE", this._emitCodePoint(A);
            else if (v$(A)) this.tempBuff.push(yv1(A)), this._emitCodePoint(A);
            else if (Gd(A)) this.tempBuff.push(A), this._emitCodePoint(A);
            else this._reconsumeInState("SCRIPT_DATA_ESCAPED_STATE")
        } ["SCRIPT_DATA_DOUBLE_ESCAPED_STATE"](A) {
            if (A === C0.HYPHEN_MINUS) this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH_STATE", this._emitChars("-");
            else if (A === C0.LESS_THAN_SIGN) this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN_STATE", this._emitChars("<");
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this._emitChars(E3.REPLACEMENT_CHARACTER);
            else if (A === C0.EOF) this._err(qA.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
            else this._emitCodePoint(A)
        } ["SCRIPT_DATA_DOUBLE_ESCAPED_DASH_STATE"](A) {
            if (A === C0.HYPHEN_MINUS) this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH_STATE", this._emitChars("-");
            else if (A === C0.LESS_THAN_SIGN) this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN_STATE", this._emitChars("<");
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_STATE", this._emitChars(E3.REPLACEMENT_CHARACTER);
            else if (A === C0.EOF) this._err(qA.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
            else this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_STATE", this._emitCodePoint(A)
        } ["SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH_STATE"](A) {
            if (A === C0.HYPHEN_MINUS) this._emitChars("-");
            else if (A === C0.LESS_THAN_SIGN) this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN_STATE", this._emitChars("<");
            else if (A === C0.GREATER_THAN_SIGN) this.state = "SCRIPT_DATA_STATE", this._emitChars(">");
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_STATE", this._emitChars(E3.REPLACEMENT_CHARACTER);
            else if (A === C0.EOF) this._err(qA.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
            else this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_STATE", this._emitCodePoint(A)
        } ["SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN_STATE"](A) {
            if (A === C0.SOLIDUS) this.tempBuff = [], this.state = "SCRIPT_DATA_DOUBLE_ESCAPE_END_STATE", this._emitChars("/");
            else this._reconsumeInState("SCRIPT_DATA_DOUBLE_ESCAPED_STATE")
        } ["SCRIPT_DATA_DOUBLE_ESCAPE_END_STATE"](A) {
            if (_7(A) || A === C0.SOLIDUS || A === C0.GREATER_THAN_SIGN) this.state = this._isTempBufferEqualToScriptString() ? "SCRIPT_DATA_ESCAPED_STATE" : "SCRIPT_DATA_DOUBLE_ESCAPED_STATE", this._emitCodePoint(A);
            else if (v$(A)) this.tempBuff.push(yv1(A)), this._emitCodePoint(A);
            else if (Gd(A)) this.tempBuff.push(A), this._emitCodePoint(A);
            else this._reconsumeInState("SCRIPT_DATA_DOUBLE_ESCAPED_STATE")
        } ["BEFORE_ATTRIBUTE_NAME_STATE"](A) {
            if (_7(A)) return;
            if (A === C0.SOLIDUS || A === C0.GREATER_THAN_SIGN || A === C0.EOF) this._reconsumeInState("AFTER_ATTRIBUTE_NAME_STATE");
            else if (A === C0.EQUALS_SIGN) this._err(qA.unexpectedEqualsSignBeforeAttributeName), this._createAttr("="), this.state = "ATTRIBUTE_NAME_STATE";
            else this._createAttr(""), this._reconsumeInState("ATTRIBUTE_NAME_STATE")
        } ["ATTRIBUTE_NAME_STATE"](A) {
            if (_7(A) || A === C0.SOLIDUS || A === C0.GREATER_THAN_SIGN || A === C0.EOF) this._leaveAttrName("AFTER_ATTRIBUTE_NAME_STATE"), this._unconsume();
            else if (A === C0.EQUALS_SIGN) this._leaveAttrName("BEFORE_ATTRIBUTE_VALUE_STATE");
            else if (v$(A)) this.currentAttr.name += Ov(A);
            else if (A === C0.QUOTATION_MARK || A === C0.APOSTROPHE || A === C0.LESS_THAN_SIGN) this._err(qA.unexpectedCharacterInAttributeName), this.currentAttr.name += qD(A);
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this.currentAttr.name += E3.REPLACEMENT_CHARACTER;
            else this.currentAttr.name += qD(A)
        } ["AFTER_ATTRIBUTE_NAME_STATE"](A) {
            if (_7(A)) return;
            if (A === C0.SOLIDUS) this.state = "SELF_CLOSING_START_TAG_STATE";
            else if (A === C0.EQUALS_SIGN) this.state = "BEFORE_ATTRIBUTE_VALUE_STATE";
            else if (A === C0.GREATER_THAN_SIGN) this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === C0.EOF) this._err(qA.eofInTag), this._emitEOFToken();
            else this._createAttr(""), this._reconsumeInState("ATTRIBUTE_NAME_STATE")
        } ["BEFORE_ATTRIBUTE_VALUE_STATE"](A) {
            if (_7(A)) return;
            if (A === C0.QUOTATION_MARK) this.state = "ATTRIBUTE_VALUE_DOUBLE_QUOTED_STATE";
            else if (A === C0.APOSTROPHE) this.state = "ATTRIBUTE_VALUE_SINGLE_QUOTED_STATE";
            else if (A === C0.GREATER_THAN_SIGN) this._err(qA.missingAttributeValue), this.state = "DATA_STATE", this._emitCurrentToken();
            else this._reconsumeInState("ATTRIBUTE_VALUE_UNQUOTED_STATE")
        } ["ATTRIBUTE_VALUE_DOUBLE_QUOTED_STATE"](A) {
            if (A === C0.QUOTATION_MARK) this.state = "AFTER_ATTRIBUTE_VALUE_QUOTED_STATE";
            else if (A === C0.AMPERSAND) this.returnState = "ATTRIBUTE_VALUE_DOUBLE_QUOTED_STATE", this.state = "CHARACTER_REFERENCE_STATE";
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this.currentAttr.value += E3.REPLACEMENT_CHARACTER;
            else if (A === C0.EOF) this._err(qA.eofInTag), this._emitEOFToken();
            else this.currentAttr.value += qD(A)
        } ["ATTRIBUTE_VALUE_SINGLE_QUOTED_STATE"](A) {
            if (A === C0.APOSTROPHE) this.state = "AFTER_ATTRIBUTE_VALUE_QUOTED_STATE";
            else if (A === C0.AMPERSAND) this.returnState = "ATTRIBUTE_VALUE_SINGLE_QUOTED_STATE", this.state = "CHARACTER_REFERENCE_STATE";
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this.currentAttr.value += E3.REPLACEMENT_CHARACTER;
            else if (A === C0.EOF) this._err(qA.eofInTag), this._emitEOFToken();
            else this.currentAttr.value += qD(A)
        } ["ATTRIBUTE_VALUE_UNQUOTED_STATE"](A) {
            if (_7(A)) this._leaveAttrValue("BEFORE_ATTRIBUTE_NAME_STATE");
            else if (A === C0.AMPERSAND) this.returnState = "ATTRIBUTE_VALUE_UNQUOTED_STATE", this.state = "CHARACTER_REFERENCE_STATE";
            else if (A === C0.GREATER_THAN_SIGN) this._leaveAttrValue("DATA_STATE"), this._emitCurrentToken();
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this.currentAttr.value += E3.REPLACEMENT_CHARACTER;
            else if (A === C0.QUOTATION_MARK || A === C0.APOSTROPHE || A === C0.LESS_THAN_SIGN || A === C0.EQUALS_SIGN || A === C0.GRAVE_ACCENT) this._err(qA.unexpectedCharacterInUnquotedAttributeValue), this.currentAttr.value += qD(A);
            else if (A === C0.EOF) this._err(qA.eofInTag), this._emitEOFToken();
            else this.currentAttr.value += qD(A)
        } ["AFTER_ATTRIBUTE_VALUE_QUOTED_STATE"](A) {
            if (_7(A)) this._leaveAttrValue("BEFORE_ATTRIBUTE_NAME_STATE");
            else if (A === C0.SOLIDUS) this._leaveAttrValue("SELF_CLOSING_START_TAG_STATE");
            else if (A === C0.GREATER_THAN_SIGN) this._leaveAttrValue("DATA_STATE"), this._emitCurrentToken();
            else if (A === C0.EOF) this._err(qA.eofInTag), this._emitEOFToken();
            else this._err(qA.missingWhitespaceBetweenAttributes), this._reconsumeInState("BEFORE_ATTRIBUTE_NAME_STATE")
        } ["SELF_CLOSING_START_TAG_STATE"](A) {
            if (A === C0.GREATER_THAN_SIGN) this.currentToken.selfClosing = !0, this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === C0.EOF) this._err(qA.eofInTag), this._emitEOFToken();
            else this._err(qA.unexpectedSolidusInTag), this._reconsumeInState("BEFORE_ATTRIBUTE_NAME_STATE")
        } ["BOGUS_COMMENT_STATE"](A) {
            if (A === C0.GREATER_THAN_SIGN) this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === C0.EOF) this._emitCurrentToken(), this._emitEOFToken();
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this.currentToken.data += E3.REPLACEMENT_CHARACTER;
            else this.currentToken.data += qD(A)
        } ["MARKUP_DECLARATION_OPEN_STATE"](A) {
            if (this._consumeSequenceIfMatch(Dd.DASH_DASH_STRING, A, !0)) this._createCommentToken(), this.state = "COMMENT_START_STATE";
            else if (this._consumeSequenceIfMatch(Dd.DOCTYPE_STRING, A, !1)) this.state = "DOCTYPE_STATE";
            else if (this._consumeSequenceIfMatch(Dd.CDATA_START_STRING, A, !0))
                if (this.allowCDATA) this.state = "CDATA_SECTION_STATE";
                else this._err(qA.cdataInHtmlContent), this._createCommentToken(), this.currentToken.data = "[CDATA[", this.state = "BOGUS_COMMENT_STATE";
            else if (!this._ensureHibernation()) this._err(qA.incorrectlyOpenedComment), this._createCommentToken(), this._reconsumeInState("BOGUS_COMMENT_STATE")
        } ["COMMENT_START_STATE"](A) {
            if (A === C0.HYPHEN_MINUS) this.state = "COMMENT_START_DASH_STATE";
            else if (A === C0.GREATER_THAN_SIGN) this._err(qA.abruptClosingOfEmptyComment), this.state = "DATA_STATE", this._emitCurrentToken();
            else this._reconsumeInState("COMMENT_STATE")
        } ["COMMENT_START_DASH_STATE"](A) {
            if (A === C0.HYPHEN_MINUS) this.state = "COMMENT_END_STATE";
            else if (A === C0.GREATER_THAN_SIGN) this._err(qA.abruptClosingOfEmptyComment), this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === C0.EOF) this._err(qA.eofInComment), this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.data += "-", this._reconsumeInState("COMMENT_STATE")
        } ["COMMENT_STATE"](A) {
            if (A === C0.HYPHEN_MINUS) this.state = "COMMENT_END_DASH_STATE";
            else if (A === C0.LESS_THAN_SIGN) this.currentToken.data += "<", this.state = "COMMENT_LESS_THAN_SIGN_STATE";
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this.currentToken.data += E3.REPLACEMENT_CHARACTER;
            else if (A === C0.EOF) this._err(qA.eofInComment), this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.data += qD(A)
        } ["COMMENT_LESS_THAN_SIGN_STATE"](A) {
            if (A === C0.EXCLAMATION_MARK) this.currentToken.data += "!", this.state = "COMMENT_LESS_THAN_SIGN_BANG_STATE";
            else if (A === C0.LESS_THAN_SIGN) this.currentToken.data += "!";
            else this._reconsumeInState("COMMENT_STATE")
        } ["COMMENT_LESS_THAN_SIGN_BANG_STATE"](A) {
            if (A === C0.HYPHEN_MINUS) this.state = "COMMENT_LESS_THAN_SIGN_BANG_DASH_STATE";
            else this._reconsumeInState("COMMENT_STATE")
        } ["COMMENT_LESS_THAN_SIGN_BANG_DASH_STATE"](A) {
            if (A === C0.HYPHEN_MINUS) this.state = "COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH_STATE";
            else this._reconsumeInState("COMMENT_END_DASH_STATE")
        } ["COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH_STATE"](A) {
            if (A !== C0.GREATER_THAN_SIGN && A !== C0.EOF) this._err(qA.nestedComment);
            this._reconsumeInState("COMMENT_END_STATE")
        } ["COMMENT_END_DASH_STATE"](A) {
            if (A === C0.HYPHEN_MINUS) this.state = "COMMENT_END_STATE";
            else if (A === C0.EOF) this._err(qA.eofInComment), this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.data += "-", this._reconsumeInState("COMMENT_STATE")
        } ["COMMENT_END_STATE"](A) {
            if (A === C0.GREATER_THAN_SIGN) this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === C0.EXCLAMATION_MARK) this.state = "COMMENT_END_BANG_STATE";
            else if (A === C0.HYPHEN_MINUS) this.currentToken.data += "-";
            else if (A === C0.EOF) this._err(qA.eofInComment), this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.data += "--", this._reconsumeInState("COMMENT_STATE")
        } ["COMMENT_END_BANG_STATE"](A) {
            if (A === C0.HYPHEN_MINUS) this.currentToken.data += "--!", this.state = "COMMENT_END_DASH_STATE";
            else if (A === C0.GREATER_THAN_SIGN) this._err(qA.incorrectlyClosedComment), this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === C0.EOF) this._err(qA.eofInComment), this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.data += "--!", this._reconsumeInState("COMMENT_STATE")
        } ["DOCTYPE_STATE"](A) {
            if (_7(A)) this.state = "BEFORE_DOCTYPE_NAME_STATE";
            else if (A === C0.GREATER_THAN_SIGN) this._reconsumeInState("BEFORE_DOCTYPE_NAME_STATE");
            else if (A === C0.EOF) this._err(qA.eofInDoctype), this._createDoctypeToken(null), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this._err(qA.missingWhitespaceBeforeDoctypeName), this._reconsumeInState("BEFORE_DOCTYPE_NAME_STATE")
        } ["BEFORE_DOCTYPE_NAME_STATE"](A) {
            if (_7(A)) return;
            if (v$(A)) this._createDoctypeToken(Ov(A)), this.state = "DOCTYPE_NAME_STATE";
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this._createDoctypeToken(E3.REPLACEMENT_CHARACTER), this.state = "DOCTYPE_NAME_STATE";
            else if (A === C0.GREATER_THAN_SIGN) this._err(qA.missingDoctypeName), this._createDoctypeToken(null), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this.state = "DATA_STATE";
            else if (A === C0.EOF) this._err(qA.eofInDoctype), this._createDoctypeToken(null), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this._createDoctypeToken(qD(A)), this.state = "DOCTYPE_NAME_STATE"
        } ["DOCTYPE_NAME_STATE"](A) {
            if (_7(A)) this.state = "AFTER_DOCTYPE_NAME_STATE";
            else if (A === C0.GREATER_THAN_SIGN) this.state = "DATA_STATE", this._emitCurrentToken();
            else if (v$(A)) this.currentToken.name += Ov(A);
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this.currentToken.name += E3.REPLACEMENT_CHARACTER;
            else if (A === C0.EOF) this._err(qA.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.name += qD(A)
        } ["AFTER_DOCTYPE_NAME_STATE"](A) {
            if (_7(A)) return;
            if (A === C0.GREATER_THAN_SIGN) this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === C0.EOF) this._err(qA.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else if (this._consumeSequenceIfMatch(Dd.PUBLIC_STRING, A, !1)) this.state = "AFTER_DOCTYPE_PUBLIC_KEYWORD_STATE";
            else if (this._consumeSequenceIfMatch(Dd.SYSTEM_STRING, A, !1)) this.state = "AFTER_DOCTYPE_SYSTEM_KEYWORD_STATE";
            else if (!this._ensureHibernation()) this._err(qA.invalidCharacterSequenceAfterDoctypeName), this.currentToken.forceQuirks = !0, this._reconsumeInState("BOGUS_DOCTYPE_STATE")
        } ["AFTER_DOCTYPE_PUBLIC_KEYWORD_STATE"](A) {
            if (_7(A)) this.state = "BEFORE_DOCTYPE_PUBLIC_IDENTIFIER_STATE";
            else if (A === C0.QUOTATION_MARK) this._err(qA.missingWhitespaceAfterDoctypePublicKeyword), this.currentToken.publicId = "", this.state = "DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED_STATE";
            else if (A === C0.APOSTROPHE) this._err(qA.missingWhitespaceAfterDoctypePublicKeyword), this.currentToken.publicId = "", this.state = "DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED_STATE";
            else if (A === C0.GREATER_THAN_SIGN) this._err(qA.missingDoctypePublicIdentifier), this.currentToken.forceQuirks = !0, this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === C0.EOF) this._err(qA.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this._err(qA.missingQuoteBeforeDoctypePublicIdentifier), this.currentToken.forceQuirks = !0, this._reconsumeInState("BOGUS_DOCTYPE_STATE")
        } ["BEFORE_DOCTYPE_PUBLIC_IDENTIFIER_STATE"](A) {
            if (_7(A)) return;
            if (A === C0.QUOTATION_MARK) this.currentToken.publicId = "", this.state = "DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED_STATE";
            else if (A === C0.APOSTROPHE) this.currentToken.publicId = "", this.state = "DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED_STATE";
            else if (A === C0.GREATER_THAN_SIGN) this._err(qA.missingDoctypePublicIdentifier), this.currentToken.forceQuirks = !0, this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === C0.EOF) this._err(qA.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this._err(qA.missingQuoteBeforeDoctypePublicIdentifier), this.currentToken.forceQuirks = !0, this._reconsumeInState("BOGUS_DOCTYPE_STATE")
        } ["DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED_STATE"](A) {
            if (A === C0.QUOTATION_MARK) this.state = "AFTER_DOCTYPE_PUBLIC_IDENTIFIER_STATE";
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this.currentToken.publicId += E3.REPLACEMENT_CHARACTER;
            else if (A === C0.GREATER_THAN_SIGN) this._err(qA.abruptDoctypePublicIdentifier), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this.state = "DATA_STATE";
            else if (A === C0.EOF) this._err(qA.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.publicId += qD(A)
        } ["DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED_STATE"](A) {
            if (A === C0.APOSTROPHE) this.state = "AFTER_DOCTYPE_PUBLIC_IDENTIFIER_STATE";
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this.currentToken.publicId += E3.REPLACEMENT_CHARACTER;
            else if (A === C0.GREATER_THAN_SIGN) this._err(qA.abruptDoctypePublicIdentifier), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this.state = "DATA_STATE";
            else if (A === C0.EOF) this._err(qA.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.publicId += qD(A)
        } ["AFTER_DOCTYPE_PUBLIC_IDENTIFIER_STATE"](A) {
            if (_7(A)) this.state = "BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS_STATE";
            else if (A === C0.GREATER_THAN_SIGN) this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === C0.QUOTATION_MARK) this._err(qA.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), this.currentToken.systemId = "", this.state = "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED_STATE";
            else if (A === C0.APOSTROPHE) this._err(qA.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), this.currentToken.systemId = "", this.state = "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED_STATE";
            else if (A === C0.EOF) this._err(qA.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this._err(qA.missingQuoteBeforeDoctypeSystemIdentifier), this.currentToken.forceQuirks = !0, this._reconsumeInState("BOGUS_DOCTYPE_STATE")
        } ["BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS_STATE"](A) {
            if (_7(A)) return;
            if (A === C0.GREATER_THAN_SIGN) this._emitCurrentToken(), this.state = "DATA_STATE";
            else if (A === C0.QUOTATION_MARK) this.currentToken.systemId = "", this.state = "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED_STATE";
            else if (A === C0.APOSTROPHE) this.currentToken.systemId = "", this.state = "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED_STATE";
            else if (A === C0.EOF) this._err(qA.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this._err(qA.missingQuoteBeforeDoctypeSystemIdentifier), this.currentToken.forceQuirks = !0, this._reconsumeInState("BOGUS_DOCTYPE_STATE")
        } ["AFTER_DOCTYPE_SYSTEM_KEYWORD_STATE"](A) {
            if (_7(A)) this.state = "BEFORE_DOCTYPE_SYSTEM_IDENTIFIER_STATE";
            else if (A === C0.QUOTATION_MARK) this._err(qA.missingWhitespaceAfterDoctypeSystemKeyword), this.currentToken.systemId = "", this.state = "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED_STATE";
            else if (A === C0.APOSTROPHE) this._err(qA.missingWhitespaceAfterDoctypeSystemKeyword), this.currentToken.systemId = "", this.state = "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED_STATE";
            else if (A === C0.GREATER_THAN_SIGN) this._err(qA.missingDoctypeSystemIdentifier), this.currentToken.forceQuirks = !0, this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === C0.EOF) this._err(qA.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this._err(qA.missingQuoteBeforeDoctypeSystemIdentifier), this.currentToken.forceQuirks = !0, this._reconsumeInState("BOGUS_DOCTYPE_STATE")
        } ["BEFORE_DOCTYPE_SYSTEM_IDENTIFIER_STATE"](A) {
            if (_7(A)) return;
            if (A === C0.QUOTATION_MARK) this.currentToken.systemId = "", this.state = "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED_STATE";
            else if (A === C0.APOSTROPHE) this.currentToken.systemId = "", this.state = "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED_STATE";
            else if (A === C0.GREATER_THAN_SIGN) this._err(qA.missingDoctypeSystemIdentifier), this.currentToken.forceQuirks = !0, this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === C0.EOF) this._err(qA.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this._err(qA.missingQuoteBeforeDoctypeSystemIdentifier), this.currentToken.forceQuirks = !0, this._reconsumeInState("BOGUS_DOCTYPE_STATE")
        } ["DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED_STATE"](A) {
            if (A === C0.QUOTATION_MARK) this.state = "AFTER_DOCTYPE_SYSTEM_IDENTIFIER_STATE";
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this.currentToken.systemId += E3.REPLACEMENT_CHARACTER;
            else if (A === C0.GREATER_THAN_SIGN) this._err(qA.abruptDoctypeSystemIdentifier), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this.state = "DATA_STATE";
            else if (A === C0.EOF) this._err(qA.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.systemId += qD(A)
        } ["DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED_STATE"](A) {
            if (A === C0.APOSTROPHE) this.state = "AFTER_DOCTYPE_SYSTEM_IDENTIFIER_STATE";
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter), this.currentToken.systemId += E3.REPLACEMENT_CHARACTER;
            else if (A === C0.GREATER_THAN_SIGN) this._err(qA.abruptDoctypeSystemIdentifier), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this.state = "DATA_STATE";
            else if (A === C0.EOF) this._err(qA.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.systemId += qD(A)
        } ["AFTER_DOCTYPE_SYSTEM_IDENTIFIER_STATE"](A) {
            if (_7(A)) return;
            if (A === C0.GREATER_THAN_SIGN) this._emitCurrentToken(), this.state = "DATA_STATE";
            else if (A === C0.EOF) this._err(qA.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this._err(qA.unexpectedCharacterAfterDoctypeSystemIdentifier), this._reconsumeInState("BOGUS_DOCTYPE_STATE")
        } ["BOGUS_DOCTYPE_STATE"](A) {
            if (A === C0.GREATER_THAN_SIGN) this._emitCurrentToken(), this.state = "DATA_STATE";
            else if (A === C0.NULL) this._err(qA.unexpectedNullCharacter);
            else if (A === C0.EOF) this._emitCurrentToken(), this._emitEOFToken()
        } ["CDATA_SECTION_STATE"](A) {
            if (A === C0.RIGHT_SQUARE_BRACKET) this.state = "CDATA_SECTION_BRACKET_STATE";
            else if (A === C0.EOF) this._err(qA.eofInCdata), this._emitEOFToken();
            else this._emitCodePoint(A)
        } ["CDATA_SECTION_BRACKET_STATE"](A) {
            if (A === C0.RIGHT_SQUARE_BRACKET) this.state = "CDATA_SECTION_END_STATE";
            else this._emitChars("]"), this._reconsumeInState("CDATA_SECTION_STATE")
        } ["CDATA_SECTION_END_STATE"](A) {
            if (A === C0.GREATER_THAN_SIGN) this.state = "DATA_STATE";
            else if (A === C0.RIGHT_SQUARE_BRACKET) this._emitChars("]");
            else this._emitChars("]]"), this._reconsumeInState("CDATA_SECTION_STATE")
        } ["CHARACTER_REFERENCE_STATE"](A) {
            if (this.tempBuff = [C0.AMPERSAND], A === C0.NUMBER_SIGN) this.tempBuff.push(A), this.state = "NUMERIC_CHARACTER_REFERENCE_STATE";
            else if ($q0(A)) this._reconsumeInState("NAMED_CHARACTER_REFERENCE_STATE");
            else this._flushCodePointsConsumedAsCharacterReference(), this._reconsumeInState(this.returnState)
        } ["NAMED_CHARACTER_REFERENCE_STATE"](A) {
            let B = this._matchNamedCharacterReference(A);
            if (this._ensureHibernation()) this.tempBuff = [C0.AMPERSAND];
            else if (B) {
                let Q = this.tempBuff[this.tempBuff.length - 1] === C0.SEMICOLON;
                if (!this._isCharacterReferenceAttributeQuirk(Q)) {
                    if (!Q) this._errOnNextCodePoint(qA.missingSemicolonAfterCharacterReference);
                    this.tempBuff = B
                }
                this._flushCodePointsConsumedAsCharacterReference(), this.state = this.returnState
            } else this._flushCodePointsConsumedAsCharacterReference(), this.state = "AMBIGUOS_AMPERSAND_STATE"
        } ["AMBIGUOS_AMPERSAND_STATE"](A) {
            if ($q0(A))
                if (this._isCharacterReferenceInAttribute()) this.currentAttr.value += qD(A);
                else this._emitCodePoint(A);
            else {
                if (A === C0.SEMICOLON) this._err(qA.unknownNamedCharacterReference);
                this._reconsumeInState(this.returnState)
            }
        } ["NUMERIC_CHARACTER_REFERENCE_STATE"](A) {
            if (this.charRefCode = 0, A === C0.LATIN_SMALL_X || A === C0.LATIN_CAPITAL_X) this.tempBuff.push(A), this.state = "HEXADEMICAL_CHARACTER_REFERENCE_START_STATE";
            else this._reconsumeInState("DECIMAL_CHARACTER_REFERENCE_START_STATE")
        } ["HEXADEMICAL_CHARACTER_REFERENCE_START_STATE"](A) {
            if (k88(A)) this._reconsumeInState("HEXADEMICAL_CHARACTER_REFERENCE_STATE");
            else this._err(qA.absenceOfDigitsInNumericCharacterReference), this._flushCodePointsConsumedAsCharacterReference(), this._reconsumeInState(this.returnState)
        } ["DECIMAL_CHARACTER_REFERENCE_START_STATE"](A) {
            if (EG1(A)) this._reconsumeInState("DECIMAL_CHARACTER_REFERENCE_STATE");
            else this._err(qA.absenceOfDigitsInNumericCharacterReference), this._flushCodePointsConsumedAsCharacterReference(), this._reconsumeInState(this.returnState)
        } ["HEXADEMICAL_CHARACTER_REFERENCE_STATE"](A) {
            if (JRB(A)) this.charRefCode = this.charRefCode * 16 + A - 55;
            else if (XRB(A)) this.charRefCode = this.charRefCode * 16 + A - 87;
            else if (EG1(A)) this.charRefCode = this.charRefCode * 16 + A - 48;
            else if (A === C0.SEMICOLON) this.state = "NUMERIC_CHARACTER_REFERENCE_END_STATE";
            else this._err(qA.missingSemicolonAfterCharacterReference), this._reconsumeInState("NUMERIC_CHARACTER_REFERENCE_END_STATE")
        } ["DECIMAL_CHARACTER_REFERENCE_STATE"](A) {
            if (EG1(A)) this.charRefCode = this.charRefCode * 10 + A - 48;
            else if (A === C0.SEMICOLON) this.state = "NUMERIC_CHARACTER_REFERENCE_END_STATE";
            else this._err(qA.missingSemicolonAfterCharacterReference), this._reconsumeInState("NUMERIC_CHARACTER_REFERENCE_END_STATE")
        } ["NUMERIC_CHARACTER_REFERENCE_END_STATE"]() {
            if (this.charRefCode === C0.NULL) this._err(qA.nullCharacterReference), this.charRefCode = C0.REPLACEMENT_CHARACTER;
            else if (this.charRefCode > 1114111) this._err(qA.characterReferenceOutsideUnicodeRange), this.charRefCode = C0.REPLACEMENT_CHARACTER;
            else if (E3.isSurrogate(this.charRefCode)) this._err(qA.surrogateCharacterReference), this.charRefCode = C0.REPLACEMENT_CHARACTER;
            else if (E3.isUndefinedCodePoint(this.charRefCode)) this._err(qA.noncharacterCharacterReference);
            else if (E3.isControlCodePoint(this.charRefCode) || this.charRefCode === C0.CARRIAGE_RETURN) {
                this._err(qA.controlCharacterReference);
                let A = y88[this.charRefCode];
                if (A) this.charRefCode = A
            }
            this.tempBuff = [this.charRefCode], this._flushCodePointsConsumedAsCharacterReference(), this._reconsumeInState(this.returnState)
        }
    }
    W7.CHARACTER_TOKEN = "CHARACTER_TOKEN";
    W7.NULL_CHARACTER_TOKEN = "NULL_CHARACTER_TOKEN";
    W7.WHITESPACE_CHARACTER_TOKEN = "WHITESPACE_CHARACTER_TOKEN";
    W7.START_TAG_TOKEN = "START_TAG_TOKEN";
    W7.END_TAG_TOKEN = "END_TAG_TOKEN";
    W7.COMMENT_TOKEN = "COMMENT_TOKEN";
    W7.DOCTYPE_TOKEN = "DOCTYPE_TOKEN";
    W7.EOF_TOKEN = "EOF_TOKEN";
    W7.HIBERNATION_TOKEN = "HIBERNATION_TOKEN";
    W7.MODE = {
        DATA: "DATA_STATE",
        RCDATA: "RCDATA_STATE",
        RAWTEXT: "RAWTEXT_STATE",
        SCRIPT_DATA: "SCRIPT_DATA_STATE",
        PLAINTEXT: "PLAINTEXT_STATE"
    };
    W7.getTokenAttr = function(A, B) {
        for (let Q = A.attrs.length - 1; Q >= 0; Q--)
            if (A.attrs[Q].name === B) return A.attrs[Q].value;
        return null
    };
    VRB.exports = W7
});