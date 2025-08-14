var PV0 = E((b0B) => {
    Object.defineProperty(b0B, "__esModule", {
        value: !0
    });
    b0B.LogRecord = void 0;
    var BN6 = JQ(),
        pt = JQ(),
        qS1 = b3();
    class v0B {
        hrTime;
        hrTimeObserved;
        spanContext;
        resource;
        instrumentationScope;
        attributes = {};
        _severityText;
        _severityNumber;
        _body;
        totalAttributesCount = 0;
        _isReadonly = !1;
        _logRecordLimits;
        set severityText(A) {
            if (this._isLogRecordReadonly()) return;
            this._severityText = A
        }
        get severityText() {
            return this._severityText
        }
        set severityNumber(A) {
            if (this._isLogRecordReadonly()) return;
            this._severityNumber = A
        }
        get severityNumber() {
            return this._severityNumber
        }
        set body(A) {
            if (this._isLogRecordReadonly()) return;
            this._body = A
        }
        get body() {
            return this._body
        }
        get droppedAttributesCount() {
            return this.totalAttributesCount - Object.keys(this.attributes).length
        }
        constructor(A, B, Q) {
            let {
                timestamp: Z,
                observedTimestamp: D,
                severityNumber: G,
                severityText: F,
                body: I,
                attributes: Y = {},
                context: W
            } = Q, J = Date.now();
            if (this.hrTime = qS1.timeInputToHrTime(Z ?? J), this.hrTimeObserved = qS1.timeInputToHrTime(D ?? J), W) {
                let X = pt.trace.getSpanContext(W);
                if (X && pt.isSpanContextValid(X)) this.spanContext = X
            }
            this.severityNumber = G, this.severityText = F, this.body = I, this.resource = A.resource, this.instrumentationScope = B, this._logRecordLimits = A.logRecordLimits, this.setAttributes(Y)
        }
        setAttribute(A, B) {
            if (this._isLogRecordReadonly()) return this;
            if (B === null) return this;
            if (A.length === 0) return pt.diag.warn(`Invalid attribute key: ${A}`), this;
            if (!qS1.isAttributeValue(B) && !(typeof B === "object" && !Array.isArray(B) && Object.keys(B).length > 0)) return pt.diag.warn(`Invalid attribute value set for key: ${A}`), this;
            if (this.totalAttributesCount += 1, Object.keys(this.attributes).length >= this._logRecordLimits.attributeCountLimit && !Object.prototype.hasOwnProperty.call(this.attributes, A)) {
                if (this.droppedAttributesCount === 1) pt.diag.warn("Dropping extra attributes.");
                return this
            }
            if (qS1.isAttributeValue(B)) this.attributes[A] = this._truncateToSize(B);
            else this.attributes[A] = B;
            return this
        }
        setAttributes(A) {
            for (let [B, Q] of Object.entries(A)) this.setAttribute(B, Q);
            return this
        }
        setBody(A) {
            return this.body = A, this
        }
        setSeverityNumber(A) {
            return this.severityNumber = A, this
        }
        setSeverityText(A) {
            return this.severityText = A, this
        }
        _makeReadonly() {
            this._isReadonly = !0
        }
        _truncateToSize(A) {
            let B = this._logRecordLimits.attributeValueLengthLimit;
            if (B <= 0) return pt.diag.warn(`Attribute value limit must be positive, got ${B}`), A;
            if (typeof A === "string") return this._truncateToLimitUtil(A, B);
            if (Array.isArray(A)) return A.map((Q) => typeof Q === "string" ? this._truncateToLimitUtil(Q, B) : Q);
            return A
        }
        _truncateToLimitUtil(A, B) {
            if (A.length <= B) return A;
            return A.substring(0, B)
        }
        _isLogRecordReadonly() {
            if (this._isReadonly) BN6.diag.warn("Can not execute the operation on emitted log record");
            return this._isReadonly
        }
    }
    b0B.LogRecord = v0B
});